import './event-audiensi.css';
import {
  supabase,
  detectDeckMode,
  esc,
  safeUrl,
  safeSigUrl,
  formatRupiah,
  parseRupiah,
  fmtDateTime,
  fmtTimeShort,
  modeBadge,
  stageBadge,
  statusBadge,
  toast,
  getQuerySlug,
  isDeckOpenForInput,
  isVenueOpenForInput,
  computeVenueTotals,
  setupSignaturePad,
} from './event-audiensi-common.js';

const root = document.getElementById('client-root');
const nav = document.getElementById('client-nav');

const state = {
  deck: null,
  slides: [],
  slideIdx: 0,
  items: [],
  attendance: [],
  activeTab: 'slides',
  venuePin: '',
  venuePinOk: false,
  venueEditing: null, // { id, mode: 'setuju'|'ubah_biaya'|'lainnya' }
  venuePad: null,
};

function forceDesktopViewport(minWidth = 1024) {
  document.documentElement.classList.add('force-desktop');
  document.body.classList.add('force-desktop');
  let meta = document.querySelector('meta[name="viewport"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'viewport';
    document.head.appendChild(meta);
  }
  const devW = Math.min(window.screen?.width || minWidth, window.innerWidth || minWidth);
  if (devW < minWidth) {
    const scale = Math.max(0.25, devW / minWidth).toFixed(3);
    meta.setAttribute('content', `width=${minWidth}, initial-scale=${scale}, minimum-scale=0.25, user-scalable=yes`);
  }
}

async function init() {
  const slug = getQuerySlug();
  if (!slug) {
    return renderDeckDirectory();
  }
  const { data: deck, error } = await supabase
    .from('event_audiensi_decks')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle();

  if (error || !deck) {
    root.innerHTML = `<div class="card empty">Deck dengan slug <strong>${esc(slug)}</strong> tidak ditemukan atau belum dipublikasikan.</div>`;
    return;
  }

  state.deck = deck;
  state.slides = Array.isArray(deck.slides_json) ? deck.slides_json : [];
  const mode = detectDeckMode(deck);
  const isVenue = mode === 'venue_terms';
  document.title = `${deck.title} | F1Swimming`;

  const brandEl = document.querySelector('.brand');
  if (brandEl && isVenue) {
    brandEl.innerHTML = `<span class="brand-dot" style="background:#a855f7;box-shadow:0 0 10px #a855f7;"></span>F1SWIMMING — Portal Venue`;
  }

  nav.innerHTML = `
    <a class="btn btn-sm" href="/event-audiensi-client.html">Daftar Event</a>
    <a class="btn btn-primary btn-sm" href="/event-audiensi-print.html?slug=${encodeURIComponent(deck.slug)}">${isVenue ? 'Cetak T&C (2 TTD)' : 'Berita Acara / PDF'}</a>
  `;

  if (isVenue) {
    state.activeTab = 'terms';
    forceDesktopViewport(1024);
    state.venuePin = sessionStorage.getItem(`venue_pin_${deck.id}`) || '';
    state.venuePinOk = !deck.venue_pin_required;
    if (deck.venue_pin_required && state.venuePin) {
      const { data: ok } = await supabase.rpc('verify_venue_pin', { p_slug: deck.slug, p_pin: state.venuePin });
      state.venuePinOk = Boolean(ok);
    }
  }

  await refreshPublicData();
  renderPage();
}

async function renderDeckDirectory() {
  const { data, error } = await supabase
    .from('event_audiensi_decks')
    .select('slug,title,event_name,deck_mode,stage,meeting_at,venue,instansi_tujuan')
    .eq('is_published', true)
    .order('meeting_at', { ascending: false });

  if (error || !data?.length) {
    root.innerHTML = `<div class="card empty">Belum ada deck Audiensi, Technical Meeting, atau Venue Terms yang dipublikasikan.</div>`;
    return;
  }

  root.innerHTML = `
    <div class="card">
      <h2>Daftar Audiensi, Technical Meeting &amp; Portal Venue</h2>
      <div class="grid-2">
        ${data.map((d) => {
          const mode = detectDeckMode(d);
          return `
            <a class="deck-item" href="/event-audiensi-client.html?slug=${encodeURIComponent(d.slug)}" style="text-decoration:none;">
              <div style="font-weight:700;margin-bottom:4px;">${esc(d.title)}</div>
              <div class="row" style="margin-bottom:6px;gap:6px;">
                ${mode === 'venue_terms' ? modeBadge('venue_terms') : stageBadge(d.stage, mode)}
              </div>
              <div class="small muted">${esc(d.venue || '-')} · ${esc(fmtDateTime(d.meeting_at))}</div>
            </a>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

async function refreshPublicData() {
  const deckId = state.deck.id;
  const isVenue = detectDeckMode(state.deck) === 'venue_terms';

  if (isVenue) {
    const [deckRes, itemsRes] = await Promise.all([
      supabase.from('event_audiensi_decks').select('*').eq('id', deckId).maybeSingle(),
      supabase
        .from('event_audiensi_items')
        .select('id,item_type,kategori,judul,penanya_nama,penanya_klub,pertanyaan,isi_semula,isi_menjadi,pic,status,is_highlighted,sort_order,created_at,nominal_awal,venue_response_type,venue_proposed_nominal,venue_response_note,venue_responded_by,venue_responded_at')
        .eq('deck_id', deckId)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true }),
    ]);
    if (deckRes.data) {
      state.deck = deckRes.data;
      state.slides = Array.isArray(deckRes.data.slides_json) ? deckRes.data.slides_json : [];
    }
    state.items = itemsRes.data || [];
    state.attendance = [];
    return;
  }

  const [itemsRes, attRes] = await Promise.all([
    supabase
      .from('event_audiensi_items')
      .select('id,item_type,kategori,judul,penanya_nama,penanya_klub,pertanyaan,isi_semula,isi_menjadi,pic,status,is_highlighted,sort_order,created_at')
      .eq('deck_id', deckId)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true }),
    supabase
      .from('v_audiensi_attendance_public')
      .select('id,deck_id,phase,nama,klub_instansi,jabatan,checkin_at')
      .eq('deck_id', deckId)
      .order('checkin_at', { ascending: false }),
  ]);
  state.items = itemsRes.data || [];
  state.attendance = attRes.data || [];
}

