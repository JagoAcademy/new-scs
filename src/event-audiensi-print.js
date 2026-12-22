import './event-audiensi.css';
import {
  supabase,
  STAGE_META,
  STATUS_META,
  detectDeckMode,
  esc,
  safeUrl,
  safeSigUrl,
  formatRupiah,
  fmtDateTime,
  fmtTimeShort,
  getQuerySlug,
  computeVenueTotals,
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

  const mode = detectDeckMode(deck);
  const queries = [
    supabase
      .from('event_audiensi_items')
      .select('*')
      .eq('deck_id', deck.id)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true }),
  ];
  if (mode !== 'venue_terms') {
    queries.push(
      supabase
        .from('v_audiensi_attendance_public')
        .select('id,phase,nama,klub_instansi,jabatan,checkin_at')
        .eq('deck_id', deck.id)
        .order('checkin_at', { ascending: true })
    );
  }
  const [itemsRes, attRes] = await Promise.all(queries);

  state.deck = deck;
  state.items = itemsRes.data || [];
  state.attendance = attRes?.data || [];
  document.title = `${mode === 'venue_terms' ? 'Terms & Conditions Venue' : 'Berita Acara'} - ${deck.title}`;
  renderPaper();
}

function renderPaper() {
  if (detectDeckMode(state.deck) === 'venue_terms') {
    return renderVenueTermsPaper();
  }
  return renderBeritaAcaraPaper();
}

