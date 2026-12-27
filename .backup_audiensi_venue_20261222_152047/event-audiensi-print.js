import './event-audiensi.css';
import {
  supabase,
  STAGE_META,
  STATUS_META,
  esc,
  safeUrl,
  fmtDateTime,
  fmtTimeShort,
  getQuerySlug,
} from './event-audiensi-common.js';

const paper = document.getElementById('paper-root');
const chkSlides = document.getElementById('chk-slides');
const backLink = document.getElementById('back-link');

let state = { deck: null, items: [], attendance: [], includeSlides: false };

document.getElementById('btn-print').addEventListener('click', () => window.print());
chkSlides.addEventListener('change', () => {
  state.includeSlides = chkSlides.checked;
  renderPaper();
});

async function init() {
  const slug = getQuerySlug();
  if (!slug) {
    paper.innerHTML = `<p>Parameter <code>?slug=</code> belum diberikan. <a href="/event-audiensi-client.html">Pilih dari daftar event</a>.</p>`;
    return;
  }
  backLink.href = `/event-audiensi-client.html?slug=${encodeURIComponent(slug)}`;

  const { data: deck, error } = await supabase
    .from('event_audiensi_decks')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (error || !deck) {
    paper.innerHTML = `<p>Dokumen tidak ditemukan atau belum dipublikasikan.</p>`;
    return;
  }

  const [itemsRes, attRes] = await Promise.all([
    supabase
      .from('event_audiensi_items')
      .select('*')
      .eq('deck_id', deck.id)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true }),
    supabase
      .from('v_audiensi_attendance_public')
      .select('id,phase,nama,klub_instansi,jabatan,checkin_at')
      .eq('deck_id', deck.id)
      .order('checkin_at', { ascending: true }),
  ]);

  state.deck = deck;
  state.items = itemsRes.data || [];
  state.attendance = attRes.data || [];
  document.title = `Berita Acara - ${deck.title}`;
  renderPaper();
}

