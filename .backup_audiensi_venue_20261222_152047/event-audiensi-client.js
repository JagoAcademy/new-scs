import './event-audiensi.css';
import {
  supabase,
  esc,
  safeUrl,
  fmtDateTime,
  fmtTimeShort,
  stageBadge,
  statusBadge,
  toast,
  getQuerySlug,
  isDeckOpenForInput,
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
};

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
  document.title = `${deck.title} | F1Swimming`;
  nav.innerHTML = `
    <a class="btn btn-sm" href="/event-audiensi-client.html">Daftar Event</a>
    <a class="btn btn-primary btn-sm" href="/event-audiensi-print.html?slug=${encodeURIComponent(deck.slug)}">Berita Acara / PDF</a>
  `;

  await refreshPublicData();
  renderPage();
}

async function renderDeckDirectory() {
  const { data, error } = await supabase
    .from('event_audiensi_decks')
    .select('slug,title,event_name,stage,meeting_at,venue,instansi_tujuan')
    .eq('is_published', true)
    .order('meeting_at', { ascending: false });

  if (error || !data?.length) {
    root.innerHTML = `<div class="card empty">Belum ada deck Audiensi atau Technical Meeting yang dipublikasikan.</div>`;
    return;
  }

  root.innerHTML = `
    <div class="card">
      <h2>Daftar Audiensi &amp; Technical Meeting</h2>
      <div class="grid-2">
        ${data.map((d) => `
          <a class="deck-item" href="/event-audiensi-client.html?slug=${encodeURIComponent(d.slug)}" style="text-decoration:none;">
            <div style="font-weight:700;margin-bottom:4px;">${esc(d.title)}</div>
            <div class="row" style="margin-bottom:6px;">${stageBadge(d.stage)}</div>
            <div class="small muted">${esc(d.venue || '-')} · ${esc(fmtDateTime(d.meeting_at))}</div>
          </a>
        `).join('')}
      </div>
    </div>
  `;
}

async function refreshPublicData() {
  const deckId = state.deck.id;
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

    <div id="client-panel-slides" class="${state.activeTab === 'slides' ? '' : 'hidden'}">${renderSlidesHtml()}</div>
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
      // TANPA .select() karena anon tidak memiliki grant SELECT pada event_audiensi_attendance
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

function renderSlidesHtml() {
  if (!state.slides.length) return `<div class="card empty">Belum ada slide materi yang diunggah.</div>`;
  const s = state.slides[state.slideIdx] || state.slides[0];
  const pct = ((state.slideIdx + 1) / state.slides.length) * 100;
  return `
    <div class="card">
      <div class="row between">
        <span class="badge badge-audiensi">${esc(s.category || 'Materi')}</span>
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