function renderVenueTermsPaper() {
  const d = state.deck;
  const terms = state.items.filter((x) => x.item_type === 'venue_term');
  const actions = state.items.filter((x) => x.item_type === 'action_item');
  const slides = Array.isArray(d.slides_json) ? d.slides_json : [];
  const signers = Array.isArray(d.signers_json) ? d.signers_json : [];
  const p1 = signers[0] || { role: 'Pihak Pertama (Panitia Penyelenggara)', name: '', org: 'PT Teknologi Prestasi Indonesia', nip_id: '' };
  const p2 = signers[1] || { role: 'Pihak Kedua (Manajemen Venue)', name: '', org: d.venue || '', nip_id: '' };
  const vs = d.venue_sign_json && typeof d.venue_sign_json === 'object' ? d.venue_sign_json : {};
  const sig1 = safeSigUrl(vs.panitia_sig_data);
  const sig2 = safeSigUrl(vs.venue_sig_data);
  const vSum = computeVenueTotals(state.items);
  const stageText = d.stage === 'tm_final' ? 'Final (Terkunci)' : (d.stage === 'tm_live' ? 'Aktif / Negosiasi' : 'Draft');

  const respLabel = (it) => {
    if (it.venue_response_type === 'setuju') return 'SETUJU';
    if (it.venue_response_type === 'ubah_biaya') return 'UBAH BIAYA';
    if (it.venue_response_type === 'lainnya') return 'JAWABAN LAIN';
    return STATUS_META[it.status]?.label || 'Menunggu';
  };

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
      <h2>TERMS &amp; CONDITIONS PENGGUNAAN VENUE</h2>
      <div style="font-size:.9rem;margin-top:4px;">Nomor: ${esc(d.no_berita_acara || '-')}</div>
    </div>

    <table class="ba-meta">
      <tr><td style="width:170px;"><strong>Nama Event</strong></td><td>: ${esc(d.event_name || d.title)}</td></tr>
      <tr><td><strong>Perihal / Judul</strong></td><td>: ${esc(d.title)}</td></tr>
      <tr><td><strong>Pihak Venue / PIC</strong></td><td>: ${esc(d.instansi_tujuan || p2.org || '-')}</td></tr>
      <tr><td><strong>Lokasi Venue</strong></td><td>: ${esc(d.venue || '-')}</td></tr>
      <tr><td><strong>Tanggal Pelaksanaan</strong></td><td>: ${esc(fmtDateTime(d.meeting_at))}</td></tr>
    </table>

    <div class="ba-section">
      <h3>I. Ketentuan Umum &amp; Ruang Lingkup</h3>
      <p style="margin:0;font-size:.9rem;">${esc(d.ringkasan || 'Dokumen ini memuat ketentuan penggunaan venue, kesepakatan biaya, serta respon resmi kedua belah pihak sebagai dasar pelaksanaan event.')}</p>
    </div>

    <div class="ba-section">
      <h3>II. Rincian Klausul, Request &amp; Kesepakatan Biaya</h3>
      ${!terms.length ? `<p style="font-size:.86rem;color:#475569;">Belum ada klausul yang dicatat.</p>` : `
        <table class="ba-table">
          <thead>
            <tr>
              <th style="width:28px;">No</th>
              <th style="width:140px;">Klausul / Kategori</th>
              <th>Usulan Awal Panitia</th>
              <th style="width:92px;">Respon Venue</th>
              <th>Nominal Akhir / Tanggapan Venue</th>
            </tr>
          </thead>
          <tbody>
            ${terms.map((it, i) => `
              <tr>
                <td>${i + 1}</td>
                <td><strong>${esc(it.judul || '-')}</strong><br/><span style="font-size:.75rem;color:#475569;">${esc(it.kategori)}</span></td>
                <td>
                  ${it.isi_semula ? `<div>${esc(it.isi_semula)}</div>` : ''}
                  ${it.pertanyaan ? `<div style="font-size:.78rem;color:#334155;margin-top:2px;"><em>Req: ${esc(it.pertanyaan)}</em></div>` : ''}
                  ${it.nominal_awal !== null && it.nominal_awal !== undefined ? `<div style="margin-top:3px;font-weight:700;">${esc(formatRupiah(it.nominal_awal))}</div>` : ''}
                </td>
                <td style="font-weight:700;">${esc(respLabel(it))}</td>
                <td>
                  ${it.venue_proposed_nominal !== null && it.venue_proposed_nominal !== undefined
                    ? `<div style="font-weight:700;">${esc(formatRupiah(it.venue_proposed_nominal))}</div>`
                    : (it.venue_response_type === 'setuju' && it.nominal_awal !== null && it.nominal_awal !== undefined ? `<div style="font-weight:700;">${esc(formatRupiah(it.nominal_awal))}</div>` : '')}
                  ${it.venue_response_note ? `<div>${esc(it.venue_response_note)}</div>` : (!it.venue_response_type ? '-' : '')}
                  ${it.isi_menjadi ? `<div style="font-size:.78rem;color:#0f766e;margin-top:3px;"><strong>Final:</strong> ${esc(it.isi_menjadi)}</div>` : ''}
                </td>
              </tr>
            `).join('')}
            ${vSum.hasNominal ? `
              <tr style="background:#f1f5f9;font-weight:700;">
                <td colspan="2" style="text-align:right;">Total Estimasi Biaya</td>
                <td>${esc(formatRupiah(vSum.totalAwal))}</td>
                <td style="text-align:right;">Disepakati:</td>
                <td>${esc(formatRupiah(vSum.totalAkhir))}</td>
              </tr>
            ` : ''}
          </tbody>
        </table>
      `}
    </div>

    ${actions.length ? `
      <div class="ba-section">
        <h3>III. Tindak Lanjut &amp; Catatan Tambahan</h3>
        <table class="ba-table">
          <thead><tr><th style="width:28px;">No</th><th style="width:140px;">Topik</th><th>Uraian</th><th style="width:110px;">PIC</th></tr></thead>
          <tbody>
            ${actions.map((it, i) => `
              <tr>
                <td>${i + 1}</td>
                <td>${esc(it.judul || it.kategori)}</td>
                <td>${esc(it.isi_menjadi || it.isi_semula || '-')}</td>
                <td>${esc(it.pic || '-')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    ` : ''}

    <div class="ba-section">
      <h3>${actions.length ? 'IV' : 'III'}. Pengesahan Kedua Belah Pihak</h3>
      <p style="margin:0 0 8px;font-size:.86rem;">Demikian Terms &amp; Conditions ini disepakati bersama oleh kedua belah pihak untuk menjadi pedoman pelaksanaan event.</p>
      <div class="sign-grid-2">
        <div class="sign-box">
          <div><strong>${esc(p1.role || 'Pihak Pertama (Panitia Penyelenggara)')}</strong></div>
          <div style="font-size:.78rem;color:#475569;">${esc(p1.org || 'PT Teknologi Prestasi Indonesia')}</div>
          <div class="sign-space-img">
            ${sig1 ? `<img src="${esc(sig1)}" class="sign-img-print" alt="TTD Panitia" />` : ''}
          </div>
          <div style="border-top:1px solid #0f172a;padding-top:4px;font-weight:700;">${esc(p1.name || '( ........................ )')}</div>
          ${p1.nip_id ? `<div style="font-size:.75rem;">ID/NIP: ${esc(p1.nip_id)}</div>` : ''}
          ${vs.panitia_signed_at ? `<div style="font-size:.72rem;color:#475569;">TTD Digital: ${esc(fmtTimeShort(vs.panitia_signed_at))} WIB</div>` : ''}
        </div>

        <div class="sign-box">
          <div><strong>${esc(vs.venue_signed_role || p2.role || 'Pihak Kedua (Manajemen Venue)')}</strong></div>
          <div style="font-size:.78rem;color:#475569;">${esc(vs.venue_signed_org || p2.org || d.venue || '')}</div>
          <div class="sign-space-img">
            ${sig2 ? `<img src="${esc(sig2)}" class="sign-img-print" alt="TTD Venue" />` : ''}
          </div>
          <div style="border-top:1px solid #0f172a;padding-top:4px;font-weight:700;">${esc(vs.venue_signed_by || p2.name || '( ........................ )')}</div>
          ${p2.nip_id ? `<div style="font-size:.75rem;">ID/NIP: ${esc(p2.nip_id)}</div>` : ''}
          ${vs.venue_signed_at ? `<div style="font-size:.72rem;color:#475569;">TTD Digital: ${esc(fmtTimeShort(vs.venue_signed_at))} WIB</div>` : ''}
        </div>
      </div>
      ${vs.venue_signed_note ? `<div style="margin-top:10px;font-size:.82rem;color:#334155;"><strong>Catatan Pihak Venue:</strong> ${esc(vs.venue_signed_note)}</div>` : ''}
    </div>

    ${state.includeSlides && slides.length ? `
      <div class="ba-section page-break">
        <h3>Lampiran Ringkasan Slide Terms &amp; Conditions</h3>
        ${slides.map((s, i) => `
          <div class="ba-slide-card">
            <div style="font-weight:700;margin-bottom:4px;">Slide ${i + 1}: ${esc(s.title)} <span style="font-weight:400;color:#475569;font-size:.8rem;">(${esc(s.category || 'Terms')})</span></div>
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

function renderBeritaAcaraPaper() {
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