function renderPage() {
  if (detectDeckMode(state.deck) === 'venue_terms') {
    return renderVenuePage();
  }
  return renderMeetingPage();
}

function bindSlidesControls() {
  const prev = document.getElementById('cl-prev');
  const next = document.getElementById('cl-next');
  const fsBtn = document.getElementById('cl-fs');
  if (prev) prev.addEventListener('click', () => { state.slideIdx = Math.max(0, state.slideIdx - 1); renderPage(); });
  if (next) next.addEventListener('click', () => { state.slideIdx = Math.min(state.slides.length - 1, state.slideIdx + 1); renderPage(); });
  if (fsBtn) {
    fsBtn.addEventListener('click', () => {
      const box = document.getElementById('cl-slide-stage');
      if (document.fullscreenElement) document.exitFullscreen?.();
      else box?.requestFullscreen?.();
    });
  }
}

function renderMeetingPage() {
  const d = state.deck;
  const attOpen = isDeckOpenForInput(d, 'attendance_open');
  const qaOpen = isDeckOpenForInput(d, 'qa_open');
  const decisions = state.items.filter((x) => x.item_type === 'decision');
  const actions = state.items.filter((x) => x.item_type === 'action_item');
  const qas = state.items.filter((x) => x.item_type === 'qa');
  const attachments = Array.isArray(d.attachments_json) ? d.attachments_json : [];

  root.innerHTML = `
    <div class="card">
      <div class="row" style="margin-bottom:6px;">${stageBadge(d.stage)} ${d.no_berita_acara ? `<span class="badge">${esc(d.no_berita_acara)}</span>` : ''}</div>
      <h2 style="margin:4px 0 6px;">${esc(d.title)}</h2>
      <div class="small muted">${esc(d.event_name || '')}${d.event_name && d.venue ? ' · ' : ''}${esc(d.venue || '')}</div>
      <div class="small muted">${esc(fmtDateTime(d.meeting_at))}${d.instansi_tujuan ? ` · Tujuan: ${esc(d.instansi_tujuan)}` : ''}</div>
      ${d.ringkasan ? `<p style="margin:10px 0 0;font-size:.94rem;">${esc(d.ringkasan)}</p>` : ''}
    </div>

    <div class="tabs" id="client-tabs">
      <button type="button" class="tab-btn ${state.activeTab === 'slides' ? 'active' : ''}" data-tab="slides">Materi (${state.slides.length})</button>
      <button type="button" class="tab-btn ${state.activeTab === 'absen' ? 'active' : ''}" data-tab="absen">Absen Hadir (${state.attendance.length})</button>
      <button type="button" class="tab-btn ${state.activeTab === 'qa' ? 'active' : ''}" data-tab="qa">Tanya Jawab (${qas.length})</button>
      <button type="button" class="tab-btn ${state.activeTab === 'keputusan' ? 'active' : ''}" data-tab="keputusan">Keputusan (${decisions.length})</button>
      <button type="button" class="tab-btn ${state.activeTab === 'tindak' ? 'active' : ''}" data-tab="tindak">Tindak Lanjut &amp; File</button>
    </div>

    <div id="client-panel-slides" class="${state.activeTab === 'slides' ? '' : 'hidden'}">${renderSlidesHtml('Materi')}</div>
    <div id="client-panel-absen" class="${state.activeTab === 'absen' ? '' : 'hidden'}">${renderAbsenHtml(attOpen)}</div>
    <div id="client-panel-qa" class="${state.activeTab === 'qa' ? '' : 'hidden'}">${renderQaHtml(qas, qaOpen)}</div>
    <div id="client-panel-keputusan" class="${state.activeTab === 'keputusan' ? '' : 'hidden'}">${renderDecisionsHtml(decisions)}</div>
    <div id="client-panel-tindak" class="${state.activeTab === 'tindak' ? '' : 'hidden'}">${renderActionsAndFilesHtml(actions, attachments)}</div>
  `;

  root.querySelector('#client-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('.tab-btn');
    if (!b) return;
    state.activeTab = b.dataset.tab;
    renderPage();
  });

  bindSlidesControls();

  const attForm = document.getElementById('att-form');
  if (attForm) {
    attForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = attForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      const payload = {
        deck_id: d.id,
        phase: d.stage === 'audiensi' ? 'audiensi' : 'tm',
        nama: document.getElementById('att-nama').value.trim(),
        klub_instansi: document.getElementById('att-klub').value.trim(),
        jabatan: document.getElementById('att-jabatan').value.trim() || 'Pelatih / Official',
        no_wa: document.getElementById('att-wa').value.trim(),
        signature_url: '',
      };
      const { error } = await supabase.from('event_audiensi_attendance').insert(payload);
      btn.disabled = false;
      if (error) return toast(`Absen gagal: ${error.message}`, true);
      toast('Kehadiran berhasil dicatat!');
      localStorage.setItem(`audiensi_att_${d.id}`, payload.nama);
      await refreshPublicData();
      renderPage();
    });
  }

  const qaForm = document.getElementById('qa-form');
  if (qaForm) {
    qaForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = qaForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      const payload = {
        deck_id: d.id,
        item_type: 'qa',
        kategori: document.getElementById('qa-kat').value.trim() || 'Umum',
        judul: '',
        penanya_nama: document.getElementById('qa-nama').value.trim(),
        penanya_klub: document.getElementById('qa-klub').value.trim(),
        pertanyaan: document.getElementById('qa-tanya').value.trim(),
        isi_semula: '',
        isi_menjadi: '',
        pic: '',
        status: 'pending',
        is_public: true,
        is_highlighted: false,
        sort_order: 100,
      };
      const { error } = await supabase.from('event_audiensi_items').insert(payload);
      btn.disabled = false;
      if (error) return toast(`Kirim pertanyaan gagal: ${error.message}`, true);
      toast('Pertanyaan terkirim ke panitia!');
      await refreshPublicData();
      renderPage();
    });
  }

  const refreshBtn = document.getElementById('cl-refresh');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', async () => {
      await refreshPublicData();
      renderPage();
      toast('Data diperbarui');
    });
  }
}

