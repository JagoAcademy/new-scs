import './event-audiensi.css';
import {
  supabase,
  STORAGE_BUCKET,
  DEFAULT_SIGNERS,
  DEFAULT_VENUE_SIGNERS,
  TEMPLATE_AUDIENSI,
  TEMPLATE_TM,
  TEMPLATE_VENUE,
  detectDeckMode,
  esc,
  safeUrl,
  safeSigUrl,
  slugify,
  formatRupiah,
  parseRupiah,
  fmtDateTime,
  fmtTimeShort,
  fmtDateInput,
  toIsoWib,
  modeBadge,
  stageBadge,
  statusBadge,
  qrImgUrl,
  toast,
  copyText,
  computeVenueTotals,
  setupSignaturePad,
} from './event-audiensi-common.js';

const state = {
  session: null,
  decks: [],
  activeDeck: null,
  isCreating: false,
  items: [],
  attendance: [],
  activeTab: 'info',
  itemFilter: 'all',
  attSearch: '',
  slidesDraft: [],
  signersDraft: [],
  attachmentsDraft: [],
  venueSignDraft: {},
  venuePinDraft: '',
  presentIdx: 0,
  panitiaPad: null,
};

const $ = (id) => document.getElementById(id);

function clientUrlFor(slug) {
  return `${window.location.origin}/event-audiensi-client.html?slug=${encodeURIComponent(slug)}`;
}

function printUrlFor(slug) {
  return `${window.location.origin}/event-audiensi-print.html?slug=${encodeURIComponent(slug)}`;
}

async function init() {
  bindStaticEvents();
  const { data } = await supabase.auth.getSession();
  state.session = data?.session || null;
  renderAuthShell();
  if (state.session) await loadDecks();

  supabase.auth.onAuthStateChange(async (_evt, session) => {
    state.session = session;
    renderAuthShell();
    if (session) await loadDecks();
  });
}

function bindStaticEvents() {
  $('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = $('login-email').value.trim();
    const password = $('login-password').value;
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return toast(`Login gagal: ${error.message}`, true);
    toast('Login berhasil');
  });

  $('btn-new-deck').addEventListener('click', () => startNewDeck());
  $('btn-qr').addEventListener('click', () => openQrModal());
  $('btn-present').addEventListener('click', () => openPresentModal(0));

  $('admin-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    switchTab(btn.dataset.tab);
  });

  window.addEventListener('keydown', (e) => {
    if ($('present-modal').classList.contains('hidden')) return;
    if (e.key === 'Escape') $('present-modal').classList.add('hidden');
    if (e.key === 'ArrowRight') stepPresent(1);
    if (e.key === 'ArrowLeft') stepPresent(-1);
  });
}

function renderAuthShell() {
  const loggedIn = Boolean(state.session);
  $('auth-view').classList.toggle('hidden', loggedIn);
  $('app-view').classList.toggle('hidden', !loggedIn);
  $('topbar-actions').innerHTML = loggedIn
    ? `<span class="small muted">${esc(state.session.user?.email || '')}</span><button type="button" id="btn-logout" class="btn-sm">Logout</button>`
    : '';
  const logoutBtn = $('btn-logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      await supabase.auth.signOut();
      state.decks = [];
      state.activeDeck = null;
      toast('Sudah logout');
    });
  }
}

async function loadDecks(keepSlug = '') {
  const { data, error } = await supabase
    .from('event_audiensi_decks')
    .select('*')
    .order('updated_at', { ascending: false });
  if (error) return toast(`Gagal memuat deck: ${error.message}`, true);
  state.decks = data || [];
  renderDeckList();

  const targetSlug = keepSlug || state.activeDeck?.slug || state.decks[0]?.slug || '';
  if (targetSlug) {
    const found = state.decks.find((d) => d.slug === targetSlug);
    if (found) await selectDeck(found);
  } else {
    state.activeDeck = null;
    $('no-deck').classList.remove('hidden');
    $('deck-editor').classList.add('hidden');
  }
}

function renderDeckList() {
  const el = $('deck-list');
  if (!state.decks.length) {
    el.innerHTML = `<div class="empty small">Belum ada deck.</div>`;
    return;
  }
  el.innerHTML = state.decks.map((d) => {
    const mode = detectDeckMode(d);
    return `
      <button type="button" class="deck-item ${state.activeDeck?.id === d.id && !state.isCreating ? 'active' : ''}" data-id="${esc(d.id)}">
        <div style="font-weight:700;margin-bottom:4px;">${esc(d.title)}</div>
        <div class="row" style="gap:6px;">
          ${mode === 'venue_terms' ? modeBadge('venue_terms') : stageBadge(d.stage, mode)}
          <span class="badge">${d.is_published ? 'Publik' : 'Draft'}</span>
        </div>
        <div class="small muted" style="margin-top:4px;">${esc(d.slug)}</div>
      </button>
    `;
  }).join('');
  el.querySelectorAll('.deck-item').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const deck = state.decks.find((x) => x.id === btn.dataset.id);
      if (deck) await selectDeck(deck);
    });
  });
}

function startNewDeck() {
  state.isCreating = true;
  state.activeDeck = {
    id: null,
    slug: '',
    title: '',
    deck_mode: 'audiensi',
    stage: 'audiensi',
    event_name: '',
    instansi_tujuan: '',
    meeting_at: null,
    venue: '',
    no_berita_acara: '',
    ringkasan: '',
    attendance_open: false,
    qa_open: false,
    venue_open: false,
    venue_pin_required: false,
    is_published: false,
    slides_json: JSON.parse(JSON.stringify(TEMPLATE_AUDIENSI)),
    signers_json: JSON.parse(JSON.stringify(DEFAULT_SIGNERS)),
    attachments_json: [],
    venue_sign_json: {},
    locked_at: null,
  };
  state.slidesDraft = JSON.parse(JSON.stringify(state.activeDeck.slides_json));
  state.signersDraft = JSON.parse(JSON.stringify(state.activeDeck.signers_json));
  state.attachmentsDraft = [];
  state.venueSignDraft = {};
  state.venuePinDraft = '';
  state.items = [];
  state.attendance = [];
  renderDeckList();
  renderWorkspaceHeader();
  switchTab('info');
}

async function loadVenuePin(deckId) {
  if (!deckId) return '';
  const { data, error } = await supabase
    .from('event_audiensi_venue_secrets')
    .select('pin_code')
    .eq('deck_id', deckId)
    .maybeSingle();
  if (error) return '';
  return data?.pin_code || '';
}

async function selectDeck(deck) {
  state.isCreating = false;
  state.activeDeck = deck;
  const mode = detectDeckMode(deck);
  state.slidesDraft = Array.isArray(deck.slides_json) ? JSON.parse(JSON.stringify(deck.slides_json)) : [];
  state.signersDraft = Array.isArray(deck.signers_json) && deck.signers_json.length
    ? JSON.parse(JSON.stringify(deck.signers_json))
    : JSON.parse(JSON.stringify(mode === 'venue_terms' ? DEFAULT_VENUE_SIGNERS : DEFAULT_SIGNERS));
  state.attachmentsDraft = Array.isArray(deck.attachments_json) ? JSON.parse(JSON.stringify(deck.attachments_json)) : [];
  state.venueSignDraft = deck.venue_sign_json && typeof deck.venue_sign_json === 'object'
    ? JSON.parse(JSON.stringify(deck.venue_sign_json))
    : {};
  state.venuePinDraft = mode === 'venue_terms' ? await loadVenuePin(deck.id) : '';
  state.itemFilter = 'all';

  renderDeckList();
  renderWorkspaceHeader();
  await Promise.all([loadItems(), loadAttendance()]);
  if (mode === 'venue_terms' && state.activeTab === 'attendance') {
    state.activeTab = 'items';
  }
  switchTab(state.activeTab);
}

