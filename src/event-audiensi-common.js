import { supabaseClient as supabase } from './supabase.js';
export { supabase };

export const STORAGE_BUCKET = 'audiensi-assets';

export const MODE_META = {
  audiensi: { label: 'Audiensi', cls: 'badge-audiensi' },
  tm: { label: 'Technical Meeting', cls: 'badge-tm_live' },
  venue_terms: { label: 'Venue Terms', cls: 'badge-venue' },
};

export const STAGE_META = {
  audiensi: { label: 'Audiensi', cls: 'badge-audiensi' },
  tm_draft: { label: 'TM Draft', cls: 'badge-tm_draft' },
  tm_live: { label: 'TM Live', cls: 'badge-tm_live' },
  tm_final: { label: 'TM Final (Terkunci)', cls: 'badge-tm_final' },
};

export const STATUS_META = {
  pending: { label: 'Menunggu', cls: 'badge-pending' },
  dijawab: { label: 'Dijawab', cls: 'badge-dijawab' },
  disepakati: { label: 'Disepakati', cls: 'badge-disepakati' },
  revisi_biaya: { label: 'Ubah Biaya', cls: 'badge-revisi_biaya' },
  catatan_lain: { label: 'Jawaban Lain', cls: 'badge-catatan_lain' },
  ditolak: { label: 'Ditolak', cls: 'badge-ditolak' },
  tindak_lanjut: { label: 'Tindak Lanjut', cls: 'badge-tindak_lanjut' },
  selesai: { label: 'Selesai', cls: 'badge-selesai' },
};

export const ITEM_TYPE_LABEL = {
  qa: 'Tanya Jawab',
  decision: 'Keputusan Final',
  action_item: 'Tindak Lanjut',
  venue_term: 'Klausul Venue',
};

export const DEFAULT_SIGNERS = [
  { role: 'Ketua Panitia', name: '', org: 'PT Teknologi Prestasi Indonesia', nip_id: '' },
  { role: 'Referee / Technical Delegate', name: '', org: 'F1Swimming', nip_id: '' },
  { role: 'Perwakilan Venue / Saksi', name: '', org: '', nip_id: '' },
];

export const DEFAULT_VENUE_SIGNERS = [
  { role: 'Pihak Pertama (Panitia Penyelenggara)', name: '', org: 'PT Teknologi Prestasi Indonesia', nip_id: '' },
  { role: 'Pihak Kedua (Manajemen / Perwakilan Venue)', name: '', org: '', nip_id: '' },
];

export const TEMPLATE_AUDIENSI = [
  {
    id: 'aud-1',
    title: 'Profil & Visi Penyelenggaraan',
    category: 'Pembuka',
    bullets: [
      'Event renang modern terintegrasi platform digital F1Swimming',
      'Fokus pembinaan atlet usia dini dan pengalaman peserta yang tertib',
      'Transparansi hasil lomba real-time dan dokumentasi terukur',
    ],
    image_url: '',
    caption: '',
  },
  {
    id: 'aud-2',
    title: 'Konsep Teknis, Keamanan & Alur Kolam',
    category: 'Operasional',
    bullets: [
      'Pembagian gelombang pemanasan untuk menjaga keselamatan lintasan',
      'Alur call room, start, pencatatan waktu, dan UPP terstandar',
      'Koordinasi pengawasan kualitas air dan tim medis siaga',
    ],
    image_url: '',
    caption: '',
  },
  {
    id: 'aud-3',
    title: 'Eksposur Brand & Dampak Kemitraan',
    category: 'Kemitraan',
    bullets: [
      'Titik eksposur fisik di venue dan digital di halaman live result',
      'Potensi kehadiran atlet, pelatih, dan keluarga selama hari lomba',
      'Laporan pasca-event dan berita acara resmi untuk mitra',
    ],
    image_url: '',
    caption: '',
  },
  {
    id: 'aud-4',
    title: 'Dukungan yang Dibutuhkan & Tindak Lanjut',
    category: 'Penutup',
    bullets: [
      'Konfirmasi ketersediaan venue, jadwal uji coba, dan perizinan',
      'Penunjukan PIC koordinasi masing-masing pihak',
      'Pengesahan kesimpulan audiensi melalui berita acara digital',
    ],
    image_url: '',
    caption: '',
  },
];

