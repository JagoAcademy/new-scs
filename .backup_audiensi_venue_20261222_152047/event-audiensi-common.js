import { supabaseClient as supabase } from './supabase.js';
export { supabase };

export const STORAGE_BUCKET = 'audiensi-assets';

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
  ditolak: { label: 'Ditolak', cls: 'badge-ditolak' },
  tindak_lanjut: { label: 'Tindak Lanjut', cls: 'badge-tindak_lanjut' },
  selesai: { label: 'Selesai', cls: 'badge-selesai' },
};

export const ITEM_TYPE_LABEL = {
  qa: 'Tanya Jawab',
  decision: 'Keputusan Final',
  action_item: 'Tindak Lanjut',
};

export const DEFAULT_SIGNERS = [
  { role: 'Ketua Panitia', name: '', org: 'PT Teknologi Prestasi Indonesia', nip_id: '' },
  { role: 'Referee / Technical Delegate', name: '', org: 'F1Swimming', nip_id: '' },
  { role: 'Perwakilan Venue / Saksi', name: '', org: '', nip_id: '' },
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

export function slugify(text) {
  return String(text ?? '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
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

export function stageBadge(stage) {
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