function syncAdminTabLabels(mode) {
  const isVenue = mode === 'venue_terms';
  const map = {
    info: 'Info & Kontrol',
    slides: isVenue ? 'Slide T&C' : 'Slide Materi',
    items: isVenue ? 'Klausul & Respon' : 'Q&A & Keputusan',
    attendance: 'Daftar Hadir',
    docs: isVenue ? 'TTD 2 Pihak & File' : 'TTD & Lampiran',
  };
  document.querySelectorAll('#admin-tabs .tab-btn').forEach((b) => {
    const t = b.dataset.tab;
    if (map[t]) b.textContent = map[t];
    if (t === 'attendance') b.classList.toggle('hidden', isVenue);
  });
}

function renderWorkspaceHeader() {
  const d = state.activeDeck;
  if (!d) {
    $('no-deck').classList.remove('hidden');
    $('deck-editor').classList.add('hidden');
    return;
  }
  const mode = detectDeckMode(d);
  const isVenue = mode === 'venue_terms';
  syncAdminTabLabels(mode);

  $('no-deck').classList.add('hidden');
  $('deck-editor').classList.remove('hidden');
  $('ws-title').textContent = state.isCreating ? 'Buat Deck Baru' : d.title;
  $('ws-meta').innerHTML = state.isCreating
    ? `<span class="badge">Belum disimpan</span>`
    : `${modeBadge(mode)}
       ${stageBadge(d.stage, mode)}
       <span class="badge">${d.is_published ? 'Dipublikasi' : 'Draft Privat'}</span>
       ${isVenue
         ? `<span class="badge">Portal Venue: ${d.venue_open ? 'Buka' : 'Tutup'}</span>
            ${d.venue_pin_required ? `<span class="badge badge-pending">PIN Aktif</span>` : ''}`
         : `<span class="badge">Absen: ${d.attendance_open ? 'Buka' : 'Tutup'}</span>
            <span class="badge">Q&A: ${d.qa_open ? 'Buka' : 'Tutup'}</span>`}
       ${d.locked_at ? `<span class="badge badge-tm_final">Terkunci: ${esc(fmtTimeShort(d.locked_at))}</span>` : ''}`;

  const disableLinks = state.isCreating || !d.slug;
  $('btn-qr').disabled = disableLinks;
  $('btn-qr').textContent = isVenue ? 'QR Venue' : 'QR Peserta';
  $('btn-present').disabled = !state.slidesDraft.length;
  $('btn-open-client').textContent = isVenue ? 'Portal Venue' : 'Halaman Peserta';
  $('btn-open-print').textContent = isVenue ? 'Cetak T&C (2 TTD)' : 'Berita Acara PDF';
  $('btn-open-client').classList.toggle('hidden', disableLinks);
  $('btn-open-print').classList.toggle('hidden', disableLinks);
  if (!disableLinks) {
    $('btn-open-client').href = clientUrlFor(d.slug);
    $('btn-open-print').href = printUrlFor(d.slug);
  }
}

function switchTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll('#admin-tabs .tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('hidden', p.id !== `tab-${tab}`));
  renderActiveTab();
}

function renderActiveTab() {
  if (!state.activeDeck) return;
  if (state.activeTab === 'info') renderTabInfo();
  if (state.activeTab === 'slides') renderTabSlides();
  if (state.activeTab === 'items') renderTabItems();
  if (state.activeTab === 'attendance') renderTabAttendance();
  if (state.activeTab === 'docs') renderTabDocs();
}