export const TEMPLATE_TM = [
  {
    id: 'tm-1',
    title: 'Pembukaan Technical Meeting',
    category: 'Pembuka',
    bullets: [
      'Pelatih & official wajib mengisi daftar hadir melalui QR di layar',
      'Semua perubahan yang disepakati dicatat resmi pada berita acara',
    ],
    image_url: '',
    caption: '',
  },
  {
    id: 'tm-2',
    title: 'Pemanasan, Call Room & Tata Tertib',
    category: 'Teknis',
    bullets: [
      'Pemanasan dibagi per gelombang untuk mencegah kepadatan lintasan',
      'Atlet masuk call room sesuai panggilan nomor seri dari panitia',
      'Hanya atlet bertanding dan panitia yang berada di area start',
    ],
    image_url: '',
    caption: '',
  },
  {
    id: 'tm-3',
    title: 'Aturan Start, Diskualifikasi & Protes',
    category: 'Peraturan',
    bullets: [
      'Keputusan aba-aba start dan pelanggaran berada pada kewenangan referee',
      'Protes diajukan resmi oleh official terdaftar sesuai ketentuan juknis',
    ],
    image_url: '',
    caption: '',
  },
  {
    id: 'tm-4',
    title: 'Live Result, Sertifikat & UPP',
    category: 'Hasil',
    bullets: [
      'Hasil seri dan klasemen medali tampil real-time di F1Swimming',
      'Koreksi penulisan nama sertifikat diajukan sebelum sesi berakhir',
      'Harap segera menuju area UPP setelah pengumuman pemenang',
    ],
    image_url: '',
    caption: '',
  },
];

export const TEMPLATE_VENUE = [
  {
    id: 'ven-1',
    title: 'Gambaran Event, Tanggal & Pembagian Sesi',
    category: 'Jadwal',
    bullets: [
      'Pelaksanaan dibagi per sesi kelompok umur agar area kolam tidak padat',
      'Akses loading panitia dibuka lebih awal untuk instalasi lintasan & sound',
      'Jadwal akhir dikunci bersama setelah penandatanganan Terms & Conditions',
    ],
    image_url: '',
    caption: '',
  },
  {
    id: 'ven-2',
    title: 'Area Steril Kolam & Fasilitas Pendukung',
    category: 'Operasional',
    bullets: [
      'Area pinggir kolam steril bagi non-atlet di luar jadwal pemanasan',
      'Pengaturan titik booth sponsor/tenant dan akses listrik & air bersih',
      'Koordinasi kebersihan ruang bilas, toilet, serta jalur evakuasi medis',
    ],
    image_url: '',
    caption: '',
  },
  {
    id: 'ven-3',
    title: 'Skema Biaya, Down Payment & Garansi Layanan',
    category: 'Biaya',
    bullets: [
      'Rincian biaya sewa venue, DP penguncian tanggal, dan pelunasan transparan',
      'Opsi garansi minimum F&B atau paket makan bersama dengan resto venue',
      'Setiap perubahan nominal dicatat pada tab Respon & Biaya di portal ini',
    ],
    image_url: '',
    caption: '',
  },
  {
    id: 'ven-4',
    title: 'Ketentuan Keamanan, Force Majeure & Pengesahan',
    category: 'Legal',
    bullets: [
      'Keselamatan air, pengawasan kolam, dan izin operasional dikoordinasikan bersama',
      'Mekanisme penjadwalan ulang bila terjadi kondisi kahar (force majeure)',
      'Dokumen disahkan oleh 2 pihak (Panitia & Venue) dan siap dicetak PDF A4',
    ],
    image_url: '',
    caption: '',
  },
];

export function detectDeckMode(deck) {
  if (!deck) return 'audiensi';
  if (deck.deck_mode === 'venue_terms' || deck.deck_mode === 'tm' || deck.deck_mode === 'audiensi') {
    return deck.deck_mode;
  }
  return deck.stage === 'audiensi' ? 'audiensi' : 'tm';
}

