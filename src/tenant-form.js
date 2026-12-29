import { supabaseClient } from './supabase.js';

let currentEventId = null;
let eventRecord = null;
let tenantForms = [];
let storeStalls = [];
let lastSubmittedForm = null;
let isAdminUnlocked = false;

const el = (id) => document.getElementById(id);
const escapeHtml = (str) =>
    String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const formatRp = (num) => {
    const n = Number(num || 0);
    if (!Number.isFinite(n) || n <= 0) return 'Rp 0 / Barter';
    return 'Rp ' + n.toLocaleString('id-ID');
};

function showAlert(msg, type = 'info', extraHtml = '') {
    const box = el('tfAlertBox');
    if (!box) return;
    box.className = 'p-3.5 rounded-2xl text-xs font-bold border leading-relaxed ';
    if (type === 'error') box.className += 'bg-red-50 border-red-200 text-red-800';
    else if (type === 'success') box.className += 'bg-emerald-50 border-emerald-200 text-emerald-800';
    else box.className += 'bg-cyan-50 border-cyan-200 text-cyan-900';
    box.innerHTML = escapeHtml(msg) + extraHtml;
    box.classList.remove('hidden');
}

function parseIsoDate(iso) {
    const m = String(iso || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function formatIndoDate(iso) {
    const d = parseIsoDate(iso);
    if (!d) return String(iso || '-');
    return d.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

function getHMinusOneIso(iso) {
    const d = parseIsoDate(iso);
    if (!d) return '';
    d.setDate(d.getDate() - 1);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

function getEventMeta() {
    const cfg = eventRecord?.config || {};
    const eventName = eventRecord?.event_name || 'Event Renang';
    const hDayIso = eventRecord?.event_date || eventRecord?.start_date || '';
    const hMinusIso = getHMinusOneIso(hDayIso);
    const hDayText = hDayIso ? formatIndoDate(hDayIso) : 'Sesuai jadwal panitia';
    const hMinusText = hMinusIso ? formatIndoDate(hMinusIso) : 'H-1 acara';
    const venueParts = [cfg.nama_kolam, eventRecord?.kota, eventRecord?.provinsi].filter(Boolean);
    const venueText = venueParts.join(', ') || 'Venue Acara';
    const organizerWa = String(cfg.contact_wa || cfg.no_wa_panitia || '').replace(/[^0-9]/g, '').replace(/^0/, '62');
    return { eventName, hDayIso, hDayText, hMinusText, venueText, organizerWa };
}

async function resolveEventId() {
    const params = new URLSearchParams(window.location.search);
    const pId = params.get('id') || params.get('event');
    if (pId) return pId;

    const host = window.location.hostname.toLowerCase();
    if (host.endsWith('.f1swimming.com')) {
        const sub = host.replace('.f1swimming.com', '');
        if (sub && sub !== 'www') {
            const { data } = await supabaseClient
                .from('events')
                .select('id')
                .eq('subdomain', sub)
                .single();
            if (data?.id) return data.id;
        }
    }
    return null;
}

async function fetchEventData() {
    const { data: rpcData, error: rpcErr } = await supabaseClient.rpc('get_public_ticket_event_info', {
        p_event_id: String(currentEventId)
    });
    if (!rpcErr && rpcData?.event) {
        eventRecord = rpcData.event;
    } else {
        const { data: evRow, error: evErr } = await supabaseClient
            .from('events')
            .select('*')
            .eq('id', currentEventId)
            .single();
        if (evErr || !evRow) throw new Error('Data event tidak ditemukan.');
        eventRecord = evRow;
    }

    const cfg = eventRecord.config || {};
    tenantForms = Array.isArray(cfg.store_tenant_forms) ? cfg.store_tenant_forms : [];
    storeStalls = Array.isArray(cfg.store_stalls) ? cfg.store_stalls : [];
}

async function saveTenantFormsMutator(mutateFn) {
    const { data: latestRow, error: fetchErr } = await supabaseClient
        .from('events')
        .select('config')
        .eq('id', currentEventId)
        .single();
    if (fetchErr) throw fetchErr;

    const latestCfg = latestRow?.config || eventRecord?.config || {};
    const currentList = Array.isArray(latestCfg.store_tenant_forms) ? [...latestCfg.store_tenant_forms] : [];
    const nextList = mutateFn(currentList);
    const mergedCfg = {
        ...latestCfg,
        store_tenant_forms: nextList
    };

    const { error: upErr } = await supabaseClient
        .from('events')
        .update({ config: mergedCfg })
        .eq('id', currentEventId);
    if (upErr) throw upErr;

    eventRecord.config = mergedCfg;
    tenantForms = nextList;
}

async function compressImageFile(file, maxWidth = 900, quality = 0.8) {
    return new Promise((resolve) => {
        if (!file || !file.type.startsWith('image/')) return resolve(file);
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let w = img.width;
                let h = img.height;
                if (w > maxWidth) {
                    h = Math.round((h * maxWidth) / w);
                    w = maxWidth;
                }
                canvas.width = w;
                canvas.height = h;
                canvas.getContext('2d').drawImage(img, 0, 0, w, h);
                canvas.toBlob(
                    (blob) => {
                        if (!blob) return resolve(file);
                        resolve(new File([blob], `${Date.now()}.jpg`, { type: 'image/jpeg' }));
                    },
                    'image/jpeg',
                    quality
                );
            };
            img.onerror = () => resolve(file);
            img.src = e.target.result;
        };
        reader.onerror = () => resolve(file);
        reader.readAsDataURL(file);
    });
}

async function uploadLogoIfSelected() {
    const file = el('tfLogoFile')?.files?.[0];
    if (!file) return '';
    try {
        const compressed = await compressImageFile(file);
        const path = `tenant_logo_${currentEventId}_${Date.now()}.jpg`;
        const { error } = await supabaseClient.storage
            .from('bukti-transaksi')
            .upload(path, compressed, { upsert: true });
        if (error) throw error;
        const { data } = supabaseClient.storage.from('bukti-transaksi').getPublicUrl(path);
        return data.publicUrl || '';
    } catch (err) {
        console.warn('Upload logo dilewati:', err.message);
        return '';
    }
}

// ==================== DYNAMIC ELECTRICAL ROWS ====================
function addElectricalRow(item = { name: '', qty: 1, watt: '' }) {
    const container = el('electricalRows');
    if (!container) return;
    const row = document.createElement('div');
    row.className = 'elec-row grid grid-cols-12 gap-2 items-center';
    row.innerHTML = `
        <div class="col-span-5 sm:col-span-6">
            <input type="text" class="elec-name w-full px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs" placeholder="Mesin warmer / lampu" value="${escapeHtml(item.name || '')}">
        </div>
        <div class="col-span-2">
            <input type="number" min="1" class="elec-qty w-full px-2 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs text-center font-bold" value="${Number(item.qty || 1)}" title="Jumlah unit">
        </div>
        <div class="col-span-3">
            <input type="number" min="0" class="elec-watt w-full px-2 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold" placeholder="Watt/unit" value="${escapeHtml(item.watt ?? '')}">
        </div>
        <div class="col-span-2 sm:col-span-1 flex justify-end">
            <button type="button" class="btn-del-elec w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-black cursor-pointer">&times;</button>
        </div>
    `;
    row.querySelector('.btn-del-elec').addEventListener('click', () => {
        if (container.querySelectorAll('.elec-row').length <= 1) {
            row.querySelector('.elec-name').value = '';
            row.querySelector('.elec-qty').value = '1';
            row.querySelector('.elec-watt').value = '';
        } else {
            row.remove();
        }
        recalcTotalWatt();
    });
    row.querySelectorAll('input').forEach((inp) => inp.addEventListener('input', recalcTotalWatt));
    container.appendChild(row);
    recalcTotalWatt();
}

function readElectricalItems() {
    const items = [];
    let total = 0;
    document.querySelectorAll('#electricalRows .elec-row').forEach((row) => {
        const name = row.querySelector('.elec-name')?.value.trim() || '';
        const qty = Math.max(1, Number(row.querySelector('.elec-qty')?.value || 1));
        const watt = Math.max(0, Number(row.querySelector('.elec-watt')?.value || 0));
        if (name || watt > 0) {
            const subtotal = qty * watt;
            total += subtotal;
            items.push({ name: name || 'Alat listrik', qty, watt, subtotal });
        }
    });
    return { items, total };
}

function recalcTotalWatt() {
    const { total } = readElectricalItems();
    const disp = el('tfTotalWattDisplay');
    const warn = el('tfWattWarning');
    if (disp) disp.textContent = `${total.toLocaleString('id-ID')} Watt`;
    if (!warn) return;
    if (total > 1300) {
        warn.className = 'p-2.5 rounded-xl text-[11px] font-bold border bg-red-50 border-red-200 text-red-800';
        warn.textContent = `⚠️ Daya cukup besar (${total.toLocaleString('id-ID')} W). Panitia akan mengecek ketersediaan jalur MCB venue & kemungkinan penyesuaian daya sebelum ACC.`;
        warn.classList.remove('hidden');
    } else if (total > 900) {
        warn.className = 'p-2.5 rounded-xl text-[11px] font-bold border bg-amber-50 border-amber-200 text-amber-800';
        warn.textContent = `ℹ️ Daya sedang (${total.toLocaleString('id-ID')} W). Wajib bawa kabel rol sendiri dan tunggu penetapan titik colokan panitia.`;
        warn.classList.remove('hidden');
    } else {
        warn.classList.add('hidden');
    }
}

// ==================== PDF TEMPLATES (PURE HEX INLINE CSS — AMAN DARI OKLCH) ====================
function chk(condition) {
    return condition ? '&#9745;' : '&#9744;';
}

function fieldVal(val, blankLine = '____________________________________') {
    const clean = String(val ?? '').trim();
    return clean ? escapeHtml(clean) : `<span style="color:#94a3b8;">${blankLine}</span>`;
}

function buildFormPdfHtml(sub = null) {
    const meta = getEventMeta();
    const isBlank = !sub;
    const committeeNeeds = Array.isArray(sub?.need_from_committee) ? sub.need_from_committee : [];
    const elecItems = Array.isArray(sub?.electrical_items) ? sub.electrical_items : [];
    const printedAt = new Date().toLocaleString('id-ID');

    const elecRowsHtml = isBlank
        ? [1, 2, 3]
              .map(
                  (i) => `
            <tr>
                <td style="border:1px solid #cbd5e1; padding:6px; text-align:center; color:#94a3b8;">${i}</td>
                <td style="border:1px solid #cbd5e1; padding:6px;">&nbsp;</td>
                <td style="border:1px solid #cbd5e1; padding:6px; text-align:center;">&nbsp;</td>
                <td style="border:1px solid #cbd5e1; padding:6px; text-align:right;">&nbsp;</td>
                <td style="border:1px solid #cbd5e1; padding:6px; text-align:right;">&nbsp;</td>
            </tr>`
              )
              .join('')
        : elecItems.length > 0
        ? elecItems
              .map(
                  (it, idx) => `
            <tr>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:center;">${idx + 1}</td>
                <td style="border:1px solid #cbd5e1; padding:5px;">${escapeHtml(it.name)}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:center;">${Number(it.qty || 1)}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:right;">${Number(it.watt || 0).toLocaleString('id-ID')} W</td>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:right; font-weight:bold;">${Number(it.subtotal || 0).toLocaleString('id-ID')} W</td>
            </tr>`
              )
              .join('')
        : `<tr><td colspan="5" style="border:1px solid #cbd5e1; padding:6px; text-align:center; color:#64748b;">Tidak ada alat listrik yang didaftarkan</td></tr>`;

    return `
    <div style="font-family:Arial,Helvetica,sans-serif; color:#0f172a; background:#ffffff; font-size:10.5px; line-height:1.42; padding:6px 8px;">
        <!-- KOP HALAMAN 1 -->
        <div style="border-bottom:3px solid #0f172a; padding-bottom:8px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:flex-end; gap:12px;">
            <div>
                <div style="font-size:9px; font-weight:bold; color:#0891b2; letter-spacing:1px; text-transform:uppercase;">FORMULIR KEBUTUHAN TENANT F&amp;B / BOOTH</div>
                <div style="font-size:16px; font-weight:bold; color:#0f172a; text-transform:uppercase; margin-top:2px;">${escapeHtml(meta.eventName)}</div>
                <div style="font-size:10px; color:#334155; margin-top:2px;">Lokasi: <strong>${escapeHtml(meta.venueText)}</strong> &bull; Hari H: <strong>${escapeHtml(meta.hDayText)}</strong></div>
            </div>
            <div style="text-align:right; font-size:9.5px; color:#475569; min-width:140px;">
                <div>Kode: <strong style="font-family:monospace; color:#0f172a;">${isBlank ? 'BLANK-FORM' : escapeHtml(sub.id)}</strong></div>
                <div>Status: <strong style="color:${isBlank ? '#475569' : sub.status === 'ACC' ? '#059669' : '#d97706'};">${isBlank ? 'Siap Diisi' : escapeHtml(sub.status || 'Pending')}</strong></div>
                <div>Cetak: ${escapeHtml(printedAt)}</div>
            </div>
        </div>

        <!-- A. IDENTITAS -->
        <div style="border:1px solid #cbd5e1; border-radius:6px; margin-bottom:9px; page-break-inside:avoid; break-inside:avoid; overflow:hidden;">
            <div style="background:#f1f5f9; border-bottom:1px solid #cbd5e1; padding:5px 9px; font-weight:bold; font-size:10px; color:#0f172a; text-transform:uppercase;">A. Identitas Brand &amp; Narahubung</div>
            <table style="width:100%; border-collapse:collapse; font-size:10px;">
                <tr>
                    <td style="width:32%; padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Nama Brand / Usaha &amp; Cabang</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; font-weight:bold;">${isBlank ? '' : fieldVal(sub.brand_name)}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Kategori Usaha</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${isBlank ? '' : fieldVal(sub.brand_category)}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Nama PIC &amp; No. WA (Hari H)</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${isBlank ? 'Nama: _________________________ &nbsp; WA: ______________________' : `${escapeHtml(sub.pic_name)} &bull; ${escapeHtml(sub.pic_wa)}`}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Instagram / Medsos &amp; Jumlah Kru</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${isBlank ? 'IG: ________________________ &nbsp; Kru: _____ orang' : `${escapeHtml(sub.social_media || '-')} &bull; <strong>${Number(sub.crew_count || 0)} orang</strong>`}</td>
                </tr>
                <tr>
                    <td style="padding:5px 9px; color:#475569; vertical-align:top;">Daftar Menu Utama &amp; Kisaran Harga</td>
                    <td style="padding:5px 9px; ${isBlank ? 'height:32px;' : ''}">${isBlank ? '' : fieldVal(sub.menu_summary, '-')}</td>
                </tr>
            </table>
        </div>

        <!-- B. PENAWARAN HARGA, KOMPLEMEN & SPONSORSHIP -->
        <div style="border:1px solid #cbd5e1; border-radius:6px; margin-bottom:9px; page-break-inside:avoid; break-inside:avoid; overflow:hidden;">
            <div style="background:#f1f5f9; border-bottom:1px solid #cbd5e1; padding:5px 9px; font-weight:bold; font-size:10px; color:#0f172a; text-transform:uppercase;">B. Penawaran Harga, Komplemen &amp; Sponsorship</div>
            <table style="width:100%; border-collapse:collapse; font-size:10px;">
                <tr>
                    <td style="width:32%; padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Skema &amp; Penawaran Booth (3&times;3 m)</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${isBlank ? 'Rp ________________________ &nbsp; (Skema: ________________________)' : `<strong>${formatRp(sub.offer_price)}</strong> &bull; ${escapeHtml(sub.deal_scheme || '-')}`}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Komplemen untuk Panitia</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">
                        ${isBlank
                            ? '&#9744; Ya &nbsp; &#9744; Tidak &nbsp;&nbsp; Jenis/Qty: _________________________ &nbsp; Jam Ambil: ____________'
                            : `${chk(sub.has_comp === 'Ya')} Ya &nbsp; ${chk(sub.has_comp !== 'Ya')} Tidak ${sub.has_comp === 'Ya' ? ` &bull; ${escapeHtml(sub.comp_type || '-')} (${escapeHtml(sub.comp_qty || '-')} porsi/pcs, jam ${escapeHtml(sub.comp_time || '-')})` : ''}`}
                    </td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Dukungan Tambahan Lain</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${isBlank ? '' : fieldVal(sub.extra_support, '-')}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; color:#475569;">Penempatan Logo di Materi Acara</td>
                    <td style="padding:4px 9px;">
                        ${isBlank
                            ? '&#9744; Ya &nbsp; &#9744; Tidak &nbsp;&nbsp; File/Link Logo (PNG/SVG): _________________________________'
                            : `${chk(sub.want_logo === 'Ya')} Ya &nbsp; ${chk(sub.want_logo !== 'Ya')} Tidak ${sub.logo_url ? ` &bull; <span style="font-size:9px; color:#0891b2;">${escapeHtml(sub.logo_url)}</span>` : ''}`}
                    </td>
                </tr>
            </table>
        </div>

        <!-- C. DAFTAR BARANG YANG DIBAWA -->
        <div style="border:1px solid #cbd5e1; border-radius:6px; margin-bottom:9px; page-break-inside:avoid; break-inside:avoid; overflow:hidden;">
            <div style="background:#f1f5f9; border-bottom:1px solid #cbd5e1; padding:5px 9px; font-weight:bold; font-size:10px; color:#0f172a; text-transform:uppercase;">C. Daftar Barang yang Dibawa (&ldquo;Naruh Apa Saja&rdquo;)</div>
            <table style="width:100%; border-collapse:collapse; font-size:10px;">
                <tr>
                    <td style="width:32%; padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Kompor Gas / Listrik &amp; Tabung</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${isBlank ? '_____________________________________________ (wajib persetujuan panitia)' : fieldVal(sub.equip_stove, 'Tidak membawa')}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Mesin Warmer / Etalase Pemanas</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${isBlank ? '' : fieldVal(sub.equip_warmer, 'Tidak membawa')}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Alat Lainnya (rice cooker, cooler, dll.)</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${isBlank ? '' : fieldVal(sub.equip_other, '-')}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Meja / Kursi / Rak Sendiri</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${isBlank ? '' : fieldVal(sub.furn_own, '-')}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Standing Banner / Backdrop &amp; Ukuran</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${isBlank ? '' : fieldVal(sub.display_media, '-')}</td>
                </tr>
                <tr>
                    <td style="padding:5px 9px; color:#475569;">Kebutuhan Fasilitas dari Panitia</td>
                    <td style="padding:5px 9px;">
                        ${chk(committeeNeeds.includes('Tenda 3x3 m'))} Tenda 3&times;3 m &nbsp;&nbsp;
                        ${chk(committeeNeeds.includes('Meja'))} Meja &nbsp;&nbsp;
                        ${chk(committeeNeeds.includes('Kursi'))} Kursi &nbsp;&nbsp;
                        ${chk(committeeNeeds.includes('Penerangan Lampu Booth'))} Lampu Booth
                        ${sub?.need_other_note ? ` &bull; Lainnya: ${escapeHtml(sub.need_other_note)}` : isBlank ? ' &nbsp; Lainnya: ______________' : ''}
                    </td>
                </tr>
            </table>
        </div>

        <!-- D. LISTRIK & UTILITAS -->
        <div style="border:1px solid #cbd5e1; border-radius:6px; page-break-inside:avoid; break-inside:avoid; overflow:hidden;">
            <div style="background:#f1f5f9; border-bottom:1px solid #cbd5e1; padding:5px 9px; font-weight:bold; font-size:10px; color:#0f172a; text-transform:uppercase;">D. Kebutuhan Listrik &amp; Utilitas</div>
            <div style="padding:7px 9px;">
                <table style="width:100%; border-collapse:collapse; font-size:9.5px; margin-bottom:6px;">
                    <thead>
                        <tr style="background:#f8fafc;">
                            <th style="border:1px solid #cbd5e1; padding:4px; width:28px;">No</th>
                            <th style="border:1px solid #cbd5e1; padding:4px; text-align:left;">Nama Alat Listrik</th>
                            <th style="border:1px solid #cbd5e1; padding:4px; width:46px;">Qty</th>
                            <th style="border:1px solid #cbd5e1; padding:4px; width:82px; text-align:right;">Daya / Unit</th>
                            <th style="border:1px solid #cbd5e1; padding:4px; width:90px; text-align:right;">Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>${elecRowsHtml}</tbody>
                    <tfoot>
                        <tr style="background:#fef3c7;">
                            <td colspan="4" style="border:1px solid #cbd5e1; padding:5px 6px; text-align:right; font-weight:bold;">TOTAL ESTIMASI DAYA LISTRIK</td>
                            <td style="border:1px solid #cbd5e1; padding:5px 6px; text-align:right; font-weight:bold;">${isBlank ? '_______ Watt' : `${Number(sub.total_watt || 0).toLocaleString('id-ID')} W`}</td>
                        </tr>
                    </tfoot>
                </table>
                <div style="font-size:10px; line-height:1.6;">
                    <div><strong>Kabel Rol / Stop Kontak Sendiri:</strong> ${isBlank ? '&#9744; Ya (panjang _____ m) &nbsp; &#9744; Tidak' : `${chk(sub.bring_cable === 'Ya')} Ya ${sub.bring_cable === 'Ya' && sub.cable_length_m ? `(${escapeHtml(sub.cable_length_m)} m)` : ''} &nbsp; ${chk(sub.bring_cable !== 'Ya')} Tidak`}</div>
                    <div><strong>Air Bersih / Pembuangan:</strong> ${isBlank ? '&#9744; Tidak perlu &nbsp; &#9744; Perlu (jelaskan: ___________________________________)' : `${chk(sub.need_water !== 'Perlu')} Tidak perlu &nbsp; ${chk(sub.need_water === 'Perlu')} Perlu ${sub.water_note ? `(${escapeHtml(sub.water_note)})` : ''}`}</div>
                    <div style="font-size:9px; color:#64748b; margin-top:2px;">* Apabila total daya melebihi batas standar booth venue, dapat dikenakan penyesuaian daya/biaya tambahan sesuai kebijakan panitia.</div>
                </div>
            </div>
        </div>

        <!-- HALAMAN 2 -->
        <div style="page-break-before:always; break-before:page;"></div>

        <div style="border-bottom:2px solid #0f172a; padding-bottom:5px; margin-bottom:10px; display:flex; justify-content:space-between; font-size:9.5px; color:#475569;">
            <span><strong style="color:#0f172a;">${escapeHtml(meta.eventName)}</strong> — Formulir Tenant F&amp;B (Halaman 2/2)</span>
            <span>Brand: <strong style="color:#0f172a;">${isBlank ? '_______________________' : escapeHtml(sub.brand_name)}</strong></span>
        </div>

        <!-- E. LOADING H-1 & HARI H -->
        <div style="border:1px solid #cbd5e1; border-radius:6px; margin-bottom:10px; page-break-inside:avoid; break-inside:avoid; overflow:hidden;">
            <div style="background:#f1f5f9; border-bottom:1px solid #cbd5e1; padding:5px 9px; font-weight:bold; font-size:10px; color:#0f172a; text-transform:uppercase;">E. Teknis Loading H-1 &amp; Masuk Venue Hari H</div>
            <table style="width:100%; border-collapse:collapse; font-size:10px;">
                <tr>
                    <td style="width:36%; padding:5px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Loading H-1 (${escapeHtml(meta.hMinusText)})</td>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0;">
                        ${isBlank
                            ? '&#9744; Ya &nbsp; &#9744; Tidak (semua dibawa Hari H) &nbsp; Est. Jam Tiba: ____________'
                            : `${chk(sub.loading_h1 === 'Ya')} Ya &nbsp; ${chk(sub.loading_h1 !== 'Ya')} Tidak ${sub.loading_h1 === 'Ya' ? ` &bull; Jam tiba: <strong>${escapeHtml(sub.loading_h1_time || '-')}</strong>` : ''}`}
                    </td>
                </tr>
                <tr>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Jenis Kendaraan &amp; Plat Nomor (Izin Gate)</td>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0;">${isBlank ? '' : fieldVal(sub.vehicle_plate, '-')}</td>
                </tr>
                <tr>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Barang Ditinggal Menginap H-1</td>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0; ${isBlank ? 'height:26px;' : ''}">${isBlank ? '' : fieldVal(sub.overnight_items, '-')}</td>
                </tr>
                <tr>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Masuk Venue Hari H (${escapeHtml(meta.hDayText)})</td>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0;">${isBlank ? 'Jam tiba: ____________ &nbsp; Kru pertama &amp; WA: __________________________' : `Jam tiba: <strong>${escapeHtml(sub.hday_arrival_time || '-')}</strong> &bull; Kru pertama: ${escapeHtml(sub.hday_first_crew || '-')}`}</td>
                </tr>
                <tr>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Kendaraan Masuk Area Loading Lagi Hari H?</td>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0;">${isBlank ? '&#9744; Ya &nbsp; &#9744; Tidak &nbsp; <span style="font-size:9px;color:#64748b;">(wajib keluar sebelum acara dimulai)</span>' : `${chk(sub.hday_vehicle_enter === 'Ya')} Ya &nbsp; ${chk(sub.hday_vehicle_enter !== 'Ya')} Tidak`}</td>
                </tr>
                <tr>
                    <td style="padding:5px 9px; color:#475569;">Open Booth &amp; Jam Unloading</td>
                    <td style="padding:5px 9px;">${isBlank ? 'Siap jualan: ____________ &nbsp; Beres-beres/unloading: ____________' : `Siap jualan: <strong>${escapeHtml(sub.open_booth_time || '-')}</strong> &bull; Unloading: <strong>${escapeHtml(sub.unloading_time || '-')}</strong>`}</td>
                </tr>
            </table>
        </div>

        <!-- F. OPERASIONAL, KEBERSIHAN & KEAMANAN -->
        <div style="border:1px solid #cbd5e1; border-radius:6px; margin-bottom:10px; page-break-inside:avoid; break-inside:avoid; overflow:hidden;">
            <div style="background:#f1f5f9; border-bottom:1px solid #cbd5e1; padding:5px 9px; font-weight:bold; font-size:10px; color:#0f172a; text-transform:uppercase;">F. Operasional, Kebersihan &amp; Keamanan Area Kering</div>
            <div style="padding:7px 9px; font-size:10px; line-height:1.65;">
                <div><strong>Metode Pembayaran di Booth:</strong> ${isBlank ? '&#9744; Tunai &nbsp; &#9744; QRIS &nbsp; &#9744; Keduanya' : escapeHtml(sub.payment_method || '-')}</div>
                <div><strong>Keamanan Pangan &amp; Status Halal:</strong> ${isBlank ? '________________________________________________________' : fieldVal(sub.halal_info, '-')}</div>
                <div>${chk(!isBlank && !!sub.floor_protection)} Membawa alas/terpal/plastik pelindung lantai area kering di bawah area saji.</div>
                <div>${chk(!isBlank && !!sub.trash_bag)} Membawa kantong sampah besar sendiri; tidak membuang limbah/minyak ke saluran air atau area kolam.</div>
                <div>${chk(!isBlank && !!sub.has_apar)} Membawa Alat Pemadam Api Ringan (APAR) kecil (wajib jika membawa kompor/gas/minyak panas).</div>
            </div>
        </div>

        <!-- G. ADMINISTRASI & PERSETUJUAN -->
        <div style="border:1px solid #cbd5e1; border-radius:6px; margin-bottom:12px; page-break-inside:avoid; break-inside:avoid; overflow:hidden;">
            <div style="background:#f1f5f9; border-bottom:1px solid #cbd5e1; padding:5px 9px; font-weight:bold; font-size:10px; color:#0f172a; text-transform:uppercase;">G. Administrasi, Tata Tertib &amp; Persetujuan</div>
            <div style="padding:8px 9px; font-size:10px; line-height:1.55;">
                <div style="margin-bottom:6px;"><strong>Skema Pembayaran:</strong> ${isBlank ? '&#9744; Lunas sebelum H-1 &nbsp; &#9744; DP + Pelunasan sebelum H-1 &nbsp; &#9744; Barter/Sponsor' : escapeHtml(sub.pay_scheme || '-')}</div>
                <div style="background:#fffbeb; border:1px solid #fcd34d; border-radius:5px; padding:7px 9px; font-size:9.5px; color:#78350f;">
                    <strong>Tata Tertib Wajib Tenant:</strong>
                    <ol style="margin:3px 0 0 16px; padding:0;">
                        <li>Dilarang merokok di area kering maupun di sekitar kolam renang.</li>
                        <li>Dilarang memindahtangankan kavling/booth kepada pihak lain tanpa izin tertulis panitia.</li>
                        <li>Dilarang membongkar booth sebelum seluruh rangkaian acara resmi selesai.</li>
                        <li>Barang elektronik, uang tunai, dokumen berharga, dan bahan pangan mudah basi yang ditinggal H-1 menjadi tanggung jawab tenant sepenuhnya.</li>
                        <li>Tenant bertanggung jawab atas kebersihan booth dan segala kerusakan fasilitas venue akibat operasional booth.</li>
                    </ol>
                </div>
                <div style="margin-top:7px;">${chk(!isBlank && !!sub.agree_rules)} <strong>Saya telah membaca, memahami, dan menyetujui seluruh ketentuan di atas.</strong></div>
            </div>
        </div>

        <!-- TANDA TANGAN -->
        <table style="width:100%; border-collapse:collapse; margin-top:14px; page-break-inside:avoid; break-inside:avoid; font-size:10px;">
            <tr>
                <td style="width:48%; text-align:center; vertical-align:top; padding:8px; border:1px solid #cbd5e1; border-radius:6px;">
                    <div>PIC Tenant / Penanggung Jawab</div>
                    <div style="font-size:9px; color:#64748b; margin-bottom:44px;">${isBlank ? 'Tanggal: _________________' : `Disetujui online: ${new Date(sub.submitted_at || Date.now()).toLocaleString('id-ID')}`}</div>
                    <div style="font-weight:bold; text-decoration:underline;">${isBlank ? '( ___________________________ )' : escapeHtml(sub.sign_name || sub.pic_name)}</div>
                    <div style="font-size:9px; color:#64748b;">${isBlank ? 'Nama Terang &amp; Tanda Tangan' : escapeHtml(sub.brand_name)}</div>
                </td>
                <td style="width:4%;"></td>
                <td style="width:48%; text-align:center; vertical-align:top; padding:8px; border:1px solid #cbd5e1; border-radius:6px;">
                    <div>Panitia Pelaksana</div>
                    <div style="font-size:9px; color:#64748b; margin-bottom:44px;">Verifikasi Listrik &amp; Loading Gate</div>
                    <div style="font-weight:bold; text-decoration:underline;">( ___________________________ )</div>
                    <div style="font-size:9px; color:#64748b;">Koordinator Tenant / Event Director</div>
                </td>
            </tr>
        </table>
    </div>
    `;
}

function buildRecapPdfHtml(formsList) {
    const meta = getEventMeta();
    let totalCrew = 0;
    let totalWatt = 0;
    let h1Count = 0;
    let stoveCount = 0;

    const rowsHtml = formsList
        .map((f, i) => {
            totalCrew += Number(f.crew_count || 0);
            totalWatt += Number(f.total_watt || 0);
            if (f.loading_h1 === 'Ya') h1Count++;
            if (String(f.equip_stove || '').trim()) stoveCount++;
            return `
            <tr>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:center;">${i + 1}</td>
                <td style="border:1px solid #cbd5e1; padding:5px;"><strong>${escapeHtml(f.brand_name)}</strong><br><span style="color:#64748b;font-size:8.5px;">${escapeHtml(f.brand_category)}</span></td>
                <td style="border:1px solid #cbd5e1; padding:5px;">${escapeHtml(f.pic_name)}<br><span style="font-family:monospace;font-size:8.5px;">${escapeHtml(f.pic_wa)}</span></td>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:center;">${Number(f.crew_count || 0)}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; font-size:8.5px;">${f.equip_stove ? `<strong style="color:#dc2626;">API/GAS:</strong> ${escapeHtml(f.equip_stove)}<br>` : ''}${f.equip_warmer ? `Warmer: ${escapeHtml(f.equip_warmer)}` : (!f.equip_stove ? '-' : '')}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:right; font-weight:bold;">${Number(f.total_watt || 0).toLocaleString('id-ID')} W</td>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:center;">${f.bring_cable === 'Ya' ? `Ya${f.cable_length_m ? ` (${escapeHtml(f.cable_length_m)}m)` : ''}` : 'Tidak'}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; font-size:8.5px;">${f.loading_h1 === 'Ya' ? `<strong>Ya</strong> (${escapeHtml(f.loading_h1_time || '-')})` : 'Hari H'}<br>${escapeHtml(f.vehicle_plate || '-')}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; font-size:8.5px;">Tiba: ${escapeHtml(f.hday_arrival_time || '-')}<br>Buka: ${escapeHtml(f.open_booth_time || '-')}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; font-size:8.5px;">${f.has_comp === 'Ya' ? `${escapeHtml(f.comp_type || 'Ya')} (${escapeHtml(f.comp_qty || '-')})` : '-'}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:center; font-weight:bold; color:${f.status === 'ACC' ? '#059669' : '#d97706'};">${escapeHtml(f.status || 'Pending')}</td>
            </tr>`;
        })
        .join('');

    return `
    <div style="font-family:Arial,Helvetica,sans-serif; color:#0f172a; background:#ffffff; font-size:9.5px; line-height:1.35; padding:8px;">
        <div style="border-bottom:3px solid #0f172a; padding-bottom:8px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:flex-end;">
            <div>
                <div style="font-size:9px; font-weight:bold; color:#0891b2; text-transform:uppercase;">REKAP TEKNIS LISTRIK &amp; LOADING TENANT (PEGANGAN TEKNISI &amp; SECURITY)</div>
                <div style="font-size:15px; font-weight:bold; text-transform:uppercase;">${escapeHtml(meta.eventName)}</div>
                <div style="font-size:9.5px; color:#334155;">${escapeHtml(meta.venueText)} &bull; H-1: ${escapeHtml(meta.hMinusText)} &bull; Hari H: ${escapeHtml(meta.hDayText)}</div>
            </div>
            <div style="text-align:right; font-size:9px; color:#475569;">Dicetak: ${new Date().toLocaleString('id-ID')}</div>
        </div>
        <table style="width:100%; border-collapse:collapse; font-size:9px;">
            <thead>
                <tr style="background:#f1f5f9;">
                    <th style="border:1px solid #cbd5e1; padding:5px;">No</th>
                    <th style="border:1px solid #cbd5e1; padding:5px; text-align:left;">Brand</th>
                    <th style="border:1px solid #cbd5e1; padding:5px; text-align:left;">PIC / WA</th>
                    <th style="border:1px solid #cbd5e1; padding:5px;">Kru</th>
                    <th style="border:1px solid #cbd5e1; padding:5px; text-align:left;">Pemanas / Api</th>
                    <th style="border:1px solid #cbd5e1; padding:5px; text-align:right;">Total Watt</th>
                    <th style="border:1px solid #cbd5e1; padding:5px;">Kabel Rol</th>
                    <th style="border:1px solid #cbd5e1; padding:5px; text-align:left;">Loading H-1 &amp; Plat</th>
                    <th style="border:1px solid #cbd5e1; padding:5px; text-align:left;">Jam Hari H</th>
                    <th style="border:1px solid #cbd5e1; padding:5px; text-align:left;">Komplemen</th>
                    <th style="border:1px solid #cbd5e1; padding:5px;">Status</th>
                </tr>
            </thead>
            <tbody>${rowsHtml || '<tr><td colspan="11" style="border:1px solid #cbd5e1; padding:12px; text-align:center;">Belum ada formulir masuk.</td></tr>'}</tbody>
            <tfoot>
                <tr style="background:#fef3c7; font-weight:bold;">
                    <td colspan="3" style="border:1px solid #cbd5e1; padding:6px; text-align:right;">TOTAL (${formsList.length} Tenant)</td>
                    <td style="border:1px solid #cbd5e1; padding:6px; text-align:center;">${totalCrew}</td>
                    <td style="border:1px solid #cbd5e1; padding:6px;">${stoveCount} bawa kompor/gas</td>
                    <td style="border:1px solid #cbd5e1; padding:6px; text-align:right;">${totalWatt.toLocaleString('id-ID')} W<br><span style="font-size:8px;">(${(totalWatt / 1000).toFixed(2)} kW)</span></td>
                    <td colspan="2" style="border:1px solid #cbd5e1; padding:6px;">${h1Count} loading H-1</td>
                    <td colspan="3" style="border:1px solid #cbd5e1; padding:6px;"></td>
                </tr>
            </tfoot>
        </table>
    </div>
    `;
}

// ==================== HTML2PDF ENGINE + FALLBACK WINDOW.PRINT ====================
function openPrintFallbackWindow(innerHtml, title, orientation = 'portrait') {
    const win = window.open('', '_blank');
    if (!win) {
        alert('Popup diblokir browser. Izinkan pop-up untuk mencetak / menyimpan PDF.');
        return;
    }
    win.document.write(`<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8"><title>${escapeHtml(title)}</title>
<style>
@page { size: A4 ${orientation}; margin: 8mm; }
body { margin: 0; padding: 0; background: #fff; }
.no-print { padding: 10px; text-align: right; background: #f1f5f9; border-bottom: 1px solid #cbd5e1; }
@media print { .no-print { display: none; } }
</style></head>
<body>
<div class="no-print"><button onclick="window.print()" style="padding:8px 16px;background:#0f172a;color:#fff;border:none;border-radius:6px;font-weight:bold;cursor:pointer;">🖨️ Print / Simpan PDF</button></div>
${innerHtml}
<script>window.onload = () => setTimeout(() => window.print(), 300);</script>
</body></html>`);
    win.document.close();
}

async function exportHtmlToPdf(innerHtml, filename, orientation = 'portrait') {
    const safeName = String(filename || 'formulir-tenant.pdf').replace(/[^a-zA-Z0-9._-]/g, '_');
    if (typeof window.html2pdf !== 'function') {
        openPrintFallbackWindow(innerHtml, safeName, orientation);
        return;
    }

    const oldOverlay = document.getElementById('pdfExportOverlay');
    if (oldOverlay) oldOverlay.remove();

    const overlay = document.createElement('div');
    overlay.id = 'pdfExportOverlay';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.8);overflow:auto;padding:16px;';

    const statusBar = document.createElement('div');
    statusBar.style.cssText = 'max-width:740px;margin:0 auto 10px;background:#ffffff;color:#0f172a;padding:10px 14px;border-radius:10px;font-family:Arial,sans-serif;font-size:12px;font-weight:bold;text-align:center;';
    statusBar.textContent = '⏳ Menyiapkan file PDF A4, mohon tunggu...';

    const sheet = document.createElement('div');
    sheet.style.cssText = `width:${orientation === 'landscape' ? '1060px' : '730px'};margin:0 auto;background:#ffffff;color:#0f172a;box-shadow:0 10px 30px rgba(0,0,0,0.35);`;
    sheet.innerHTML = innerHtml;

    overlay.appendChild(statusBar);
    overlay.appendChild(sheet);
    document.body.appendChild(overlay);
    overlay.scrollTop = 0;

    try {
        await new Promise((r) => setTimeout(r, 250));
        await window
            .html2pdf()
            .set({
                margin: [7, 7, 7, 7],
                filename: safeName,
                image: { type: 'jpeg', quality: 0.96 },
                html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff', logging: false, scrollY: 0, scrollX: 0 },
                jsPDF: { unit: 'mm', format: 'a4', orientation },
                pagebreak: { mode: ['css', 'legacy'] }
            })
            .from(sheet)
            .save();
    } catch (err) {
        console.error('html2pdf error, fallback ke print:', err);
        openPrintFallbackWindow(innerHtml, safeName, orientation);
    } finally {
        overlay.remove();
    }
}

// ==================== FORM UI BINDINGS ====================
function setupFormToggles() {
    document.querySelectorAll('input[name="tfHasComp"]').forEach((r) =>
        r.addEventListener('change', () => {
            const val = document.querySelector('input[name="tfHasComp"]:checked')?.value;
            el('wrapCompDetails').classList.toggle('hidden', val !== 'Ya');
        })
    );
    document.querySelectorAll('input[name="tfWantLogo"]').forEach((r) =>
        r.addEventListener('change', () => {
            const val = document.querySelector('input[name="tfWantLogo"]:checked')?.value;
            el('wrapLogoInput').classList.toggle('hidden', val !== 'Ya');
        })
    );
    document.querySelectorAll('input[name="tfBringCable"]').forEach((r) =>
        r.addEventListener('change', () => {
            const val = document.querySelector('input[name="tfBringCable"]:checked')?.value;
            el('wrapCableLen').classList.toggle('hidden', val !== 'Ya');
        })
    );
    document.querySelectorAll('input[name="tfNeedWater"]').forEach((r) =>
        r.addEventListener('change', () => {
            const val = document.querySelector('input[name="tfNeedWater"]:checked')?.value;
            el('wrapWaterNote').classList.toggle('hidden', val !== 'Perlu');
        })
    );
    document.querySelectorAll('input[name="tfLoadingH1"]').forEach((r) =>
        r.addEventListener('change', () => {
            const val = document.querySelector('input[name="tfLoadingH1"]:checked')?.value;
            el('wrapLoadingH1Details').classList.toggle('hidden', val !== 'Ya');
        })
    );
    el('tfEquipStove')?.addEventListener('input', () => {
        const hasStove = el('tfEquipStove').value.trim().length > 0;
        el('tfAparWarn').classList.toggle('hidden', !hasStove);
    });
    el('btnAddElecRow')?.addEventListener('click', () => addElectricalRow());
}

function collectFormPayload(uploadedLogoUrl = '') {
    const { items: electricalItems, total: totalWatt } = readElectricalItems();
    const committeeNeeds = Array.from(document.querySelectorAll('input[name="tfNeedCommittee"]:checked')).map((c) => c.value);

    return {
        id: 'TF-' + Date.now().toString(36).toUpperCase(),
        stall_id: el('tfStallId').value.trim(),
        submitted_at: new Date().toISOString(),
        status: 'Pending',
        brand_name: el('tfBrandName').value.trim(),
        brand_category: el('tfBrandCategory').value,
        pic_name: el('tfPicName').value.trim(),
        pic_wa: el('tfPicWa').value.trim(),
        social_media: el('tfSocialMedia').value.trim(),
        crew_count: Math.max(1, Number(el('tfCrewCount').value || 1)),
        menu_summary: el('tfMenuSummary').value.trim(),
        deal_scheme: el('tfDealScheme').value,
        offer_price: Math.max(0, Number(el('tfOfferPrice').value || 0)),
        has_comp: document.querySelector('input[name="tfHasComp"]:checked')?.value || 'Tidak',
        comp_type: el('tfCompType').value.trim(),
        comp_qty: el('tfCompQty').value.trim(),
        comp_time: el('tfCompTime').value.trim(),
        extra_support: el('tfExtraSupport').value.trim(),
        want_logo: document.querySelector('input[name="tfWantLogo"]:checked')?.value || 'Tidak',
        logo_url: uploadedLogoUrl || el('tfLogoUrl').value.trim(),
        equip_stove: el('tfEquipStove').value.trim(),
        equip_warmer: el('tfEquipWarmer').value.trim(),
        equip_other: el('tfEquipOther').value.trim(),
        furn_own: el('tfFurnOwn').value.trim(),
        display_media: el('tfDisplayMedia').value.trim(),
        need_from_committee: committeeNeeds,
        need_other_note: el('tfNeedOtherNote').value.trim(),
        electrical_items: electricalItems,
        total_watt: totalWatt,
        bring_cable: document.querySelector('input[name="tfBringCable"]:checked')?.value || 'Tidak',
        cable_length_m: el('tfCableLenM').value.trim(),
        need_water: document.querySelector('input[name="tfNeedWater"]:checked')?.value || 'Tidak perlu',
        water_note: el('tfWaterNote').value.trim(),
        loading_h1: document.querySelector('input[name="tfLoadingH1"]:checked')?.value || 'Tidak',
        loading_h1_time: el('tfLoadingH1Time').value.trim(),
        overnight_items: el('tfOvernightItems').value.trim(),
        vehicle_plate: el('tfVehiclePlate').value.trim(),
        hday_arrival_time: el('tfHdayArrival').value.trim(),
        hday_first_crew: el('tfHdayFirstCrew').value.trim(),
        hday_vehicle_enter: el('tfHdayVehicleEnter').value,
        open_booth_time: el('tfOpenBoothTime').value.trim(),
        unloading_time: el('tfUnloadingTime').value.trim(),
        payment_method: el('tfPaymentMethod').value,
        halal_info: el('tfHalalInfo').value.trim(),
        floor_protection: !!el('tfFloorProtection').checked,
        trash_bag: !!el('tfTrashBag').checked,
        has_apar: !!el('tfHasApar').checked,
        pay_scheme: el('tfPayScheme').value,
        sign_name: el('tfSignName').value.trim(),
        agree_rules: !!el('tfAgreeRules').checked
    };
}

// ==================== ADMIN PANEL ====================
function buildFormBaseUrl() {
    const params = new URLSearchParams(window.location.search);
    const hasId = params.get('id') || params.get('event');
    const base = `${window.location.origin}${window.location.pathname}`;
    return hasId ? `${base}?id=${encodeURIComponent(currentEventId)}` : base;
}

function appendParam(url, key, val) {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}${encodeURIComponent(key)}=${encodeURIComponent(val)}`;
}

function updateAdminLinkPreview() {
    const brand = el('adminGenBrandInput')?.value.trim() || '';
    const url = brand ? appendParam(buildFormBaseUrl(), 'brand', brand) : buildFormBaseUrl();
    if (el('adminGenUrlPreview')) el('adminGenUrlPreview').textContent = url;
    return url;
}

function renderAdminStallLinks() {
    const wrap = el('adminStallLinksWrap');
    const list = el('adminStallLinksList');
    if (!wrap || !list) return;
    if (storeStalls.length === 0) {
        wrap.classList.add('hidden');
        return;
    }
    wrap.classList.remove('hidden');
    list.innerHTML = storeStalls
        .map((st) => {
            const url = appendParam(buildFormBaseUrl(), 'stall', st.id);
            return `<button type="button" data-copy-stall-form="${escapeHtml(url)}" data-stall-name="${escapeHtml(st.name)}" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-[11px] font-bold text-slate-800 cursor-pointer">
                📋 ${escapeHtml(st.name)}
            </button>`;
        })
        .join('');
    list.querySelectorAll('[data-copy-stall-form]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const url = btn.getAttribute('data-copy-stall-form');
            const name = btn.getAttribute('data-stall-name');
            const meta = getEventMeta();
            const msg = `Halo tim ${name}, mohon isi Formulir Kebutuhan Tenant untuk ${meta.eventName} (listrik, barang, & loading H-1/Hari H):\n${url}`;
            navigator.clipboard?.writeText(msg);
            showAlert(`Pesan WA + link khusus "${name}" disalin!`, 'success');
        });
    });
}

function renderAdminDashboard() {
    const filter = el('adminFilterStatus')?.value || 'ALL';
    const totalForms = tenantForms.length;
    const totalAcc = tenantForms.filter((f) => f.status === 'ACC').length;
    const totalWatt = tenantForms.reduce((s, f) => s + Number(f.total_watt || 0), 0);
    const totalCrew = tenantForms.reduce((s, f) => s + Number(f.crew_count || 0), 0);
    const h1Count = tenantForms.filter((f) => f.loading_h1 === 'Ya').length;
    const stoveCount = tenantForms.filter((f) => String(f.equip_stove || '').trim()).length;

    el('kpiTotalForms').textContent = totalForms;
    el('kpiTotalAcc').textContent = `${totalAcc} ACC`;
    el('kpiTotalWatt').textContent = `${totalWatt.toLocaleString('id-ID')} W`;
    el('kpiTotalKw').textContent = `${(totalWatt / 1000).toFixed(2)} kW gabungan`;
    el('kpiTotalCrew').textContent = totalCrew;
    el('kpiH1Count').textContent = h1Count;
    el('kpiStoveCount').textContent = `${stoveCount} bawa kompor/gas`;

    const visible = tenantForms.filter((f) => filter === 'ALL' || (f.status || 'Pending') === filter);
    const container = el('adminFormsList');
    if (visible.length === 0) {
        container.innerHTML = '<p class="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-400">Belum ada formulir tenant pada filter ini.</p>';
        return;
    }

    container.innerHTML = visible
        .map((f) => {
            const st = f.status || 'Pending';
            const badgeCls =
                st === 'ACC'
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                    : st === 'Revisi'
                    ? 'bg-amber-100 text-amber-800 border-amber-200'
                    : 'bg-slate-100 text-slate-700 border-slate-200';
            const watt = Number(f.total_watt || 0);
            const wattCls = watt > 1300 ? 'text-red-700 bg-red-50 border-red-200' : watt > 900 ? 'text-amber-700 bg-amber-50 border-amber-200' : 'text-emerald-700 bg-emerald-50 border-emerald-200';
            const waNum = String(f.pic_wa || '').replace(/[^0-9]/g, '').replace(/^0/, '62');
            const hasStove = String(f.equip_stove || '').trim().length > 0;

            return `
            <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5 shadow-xs text-xs">
                <div class="flex flex-wrap items-start justify-between gap-2">
                    <div>
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="font-mono text-[10px] font-bold text-slate-400">${escapeHtml(f.id)}</span>
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-black border ${badgeCls}">${escapeHtml(st)}</span>
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-black border ${wattCls}">⚡ ${watt.toLocaleString('id-ID')} W</span>
                            ${hasStove ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-red-100 text-red-700">🔥 Kompor/Gas</span>' : ''}
                        </div>
                        <h4 class="text-sm font-black text-slate-900 mt-1">${escapeHtml(f.brand_name)}</h4>
                        <p class="text-[11px] text-slate-500">${escapeHtml(f.brand_category)} &bull; PIC: <strong>${escapeHtml(f.pic_name)}</strong> (${escapeHtml(f.pic_wa)}) &bull; ${Number(f.crew_count || 0)} kru</p>
                    </div>
                    <div class="text-right">
                        <p class="font-black text-emerald-700">${formatRp(f.offer_price)}</p>
                        <p class="text-[10px] text-slate-500">${escapeHtml(f.deal_scheme || '')}</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-slate-50 rounded-xl p-2.5 text-[11px] text-slate-700">
                    <div><strong>Menu:</strong> ${escapeHtml(f.menu_summary || '-')}</div>
                    <div><strong>Komplemen:</strong> ${f.has_comp === 'Ya' ? `${escapeHtml(f.comp_type || 'Ya')} (${escapeHtml(f.comp_qty || '-')} • ${escapeHtml(f.comp_time || '-')})` : 'Tidak'}</div>
                    <div><strong>Pemanas/Warmer:</strong> ${escapeHtml(f.equip_warmer || '-')} | Kabel: ${f.bring_cable === 'Ya' ? `Ya (${escapeHtml(f.cable_length_m || '?')}m)` : 'Tidak'}</div>
                    <div><strong>Loading:</strong> ${f.loading_h1 === 'Ya' ? `H-1 (${escapeHtml(f.loading_h1_time || '-')})` : 'Hari H saja'} • Kendaraan: ${escapeHtml(f.vehicle_plate || '-')}</div>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div class="flex flex-wrap gap-1.5">
                        <button type="button" data-form-dl="${escapeHtml(f.id)}" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-white font-bold cursor-pointer">📄 PDF</button>
                        ${waNum ? `<a href="https://wa.me/${waNum}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-bold">💬 WA PIC</a>` : ''}
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                        <button type="button" data-form-status="ACC" data-form-id="${escapeHtml(f.id)}" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-bold cursor-pointer">ACC</button>
                        <button type="button" data-form-status="Revisi" data-form-id="${escapeHtml(f.id)}" class="px-2.5 py-1.5 rounded-lg bg-amber-100 text-amber-800 border border-amber-200 font-bold cursor-pointer">Revisi</button>
                        <button type="button" data-form-del="${escapeHtml(f.id)}" class="px-2.5 py-1.5 rounded-lg bg-red-50 text-red-600 border border-red-200 font-bold cursor-pointer">Hapus</button>
                    </div>
                </div>
            </div>`;
        })
        .join('');

    container.querySelectorAll('[data-form-dl]').forEach((btn) =>
        btn.addEventListener('click', () => {
            const sub = tenantForms.find((x) => x.id === btn.getAttribute('data-form-dl'));
            if (sub) exportHtmlToPdf(buildFormPdfHtml(sub), `Form-Tenant-${sub.brand_name}.pdf`, 'portrait');
        })
    );

    container.querySelectorAll('[data-form-status]').forEach((btn) =>
        btn.addEventListener('click', async () => {
            const id = btn.getAttribute('data-form-id');
            const status = btn.getAttribute('data-form-status');
            try {
                await saveTenantFormsMutator((list) => list.map((x) => (x.id === id ? { ...x, status } : x)));
                renderAdminDashboard();
                showAlert(`Status formulir ${id} diubah ke ${status}.`, 'success');
            } catch (err) {
                showAlert('Gagal memperbarui status: ' + err.message, 'error');
            }
        })
    );

    container.querySelectorAll('[data-form-del]').forEach((btn) =>
        btn.addEventListener('click', async () => {
            const id = btn.getAttribute('data-form-del');
            if (!confirm('Hapus data formulir tenant ini?')) return;
            try {
                await saveTenantFormsMutator((list) => list.filter((x) => x.id !== id));
                renderAdminDashboard();
                showAlert('Formulir tenant berhasil dihapus.', 'success');
            } catch (err) {
                showAlert('Gagal menghapus: ' + err.message, 'error');
            }
        })
    );
}

function setupAdminEvents() {
    el('adminGenBrandInput')?.addEventListener('input', updateAdminLinkPreview);
    el('btnCopyOnlyLink')?.addEventListener('click', () => {
        const url = updateAdminLinkPreview();
        navigator.clipboard?.writeText(url);
        showAlert('Link kuesioner berhasil disalin!', 'success');
    });
    el('btnCopyWaLink')?.addEventListener('click', () => {
        const url = updateAdminLinkPreview();
        const brand = el('adminGenBrandInput')?.value.trim() || '';
        const meta = getEventMeta();
        const msg = `Halo${brand ? ` tim ${brand}` : ''},\n\nMohon bantuannya mengisi Formulir Kebutuhan Tenant untuk *${meta.eventName}* (${meta.venueText}, ${meta.hDayText}) terkait konfirmasi booth, daftar barang, daya listrik (Watt), dan izin loading H-1/Hari H:\n${url}\n\nTerima kasih.`;
        navigator.clipboard?.writeText(msg);
        showAlert('Pesan WA siap kirim + link berhasil disalin!', 'success');
    });
    el('adminFilterStatus')?.addEventListener('change', renderAdminDashboard);
    el('btnAdminBlankPdf')?.addEventListener('click', () => {
        exportHtmlToPdf(buildFormPdfHtml(null), `Formulir-Kosong-Tenant-${eventRecord?.subdomain || currentEventId}.pdf`, 'portrait');
    });
    el('btnAdminRecapPdf')?.addEventListener('click', () => {
        exportHtmlToPdf(buildRecapPdfHtml(tenantForms), `Rekap-Listrik-Loading-${eventRecord?.subdomain || currentEventId}.pdf`, 'landscape');
    });
}

// ==================== INIT ====================
async function init() {
    currentEventId = await resolveEventId();
    if (!currentEventId) {
        el('tfHeaderEventName').textContent = 'Event Tidak Ditemukan';
        showAlert('Buka halaman ini lewat subdomain event atau tambahkan ?id=ID_EVENT.', 'error');
        return;
    }

    try {
        await fetchEventData();
    } catch (err) {
        el('tfHeaderEventName').textContent = 'Gagal Memuat Event';
        showAlert('Gagal memuat data event: ' + err.message, 'error');
        return;
    }

    const meta = getEventMeta();
    el('tfHeaderEventName').textContent = meta.eventName;
    el('tfHeaderMeta').textContent = `${meta.venueText} • ${meta.hDayText}`;
    el('tfLabelHMinusOne').textContent = meta.hMinusText;
    el('tfLabelHDay').textContent = meta.hDayText;
    if (el('btnBackToStore')) {
        el('btnBackToStore').href = `/event-store.html?id=${encodeURIComponent(currentEventId)}`;
        el('btnBackToStore').classList.remove('hidden');
    }

    el('btnDownloadBlankPdfHeader')?.addEventListener('click', () => {
        exportHtmlToPdf(buildFormPdfHtml(null), `Formulir-Kosong-Tenant-${eventRecord?.subdomain || currentEventId}.pdf`, 'portrait');
    });

    const params = new URLSearchParams(window.location.search);
    const isAdminReq = params.get('admin') === '1';
    const isBlankReq = params.get('blank') === '1';

    if (isAdminReq) {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (session) {
            isAdminUnlocked = true;
        } else {
            const pin = String(eventRecord?.config?.store_pin || eventRecord?.config?.admin_pin || '1234');
            const input = prompt(`Masukkan PIN Panitia untuk Rekap Tenant (${meta.eventName}):`);
            if (input !== null && input.trim() === pin) {
                isAdminUnlocked = true;
            } else if (input !== null) {
                showAlert('PIN Panitia salah! Menampilkan formulir publik.', 'error');
            }
        }
    }

    if (isAdminUnlocked) {
        el('tfAdminSection').classList.remove('hidden');
        setupAdminEvents();
        updateAdminLinkPreview();
        renderAdminStallLinks();
        renderAdminDashboard();
        return;
    }

    if (isBlankReq) {
        el('tfBlankModeSection').classList.remove('hidden');
        el('tfBlankPreviewWrap').innerHTML = buildFormPdfHtml(null);
        el('btnDownloadBlankPdfMain')?.addEventListener('click', () => {
            exportHtmlToPdf(buildFormPdfHtml(null), `Formulir-Kosong-Tenant-${eventRecord?.subdomain || currentEventId}.pdf`, 'portrait');
        });
        el('btnSwitchToOnlineForm')?.addEventListener('click', () => {
            el('tfBlankModeSection').classList.add('hidden');
            el('tfPublicFormSection').classList.remove('hidden');
        });
    } else {
        el('tfPublicFormSection').classList.remove('hidden');
    }

    setupFormToggles();
    addElectricalRow({ name: 'Mesin warmer / etalase pemanas', qty: 1, watt: '' });

    const preBrand = params.get('brand');
    const preStallId = params.get('stall');
    if (preStallId) {
        const foundStall = storeStalls.find((s) => String(s.id) === String(preStallId));
        if (foundStall) {
            el('tfStallId').value = foundStall.id;
            el('tfBrandName').value = foundStall.name;
            if ((foundStall.category || 'food') === 'swimwear') {
                el('tfBrandCategory').value = 'Swimwear & Gear';
            }
            const banner = el('tfStallBanner');
            banner.textContent = `🔗 Formulir terhubung ke stall terdaftar: ${foundStall.name}`;
            banner.classList.remove('hidden');
        }
    } else if (preBrand) {
        el('tfBrandName').value = preBrand;
    }

    el('btnDownloadSubmittedPdf')?.addEventListener('click', () => {
        if (!lastSubmittedForm) return;
        exportHtmlToPdf(buildFormPdfHtml(lastSubmittedForm), `Form-Tenant-${lastSubmittedForm.brand_name}.pdf`, 'portrait');
    });

    el('formTenantKuesioner')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = el('btnSubmitTenantForm');
        btn.disabled = true;
        btn.textContent = '⏳ Mengirim formulir...';

        const uploadedLogo = await uploadLogoIfSelected();
        const payload = collectFormPayload(uploadedLogo);
        lastSubmittedForm = payload;

        try {
            await saveTenantFormsMutator((list) => [payload, ...list]);
            el('tfPublicFormSection').classList.add('hidden');
            el('tfSuccessSection').classList.remove('hidden');
            el('tfSuccessRef').textContent = `Kode: ${payload.id}`;
            el('tfSuccessDetail').textContent = `${payload.brand_name} — PIC: ${payload.pic_name} • Total daya terdaftar: ${Number(payload.total_watt || 0).toLocaleString('id-ID')} Watt. Simpan PDF Anda sebagai pegangan loading.`;

            if (meta.organizerWa) {
                const waText = encodeURIComponent(
                    `Halo Panitia ${meta.eventName}, saya sudah mengirim Formulir Tenant (${payload.id}) untuk *${payload.brand_name}*.\nTotal Daya: ${payload.total_watt} W\nLoading H-1: ${payload.loading_h1}`
                );
                const waBtn = el('btnConfirmWaCommittee');
                waBtn.href = `https://wa.me/${meta.organizerWa}?text=${waText}`;
                waBtn.classList.remove('hidden');
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (err) {
            console.error('Submit form error:', err);
            const fallbackBtn = ' <button type="button" id="btnFallbackPdfErr" class="underline font-black ml-1 cursor-pointer">Download PDF Sekarang</button>';
            showAlert('Gagal menyimpan otomatis ke server (' + err.message + '). Silakan unduh PDF lalu kirim manual ke WA panitia.', 'error', fallbackBtn);
            document.getElementById('btnFallbackPdfErr')?.addEventListener('click', () => {
                exportHtmlToPdf(buildFormPdfHtml(payload), `Form-Tenant-${payload.brand_name}.pdf`, 'portrait');
            });
            btn.disabled = false;
            btn.textContent = '📤 Kirim Formulir Tenant';
        }
    });
}

init();