function renderTabInfo() {
  const d = state.activeDeck;
  const mode = detectDeckMode(d);
  const isVenue = mode === 'venue_terms';
  const el = $('tab-info');
  el.innerHTML = `
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">Pengaturan Deck &amp; Dokumen</h3>
      <div class="row">
        <button type="button" id="tpl-aud" class="btn-sm">Template Audiensi</button>
        <button type="button" id="tpl-tm" class="btn-sm">Template TM</button>
        <button type="button" id="tpl-venue" class="btn-sm btn-purple">Template Venue T&amp;C</button>
      </div>
    </div>
    <form id="deck-form">
      <div class="grid-3">
        <label class="field">Tipe Deck / Portal
          <select id="f-mode">
            <option value="audiensi" ${mode === 'audiensi' ? 'selected' : ''}>Audiensi</option>
            <option value="tm" ${mode === 'tm' ? 'selected' : ''}>Technical Meeting (TM)</option>
            <option value="venue_terms" ${mode === 'venue_terms' ? 'selected' : ''}>Venue Terms &amp; Conditions</option>
          </select>
        </label>
        <label class="field">Judul Deck *
          <input id="f-title" required value="${esc(d.title)}" placeholder="${isVenue ? 'Terms & Conditions Venue Narita 2027' : 'Technical Meeting Narita Cup 2027'}" />
        </label>
        <label class="field">Slug URL * (huruf kecil, tanpa spasi)
          <input id="f-slug" required value="${esc(d.slug)}" placeholder="${isVenue ? 'venue-narita-2027' : 'tm-n3lsc-2027'}" />
        </label>
      </div>
      <div class="grid-2">
        <label class="field">Nama Event
          <input id="f-event-name" value="${esc(d.event_name)}" placeholder="Narita 3 Lanes Swimming Cup 2027" />
        </label>
        <label class="field">${isVenue ? 'Pihak Venue / PIC Tujuan' : 'Instansi / Peserta Tujuan'}
          <input id="f-instansi" value="${esc(d.instansi_tujuan)}" placeholder="${isVenue ? 'Manajemen Hotel Narita / Kak Rani' : 'Pelatih, Official Klub & Venue'}" />
        </label>
        <label class="field">Tahap / Stage
          <select id="f-stage">
            <option value="audiensi" ${d.stage === 'audiensi' ? 'selected' : ''}>Audiensi / Draft Awal</option>
            <option value="tm_draft" ${d.stage === 'tm_draft' ? 'selected' : ''}>Draft</option>
            <option value="tm_live" ${d.stage === 'tm_live' ? 'selected' : ''}>Live / Aktif</option>
            <option value="tm_final" ${d.stage === 'tm_final' ? 'selected' : ''}>Final (Terkunci)</option>
          </select>
        </label>
        <label class="field">Tanggal &amp; Jam (WIB)
          <input type="datetime-local" id="f-meeting-at" value="${esc(fmtDateInput(d.meeting_at))}" />
        </label>
        <label class="field">Venue / Lokasi
          <input id="f-venue" value="${esc(d.venue)}" placeholder="Narita Hotel Surabaya" />
        </label>
        <label class="field">Nomor Dokumen / Berita Acara
          <input id="f-nomor-ba" value="${esc(d.no_berita_acara)}" placeholder="${isVenue ? 'TNC-VENUE/F1SWIM/001/I/2027' : 'BA-TM/F1SWIM/001/I/2027'}" />
        </label>
      </div>
      <label class="field">Ringkasan Pertemuan / Ketentuan Umum
        <textarea id="f-ringkasan" placeholder="Pokok pembahasan utama dan ruang lingkup kesepakatan...">${esc(d.ringkasan)}</textarea>
      </label>

      <div id="flags-meeting" class="grid-3 card-soft ${isVenue ? 'hidden' : ''}" style="margin-bottom:12px;">
        <label class="check-row"><input type="checkbox" id="f-published" ${d.is_published ? 'checked' : ''} /> Publikasikan Halaman</label>
        <label class="check-row"><input type="checkbox" id="f-att-open" ${d.attendance_open ? 'checked' : ''} /> Buka Absen QR</label>
        <label class="check-row"><input type="checkbox" id="f-qa-open" ${d.qa_open ? 'checked' : ''} /> Buka Tanya Panitia (Q&amp;A)</label>
      </div>

      <div id="flags-venue" class="card-soft ${isVenue ? '' : 'hidden'}" style="margin-bottom:12px;border-color:rgba(168,85,247,.45);">
        <div class="grid-3" style="align-items:end;">
          <label class="check-row"><input type="checkbox" id="f-published-v" ${d.is_published ? 'checked' : ''} /> Publikasikan Portal Venue</label>
          <label class="check-row"><input type="checkbox" id="f-venue-open" ${d.venue_open ? 'checked' : ''} /> Buka Respon &amp; TTD Venue</label>
          <label class="field" style="margin:0;">PIN Akses Venue (opsional, kosong = bebas)
            <input id="f-venue-pin" value="${esc(state.venuePinDraft)}" placeholder="Misal: 2027 atau NRT88" autocomplete="off" />
          </label>
        </div>
        <div class="small muted" style="margin-top:6px;">Jika PIN diisi, pihak venue wajib memasukkannya saat mengirim respon biaya atau tanda tangan. PIN disimpan privat dan tidak tampil di query publik.</div>
      </div>

      <div class="row between">
        <div class="row">
          <button type="submit" class="btn-primary">Simpan Deck</button>
          ${!state.isCreating ? `<button type="button" id="btn-toggle-lock" class="btn-warn">${d.locked_at ? 'Buka Kunci Final' : 'Kunci Final'}</button>` : ''}
        </div>
        ${!state.isCreating ? `<button type="button" id="btn-delete-deck" class="btn-danger">Hapus Deck</button>` : ''}
      </div>
    </form>
  `;

  const syncModeUI = () => {
    const v = $('f-mode').value === 'venue_terms';
    $('flags-meeting').classList.toggle('hidden', v);
    $('flags-venue').classList.toggle('hidden', !v);
    if (v) $('f-published-v').checked = $('f-published').checked;
    else $('f-published').checked = $('f-published-v').checked;
  };
  $('f-mode').addEventListener('change', syncModeUI);

  if (state.isCreating) {
    $('f-title').addEventListener('input', () => {
      if (!$('f-slug').dataset.manual) $('f-slug').value = slugify($('f-title').value);
    });
    $('f-slug').addEventListener('input', () => { $('f-slug').dataset.manual = '1'; });
  }

  $('tpl-aud').addEventListener('click', () => {
    state.slidesDraft = JSON.parse(JSON.stringify(TEMPLATE_AUDIENSI));
    $('f-mode').value = 'audiensi';
    $('f-stage').value = 'audiensi';
    syncModeUI();
    toast('Template Audiensi dimuat ke draft slide. Klik Simpan Deck.');
    renderWorkspaceHeader();
  });

  $('tpl-tm').addEventListener('click', () => {
    state.slidesDraft = JSON.parse(JSON.stringify(TEMPLATE_TM));
    $('f-mode').value = 'tm';
    $('f-stage').value = 'tm_draft';
    syncModeUI();
    toast('Template TM dimuat ke draft slide. Klik Simpan Deck.');
    renderWorkspaceHeader();
  });

  $('tpl-venue').addEventListener('click', () => {
    state.slidesDraft = JSON.parse(JSON.stringify(TEMPLATE_VENUE));
    $('f-mode').value = 'venue_terms';
    $('f-stage').value = 'tm_live';
    $('f-venue-open').checked = true;
    $('f-published-v').checked = true;
    if (state.signersDraft.length === 3 && state.signersDraft.every((s) => !s.name)) {
      state.signersDraft = JSON.parse(JSON.stringify(DEFAULT_VENUE_SIGNERS));
    }
    syncModeUI();
    toast('Template Venue Terms & Conditions dimuat! Klik Simpan Deck.');
    renderWorkspaceHeader();
  });

  $('deck-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const deckMode = $('f-mode').value;
    const isVenueForm = deckMode === 'venue_terms';
    const stage = $('f-stage').value;
    const isFinal = stage === 'tm_final';
    const pinVal = isVenueForm ? $('f-venue-pin').value.trim() : '';
    const isPublished = isVenueForm ? $('f-published-v').checked : $('f-published').checked;

    const payload = {
      title: $('f-title').value.trim(),
      slug: slugify($('f-slug').value.trim()),
      deck_mode: deckMode,
      event_name: $('f-event-name').value.trim(),
      instansi_tujuan: $('f-instansi').value.trim(),
      stage,
      meeting_at: toIsoWib($('f-meeting-at').value),
      venue: $('f-venue').value.trim(),
      no_berita_acara: $('f-nomor-ba').value.trim(),
      ringkasan: $('f-ringkasan').value.trim(),
      is_published: isPublished,
      attendance_open: (!isVenueForm && !isFinal) ? $('f-att-open').checked : false,
      qa_open: (!isVenueForm && !isFinal) ? $('f-qa-open').checked : false,
      venue_open: (isVenueForm && !isFinal) ? $('f-venue-open').checked : false,
      venue_pin_required: isVenueForm ? Boolean(pinVal) : false,
      locked_at: isFinal ? (d.locked_at || new Date().toISOString()) : null,
      slides_json: state.slidesDraft,
      signers_json: state.signersDraft,
      attachments_json: state.attachmentsDraft,
      venue_sign_json: state.venueSignDraft,
    };
    if (!payload.title || !payload.slug) return toast('Judul dan slug wajib diisi', true);

    let deckId = d.id;
    if (state.isCreating) {
      const { data, error } = await supabase.from('event_audiensi_decks').insert(payload).select().single();
      if (error) return toast(`Gagal membuat deck: ${error.message}`, true);
      deckId = data.id;
    } else {
      const { error } = await supabase.from('event_audiensi_decks').update(payload).eq('id', d.id);
      if (error) return toast(`Gagal menyimpan: ${error.message}`, true);
    }

    if (isVenueForm && deckId) {
      if (pinVal) {
        const { error: pinErr } = await supabase
          .from('event_audiensi_venue_secrets')
          .upsert({ deck_id: deckId, pin_code: pinVal, updated_at: new Date().toISOString() });
        if (pinErr) toast(`Deck tersimpan, tapi gagal simpan PIN: ${pinErr.message}`, true);
      } else {
        await supabase.from('event_audiensi_venue_secrets').delete().eq('deck_id', deckId);
      }
      state.venuePinDraft = pinVal;
    }

    toast(state.isCreating ? 'Deck baru berhasil dibuat' : 'Perubahan deck tersimpan');
    await loadDecks(payload.slug);
  });

  const lockBtn = $('btn-toggle-lock');
  if (lockBtn) {
    lockBtn.addEventListener('click', async () => {
      const willLock = !d.locked_at;
      const msg = willLock
        ? 'Kunci dokumen menjadi Final? Semua form publik (Absen/Q&A/Portal Venue) akan otomatis ditutup.'
        : 'Buka kunci dokumen kembali ke status Live / Aktif?';
      if (!confirm(msg)) return;
      const patch = willLock
        ? { stage: 'tm_final', locked_at: new Date().toISOString(), attendance_open: false, qa_open: false, venue_open: false }
        : { stage: 'tm_live', locked_at: null };
      const { error } = await supabase.from('event_audiensi_decks').update(patch).eq('id', d.id);
      if (error) return toast(`Gagal mengubah kunci: ${error.message}`, true);
      toast(willLock ? 'Dokumen dikunci sebagai Final' : 'Kunci dokumen dibuka');
      await loadDecks(d.slug);
    });
  }

  const delBtn = $('btn-delete-deck');
  if (delBtn) {
    delBtn.addEventListener('click', async () => {
      if (!confirm(`Hapus permanen deck "${d.title}" beserta seluruh item dan absensi?`)) return;
      const { error } = await supabase.from('event_audiensi_decks').delete().eq('id', d.id);
      if (error) return toast(`Gagal menghapus: ${error.message}`, true);
      toast('Deck dihapus');
      state.activeDeck = null;
      await loadDecks();
    });
  }
}