function renderVenuePage() {
  const d = state.deck;
  const open = isVenueOpenForInput(d);
  const terms = state.items.filter((x) => x.item_type === 'venue_term');
  const actions = state.items.filter((x) => x.item_type === 'action_item');
  const attachments = Array.isArray(d.attachments_json) ? d.attachments_json : [];
  const vSum = computeVenueTotals(state.items);
  if (!['terms', 'slides', 'sign', 'files'].includes(state.activeTab)) state.activeTab = 'terms';

  root.innerHTML = `
    <div class="card">
      <div class="row" style="margin-bottom:6px;gap:6px;">
        ${modeBadge('venue_terms')}
        ${stageBadge(d.stage, 'venue_terms')}
        ${d.no_berita_acara ? `<span class="badge">${esc(d.no_berita_acara)}</span>` : ''}
      </div>
      <h2 style="margin:4px 0 6px;">${esc(d.title)}</h2>
      <div class="small muted">${esc(d.event_name || '')}${d.event_name && d.venue ? ' · ' : ''}${esc(d.venue || '')}</div>
      <div class="small muted">${esc(fmtDateTime(d.meeting_at))}${d.instansi_tujuan ? ` · Pihak Venue: ${esc(d.instansi_tujuan)}` : ''}</div>
      ${d.ringkasan ? `<p style="margin:10px 0 0;font-size:.94rem;">${esc(d.ringkasan)}</p>` : ''}
    </div>

    ${vSum.total ? `
      <div class="kpi-strip" style="margin-bottom:12px;">
        <div class="kpi-card"><div class="kpi-lbl">Progress Respon</div><div class="kpi-val">${vSum.total - vSum.waiting} / ${vSum.total}</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Setuju</div><div class="kpi-val" style="color:#6ee7b7;">${vSum.agreed}</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Ubah Biaya</div><div class="kpi-val" style="color:#fcd34d;">${vSum.revised}</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Jawaban Lain</div><div class="kpi-val" style="color:#d8b4fe;">${vSum.other}</div></div>
        ${vSum.hasNominal ? `<div class="kpi-card"><div class="kpi-lbl">Estimasi Akhir</div><div class="kpi-val" style="color:#38bdf8;font-size:.95rem;">${esc(formatRupiah(vSum.totalAkhir))}</div></div>` : ''}
      </div>
    ` : ''}

    <div class="tabs" id="venue-tabs">
      <button type="button" class="tab-btn ${state.activeTab === 'terms' ? 'active' : ''}" data-tab="terms">Respon &amp; Biaya (${terms.length})</button>
      <button type="button" class="tab-btn ${state.activeTab === 'slides' ? 'active' : ''}" data-tab="slides">Slide T&amp;C (${state.slides.length})</button>
      <button type="button" class="tab-btn ${state.activeTab === 'sign' ? 'active' : ''}" data-tab="sign">Tanda Tangan (2 Pihak)</button>
      <button type="button" class="tab-btn ${state.activeTab === 'files' ? 'active' : ''}" data-tab="files">File &amp; Tindak Lanjut</button>
    </div>

    <div id="v-panel-terms" class="${state.activeTab === 'terms' ? '' : 'hidden'}">${renderVenueTermsHtml(terms, open, vSum)}</div>
    <div id="v-panel-slides" class="${state.activeTab === 'slides' ? '' : 'hidden'}">${renderSlidesHtml('Terms & Conditions')}</div>
    <div id="v-panel-sign" class="${state.activeTab === 'sign' ? '' : 'hidden'}">${renderVenueSignHtml(open)}</div>
    <div id="v-panel-files" class="${state.activeTab === 'files' ? '' : 'hidden'}">${renderActionsAndFilesHtml(actions, attachments)}</div>
  `;

  root.querySelector('#venue-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('.tab-btn');
    if (!b) return;
    state.activeTab = b.dataset.tab;
    state.venueEditing = null;
    renderPage();
  });

  bindSlidesControls();

  const pinForm = document.getElementById('venue-pin-form');
  if (pinForm) {
    pinForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const pin = document.getElementById('venue-pin-input').value.trim();
      const { data: ok, error } = await supabase.rpc('verify_venue_pin', { p_slug: d.slug, p_pin: pin });
      if (error) return toast(`Gagal cek PIN: ${error.message}`, true);
      if (!ok) return toast('PIN akses tidak sesuai', true);
      state.venuePin = pin;
      state.venuePinOk = true;
      sessionStorage.setItem(`venue_pin_${d.id}`, pin);
      toast('Akses Portal Venue terbuka!');
      renderPage();
    });
  }

  document.getElementById('v-refresh')?.addEventListener('click', async () => {
    await refreshPublicData();
    renderPage();
    toast('Data diperbarui');
  });

  const picInput = document.getElementById('v-pic-global');
  if (picInput) {
    picInput.addEventListener('input', () => {
      localStorage.setItem(`venue_pic_${d.id}`, picInput.value);
    });
  }

  root.querySelectorAll('.v-choose-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const mode = btn.dataset.mode;
      state.venueEditing = (state.venueEditing?.id === id && state.venueEditing?.mode === mode) ? null : { id, mode };
      renderPage();
    });
  });

  document.getElementById('v-cancel-edit')?.addEventListener('click', () => {
    state.venueEditing = null;
    renderPage();
  });

  const termForm = document.getElementById('v-term-form');
  if (termForm) {
    termForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const { id, mode } = state.venueEditing || {};
      if (!id || !mode) return;
      const submitBtn = termForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;

      const responder = (document.getElementById('v-resp-by')?.value || localStorage.getItem(`venue_pic_${d.id}`) || '').trim();
      const note = document.getElementById('v-resp-note')?.value.trim() || '';
      const nominalEl = document.getElementById('v-resp-nominal');
      const nominal = mode === 'ubah_biaya' ? parseRupiah(nominalEl?.value) : null;

      if (mode === 'ubah_biaya' && nominal === null) {
        submitBtn.disabled = false;
        return toast('Masukkan nominal biaya baru dari pihak venue', true);
      }
      if (mode === 'lainnya' && !note) {
        submitBtn.disabled = false;
        return toast('Tulis jawaban atau syarat alternatif dari pihak venue', true);
      }
      if (responder) localStorage.setItem(`venue_pic_${d.id}`, responder);

      const { error } = await supabase.rpc('submit_venue_term_response', {
        p_slug: d.slug,
        p_item_id: id,
        p_pin: state.venuePin || '',
        p_response_type: mode,
        p_proposed_nominal: nominal,
        p_note: note,
        p_responded_by: responder,
      });

      submitBtn.disabled = false;
      if (error) return toast(`Gagal menyimpan respon: ${error.message}`, true);
      toast('Respon venue tersimpan!');
      state.venueEditing = null;
      await refreshPublicData();
      renderPage();
    });
  }

  const sigCanvas = document.getElementById('venue-sig-canvas');
  if (sigCanvas) {
    state.venuePad = setupSignaturePad(sigCanvas);
    document.getElementById('v-sig-clear')?.addEventListener('click', () => state.venuePad.clear());
    document.getElementById('v-sig-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.venuePad.isEmpty()) return toast('Silakan goreskan tanda tangan di kotak putih terlebih dahulu', true);
      const btn = e.target.querySelector('button[type="submit"]');
      btn.disabled = true;

      const { error } = await supabase.rpc('submit_venue_signoff', {
        p_slug: d.slug,
        p_pin: state.venuePin || '',
        p_name: document.getElementById('vs-name').value.trim(),
        p_role: document.getElementById('vs-role').value.trim(),
        p_org: document.getElementById('vs-org').value.trim(),
        p_note: document.getElementById('vs-note').value.trim(),
        p_sig_data: state.venuePad.toDataURL(),
      });

      btn.disabled = false;
      if (error) return toast(`Gagal menyimpan TTD: ${error.message}`, true);
      toast('Tanda tangan pihak venue berhasil disahkan!');
      await refreshPublicData();
      renderPage();
    });
  } else {
    state.venuePad = null;
  }
}