export function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeUrl(url) {
  const s = String(url ?? '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s) || s.startsWith('/')) return s;
  return '';
}

export function safeSigUrl(url) {
  const s = String(url ?? '').trim();
  if (!s) return '';
  if (/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(s)) return s;
  return safeUrl(s);
}

export function slugify(text) {
  return String(text ?? '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function formatRupiah(val) {
  if (val === null || val === undefined || val === '') return '-';
  const num = Number(val);
  if (!Number.isFinite(num)) return '-';
  return 'Rp ' + Math.round(num).toLocaleString('id-ID');
}

export function parseRupiah(val) {
  const clean = String(val ?? '').replace(/[^0-9]/g, '');
  if (!clean) return null;
  const num = Number(clean);
  return Number.isFinite(num) ? num : null;
}

export function fmtDateTime(iso) {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d) + ' WIB';
}

export function fmtTimeShort(iso) {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

export function fmtDateInput(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const parts = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
  return parts.replace(' ', 'T');
}

export function toIsoWib(localVal) {
  const s = String(localVal ?? '').trim();
  if (!s) return null;
  if (s.includes('+') || s.endsWith('Z')) return new Date(s).toISOString();
  const base = s.length === 16 ? `${s}:00+07:00` : `${s}+07:00`;
  const d = new Date(base);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

export function modeBadge(mode) {
  const m = MODE_META[mode] || MODE_META.audiensi;
  return `<span class="badge ${m.cls}">${esc(m.label)}</span>`;
}

export function stageBadge(stage, mode = '') {
  if (mode === 'venue_terms') {
    if (stage === 'tm_final') return `<span class="badge badge-tm_final">Venue Final (Terkunci)</span>`;
    if (stage === 'tm_live') return `<span class="badge badge-venue">Venue Live</span>`;
    return `<span class="badge badge-tm_draft">Venue Draft</span>`;
  }
  const m = STAGE_META[stage] || { label: stage || '-', cls: '' };
  return `<span class="badge ${m.cls}">${esc(m.label)}</span>`;
}

export function statusBadge(status) {
  const m = STATUS_META[status] || { label: status || '-', cls: '' };
  return `<span class="badge ${m.cls}">${esc(m.label)}</span>`;
}

export function qrImgUrl(targetUrl) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=${encodeURIComponent(targetUrl)}`;
}

let toastTimer = null;
export function toast(msg, isErr = false) {
  let el = document.getElementById('audiensi-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'audiensi-toast';
    document.body.appendChild(el);
  }
  el.className = `toast${isErr ? ' err' : ''}`;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast('Link berhasil disalin');
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    toast('Link berhasil disalin');
  }
}

export function getQuerySlug() {
  return new URLSearchParams(window.location.search).get('slug')?.trim() || '';
}

export function isDeckOpenForInput(deck, flagKey) {
  return Boolean(deck && deck.is_published && deck[flagKey] && deck.stage !== 'tm_final' && !deck.locked_at);
}

export function isVenueOpenForInput(deck) {
  return Boolean(
    deck &&
    detectDeckMode(deck) === 'venue_terms' &&
    deck.is_published &&
    deck.venue_open &&
    deck.stage !== 'tm_final' &&
    !deck.locked_at
  );
}

export function computeVenueTotals(items) {
  let totalAwal = 0;
  let totalAkhir = 0;
  let hasNominal = false;
  let agreed = 0;
  let revised = 0;
  let other = 0;
  let waiting = 0;

  for (const it of items) {
    if (it.item_type !== 'venue_term') continue;
    const awal = it.nominal_awal !== null && it.nominal_awal !== undefined ? Number(it.nominal_awal) : null;
    const counter = it.venue_proposed_nominal !== null && it.venue_proposed_nominal !== undefined ? Number(it.venue_proposed_nominal) : null;

    if (awal !== null && Number.isFinite(awal)) {
      totalAwal += awal;
      hasNominal = true;
    }
    if (it.venue_response_type === 'ubah_biaya' && counter !== null && Number.isFinite(counter)) {
      totalAkhir += counter;
      hasNominal = true;
    } else if (awal !== null && Number.isFinite(awal) && it.status !== 'ditolak') {
      totalAkhir += awal;
    }

    if (it.venue_response_type === 'setuju' || it.status === 'disepakati') agreed++;
    else if (it.venue_response_type === 'ubah_biaya' || it.status === 'revisi_biaya') revised++;
    else if (it.venue_response_type === 'lainnya' || it.status === 'catatan_lain') other++;
    else waiting++;
  }

  return {
    total: agreed + revised + other + waiting,
    agreed,
    revised,
    other,
    waiting,
    totalAwal,
    totalAkhir,
    hasNominal,
  };
}

export function setupSignaturePad(canvas) {
  if (!canvas) return { clear() {}, isEmpty: () => true, toDataURL: () => '' };
  const ctx = canvas.getContext('2d');
  const W = 560;
  const H = 200;
  canvas.width = W;
  canvas.height = H;

  const paintBg = () => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(28, H - 36);
    ctx.lineTo(W - 28, H - 36);
    ctx.stroke();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };
  paintBg();

  let drawing = false;
  let hasStroke = false;
  let last = null;

  const getPos = (e) => {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * W,
      y: ((e.clientY - r.top) / r.height) * H,
    };
  };

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    canvas.setPointerCapture?.(e.pointerId);
    drawing = true;
    last = getPos(e);
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    e.preventDefault();
    const p = getPos(e);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last = p;
    hasStroke = true;
  });

  const endDraw = () => { drawing = false; last = null; };
  canvas.addEventListener('pointerup', endDraw);
  canvas.addEventListener('pointercancel', endDraw);
  canvas.addEventListener('pointerleave', endDraw);

  return {
    clear() {
      hasStroke = false;
      paintBg();
    },
    isEmpty: () => !hasStroke,
    toDataURL: () => (hasStroke ? canvas.toDataURL('image/png') : ''),
  };
}