async function uploadToBucket(file, folderSlug) {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const path = `${folderSlug || 'umum'}/${Date.now()}-${safeName}`;
  const { error } = await supabase.storage.from(STORAGE_BUCKET).upload(path, file, { cacheControl: '3600', upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

function renderTabSlides() {
  const isVenue = detectDeckMode(state.activeDeck) === 'venue_terms';
  const el = $('tab-slides');
  el.innerHTML = `
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">${isVenue ? 'Slide Terms & Conditions' : 'Slide Materi'} (${state.slidesDraft.length})</h3>
      <div class="row">
        <button type="button" id="btn-add-slide" class="btn-sm">+ Tambah Slide</button>
        <button type="button" id="btn-save-slides" class="btn-primary btn-sm">Simpan Semua Slide</button>
      </div>
    </div>
    ${!state.slidesDraft.length ? `<div class="empty">Belum ada slide. Klik <strong>+ Tambah Slide</strong>.</div>` : ''}
    <div id="slides-list">
      ${state.slidesDraft.map((s, idx) => `
        <div class="card-soft" style="margin-bottom:12px;" data-idx="${idx}">
          <div class="row between" style="margin-bottom:8px;">
            <strong>Slide ${idx + 1}</strong>
            <div class="row">
              <button type="button" class="btn-sm sl-up" ${idx === 0 ? 'disabled' : ''}>Naik</button>
              <button type="button" class="btn-sm sl-down" ${idx === state.slidesDraft.length - 1 ? 'disabled' : ''}>Turun</button>
              <button type="button" class="btn-sm btn-danger sl-del">Hapus</button>
            </div>
          </div>
          <div class="grid-2">
            <label class="field">Judul Slide
              <input class="sl-title" value="${esc(s.title)}" />
            </label>
            <label class="field">Kategori
              <input class="sl-cat" value="${esc(s.category)}" placeholder="${isVenue ? 'Jadwal / Biaya / Legal' : 'Pembuka / Teknis / Operasional'}" />
            </label>
          </div>
          <label class="field">Poin-poin (1 baris = 1 poin)
            <textarea class="sl-bullets">${esc((Array.isArray(s.bullets) ? s.bullets : []).join('\n'))}</textarea>
          </label>
          <div class="grid-2">
            <label class="field">URL Gambar Slide
              <input class="sl-img-url" value="${esc(s.image_url)}" placeholder="https://... atau upload di kanan" />
            </label>
            <label class="field">Caption Gambar
              <input class="sl-caption" value="${esc(s.caption)}" />
            </label>
          </div>
          <div class="row">
            <label class="btn btn-sm" style="cursor:pointer;">
              Upload Gambar
              <input type="file" accept="image/*" class="sl-upload hidden" />
            </label>
            ${safeUrl(s.image_url) ? `<a class="small" href="${esc(safeUrl(s.image_url))}" target="_blank" rel="noopener">Lihat Gambar</a>` : ''}
          </div>
        </div>
      `).join('')}
    </div>
  `;

  const syncSlidesFromDom = () => {
    el.querySelectorAll('[data-idx]').forEach((card) => {
      const i = Number(card.dataset.idx);
      const cur = state.slidesDraft[i];
      if (!cur) return;
      cur.title = card.querySelector('.sl-title').value.trim();
      cur.category = card.querySelector('.sl-cat').value.trim();
      cur.bullets = card.querySelector('.sl-bullets').value.split('\n').map((x) => x.trim()).filter(Boolean);
      cur.image_url = card.querySelector('.sl-img-url').value.trim();
      cur.caption = card.querySelector('.sl-caption').value.trim();
    });
  };

  $('btn-add-slide').addEventListener('click', () => {
    syncSlidesFromDom();
    state.slidesDraft.push({ id: `s-${Date.now()}`, title: 'Slide Baru', category: isVenue ? 'Terms' : 'Materi', bullets: [''], image_url: '', caption: '' });
    renderTabSlides();
    renderWorkspaceHeader();
  });

  $('btn-save-slides').addEventListener('click', async () => {
    syncSlidesFromDom();
    if (state.isCreating || !state.activeDeck?.id) {
      return toast('Simpan deck di tab Info & Kontrol terlebih dahulu', true);
    }
    const { error } = await supabase
      .from('event_audiensi_decks')
      .update({ slides_json: state.slidesDraft })
      .eq('id', state.activeDeck.id);
    if (error) return toast(`Gagal simpan slide: ${error.message}`, true);
    state.activeDeck.slides_json = JSON.parse(JSON.stringify(state.slidesDraft));
    toast('Semua slide tersimpan');
    renderWorkspaceHeader();
  });

  el.querySelectorAll('[data-idx]').forEach((card) => {
    const idx = Number(card.dataset.idx);
    card.querySelector('.sl-up').addEventListener('click', () => {
      syncSlidesFromDom();
      [state.slidesDraft[idx - 1], state.slidesDraft[idx]] = [state.slidesDraft[idx], state.slidesDraft[idx - 1]];
      renderTabSlides();
    });
    card.querySelector('.sl-down').addEventListener('click', () => {
      syncSlidesFromDom();
      [state.slidesDraft[idx + 1], state.slidesDraft[idx]] = [state.slidesDraft[idx], state.slidesDraft[idx + 1]];
      renderTabSlides();
    });
    card.querySelector('.sl-del').addEventListener('click', () => {
      syncSlidesFromDom();
      state.slidesDraft.splice(idx, 1);
      renderTabSlides();
      renderWorkspaceHeader();
    });
    card.querySelector('.sl-upload').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        toast('Mengunggah gambar...');
        const url = await uploadToBucket(file, state.activeDeck?.slug || 'slide');
        syncSlidesFromDom();
        state.slidesDraft[idx].image_url = url;
        renderTabSlides();
        toast('Gambar terunggah — klik Simpan Semua Slide');
      } catch (err) {
        toast(`Upload gagal: ${err.message}`, true);
      }
    });
  });
}

async function loadItems() {
  if (!state.activeDeck?.id) { state.items = []; return; }
  const { data, error } = await supabase
    .from('event_audiensi_items')
    .select('*')
    .eq('deck_id', state.activeDeck.id)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) return toast(`Gagal memuat item: ${error.message}`, true);
  state.items = data || [];
}