function renderPaper() {
  const d = state.deck;
  if (!d) return;
  const decisions = state.items.filter((x) => x.item_type === 'decision');
  const actions = state.items.filter((x) => x.item_type === 'action_item');
  const qas = state.items.filter((x) => x.item_type === 'qa');
  const signers = Array.isArray(d.signers_json) ? d.signers_json : [];
  const slides = Array.isArray(d.slides_json) ? d.slides_json : [];
  const docType = d.stage === 'audiensi' ? 'BERITA ACARA AUDIENSI' : 'BERITA ACARA TECHNICAL MEETING';
  const stageText = STAGE_META[d.stage]?.label || d.stage;

  paper.innerHTML = `
    <div class="kop">
      <div>
        <h1>F1SWIMMING</h1>
        <div class="org">PT Teknologi Prestasi Indonesia · Platform &amp; Manajemen Kompetisi Renang</div>
      </div>
      <div class="org" style="text-align:right;">
        <div><strong>Status:</strong> ${esc(stageText)}</div>
        ${d.locked_at ? `<div><strong>Disahkan:</strong> ${esc(fmtTimeShort(d.locked_at))} WIB</div>` : ''}
      </div>
    </div>

    <div class="ba-title">
      <h2>${esc(docType)}</h2>
      <div style="font-size:.9rem;margin-top:4px;">Nomor: ${esc(d.no_berita_acara || '-')}</div>
    </div>

    <table class="ba-meta">
      <tr><td style="width:170px;"><strong>Nama Event</strong></td><td>: ${esc(d.event_name || d.title)}</td></tr>
      <tr><td><strong>Agenda / Judul</strong></td><td>: ${esc(d.title)}</td></tr>
      <tr><td><strong>Instansi / Peserta</strong></td><td>: ${esc(d.instansi_tujuan || '-')}</td></tr>
      <tr><td><strong>Hari, Tanggal &amp; Jam</strong></td><td>: ${esc(fmtDateTime(d.meeting_at))}</td></tr>
      <tr><td><strong>Tempat / Venue</strong></td><td>: ${esc(d.venue || '-')}</td></tr>
    </table>

    <div class="ba-section">
      <h3>I. Ringkasan Pertemuan</h3>
      <p style="margin:0;font-size:.9rem;">${esc(d.ringkasan || 'Pertemuan dilaksanakan untuk membahas teknis penyelenggaraan serta kesepakatan bersama para pihak.')}</p>
    </div>

    <div class="ba-section">
      <h3>II. Keputusan Final (Perubahan: Semula → Menjadi)</h3>
      ${!decisions.length ? `<p style="font-size:.86rem;color:#475569;">Tidak ada perubahan atau keputusan tambahan yang dicatat.</p>` : `
        <table class="ba-table">
          <thead><tr><th style="width:32px;">No</th><th style="width:130px;">Kategori / Judul</th><th>Semula</th><th>Menjadi</th><th style="width:92px;">PIC / Status</th></tr></thead>
          <tbody>
            ${decisions.map((it, i) => `
              <tr>
                <td>${i + 1}</td>
                <td><strong>${esc(it.judul || '-')}</strong><br/><span style="font-size:.76rem;color:#475569;">${esc(it.kategori)}</span></td>
                <td>${esc(it.isi_semula || '-')}</td>
                <td>${esc(it.isi_menjadi || '-')}</td>
                <td>${esc(it.pic || '-')}<br/><strong>${esc(STATUS_META[it.status]?.label || it.status)}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `}
    </div>

    <div class="ba-section">
      <h3>III. Tindak Lanjut (Action Items)</h3>
      ${!actions.length ? `<p style="font-size:.86rem;color:#475569;">Tidak ada daftar tindak lanjut.</p>` : `
        <table class="ba-table">
          <thead><tr><th style="width:32px;">No</th><th style="width:140px;">Topik</th><th>Uraian Tindak Lanjut</th><th style="width:120px;">PIC</th><th style="width:90px;">Status</th></tr></thead>
          <tbody>
            ${actions.map((it, i) => `
              <tr>
                <td>${i + 1}</td>
                <td>${esc(it.judul || it.kategori)}</td>
                <td>${esc(it.isi_menjadi || it.isi_semula || '-')}</td>
                <td>${esc(it.pic || '-')}</td>
                <td>${esc(STATUS_META[it.status]?.label || it.status)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `}
    </div>

    <div class="ba-section">
      <h3>IV. Rekap Tanya Jawab (Q&amp;A)</h3>
      ${!qas.length ? `<p style="font-size:.86rem;color:#475569;">Tidak ada pertanyaan yang dicatat.</p>` : `
        <table class="ba-table">
          <thead><tr><th style="width:32px;">No</th><th style="width:130px;">Penanya</th><th>Pertanyaan</th><th>Jawaban Resmi</th></tr></thead>
          <tbody>
            ${qas.map((it, i) => `
              <tr>
                <td>${i + 1}</td>
                <td><strong>${esc(it.penanya_nama || '-')}</strong><br/><span style="font-size:.76rem;">${esc(it.penanya_klub || '')}</span></td>
                <td>${esc(it.pertanyaan || '-')}</td>
                <td>${esc(it.isi_menjadi || '-')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `}
    </div>

    <div class="ba-section">
      <h3>V. Lampiran Daftar Hadir (${state.attendance.length} Orang)</h3>
      ${!state.attendance.length ? `<p style="font-size:.86rem;color:#475569;">Belum ada daftar hadir tercatat.</p>` : `
        <table class="ba-table">
          <thead><tr><th style="width:32px;">No</th><th>Nama Lengkap</th><th>Klub / Instansi</th><th>Jabatan</th><th style="width:110px;">Waktu Hadir</th></tr></thead>
          <tbody>
            ${state.attendance.map((a, i) => `
              <tr>
                <td>${i + 1}</td>
                <td>${esc(a.nama)}</td>
                <td>${esc(a.klub_instansi)}</td>
                <td>${esc(a.jabatan)}</td>
                <td>${esc(fmtTimeShort(a.checkin_at))}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `}
    </div>

    ${signers.length ? `
      <div class="ba-section">
        <h3>VI. Pengesahan</h3>
        <div class="sign-grid">
          ${signers.map((s) => `
            <div class="sign-box">
              <div><strong>${esc(s.role || 'Penandatangan')}</strong></div>
              <div style="font-size:.78rem;color:#475569;">${esc(s.org || '')}</div>
              <div class="sign-space"></div>
              <div style="border-top:1px solid #0f172a;padding-top:4px;font-weight:700;">${esc(s.name || '( ........................ )')}</div>
              ${s.nip_id ? `<div style="font-size:.75rem;">ID/NIP: ${esc(s.nip_id)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}

    ${state.includeSlides && slides.length ? `
      <div class="ba-section page-break">
        <h3>VII. Lampiran Ringkasan Slide Materi</h3>
        ${slides.map((s, i) => `
          <div class="ba-slide-card">
            <div style="font-weight:700;margin-bottom:4px;">Slide ${i + 1}: ${esc(s.title)} <span style="font-weight:400;color:#475569;font-size:.8rem;">(${esc(s.category || 'Materi')})</span></div>
            <ul style="margin:4px 0 0;padding-left:18px;font-size:.85rem;">
              ${(Array.isArray(s.bullets) ? s.bullets : []).map((b) => `<li>${esc(b)}</li>`).join('')}
            </ul>
            ${safeUrl(s.image_url) ? `<img src="${esc(safeUrl(s.image_url))}" style="max-height:180px;max-width:100%;margin-top:6px;border-radius:4px;" alt="${esc(s.title)}" />` : ''}
          </div>
        `).join('')}
      </div>
    ` : ''}
  `;
}

init();