function renderPinGateHtml() {
  return `
    <div class="card" style="border-color:var(--warn);">
      <h3 style="margin:0 0 6px;">Masukkan PIN Akses Venue</h3>
      <p class="muted small" style="margin:0 0 10px;">Masukkan PIN dari panitia F1Swimming untuk mengirim persetujuan, perubahan biaya, atau tanda tangan.</p>
      <form id="venue-pin-form" class="row">
        <input id="venue-pin-input" required placeholder="PIN Akses" style="flex:1;min-width:160px;margin:0;" autocomplete="off" />
        <button type="submit" class="btn-primary">Buka Akses</button>
      </form>
    </div>
  `;
}

function renderVenueTermsHtml(terms, open, vSum) {
  const savedPic = localStorage.getItem(`venue_pic_${state.deck.id}`) || '';
  const canEdit = open && state.venuePinOk;

  return `
    ${open && !state.venuePinOk ? renderPinGateHtml() : ''}
    <div class="card">
      <div class="row between" style="margin-bottom:10px;">
        <div>
          <h3 style="margin:0;">Daftar Request &amp; Kesepakatan Venue</h3>
          <div class="small muted">Klik <strong>Setuju</strong>, <strong>Ubah Biaya</strong>, atau <strong>Jawaban Lain</strong> pada tiap poin di bawah.</div>
        </div>
        <div class="row">
          <span class="badge ${open ? 'badge-tm_live' : 'badge-tm_final'}">${open ? 'Bisa Direspon' : 'Terkunci'}</span>
          <button type="button" id="v-refresh" class="btn-sm">Refresh</button>
        </div>
      </div>

      ${canEdit ? `
        <div class="card-soft" style="margin-bottom:12px;">
          <label class="field" style="margin:0;">Nama Pengisi / Perwakilan Venue (diingat otomatis)
            <input id="v-pic-global" value="${esc(savedPic)}" placeholder="Contoh: Kak Rani — Sales Banquet" />
          </label>
        </div>
      ` : ''}

      ${!terms.length ? `<div class="empty small">Belum ada klausul atau request dari panitia.</div>` : terms.map((it, idx) => {
        const isEditing = state.venueEditing?.id === it.id;
        const editMode = isEditing ? state.venueEditing.mode : '';
        return `
          <div class="card-soft" style="margin-bottom:12px;${it.is_highlighted ? 'border-color:var(--accent);' : ''}">
            <div class="row between" style="margin-bottom:6px;">
              <div class="row" style="gap:6px;">
                <span class="badge">#${idx + 1} · ${esc(it.kategori)}</span>
                ${statusBadge(it.status)}
                ${it.nominal_awal !== null && it.nominal_awal !== undefined ? `<span class="money-pill">Usulan Awal: ${esc(formatRupiah(it.nominal_awal))}</span>` : ''}
              </div>
              <span class="small muted">PIC: ${esc(it.pic || '-')}</span>
            </div>

            <div style="font-weight:700;font-size:1.03rem;">${esc(it.judul || 'Poin Kesepakatan')}</div>
            ${it.isi_semula ? `<div class="box-before" style="margin-top:8px;"><div class="box-label">Ketentuan / Usulan Panitia</div>${esc(it.isi_semula)}</div>` : ''}
            ${it.pertanyaan ? `<div style="margin-top:8px;font-size:.94rem;"><strong>Pertanyaan / Request:</strong> ${esc(it.pertanyaan)}</div>` : ''}

            ${it.venue_response_type ? `
              <div class="venue-resp-box ${esc(it.venue_response_type)}">
                <div class="row between">
                  <strong>Jawaban Venue: ${esc(it.venue_response_type === 'setuju' ? 'SETUJU' : it.venue_response_type === 'ubah_biaya' ? 'UBAH BIAYA / COUNTER' : 'JAWABAN LAIN')}</strong>
                  <span class="small muted">${esc(it.venue_responded_by || '-')} · ${esc(fmtTimeShort(it.venue_responded_at))}</span>
                </div>
                ${it.venue_proposed_nominal !== null && it.venue_proposed_nominal !== undefined
                  ? `<div style="margin-top:4px;font-weight:800;font-size:1.02rem;">Nominal Baru Venue: ${esc(formatRupiah(it.venue_proposed_nominal))}</div>` : ''}
                ${it.venue_response_note ? `<div style="margin-top:4px;">${esc(it.venue_response_note)}</div>` : ''}
              </div>
            ` : ''}

            ${it.isi_menjadi ? `<div class="box-after" style="margin-top:8px;"><div class="box-label">Catatan Final Panitia</div>${esc(it.isi_menjadi)}</div>` : ''}

            ${canEdit ? `
              <div class="row" style="margin-top:10px;gap:8px;">
                <button type="button" class="btn-sm v-choose-btn ${editMode === 'setuju' ? 'btn-ok active-choice' : 'btn-ok'}" data-id="${esc(it.id)}" data-mode="setuju">✓ Setuju</button>
                <button type="button" class="btn-sm v-choose-btn ${editMode === 'ubah_biaya' ? 'btn-warn active-choice' : 'btn-warn'}" data-id="${esc(it.id)}" data-mode="ubah_biaya">Rp Ubah Biaya</button>
                <button type="button" class="btn-sm v-choose-btn ${editMode === 'lainnya' ? 'btn-purple active-choice' : 'btn-purple'}" data-id="${esc(it.id)}" data-mode="lainnya">✎ Jawaban Lain</button>
              </div>
              ${isEditing ? `
                <form id="v-term-form" class="card" style="margin:10px 0 0;border-color:var(--accent);">
                  <div style="font-weight:700;margin-bottom:8px;">
                    ${editMode === 'setuju' ? 'Konfirmasi Setuju' : editMode === 'ubah_biaya' ? 'Ajukan Perubahan Biaya (Counter)' : 'Kirim Jawaban / Syarat Lain'}
                  </div>
                  <div class="grid-2">
                    <label class="field">Nama Anda
                      <input id="v-resp-by" value="${esc(savedPic)}" placeholder="Nama perwakilan venue" />
                    </label>
                    ${editMode === 'ubah_biaya' ? `
                      <label class="field">Nominal Baru dari Venue (Rp) *
                        <input id="v-resp-nominal" inputmode="numeric" required value="${esc(it.venue_proposed_nominal ?? it.nominal_awal ?? '')}" placeholder="Contoh: 12000000" />
                      </label>
                    ` : ''}
                  </div>
                  <label class="field">${editMode === 'lainnya' ? 'Jawaban / Syarat Alternatif *' : 'Catatan Tambahan (opsional)'}
                    <textarea id="v-resp-note" ${editMode === 'lainnya' ? 'required' : ''} placeholder="${editMode === 'setuju' ? 'Misal: Setuju dengan catatan maksimal 2 booth F&B.' : editMode === 'ubah_biaya' ? 'Alasan perubahan nominal atau rincian yang termasuk.' : 'Tulis tanggapan atau alternatif dari pihak venue...'}">${esc(it.venue_response_note || '')}</textarea>
                  </label>
                  <div class="row">
                    <button type="submit" class="btn-primary btn-sm">Simpan Respon</button>
                    <button type="button" id="v-cancel-edit" class="btn-sm">Batal</button>
                  </div>
                </form>
              ` : ''}
            ` : ''}
          </div>
        `;
      }).join('')}

      ${vSum.hasNominal ? `
        <div class="card-soft" style="margin-top:12px;border-color:var(--accent);">
          <div class="row between">
            <div><span class="small muted">Total Usulan Awal Panitia:</span> <strong>${esc(formatRupiah(vSum.totalAwal))}</strong></div>
            <div><span class="small muted">Total Estimasi Kesepakatan:</span> <strong style="color:#38bdf8;font-size:1.05rem;">${esc(formatRupiah(vSum.totalAkhir))}</strong></div>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function renderVenueSignHtml(open) {
  const d = state.deck;
  const signers = Array.isArray(d.signers_json) ? d.signers_json : [];
  const p1 = signers[0] || { role: 'Pihak Pertama (Panitia Penyelenggara)', name: '', org: 'PT Teknologi Prestasi Indonesia' };
  const p2 = signers[1] || { role: 'Pihak Kedua (Manajemen Venue)', name: '', org: d.venue || '' };
  const vs = d.venue_sign_json && typeof d.venue_sign_json === 'object' ? d.venue_sign_json : {};
  const sig1 = safeSigUrl(vs.panitia_sig_data);
  const sig2 = safeSigUrl(vs.venue_sig_data);
  const canSign = open && state.venuePinOk;

  return `
    ${open && !state.venuePinOk ? renderPinGateHtml() : ''}
    <div class="grid-2" style="margin-bottom:14px;">
      <div class="card">
        <div class="badge badge-audiensi" style="margin-bottom:6px;">Pihak Pertama · Panitia</div>
        <div style="font-weight:700;">${esc(p1.name || '(Menunggu nama panitia)')}</div>
        <div class="small muted">${esc(p1.role || 'Panitia Penyelenggara')} · ${esc(p1.org || 'PT Teknologi Prestasi Indonesia')}</div>
        ${sig1
          ? `<img src="${esc(sig1)}" class="sig-preview" style="margin-top:10px;" alt="TTD Panitia" />
             <div class="small muted" style="margin-top:4px;">Ditandatangani: ${esc(fmtTimeShort(vs.panitia_signed_at))}</div>`
          : `<div class="empty small" style="margin-top:10px;">Menunggu tanda tangan panitia.</div>`}
      </div>

      <div class="card">
        <div class="badge badge-venue" style="margin-bottom:6px;">Pihak Kedua · Venue</div>
        <div style="font-weight:700;">${esc(vs.venue_signed_by || p2.name || '(Belum ditandatangani)')}</div>
        <div class="small muted">${esc(vs.venue_signed_role || p2.role || 'Perwakilan Venue')} · ${esc(vs.venue_signed_org || p2.org || d.venue || '')}</div>
        ${sig2
          ? `<img src="${esc(sig2)}" class="sig-preview" style="margin-top:10px;" alt="TTD Venue" />
             <div class="small muted" style="margin-top:4px;">Ditandatangani: ${esc(fmtTimeShort(vs.venue_signed_at))}</div>
             ${vs.venue_signed_note ? `<div class="small" style="margin-top:4px;">Catatan: ${esc(vs.venue_signed_note)}</div>` : ''}`
          : `<div class="empty small" style="margin-top:10px;">Belum ditandatangani pihak venue.</div>`}
      </div>
    </div>

    ${canSign ? `
      <div class="card">
        <h3 style="margin:0 0 6px;">Form Tanda Tangan Pihak Venue</h3>
        <p class="small muted" style="margin:0 0 12px;">Dengan menandatangani, pihak venue mengonfirmasi respon pada tab <strong>Respon &amp; Biaya</strong> untuk dicetak pada dokumen Terms &amp; Conditions 2 tanda tangan.</p>
        <form id="v-sig-form">
          <div class="grid-3">
            <label class="field">Nama Lengkap *
              <input id="vs-name" required value="${esc(vs.venue_signed_by || localStorage.getItem(`venue_pic_${d.id}`) || '')}" placeholder="Nama lengkap penandatangan" />
            </label>
            <label class="field">Jabatan *
              <input id="vs-role" required value="${esc(vs.venue_signed_role || p2.role || 'Sales / Manajemen Venue')}" />
            </label>
            <label class="field">Instansi / Nama Venue
              <input id="vs-org" value="${esc(vs.venue_signed_org || p2.org || d.venue || '')}" />
            </label>
          </div>
          <label class="field">Catatan Tambahan Pengesahan (opsional)
            <textarea id="vs-note" style="min-height:60px;" placeholder="Catatan akhir sebelum pengesahan...">${esc(vs.venue_signed_note || '')}</textarea>
          </label>
          <div class="row between" style="margin-bottom:6px;">
            <strong class="small">Tanda Tangan di Kotak Putih (pakai jari / stylus)</strong>
            <button type="button" id="v-sig-clear" class="btn-sm">Hapus Coretan</button>
          </div>
          <div class="sig-pad-wrap" style="margin-bottom:12px;">
            <canvas id="venue-sig-canvas" class="sig-pad"></canvas>
          </div>
          <div class="row">
            <button type="submit" class="btn-primary">${sig2 ? 'Perbarui Tanda Tangan Venue' : 'Sahkan & Simpan TTD Venue'}</button>
            <a class="btn btn-ok" href="/event-audiensi-print.html?slug=${encodeURIComponent(d.slug)}">Lihat &amp; Cetak T&amp;C (2 TTD)</a>
          </div>
        </form>
      </div>
    ` : `
      <div class="card row between">
        <span class="small muted">${open ? 'Masukkan PIN untuk menandatangani dokumen.' : 'Dokumen telah dikunci / sesi tanda tangan ditutup.'}</span>
        <a class="btn btn-primary btn-sm" href="/event-audiensi-print.html?slug=${encodeURIComponent(d.slug)}">Cetak T&amp;C (2 TTD)</a>
      </div>
    `}
  `;
}

function renderSlidesHtml(fallbackCat = 'Materi') {
  if (!state.slides.length) return `<div class="card empty">Belum ada slide materi yang diunggah.</div>`;
  const s = state.slides[state.slideIdx] || state.slides[0];
  const pct = ((state.slideIdx + 1) / state.slides.length) * 100;
  return `
    <div class="card">
      <div class="row between">
        <span class="badge ${detectDeckMode(state.deck) === 'venue_terms' ? 'badge-venue' : 'badge-audiensi'}">${esc(s.category || fallbackCat)}</span>
        <div class="row">
          <span class="small muted">${state.slideIdx + 1} / ${state.slides.length}</span>
          <button type="button" id="cl-fs" class="btn-sm">Layar Penuh</button>
        </div>
      </div>
      <div class="progress-bar"><span style="width:${pct}%"></span></div>
      <div class="slide-stage" id="cl-slide-stage">
        <div>
          <h2>${esc(s.title)}</h2>
          <ul class="slide-bullets">
            ${(Array.isArray(s.bullets) ? s.bullets : []).map((b) => `<li>${esc(b)}</li>`).join('')}
          </ul>
          ${safeUrl(s.image_url) ? `<img class="slide-img" src="${esc(safeUrl(s.image_url))}" alt="${esc(s.title)}" />` : ''}
          ${s.caption ? `<div class="small muted" style="margin-top:6px;">${esc(s.caption)}</div>` : ''}
        </div>
        <div class="row between" style="margin-top:16px;">
          <button type="button" id="cl-prev" ${state.slideIdx === 0 ? 'disabled' : ''}>← Sebelumnya</button>
          <button type="button" id="cl-next" class="btn-primary" ${state.slideIdx === state.slides.length - 1 ? 'disabled' : ''}>Berikutnya →</button>
        </div>
      </div>
    </div>
  `;
}

function renderAbsenHtml(attOpen) {
  const prevName = localStorage.getItem(`audiensi_att_${state.deck.id}`);
  return `
    <div class="card">
      <div class="row between" style="margin-bottom:8px;">
        <h3 style="margin:0;">Form Daftar Hadir</h3>
        <span class="badge ${attOpen ? 'badge-tm_live' : 'badge-tm_final'}">${attOpen ? 'Sedang Dibuka' : 'Ditutup'}</span>
      </div>
      ${prevName ? `<div class="card-soft small" style="margin-bottom:10px;border-color:var(--ok);">Kehadiran terakhir dari perangkat ini tercatat atas nama: <strong>${esc(prevName)}</strong>.</div>` : ''}
      ${attOpen ? `
        <form id="att-form">
          <div class="grid-2">
            <label class="field">Nama Lengkap *<input id="att-nama" required placeholder="Nama pelatih / official" /></label>
            <label class="field">Klub / Instansi *<input id="att-klub" required placeholder="Nama klub / instansi" /></label>
            <label class="field">Jabatan<input id="att-jabatan" value="Pelatih / Official" /></label>
            <label class="field">No. WhatsApp (Privat — hanya panitia)<input id="att-wa" inputmode="tel" placeholder="08xxxxxxxxxx" /></label>
          </div>
          <button type="submit" class="btn-primary">Catat Kehadiran</button>
        </form>
      ` : `<div class="empty small">Daftar hadir saat ini ditutup oleh panitia.</div>`}
    </div>

    <div class="card">
      <div class="row between" style="margin-bottom:8px;">
        <h3 style="margin:0;">Peserta Tercatat (${state.attendance.length})</h3>
        <button type="button" id="cl-refresh" class="btn-sm">Refresh</button>
      </div>
      ${!state.attendance.length ? `<div class="empty small">Belum ada peserta tercatat.</div>` : `
        <div class="table-wrap">
          <table class="data">
            <thead><tr><th>Waktu</th><th>Nama</th><th>Klub / Instansi</th><th>Jabatan</th></tr></thead>
            <tbody>
              ${state.attendance.map((a) => `
                <tr>
                  <td class="small muted">${esc(fmtTimeShort(a.checkin_at))}</td>
                  <td><strong>${esc(a.nama)}</strong></td>
                  <td>${esc(a.klub_instansi)}</td>
                  <td>${esc(a.jabatan)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `}
    </div>
  `;
}

function renderQaHtml(qas, qaOpen) {
  return `
    <div class="card">
      <div class="row between" style="margin-bottom:8px;">
        <h3 style="margin:0;">Ajukan Pertanyaan</h3>
        <span class="badge ${qaOpen ? 'badge-tm_live' : 'badge-tm_final'}">${qaOpen ? 'Sesi Dibuka' : 'Ditutup'}</span>
      </div>
      ${qaOpen ? `
        <form id="qa-form">
          <div class="grid-3">
            <label class="field">Nama Anda *<input id="qa-nama" required /></label>
            <label class="field">Klub / Instansi *<input id="qa-klub" required /></label>
            <label class="field">Topik / Kategori<input id="qa-kat" value="Teknis" placeholder="Start / Jadwal / Sertifikat" /></label>
          </div>
          <label class="field">Pertanyaan *<textarea id="qa-tanya" required placeholder="Tulis pertanyaan Anda secara jelas..."></textarea></label>
          <button type="submit" class="btn-primary">Kirim Pertanyaan</button>
        </form>
      ` : `<div class="empty small">Sesi tanya jawab saat ini ditutup.</div>`}
    </div>

    <div class="card">
      <h3 style="margin-bottom:10px;">Daftar Tanya Jawab (${qas.length})</h3>
      ${!qas.length ? `<div class="empty small">Belum ada pertanyaan yang ditampilkan.</div>` : qas.map((q) => `
        <div class="card-soft" style="margin-bottom:10px;">
          <div class="row" style="gap:6px;margin-bottom:6px;">
            <span class="badge">${esc(q.kategori)}</span>
            ${statusBadge(q.status)}
          </div>
          <div><strong>${esc(q.penanya_nama || 'Peserta')}</strong> <span class="muted small">(${esc(q.penanya_klub || '-')})</span></div>
          <p style="margin:6px 0;">${esc(q.pertanyaan)}</p>
          ${q.isi_menjadi ? `<div class="box-after"><div class="box-label">Jawaban Panitia</div>${esc(q.isi_menjadi)}</div>` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

function renderDecisionsHtml(decisions) {
  return `
    <div class="card">
      <h3 style="margin-bottom:10px;">Keputusan Final (Semula → Menjadi)</h3>
      ${!decisions.length ? `<div class="empty small">Belum ada keputusan final yang dicatat.</div>` : decisions.map((d) => `
        <div class="card-soft" style="margin-bottom:10px;${d.is_highlighted ? 'border-color:var(--accent);' : ''}">
          <div class="row" style="gap:6px;margin-bottom:6px;">
            <span class="badge">${esc(d.kategori)}</span>
            ${statusBadge(d.status)}
            ${d.is_highlighted ? `<span class="badge badge-tm_final">Keputusan Utama</span>` : ''}
          </div>
          <div style="font-weight:700;font-size:1.02rem;">${esc(d.judul || 'Keputusan')}</div>
          <div class="compare">
            <div class="box-before"><div class="box-label">Semula</div>${esc(d.isi_semula || '-')}</div>
            <div class="box-after"><div class="box-label">Menjadi</div>${esc(d.isi_menjadi || '-')}</div>
          </div>
          <div class="small muted" style="margin-top:6px;">PIC: ${esc(d.pic || '-')}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderActionsAndFilesHtml(actions, attachments) {
  return `
    <div class="card">
      <h3 style="margin-bottom:10px;">Tindak Lanjut / Action Items (${actions.length})</h3>
      ${!actions.length ? `<div class="empty small">Belum ada daftar tindak lanjut.</div>` : actions.map((a) => `
        <div class="card-soft" style="margin-bottom:8px;">
          <div class="row between">
            <strong>${esc(a.judul || a.kategori)}</strong>
            ${statusBadge(a.status)}
          </div>
          <p style="margin:6px 0 4px;">${esc(a.isi_menjadi || a.isi_semula || '-')}</p>
          <div class="small muted">PIC: ${esc(a.pic || '-')}</div>
        </div>
      `).join('')}
    </div>

    <div class="card">
      <h3 style="margin-bottom:10px;">Lampiran Dokumen (${attachments.length})</h3>
      ${!attachments.length ? `<div class="empty small">Belum ada dokumen lampiran.</div>` : attachments.map((f) => `
        <div class="card-soft row between" style="margin-bottom:8px;">
          <strong>${esc(f.name || 'Dokumen')}</strong>
          ${safeUrl(f.url) ? `<a class="btn btn-sm btn-primary" href="${esc(safeUrl(f.url))}" target="_blank" rel="noopener">Buka / Unduh</a>` : `<span class="small muted">URL tidak valid</span>`}
        </div>
      `).join('')}
    </div>
  `;
}

init();