function renderTabItems() {
  const el = $('tab-items');
  if (state.isCreating || !state.activeDeck?.id) {
    el.innerHTML = `<div class="empty">Simpan deck dulu di tab <strong>Info &amp; Kontrol</strong> sebelum menambah item.</div>`;
    return;
  }
  const isVenue = detectDeckMode(state.activeDeck) === 'venue_terms';
  const filtered = state.itemFilter === 'all'
    ? state.items
    : state.items.filter((x) => x.item_type === state.itemFilter);
  const vSum = isVenue ? computeVenueTotals(state.items) : null;

  el.innerHTML = `
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">${isVenue ? 'Klausul, Request & Respon Venue' : 'Q&A, Keputusan Final & Tindak Lanjut'} (${state.items.length})</h3>
      <button type="button" id="btn-refresh-items" class="btn-sm">Refresh</button>
    </div>

    ${isVenue && vSum.total ? `
      <div class="kpi-strip" style="margin-bottom:12px;">
        <div class="kpi-card"><div class="kpi-lbl">Setuju</div><div class="kpi-val" style="color:#6ee7b7;">${vSum.agreed}</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Ubah Biaya</div><div class="kpi-val" style="color:#fcd34d;">${vSum.revised}</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Jawaban Lain</div><div class="kpi-val" style="color:#d8b4fe;">${vSum.other}</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Menunggu</div><div class="kpi-val" style="color:#94a3b8;">${vSum.waiting}</div></div>
        ${vSum.hasNominal ? `<div class="kpi-card"><div class="kpi-lbl">Est. Akhir</div><div class="kpi-val" style="color:#38bdf8;font-size:.95rem;">${esc(formatRupiah(vSum.totalAkhir))}</div></div>` : ''}
      </div>
    ` : ''}

    <form id="item-form" class="card-soft" style="margin-bottom:14px;">
      <input type="hidden" id="it-id" value="" />
      <strong id="it-form-heading">${isVenue ? 'Tambah Klausul / Request Venue' : 'Tambah Item Baru'}</strong>
      <div class="grid-3" style="margin-top:8px;">
        <label class="field">Tipe
          <select id="it-type">
            ${isVenue ? `
              <option value="venue_term">Klausul / Request Venue (Bisa Direspon)</option>
              <option value="action_item">Tindak Lanjut (Action Item)</option>
              <option value="decision">Keputusan Final</option>
              <option value="qa">Tanya Jawab (Q&amp;A)</option>
            ` : `
              <option value="decision">Keputusan Final (Semula → Menjadi)</option>
              <option value="action_item">Tindak Lanjut (Action Item)</option>
              <option value="qa">Tanya Jawab (Q&amp;A)</option>
              <option value="venue_term">Klausul / Request Venue</option>
            `}
          </select>
        </label>
        <label class="field">Kategori
          <input id="it-kategori" value="${isVenue ? 'Biaya' : 'Umum'}" placeholder="${isVenue ? 'Biaya / Kolam / F&B / Izin' : 'Jadwal / Start / Venue / Sertifikat'}" />
        </label>
        <label class="field">Status
          <select id="it-status">
            <option value="${isVenue ? 'pending' : 'disepakati'}">${isVenue ? 'Menunggu Respon' : 'Disepakati'}</option>
            <option value="disepakati">Disepakati</option>
            <option value="revisi_biaya">Ubah Biaya</option>
            <option value="catatan_lain">Jawaban Lain</option>
            <option value="tindak_lanjut">Tindak Lanjut</option>
            <option value="selesai">Selesai</option>
            <option value="dijawab">Dijawab</option>
            <option value="pending">Menunggu</option>
            <option value="ditolak">Ditolak</option>
          </select>
        </label>
      </div>
      <div class="grid-3">
        <label class="field">Judul Klausul / Request
          <input id="it-judul" placeholder="${isVenue ? 'Garansi Minimum Lunch Box Resto' : 'Jam Pembukaan Pemanasan'}" />
        </label>
        <label class="field">Nominal Usulan Panitia (Rp, opsional)
          <input id="it-nominal" inputmode="numeric" placeholder="Contoh: 3000000" />
        </label>
        <label class="field">PIC / Penanggung Jawab
          <input id="it-pic" placeholder="${isVenue ? 'Panitia / Manajemen Venue' : 'Referee / Tim Lintasan'}" />
        </label>
      </div>
      <div id="it-qa-meta" class="grid-2 ${isVenue ? 'hidden' : ''}">
        <label class="field">Nama Penanya (khusus Q&amp;A)
          <input id="it-penanya-nama" />
        </label>
        <label class="field">Klub / Instansi Penanya
          <input id="it-penanya-klub" />
        </label>
      </div>
      <label class="field">${isVenue ? 'Pertanyaan / Permintaan ke Pihak Venue' : 'Pertanyaan (khusus Q&A / Request Venue)'}
        <textarea id="it-pertanyaan" style="min-height:60px;" placeholder="${isVenue ? 'Apakah pihak venue menyetujui skema DP dan minimum order resto ini?' : ''}"></textarea>
      </label>
      <div class="grid-2">
        <label class="field">${isVenue ? 'Ketentuan / Usulan Awal Panitia' : 'Isi Semula (Aturan Awal)'}
          <textarea id="it-semula" placeholder="${isVenue ? 'DP Rp 10.000.000 untuk mengunci tanggal & garansi lunch Rp 3.000.000.' : ''}"></textarea>
        </label>
        <label class="field">${isVenue ? 'Catatan Akhir / Kesepakatan Panitia' : 'Isi Menjadi / Jawaban Resmi'}
          <textarea id="it-menjadi"></textarea>
        </label>
      </div>
      <div class="row between">
        <div class="row">
          <label class="field" style="width:90px;margin:0;">Urutan
            <input type="number" id="it-order" value="10" />
          </label>
          <label class="check-row"><input type="checkbox" id="it-public" checked /> Tampil Publik</label>
          <label class="check-row"><input type="checkbox" id="it-highlight" /> Sorotan</label>
        </div>
        <div class="row">
          <button type="button" id="it-reset" class="btn-sm hidden">Batal Edit</button>
          <button type="submit" class="btn-primary btn-sm">Simpan Item</button>
        </div>
      </div>
    </form>

    <div class="tabs" id="item-filters">
      <button type="button" class="tab-btn ${state.itemFilter === 'all' ? 'active' : ''}" data-f="all">Semua</button>
      ${isVenue ? `<button type="button" class="tab-btn ${state.itemFilter === 'venue_term' ? 'active' : ''}" data-f="venue_term">Klausul Venue</button>` : ''}
      <button type="button" class="tab-btn ${state.itemFilter === 'qa' ? 'active' : ''}" data-f="qa">Q&amp;A</button>
      <button type="button" class="tab-btn ${state.itemFilter === 'decision' ? 'active' : ''}" data-f="decision">Keputusan</button>
      <button type="button" class="tab-btn ${state.itemFilter === 'action_item' ? 'active' : ''}" data-f="action_item">Tindak Lanjut</button>
    </div>

    ${!filtered.length ? `<div class="empty">Belum ada item di filter ini.</div>` : filtered.map((it) => `
      <div class="card-soft" style="margin-bottom:10px;">
        <div class="row between">
          <div class="row" style="gap:6px;">
            <span class="badge ${it.item_type === 'venue_term' ? 'badge-venue' : ''}">${esc(it.item_type === 'venue_term' ? 'Klausul Venue' : it.item_type === 'qa' ? 'Q&A' : it.item_type === 'decision' ? 'Keputusan' : 'Tindak Lanjut')}</span>
            <span class="badge">${esc(it.kategori)}</span>
            ${statusBadge(it.status)}
            ${it.nominal_awal !== null && it.nominal_awal !== undefined ? `<span class="money-pill">Usulan: ${esc(formatRupiah(it.nominal_awal))}</span>` : ''}
            ${!it.is_public ? `<span class="badge">Privat</span>` : ''}
            ${it.is_highlighted ? `<span class="badge badge-tm_final">Sorotan</span>` : ''}
          </div>
          <div class="row">
            ${it.item_type === 'venue_term' && it.venue_response_type === 'ubah_biaya' && it.status !== 'disepakati'
              ? `<button type="button" class="btn-sm btn-ok it-accept-venue" data-id="${esc(it.id)}">Terima Counter</button>` : ''}
            ${it.item_type === 'qa' ? `<button type="button" class="btn-sm btn-ok it-to-dec" data-id="${esc(it.id)}">Jadikan Keputusan</button>` : ''}
            <button type="button" class="btn-sm it-edit" data-id="${esc(it.id)}">Edit</button>
            <button type="button" class="btn-sm btn-danger it-del" data-id="${esc(it.id)}">Hapus</button>
          </div>
        </div>
        ${it.judul ? `<div style="font-weight:700;margin-top:6px;">${esc(it.judul)}</div>` : ''}
        ${it.pertanyaan ? `<div style="margin-top:6px;">${it.item_type === 'qa' ? `<strong>${esc(it.penanya_nama || 'Peserta')}</strong> (${esc(it.penanya_klub || '-')}): ` : `<span class="muted small">Request/Tanya: </span>`}${esc(it.pertanyaan)}</div>` : ''}
        ${(it.isi_semula || it.isi_menjadi) ? `
          <div class="compare">
            ${it.isi_semula ? `<div class="box-before"><div class="box-label">${it.item_type === 'venue_term' ? 'Usulan Awal Panitia' : 'Semula'}</div>${esc(it.isi_semula)}</div>` : ''}
            ${it.isi_menjadi ? `<div class="box-after"><div class="box-label">${it.item_type === 'qa' ? 'Jawaban' : it.item_type === 'action_item' ? 'Rencana / Tindak Lanjut' : it.item_type === 'venue_term' ? 'Catatan Final Panitia' : 'Menjadi'}</div>${esc(it.isi_menjadi)}</div>` : ''}
          </div>
        ` : ''}
        ${it.venue_response_type ? `
          <div class="venue-resp-box ${esc(it.venue_response_type)}">
            <div class="row between">
              <strong>Respon Venue: ${esc(it.venue_response_type === 'setuju' ? 'SETUJU' : it.venue_response_type === 'ubah_biaya' ? 'UBAH BIAYA / COUNTER' : 'JAWABAN LAIN')}</strong>
              <span class="small muted">${esc(it.venue_responded_by || '-')} · ${esc(fmtTimeShort(it.venue_responded_at))}</span>
            </div>
            ${it.venue_proposed_nominal !== null && it.venue_proposed_nominal !== undefined
              ? `<div style="margin-top:4px;font-weight:800;">Nominal Venue: ${esc(formatRupiah(it.venue_proposed_nominal))}</div>` : ''}
            ${it.venue_response_note ? `<div style="margin-top:4px;">${esc(it.venue_response_note)}</div>` : ''}
          </div>
        ` : ''}
        <div class="small muted" style="margin-top:6px;">PIC: ${esc(it.pic || '-')} · Urutan: ${it.sort_order} · ${esc(fmtTimeShort(it.created_at))}</div>
      </div>
    `).join('')}
  `;

  $('btn-refresh-items').addEventListener('click', async () => { await loadItems(); renderTabItems(); toast('Data diperbarui'); });

  const fillForm = (it, asDecision = false) => {
    $('it-id').value = asDecision ? '' : (it?.id || '');
    $('it-form-heading').textContent = asDecision ? 'Buat Keputusan dari Q&A' : (it ? 'Edit Item' : (isVenue ? 'Tambah Klausul / Request Venue' : 'Tambah Item Baru'));
    $('it-type').value = asDecision ? 'decision' : (it?.item_type || (isVenue ? 'venue_term' : 'decision'));
    $('it-kategori').value = it?.kategori || (isVenue ? 'Biaya' : 'Umum');
    $('it-status').value = asDecision ? 'disepakati' : (it?.status || (isVenue ? 'pending' : 'disepakati'));
    $('it-judul').value = asDecision ? (it.pertanyaan || '').slice(0, 70) : (it?.judul || '');
    $('it-nominal').value = it?.nominal_awal ?? '';
    $('it-pic').value = it?.pic || '';
    $('it-penanya-nama').value = asDecision ? '' : (it?.penanya_nama || '');
    $('it-penanya-klub').value = asDecision ? '' : (it?.penanya_klub || '');
    $('it-pertanyaan').value = asDecision ? '' : (it?.pertanyaan || '');
    $('it-semula').value = asDecision ? `Pertanyaan: ${it.pertanyaan || ''}` : (it?.isi_semula || '');
    $('it-menjadi').value = it?.isi_menjadi || '';
    $('it-order').value = it?.sort_order ?? 10;
    $('it-public').checked = it ? Boolean(it.is_public) : true;
    $('it-highlight').checked = asDecision ? true : Boolean(it?.is_highlighted);
    $('it-reset').classList.toggle('hidden', !it);
    $('item-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  $('it-reset').addEventListener('click', () => fillForm(null));

  $('item-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = $('it-id').value;
    const payload = {
      deck_id: state.activeDeck.id,
      item_type: $('it-type').value,
      kategori: $('it-kategori').value.trim() || 'Umum',
      status: $('it-status').value,
      judul: $('it-judul').value.trim(),
      nominal_awal: parseRupiah($('it-nominal').value),
      pic: $('it-pic').value.trim(),
      penanya_nama: $('it-penanya-nama').value.trim(),
      penanya_klub: $('it-penanya-klub').value.trim(),
      pertanyaan: $('it-pertanyaan').value.trim(),
      isi_semula: $('it-semula').value.trim(),
      isi_menjadi: $('it-menjadi').value.trim(),
      sort_order: Number($('it-order').value) || 0,
      is_public: $('it-public').checked,
      is_highlighted: $('it-highlight').checked,
    };
    const res = id
      ? await supabase.from('event_audiensi_items').update(payload).eq('id', id)
      : await supabase.from('event_audiensi_items').insert(payload);
    if (res.error) return toast(`Gagal simpan item: ${res.error.message}`, true);
    toast(id ? 'Item diperbarui' : 'Item ditambahkan');
    await loadItems();
    renderTabItems();
  });

  $('item-filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]');
    if (!b) return;
    state.itemFilter = b.dataset.f;
    renderTabItems();
  });

  el.querySelectorAll('.it-edit').forEach((b) => {
    b.addEventListener('click', () => {
      const it = state.items.find((x) => x.id === b.dataset.id);
      if (it) fillForm(it, false);
    });
  });

  el.querySelectorAll('.it-accept-venue').forEach((b) => {
    b.addEventListener('click', async () => {
      const it = state.items.find((x) => x.id === b.dataset.id);
      if (!it) return;
      const { error } = await supabase
        .from('event_audiensi_items')
        .update({
          status: 'disepakati',
          isi_menjadi: it.isi_menjadi || `Menyetujui counter venue sebesar ${formatRupiah(it.venue_proposed_nominal)}.`,
        })
        .eq('id', it.id);
      if (error) return toast(`Gagal menyetujui: ${error.message}`, true);
      toast('Counter biaya venue disetujui!');
      await loadItems();
      renderTabItems();
    });
  });

  el.querySelectorAll('.it-to-dec').forEach((b) => {
    b.addEventListener('click', () => {
      const it = state.items.find((x) => x.id === b.dataset.id);
      if (it) fillForm(it, true);
    });
  });

  el.querySelectorAll('.it-del').forEach((b) => {
    b.addEventListener('click', async () => {
      if (!confirm('Hapus item ini?')) return;
      const { error } = await supabase.from('event_audiensi_items').delete().eq('id', b.dataset.id);
      if (error) return toast(`Gagal hapus: ${error.message}`, true);
      toast('Item dihapus');
      await loadItems();
      renderTabItems();
    });
  });
}

async function loadAttendance() {
  if (!state.activeDeck?.id) { state.attendance = []; return; }
  const { data, error } = await supabase
    .from('event_audiensi_attendance')
    .select('*')
    .eq('deck_id', state.activeDeck.id)
    .order('checkin_at', { ascending: false });
  if (error) return toast(`Gagal memuat daftar hadir: ${error.message}`, true);
  state.attendance = data || [];
}

function csvSafe(val) {
  let s = String(val ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

function exportAttendanceCsv() {
  const rows = [
    ['Waktu Check-in', 'Fase', 'Nama', 'Klub/Instansi', 'Jabatan', 'No WA'],
    ...state.attendance.map((a) => [fmtDateTime(a.checkin_at), a.phase, a.nama, a.klub_instansi, a.jabatan, a.no_wa]),
  ];
  const csv = '\uFEFF' + rows.map((r) => r.map(csvSafe).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `absensi-${state.activeDeck?.slug || 'event'}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function renderTabAttendance() {
  const el = $('tab-attendance');
  if (state.isCreating || !state.activeDeck?.id) {
    el.innerHTML = `<div class="empty">Simpan deck dulu untuk melihat daftar hadir.</div>`;
    return;
  }
  const q = state.attSearch.toLowerCase();
  const list = state.attendance.filter((a) =>
    !q || `${a.nama} ${a.klub_instansi} ${a.jabatan} ${a.no_wa}`.toLowerCase().includes(q)
  );
  el.innerHTML = `
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">Daftar Hadir (${state.attendance.length})</h3>
      <div class="row">
        <button type="button" id="btn-refresh-att" class="btn-sm">Refresh</button>
        <button type="button" id="btn-export-att" class="btn-ok btn-sm" ${!state.attendance.length ? 'disabled' : ''}>Export CSV</button>
      </div>
    </div>
    <input id="att-search" placeholder="Cari nama, klub/instansi, jabatan, atau WA..." value="${esc(state.attSearch)}" style="margin-bottom:12px;" />
    <div class="table-wrap">
      ${!list.length ? `<div class="empty">Belum ada peserta yang absen.</div>` : `
        <table class="data">
          <thead><tr><th>Waktu</th><th>Nama</th><th>Klub / Instansi</th><th>Jabatan</th><th>No WA (Admin)</th><th></th></tr></thead>
          <tbody>
            ${list.map((a) => `
              <tr>
                <td class="small muted">${esc(fmtTimeShort(a.checkin_at))}</td>
                <td><strong>${esc(a.nama)}</strong></td>
                <td>${esc(a.klub_instansi)}</td>
                <td>${esc(a.jabatan)}</td>
                <td class="small">${esc(a.no_wa || '-')}</td>
                <td><button type="button" class="btn-sm btn-danger att-del" data-id="${esc(a.id)}">Hapus</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `}
    </div>
  `;
  $('btn-refresh-att').addEventListener('click', async () => { await loadAttendance(); renderTabAttendance(); toast('Daftar hadir diperbarui'); });
  $('btn-export-att').addEventListener('click', exportAttendanceCsv);
  $('att-search').addEventListener('input', (e) => {
    state.attSearch = e.target.value;
    const pos = e.target.selectionStart;
    renderTabAttendance();
    const inp = $('att-search');
    inp.focus();
    inp.setSelectionRange(pos, pos);
  });
  el.querySelectorAll('.att-del').forEach((b) => {
    b.addEventListener('click', async () => {
      if (!confirm('Hapus data hadir ini?')) return;
      const { error } = await supabase.from('event_audiensi_attendance').delete().eq('id', b.dataset.id);
      if (error) return toast(`Gagal hapus: ${error.message}`, true);
      await loadAttendance();
      renderTabAttendance();
    });
  });
}

function renderTabDocs() {
  const el = $('tab-docs');
  if (state.isCreating || !state.activeDeck?.id) {
    el.innerHTML = `<div class="empty">Simpan deck dulu untuk mengelola penandatangan dan lampiran.</div>`;
    return;
  }
  const isVenue = detectDeckMode(state.activeDeck) === 'venue_terms';
  const vs = state.venueSignDraft || {};
  const panitiaSig = safeSigUrl(vs.panitia_sig_data);
  const venueSig = safeSigUrl(vs.venue_sig_data);

  el.innerHTML = `
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">${isVenue ? 'Penandatangan T&C Venue (2 Pihak)' : 'Penandatangan Berita Acara'}</h3>
      <button type="button" id="btn-add-signer" class="btn-sm">+ Penandatangan</button>
    </div>
    ${isVenue ? `<div class="small muted" style="margin-bottom:10px;">Pada mode <strong>Venue Terms</strong>, dokumen PDF selalu menampilkan 2 kolom sejajar: Pihak Pertama (index 1 / Panitia) dan Pihak Kedua (index 2 / Venue).</div>` : ''}
    <div id="signers-list">
      ${state.signersDraft.map((s, i) => `
        <div class="card-soft grid-2" style="margin-bottom:10px;" data-sidx="${i}">
          <label class="field">Jabatan / Peran<input class="sg-role" value="${esc(s.role)}" /></label>
          <label class="field">Nama Lengkap<input class="sg-name" value="${esc(s.name)}" /></label>
          <label class="field">Instansi / Klub<input class="sg-org" value="${esc(s.org)}" /></label>
          <div class="row" style="align-items:end;flex-wrap:nowrap;">
            <label class="field" style="flex:1;margin:0;">NIP / ID<input class="sg-nip" value="${esc(s.nip_id)}" /></label>
            <button type="button" class="btn-sm btn-danger sg-del" style="margin-bottom:2px;">Hapus</button>
          </div>
        </div>
      `).join('')}
    </div>

    ${isVenue ? `
      <div class="grid-2" style="margin:14px 0;">
        <div class="card-soft">
          <div class="row between" style="margin-bottom:6px;">
            <strong>TTD Digital Pihak I (Panitia)</strong>
            <button type="button" id="btn-clear-panitia-sig" class="btn-sm">Ulangi</button>
          </div>
          ${panitiaSig ? `<div class="small muted" style="margin-bottom:6px;">TTD tersimpan (${esc(fmtTimeShort(vs.panitia_signed_at))}):</div><img src="${esc(panitiaSig)}" class="sig-preview" alt="TTD Panitia" />` : ''}
          <div class="sig-pad-wrap" style="margin-top:8px;">
            <canvas id="panitia-sig-canvas" class="sig-pad"></canvas>
          </div>
          <div class="row between" style="margin-top:6px;">
            <span class="small muted">Coret pakai jari/stylus untuk mengganti TTD.</span>
            ${panitiaSig ? `<button type="button" id="btn-del-panitia-sig" class="btn-sm btn-danger">Hapus TTD</button>` : ''}
          </div>
        </div>

        <div class="card-soft">
          <div class="row between" style="margin-bottom:6px;">
            <strong>TTD Digital Pihak II (Venue)</strong>
            ${venueSig ? `<button type="button" id="btn-del-venue-sig" class="btn-sm btn-danger">Reset TTD Venue</button>` : ''}
          </div>
          ${venueSig
            ? `<img src="${esc(venueSig)}" class="sig-preview" alt="TTD Venue" />
               <div class="small" style="margin-top:6px;"><strong>${esc(vs.venue_signed_by || '-')}</strong> (${esc(vs.venue_signed_role || '-')})</div>
               <div class="small muted">${esc(vs.venue_signed_org || '')} · ${esc(fmtTimeShort(vs.venue_signed_at))}</div>
               ${vs.venue_signed_note ? `<div class="small" style="margin-top:4px;">Catatan: ${esc(vs.venue_signed_note)}</div>` : ''}`
            : `<div class="empty small">Belum ditandatangani oleh pihak venue lewat Portal Venue.</div>`}
        </div>
      </div>
    ` : ''}

    <hr style="border:none;border-top:1px solid var(--border);margin:18px 0;" />

    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">Lampiran Dokumen (PDF / Gambar)</h3>
      <label class="btn btn-sm" style="cursor:pointer;">Upload Lampiran<input type="file" id="att-file-upload" accept=".pdf,image/*" class="hidden" /></label>
    </div>
    <div class="row" style="margin-bottom:10px;">
      <input id="manual-att-name" placeholder="Nama lampiran" style="flex:1;min-width:160px;" />
      <input id="manual-att-url" placeholder="https://link-dokumen.pdf" style="flex:2;min-width:200px;" />
      <button type="button" id="btn-add-att-url" class="btn-sm">+ Tambah URL</button>
    </div>
    <div id="attachments-list" style="margin-bottom:14px;">
      ${!state.attachmentsDraft.length ? `<div class="empty small">Belum ada lampiran.</div>` : state.attachmentsDraft.map((a, i) => `
        <div class="card-soft row between" style="margin-bottom:8px;">
          <div>
            <strong>${esc(a.name)}</strong><br/>
            ${safeUrl(a.url) ? `<a class="small" href="${esc(safeUrl(a.url))}" target="_blank" rel="noopener">${esc(a.url)}</a>` : `<span class="small muted">URL tidak valid</span>`}
          </div>
          <button type="button" class="btn-sm btn-danger at-del" data-aidx="${i}">Hapus</button>
        </div>
      `).join('')}
    </div>
    <button type="button" id="btn-save-docs" class="btn-primary">Simpan TTD &amp; Lampiran</button>
  `;

  if (isVenue) {
    state.panitiaPad = setupSignaturePad($('panitia-sig-canvas'));
    $('btn-clear-panitia-sig')?.addEventListener('click', () => state.panitiaPad.clear());
    $('btn-del-panitia-sig')?.addEventListener('click', () => {
      delete state.venueSignDraft.panitia_sig_data;
      delete state.venueSignDraft.panitia_signed_at;
      toast('TTD Panitia dihapus dari draft — klik Simpan TTD & Lampiran');
      renderTabDocs();
    });
    $('btn-del-venue-sig')?.addEventListener('click', () => {
      if (!confirm('Reset tanda tangan pihak venue agar mereka bisa tanda tangan ulang?')) return;
      delete state.venueSignDraft.venue_sig_data;
      delete state.venueSignDraft.venue_signed_by;
      delete state.venueSignDraft.venue_signed_role;
      delete state.venueSignDraft.venue_signed_org;
      delete state.venueSignDraft.venue_signed_note;
      delete state.venueSignDraft.venue_signed_at;
      toast('TTD Venue direset — klik Simpan TTD & Lampiran');
      renderTabDocs();
    });
  } else {
    state.panitiaPad = null;
  }

  const syncSigners = () => {
    el.querySelectorAll('[data-sidx]').forEach((box) => {
      const i = Number(box.dataset.sidx);
      state.signersDraft[i] = {
        role: box.querySelector('.sg-role').value.trim(),
        name: box.querySelector('.sg-name').value.trim(),
        org: box.querySelector('.sg-org').value.trim(),
        nip_id: box.querySelector('.sg-nip').value.trim(),
      };
    });
  };

  $('btn-add-signer').addEventListener('click', () => {
    syncSigners();
    state.signersDraft.push({ role: '', name: '', org: '', nip_id: '' });
    renderTabDocs();
  });

  el.querySelectorAll('.sg-del').forEach((btn) => {
    btn.addEventListener('click', () => {
      syncSigners();
      const idx = Number(btn.closest('[data-sidx]').dataset.sidx);
      state.signersDraft.splice(idx, 1);
      renderTabDocs();
    });
  });

  $('att-file-upload').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      toast('Mengunggah lampiran...');
      const url = await uploadToBucket(file, `${state.activeDeck.slug}/lampiran`);
      syncSigners();
      state.attachmentsDraft.push({ name: file.name, url, type: file.type || 'file', uploaded_at: new Date().toISOString() });
      renderTabDocs();
      toast('Lampiran terunggah — klik Simpan TTD & Lampiran');
    } catch (err) {
      toast(`Upload gagal: ${err.message}`, true);
    }
  });

  $('btn-add-att-url').addEventListener('click', () => {
    const name = $('manual-att-name').value.trim();
    const url = $('manual-att-url').value.trim();
    if (!name || !safeUrl(url)) return toast('Isi nama dan URL https:// yang valid', true);
    syncSigners();
    state.attachmentsDraft.push({ name, url, type: 'link', uploaded_at: new Date().toISOString() });
    renderTabDocs();
  });

  el.querySelectorAll('.at-del').forEach((btn) => {
    btn.addEventListener('click', () => {
      syncSigners();
      state.attachmentsDraft.splice(Number(btn.dataset.aidx), 1);
      renderTabDocs();
    });
  });

  $('btn-save-docs').addEventListener('click', async () => {
    syncSigners();
    if (isVenue && state.panitiaPad && !state.panitiaPad.isEmpty()) {
      state.venueSignDraft.panitia_sig_data = state.panitiaPad.toDataURL();
      state.venueSignDraft.panitia_signed_at = new Date().toISOString();
    }
    const { error } = await supabase
      .from('event_audiensi_decks')
      .update({
        signers_json: state.signersDraft,
        attachments_json: state.attachmentsDraft,
        venue_sign_json: state.venueSignDraft,
      })
      .eq('id', state.activeDeck.id);
    if (error) return toast(`Gagal simpan: ${error.message}`, true);
    state.activeDeck.signers_json = JSON.parse(JSON.stringify(state.signersDraft));
    state.activeDeck.attachments_json = JSON.parse(JSON.stringify(state.attachmentsDraft));
    state.activeDeck.venue_sign_json = JSON.parse(JSON.stringify(state.venueSignDraft));
    toast('Penandatangan, TTD & lampiran tersimpan');
    renderTabDocs();
  });
}

function openQrModal() {
  const d = state.activeDeck;
  if (!d?.slug) return;
  const isVenue = detectDeckMode(d) === 'venue_terms';
  const url = clientUrlFor(d.slug);
  const modal = $('qr-modal');
  modal.classList.remove('hidden');
  modal.innerHTML = `
    <div class="modal-box">
      <h3 style="margin:0 0 6px;">${isVenue ? 'Scan QR Portal Venue' : 'Scan QR Daftar Hadir & Q&A'}</h3>
      <div class="small muted">${esc(d.title)}</div>
      <img class="qr-img" src="${esc(qrImgUrl(url))}" alt="QR Code" />
      <div class="small muted" style="word-break:break-all;margin-bottom:12px;">${esc(url)}</div>
      ${isVenue && state.venuePinDraft ? `<div class="card-soft small" style="margin-bottom:10px;">PIN Akses Venue: <strong>${esc(state.venuePinDraft)}</strong></div>` : ''}
      <div class="row" style="justify-content:center;">
        <button type="button" id="qr-copy" class="btn-primary btn-sm">Salin Link</button>
        <button type="button" id="qr-close" class="btn-sm">Tutup</button>
      </div>
    </div>
  `;
  $('qr-copy').addEventListener('click', () => copyText(url));
  $('qr-close').addEventListener('click', () => modal.classList.add('hidden'));
  modal.onclick = (e) => { if (e.target === modal) modal.classList.add('hidden'); };
}

function openPresentModal(startIdx = 0) {
  if (!state.slidesDraft.length) return toast('Belum ada slide', true);
  state.presentIdx = Math.max(0, Math.min(startIdx, state.slidesDraft.length - 1));
  renderPresentModal();
}

function stepPresent(delta) {
  const next = state.presentIdx + delta;
  if (next < 0 || next >= state.slidesDraft.length) return;
  state.presentIdx = next;
  renderPresentModal();
}

function renderPresentModal() {
  const s = state.slidesDraft[state.presentIdx];
  const pct = ((state.presentIdx + 1) / state.slidesDraft.length) * 100;
  const modal = $('present-modal');
  modal.classList.remove('hidden');
  modal.innerHTML = `
    <div class="modal-box wide">
      <div class="row between" style="margin-bottom:8px;">
        <span class="badge badge-audiensi">${esc(s.category || 'Slide')}</span>
        <div class="row">
          <span class="small muted">${state.presentIdx + 1} / ${state.slidesDraft.length}</span>
          <button type="button" id="pr-qr" class="btn-sm">QR</button>
          <button type="button" id="pr-close" class="btn-sm btn-danger">Tutup</button>
        </div>
      </div>
      <div class="progress-bar"><span style="width:${pct}%"></span></div>
      <div class="slide-stage" style="min-height:420px;">
        <div>
          <h2>${esc(s.title)}</h2>
          <ul class="slide-bullets">
            ${(Array.isArray(s.bullets) ? s.bullets : []).map((b) => `<li>${esc(b)}</li>`).join('')}
          </ul>
          ${safeUrl(s.image_url) ? `<img class="slide-img" src="${esc(safeUrl(s.image_url))}" alt="${esc(s.title)}" />` : ''}
          ${s.caption ? `<div class="small muted" style="margin-top:6px;">${esc(s.caption)}</div>` : ''}
        </div>
        <div class="row between" style="margin-top:16px;">
          <button type="button" id="pr-prev" ${state.presentIdx === 0 ? 'disabled' : ''}>← Sebelumnya</button>
          <span class="small muted">${esc(state.activeDeck?.event_name || '')}</span>
          <button type="button" id="pr-next" class="btn-primary" ${state.presentIdx === state.slidesDraft.length - 1 ? 'disabled' : ''}>Berikutnya →</button>
        </div>
      </div>
    </div>
  `;
  $('pr-prev').addEventListener('click', () => stepPresent(-1));
  $('pr-next').addEventListener('click', () => stepPresent(1));
  $('pr-qr').addEventListener('click', () => openQrModal());
  $('pr-close').addEventListener('click', () => modal.classList.add('hidden'));
}

init();
