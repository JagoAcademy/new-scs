import { supabaseClient } from './supabase.js';

let currentEventId = null;
let eventRecord = null;
let activeParticipants = [];
let ticketTypes = [];
let selectedTicketType = { id: 'gelang_default', nama: 'Tiket Gelang', harga: 0 };

let foodMenuProducts = [];
let merchProducts = [];
let boothSlots = [];
let storeOrders = [];
let storeCart = {}; // { itemId: qty }
let activePublicTab = 'ticket';
let activeAdminSubTab = 'food';
let adminAccessRole = null; // 'panitia' | 'vendor'

const el = (id) => document.getElementById(id);
const formatRp = (num) => 'Rp ' + Number(num || 0).toLocaleString('id-ID');
const escapeHtml = (str) =>
    String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

function calcDiscountInfo(price, normalPrice) {
    const p = Number(price || 0);
    const n = Number(normalPrice || 0);
    if (n > p && p >= 0) {
        const diff = n - p;
        const pct = Math.round((diff / n) * 100);
        return { hasDiscount: true, normalPrice: n, diff, pct };
    }
    return { hasDiscount: false, normalPrice: n, diff: 0, pct: 0 };
}

function showStoreAlert(msg, type = 'info') {
    const box = el('storeAlertBox');
    if (!box) return;
    box.textContent = msg;
    box.className = 'p-3.5 rounded-2xl text-xs font-bold border ';
    if (type === 'error') box.className += 'bg-red-50 border-red-200 text-red-800';
    else if (type === 'success') box.className += 'bg-emerald-50 border-emerald-200 text-emerald-800';
    else box.className += 'bg-cyan-50 border-cyan-200 text-cyan-800';
    box.classList.remove('hidden');
    setTimeout(() => box.classList.add('hidden'), 5000);
}

async function compressImageFile(file, maxWidth = 950, quality = 0.78) {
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

async function uploadStoreImage(file, prefix = 'store') {
    const compressed = await compressImageFile(file);
    const path = `${prefix}_${currentEventId}_${Date.now()}_${Math.floor(Math.random() * 1000)}.jpg`;
    const { error } = await supabaseClient.storage
        .from('bukti-transaksi')
        .upload(path, compressed, { upsert: true });
    if (error) throw error;
    const { data } = supabaseClient.storage.from('bukti-transaksi').getPublicUrl(path);
    return data.publicUrl;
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

function switchPublicTab(tabName) {
    activePublicTab = ['ticket', 'food', 'merch', 'booth'].includes(tabName) ? tabName : 'ticket';

    document.querySelectorAll('.store-nav-tab').forEach((btn) => {
        const t = btn.getAttribute('data-store-tab');
        const baseCls =
            'store-nav-tab w-full py-2.5 px-1.5 sm:px-3 rounded-xl text-left transition cursor-pointer flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 ';
        if (t === activePublicTab) {
            const activeBg =
                t === 'ticket'
                    ? 'bg-amber-500 text-slate-950 font-black shadow-xs'
                    : t === 'food'
                    ? 'bg-emerald-600 text-white font-black shadow-xs'
                    : t === 'merch'
                    ? 'bg-cyan-500 text-slate-950 font-black shadow-xs'
                    : 'bg-orange-500 text-white font-black shadow-xs';
            btn.className = baseCls + activeBg;
        } else {
            btn.className = baseCls + 'bg-slate-50 text-slate-700 hover:bg-slate-100 font-bold';
        }
    });

    el('sectionTabTicket').classList.toggle('hidden', activePublicTab !== 'ticket');
    el('sectionTabFood').classList.toggle('hidden', activePublicTab !== 'food');
    el('sectionTabMerch').classList.toggle('hidden', activePublicTab !== 'merch');
    el('sectionTabBooth').classList.toggle('hidden', activePublicTab !== 'booth');

    updateFloatingCart();
}

async function initEventStore() {
    currentEventId = await resolveEventId();
    if (!currentEventId) {
        el('storeHeaderEventName').textContent = 'ID Event Tidak Ditemukan';
        showStoreAlert('Gunakan link event yang valid (?id=...).', 'error');
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const initialTab = (params.get('tab') || 'ticket').toLowerCase();
    const autoAdmin = params.get('admin') === '1';
    const autoVendor = params.get('vendor') === '1';

    document.querySelectorAll('.store-nav-tab').forEach((btn) => {
        btn.addEventListener('click', () => switchPublicTab(btn.getAttribute('data-store-tab')));
    });

    setupTicketTabEvents();
    setupAdminStoreEvents();
    await loadAllStoreData();
    switchPublicTab(initialTab);

    if (autoAdmin) {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (session) {
            adminAccessRole = 'panitia';
            openStoreAdminPanel();
        }
    } else if (autoVendor) {
        el('btnToggleVendorPortal').click();
    }
}

async function loadAllStoreData() {
    try {
        const { data: rpcData, error: rpcErr } = await supabaseClient.rpc('get_public_ticket_event_info', {
            p_event_id: String(currentEventId)
        });

        if (!rpcErr && rpcData?.event) {
            eventRecord = rpcData.event;
            activeParticipants = Array.isArray(rpcData.participants) ? rpcData.participants : [];
        } else {
            const { data: evRow, error: evErr } = await supabaseClient
                .from('events')
                .select('*')
                .eq('id', currentEventId)
                .single();
            if (evErr || !evRow) throw new Error('Data event tidak ditemukan.');
            eventRecord = evRow;
            activeParticipants = [];
        }

        const cfg = eventRecord.config || {};
        el('storeHeaderEventName').textContent = eventRecord.event_name || 'EVENT RENANG';

        const lokasi = [cfg.nama_kolam, eventRecord.kota, eventRecord.provinsi].filter(Boolean).join(' • ');
        const jadwal = eventRecord.start_date || eventRecord.event_date || '';
        el('tixEventLoc').textContent = [jadwal, lokasi].filter(Boolean).join(' | ') || 'Official Swimming Event';

        if (cfg.nama_kolam) {
            el('foodBannerTitle').textContent = `🍱 Menu Makanan & Minuman (${cfg.nama_kolam})`;
        }

        el('displayVendorPin').textContent = String(cfg.store_vendor_pin || '8888');

        const rekText =
            cfg.rekening_tiket_htm ||
            [cfg.nama_bank, cfg.no_rekening, cfg.atas_nama ? `a.n. ${cfg.atas_nama}` : ''].filter(Boolean).join(' • ') ||
            'Transfer sesuai instruksi panitia perlombaan';

        el('stTixRekDisplay').textContent = rekText;
        el('stCheckoutRekInfo').textContent = rekText;

        if (cfg.qris_tiket_htm) {
            el('stTixQrisImg').src = cfg.qris_tiket_htm;
            el('stTixQrisBox').classList.remove('hidden');
            el('stCheckoutQrisImg').src = cfg.qris_tiket_htm;
            el('stCheckoutQrisWrap').classList.remove('hidden');
        }

        const isTiketAktif = cfg.aktif_tiket_htm !== false;
        if (Array.isArray(cfg.ticket_types) && cfg.ticket_types.length > 0) {
            ticketTypes = cfg.ticket_types.map((t, i) => ({
                id: t.id || `type_${i}`,
                nama: (t.nama || 'Tiket Gelang').trim(),
                harga: Number(t.harga || 0)
            }));
        } else {
            ticketTypes = [{ id: 'gelang_default', nama: 'Tiket Gelang', harga: Number(cfg.harga_tiket_htm || 0) }];
        }
        selectedTicketType = ticketTypes[0];

        if (!isTiketAktif) {
            el('tixClosedBanner').classList.remove('hidden');
            el('formStoreTicket').classList.add('hidden');
        } else {
            populateStoreKlubDropdown();
            renderStoreTicketTypes();
            updateStoreTicketTotal();
        }

        foodMenuProducts = Array.isArray(cfg.store_food_menu) ? cfg.store_food_menu : [];
        merchProducts = Array.isArray(cfg.store_merch_products) ? cfg.store_merch_products : [];
        boothSlots = Array.isArray(cfg.store_booth_slots) ? cfg.store_booth_slots : [];
        storeOrders = Array.isArray(cfg.store_orders) ? cfg.store_orders : [];

        renderFoodCatalog();
        renderMerchCatalog();
        renderBoothCatalog();
        renderAdminStoreList();
        renderAdminStoreOrders();
    } catch (err) {
        showStoreAlert('Gagal memuat Event Store: ' + err.message, 'error');
    }
}

async function saveStoreConfigJsonb(extraPatch = {}) {
    const { data: latestRow, error: fetchErr } = await supabaseClient
        .from('events')
        .select('config')
        .eq('id', currentEventId)
        .single();
    if (fetchErr) throw fetchErr;

    const mergedConfig = {
        ...(latestRow?.config || eventRecord?.config || {}),
        store_food_menu: foodMenuProducts,
        store_merch_products: merchProducts,
        store_booth_slots: boothSlots,
        store_orders: storeOrders,
        ...extraPatch
    };

    const { error: upErr } = await supabaseClient
        .from('events')
        .update({ config: mergedConfig })
        .eq('id', currentEventId);
    if (upErr) throw upErr;

    eventRecord.config = mergedConfig;
}

// ==================== TAB 1: TIKET GELANG LOGIC ====================
function setupTicketTabEvents() {
    el('subTabTixOrder').onclick = () => {
        el('subTabTixOrder').className = 'flex-1 py-2 text-xs font-black rounded-lg bg-white text-slate-900 shadow-xs';
        el('subTabTixCheck').className = 'flex-1 py-2 text-xs font-bold rounded-lg text-slate-600';
        el('panelTixOrder').classList.remove('hidden');
        el('panelTixCheck').classList.add('hidden');
    };
    el('subTabTixCheck').onclick = () => {
        el('subTabTixCheck').className = 'flex-1 py-2 text-xs font-black rounded-lg bg-white text-slate-900 shadow-xs';
        el('subTabTixOrder').className = 'flex-1 py-2 text-xs font-bold rounded-lg text-slate-600';
        el('panelTixCheck').classList.remove('hidden');
        el('panelTixOrder').classList.add('hidden');
    };

    const qtyInp = el('stTixQty');
    el('stTixMinus').onclick = () => {
        qtyInp.value = Math.max(1, parseInt(qtyInp.value || '1', 10) - 1);
        updateStoreTicketTotal();
    };
    el('stTixPlus').onclick = () => {
        qtyInp.value = Math.min(100, parseInt(qtyInp.value || '1', 10) + 1);
        updateStoreTicketTotal();
    };
    qtyInp.addEventListener('input', updateStoreTicketTotal);

    el('btnStTixAgain').onclick = () => {
        el('stTixReceiptBox').classList.add('hidden');
        el('formStoreTicket').classList.remove('hidden');
        el('stTixProofFile').value = '';
        qtyInp.value = 1;
        updateStoreTicketTotal();
    };

    el('btnStTixCheck').onclick = async () => {
        const kode = el('stTixCheckInput').value.trim();
        const box = el('stTixCheckResult');
        if (!kode) return showStoreAlert('Masukkan kode referensi tiket terlebih dahulu.', 'error');
        box.innerHTML = '<p class="text-xs text-slate-400 text-center py-3">Mengecek status...</p>';
        try {
            const { data, error } = await supabaseClient.rpc('get_public_ticket_receipt', { p_kode_tiket: kode });
            if (error) throw error;
            if (!data) {
                box.innerHTML = `<p class="text-xs text-red-600 font-bold text-center py-3">Kode "${escapeHtml(kode)}" tidak ditemukan.</p>`;
                return;
            }
            const st = String(data.status_pembayaran || 'Pending').toLowerCase();
            const isLunas = st === 'lunas';
            box.innerHTML = `
                <div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs space-y-1">
                    <div class="flex justify-between items-center">
                        <span class="font-mono font-black">${escapeHtml(data.kode_tiket)}</span>
                        <span class="px-2 py-0.5 rounded text-[10px] font-black ${isLunas ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                            ${isLunas ? 'TERVERIFIKASI' : escapeHtml(data.status_pembayaran)}
                        </span>
                    </div>
                    <p><strong>Pemesan:</strong> ${escapeHtml(data.nama_pembeli)} (${escapeHtml(data.klub_asal)})</p>
                    <p><strong>Tiket:</strong> ${escapeHtml(data.tipe_tiket || 'Tiket Gelang')} x${data.jumlah_tiket} (${formatRp(data.total_harga)})</p>
                </div>`;
        } catch (err) {
            box.innerHTML = `<p class="text-xs text-red-600 font-bold text-center py-3">${escapeHtml(err.message)}</p>`;
        }
    };

    el('formStoreTicket').addEventListener('submit', async (e) => {
        e.preventDefault();
        const klubAsal = el('stTixKlub').value;
        if (!klubAsal) return showStoreAlert('Pilih klub / sekolah terlebih dahulu.', 'error');

        const selAtlet = el('stTixAtlet');
        const regId = selAtlet.value || null;
        const opt = selAtlet.options[selAtlet.selectedIndex];
        const namaAtlet = regId && opt ? opt.getAttribute('data-nama') || opt.textContent : null;

        const namaPembeli = el('stTixBuyerName').value.trim();
        const noWa = el('stTixBuyerWa').value.trim();
        const qty = Math.max(1, parseInt(el('stTixQty').value || '1', 10));
        const hargaSatuan = Number(selectedTicketType?.harga || 0);
        const tipeTiket = selectedTicketType?.nama || 'Tiket Gelang';
        const totalHarga = qty * hargaSatuan;
        const proofFile = el('stTixProofFile').files[0];

        if (totalHarga > 0 && !proofFile) {
            return showStoreAlert('Upload bukti transfer terlebih dahulu.', 'error');
        }

        const btn = el('btnSubmitStoreTicket');
        btn.disabled = true;
        btn.textContent = '⏳ Mengirim Pemesanan...';

        try {
            let buktiUrl = null;
            if (proofFile) {
                buktiUrl = await uploadStoreImage(proofFile, 'tiket');
            }
            const kodeOrder = `ORD-${Date.now().toString().slice(-4)}${Math.floor(10 + Math.random() * 89)}`;
            const { error: insErr } = await supabaseClient.from('event_tickets').insert([
                {
                    event_id: eventRecord.id,
                    kode_tiket: kodeOrder,
                    registration_id: regId,
                    nama_atlet: namaAtlet,
                    klub_asal: klubAsal,
                    tipe_tiket: tipeTiket,
                    nama_pembeli: namaPembeli,
                    no_wa: noWa,
                    jumlah_tiket: qty,
                    harga_satuan: hargaSatuan,
                    total_harga: totalHarga,
                    bukti_url: buktiUrl,
                    status_pembayaran: 'Pending'
                }
            ]);
            if (insErr) throw insErr;

            el('stTixResCode').textContent = kodeOrder;
            el('stTixResDetail').textContent = `${namaPembeli} (${klubAsal}) • ${qty}x ${tipeTiket} (${formatRp(totalHarga)})`;
            el('formStoreTicket').classList.add('hidden');
            el('stTixReceiptBox').classList.remove('hidden');
        } catch (err) {
            showStoreAlert('Gagal memesan tiket: ' + err.message, 'error');
        } finally {
            btn.disabled = false;
            btn.textContent = '📤 Kirim Pemesanan Tiket';
        }
    });
}

function populateStoreKlubDropdown() {
    const sel = el('stTixKlub');
    const clubMap = new Map();
    activeParticipants.forEach((p) => {
        const raw = (p.klub_asal || 'Individu').trim();
        const key = raw.toUpperCase();
        if (!clubMap.has(key)) clubMap.set(key, raw);
    });
    const sorted = Array.from(clubMap.values()).sort((a, b) => a.localeCompare(b, 'id'));
    let html = '<option value="">-- Pilih Klub / Sekolah Asal --</option>';
    sorted.forEach((c) => {
        html += `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`;
    });
    html += '<option value="Umum / Non-Kontingen">Umum / Penonton Non-Kontingen</option>';
    sel.innerHTML = html;

    sel.onchange = () => {
        const selAtlet = el('stTixAtlet');
        const val = sel.value;
        if (!val || val === 'Umum / Non-Kontingen') {
            selAtlet.innerHTML = '<option value="">-- Umum / Tanpa Atlet Terkait --</option>';
            return;
        }
        const key = val.trim().toUpperCase();
        const filtered = activeParticipants.filter((p) => (p.klub_asal || '').trim().toUpperCase() === key);
        let aHtml = `<option value="">-- Kolektif Klub ${escapeHtml(val)} --</option>`;
        filtered.forEach((p) => {
            aHtml += `<option value="${escapeHtml(p.id)}" data-nama="${escapeHtml(p.nama_peserta)}">${escapeHtml(p.nama_peserta)} (${escapeHtml(p.kelompok_umur)})</option>`;
        });
        selAtlet.innerHTML = aHtml;
    };
}

function renderStoreTicketTypes() {
    const box = el('stTixTypesList');
    box.innerHTML = ticketTypes
        .map((t, idx) => {
            const active = selectedTicketType?.id === t.id;
            return `<button type="button" data-idx="${idx}" class="btn-st-tix-type text-left p-3 rounded-xl border transition flex items-center justify-between ${
                active ? 'border-amber-500 bg-amber-50' : 'border-slate-200 bg-slate-50'
            }">
                <div>
                    <span class="text-xs font-black text-slate-900 block">${escapeHtml(t.nama)}</span>
                    <span class="text-[11px] font-bold text-amber-700">${formatRp(t.harga)}</span>
                </div>
                <span class="text-xs font-black ${active ? 'text-amber-600' : 'text-slate-300'}">✓</span>
            </button>`;
        })
        .join('');

    box.querySelectorAll('.btn-st-tix-type').forEach((btn) => {
        btn.onclick = () => {
            selectedTicketType = ticketTypes[Number(btn.getAttribute('data-idx'))];
            renderStoreTicketTypes();
            updateStoreTicketTotal();
        };
    });
}

function updateStoreTicketTotal() {
    const qty = Math.max(1, parseInt(el('stTixQty').value || '1', 10));
    const harga = Number(selectedTicketType?.harga || 0);
    const total = qty * harga;
    el('tixSelectedTypeName').textContent = selectedTicketType?.nama || 'Tiket Gelang';
    el('tixSelectedTypePrice').textContent = formatRp(harga);
    el('stTixTotalDisplay').textContent = formatRp(total);
    el('stTixProofFile').required = total > 0;
    el('stTixProofStar').classList.toggle('hidden', total <= 0);
}

// ==================== CATALOG CARDS (F&B, MERCH, BOOTH + DISKON ONLINE) ====================
function getAllCatalogItems() {
    return [
        ...foodMenuProducts.map((f) => ({ ...f, category: 'food' })),
        ...merchProducts.map((p) => ({ ...p, category: 'merch' })),
        ...boothSlots.map((b) => ({ ...b, category: 'booth' }))
    ];
}

function renderPriceBlockHtml(item, accentClass = 'text-emerald-700') {
    const disc = calcDiscountInfo(item.price, item.normal_price);
    if (!disc.hasDiscount) {
        return `<p class="text-sm font-black ${accentClass} mt-1.5">${formatRp(item.price)}</p>`;
    }
    return `
        <div class="mt-1.5 space-y-0.5">
            <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[11px] text-slate-400 line-through font-bold">${formatRp(disc.normalPrice)}</span>
                <span class="bg-red-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded">HEMAT ${disc.pct}%</span>
            </div>
            <p class="text-sm font-black ${accentClass}">${formatRp(item.price)} <span class="text-[10px] font-bold text-slate-500">Online</span></p>
        </div>
    `;
}

function renderFoodCatalog() {
    const grid = el('foodCatalogGrid');
    if (foodMenuProducts.length === 0) {
        grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            Menu makanan & minuman dari pihak venue belum diunggah.
        </div>`;
        return;
    }

    grid.innerHTML = foodMenuProducts
        .map((f) => {
            const inCart = storeCart[f.id] || 0;
            const stok = Number(f.qty || 0);
            const habis = stok <= 0;
            const disc = calcDiscountInfo(f.price, f.normal_price);
            const img = f.image_url || 'https://placehold.co/400x300/d1fae5/065f46?text=Menu+F%26B';
            return `
            <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between ${habis ? 'opacity-65' : ''}">
                <div>
                    <div class="relative aspect-[4/3] bg-emerald-50">
                        <img src="${escapeHtml(img)}" class="w-full h-full object-cover" loading="lazy">
                        ${disc.hasDiscount ? `<span class="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white shadow-xs">PROMO ONLINE -${disc.pct}%</span>` : ''}
                        <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-black ${habis ? 'bg-red-600 text-white' : 'bg-slate-900/80 text-white'}">
                            ${habis ? 'Habis' : `Sisa: ${stok}`}
                        </span>
                    </div>
                    <div class="p-3">
                        ${f.variant ? `<span class="text-[10px] font-black text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">${escapeHtml(f.variant)}</span>` : ''}
                        <h3 class="text-xs font-black text-slate-900 mt-1 line-clamp-2">${escapeHtml(f.name)}</h3>
                        ${f.description ? `<p class="text-[11px] text-slate-500 mt-0.5 line-clamp-2">${escapeHtml(f.description)}</p>` : ''}
                        ${renderPriceBlockHtml(f, 'text-emerald-700')}
                    </div>
                </div>
                <div class="px-3 pb-3">
                    ${renderCartButtonHtml(f.id, stok, inCart, '+ Pesan Promo')}
                </div>
            </div>`;
        })
        .join('');
    bindCatalogCartButtons(grid);
}

function renderMerchCatalog() {
    const grid = el('merchCatalogGrid');
    el('merchCountBadge').textContent = `${merchProducts.length} produk`;
    if (merchProducts.length === 0) {
        grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            Belum ada merchandise yang diunggah panitia untuk event ini.
        </div>`;
        return;
    }

    grid.innerHTML = merchProducts
        .map((p) => {
            const inCart = storeCart[p.id] || 0;
            const stok = Number(p.qty || 0);
            const habis = stok <= 0;
            const disc = calcDiscountInfo(p.price, p.normal_price);
            const img = p.image_url || 'https://placehold.co/400x400/e2e8f0/64748b?text=Merch';
            return `
            <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between ${habis ? 'opacity-65' : ''}">
                <div>
                    <div class="relative aspect-square bg-slate-100">
                        <img src="${escapeHtml(img)}" class="w-full h-full object-cover" loading="lazy">
                        ${disc.hasDiscount ? `<span class="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white">DISKON ${disc.pct}%</span>` : ''}
                        <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-black ${habis ? 'bg-red-600 text-white' : 'bg-slate-900/80 text-white'}">
                            ${habis ? 'Habis' : `Stok: ${stok}`}
                        </span>
                    </div>
                    <div class="p-3">
                        ${p.variant ? `<span class="text-[10px] font-black text-cyan-700 bg-cyan-50 px-1.5 py-0.5 rounded">${escapeHtml(p.variant)}</span>` : ''}
                        <h3 class="text-xs font-black text-slate-900 mt-1 line-clamp-2">${escapeHtml(p.name)}</h3>
                        ${renderPriceBlockHtml(p, 'text-cyan-700')}
                    </div>
                </div>
                <div class="px-3 pb-3">
                    ${renderCartButtonHtml(p.id, stok, inCart)}
                </div>
            </div>`;
        })
        .join('');
    bindCatalogCartButtons(grid);
}

function renderBoothCatalog() {
    const grid = el('boothCatalogGrid');
    if (boothSlots.length === 0) {
        grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            Belum ada slot sewa booth kuliner yang dibuka untuk event ini.
        </div>`;
        return;
    }

    grid.innerHTML = boothSlots
        .map((b) => {
            const inCart = storeCart[b.id] || 0;
            const stok = Number(b.qty || 0);
            const habis = stok <= 0;
            const img = b.image_url || 'https://placehold.co/600x360/ffedd5/9a3412?text=Booth+Kuliner';
            return `
            <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between ${habis ? 'opacity-65' : ''}">
                <div>
                    <div class="relative h-40 bg-orange-50">
                        <img src="${escapeHtml(img)}" class="w-full h-full object-cover" loading="lazy">
                        <span class="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-black ${habis ? 'bg-red-600 text-white' : 'bg-slate-900/85 text-amber-300'}">
                            ${habis ? 'Slot Penuh' : `Sisa ${stok} Booth`}
                        </span>
                    </div>
                    <div class="p-4 space-y-1">
                        ${b.variant ? `<span class="text-[10px] font-black text-orange-700 bg-orange-50 px-2 py-0.5 rounded">${escapeHtml(b.variant)}</span>` : ''}
                        <h3 class="text-sm font-black text-slate-900">${escapeHtml(b.name)}</h3>
                        ${b.description ? `<p class="text-xs text-slate-500">${escapeHtml(b.description)}</p>` : ''}
                        ${renderPriceBlockHtml(b, 'text-orange-600')}
                    </div>
                </div>
                <div class="px-4 pb-4">
                    ${renderCartButtonHtml(b.id, stok, inCart, 'Booking Booth')}
                </div>
            </div>`;
        })
        .join('');
    bindCatalogCartButtons(grid);
}

function renderCartButtonHtml(id, stok, inCart, label = '+ Tambah') {
    if (stok <= 0) {
        return `<button disabled class="w-full py-2 rounded-xl bg-slate-200 text-slate-500 text-[11px] font-bold">Tidak Tersedia</button>`;
    }
    if (inCart === 0) {
        return `<button type="button" data-cart-inc="${id}" class="w-full py-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-[11px] font-black transition">${label}</button>`;
    }
    return `<div class="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl px-2 py-1">
        <button type="button" data-cart-dec="${id}" class="w-7 h-7 rounded-lg bg-white text-slate-900 font-black text-sm">-</button>
        <span class="text-xs font-black text-emerald-950">${inCart}</span>
        <button type="button" data-cart-inc="${id}" class="w-7 h-7 rounded-lg bg-emerald-600 text-white font-black text-sm">+</button>
    </div>`;
}

function bindCatalogCartButtons(container) {
    container.querySelectorAll('[data-cart-inc]').forEach((btn) => {
        btn.onclick = () => {
            const id = btn.getAttribute('data-cart-inc');
            const item = getAllCatalogItems().find((x) => x.id === id);
            if (!item) return;
            const cur = storeCart[id] || 0;
            if (cur >= Number(item.qty || 0)) {
                return showStoreAlert(`Maksimal stok/slot ${item.name} hanya ${item.qty}.`, 'error');
            }
            storeCart[id] = cur + 1;
            renderFoodCatalog();
            renderMerchCatalog();
            renderBoothCatalog();
            updateFloatingCart();
        };
    });
    container.querySelectorAll('[data-cart-dec]').forEach((btn) => {
        btn.onclick = () => {
            const id = btn.getAttribute('data-cart-dec');
            if (!storeCart[id]) return;
            storeCart[id] -= 1;
            if (storeCart[id] <= 0) delete storeCart[id];
            renderFoodCatalog();
            renderMerchCatalog();
            renderBoothCatalog();
            updateFloatingCart();
        };
    });
}

function updateFloatingCart() {
    let count = 0;
    let total = 0;
    let totalSavings = 0;
    const allItems = getAllCatalogItems();
    Object.entries(storeCart).forEach(([id, qty]) => {
        const found = allItems.find((x) => x.id === id);
        if (found && qty > 0) {
            count += qty;
            total += Number(found.price || 0) * qty;
            const disc = calcDiscountInfo(found.price, found.normal_price);
            if (disc.hasDiscount) totalSavings += disc.diff * qty;
        }
    });
    el('stCartCount').textContent = count;
    el('stCartTotal').textContent = formatRp(total);
    const savBadge = el('stCartSavingsBadge');
    if (totalSavings > 0) {
        savBadge.textContent = `Hemat ${formatRp(totalSavings)} vs OTS!`;
        savBadge.classList.remove('hidden');
    } else {
        savBadge.classList.add('hidden');
    }
    const hideCart = count <= 0 || activePublicTab === 'ticket' || !el('storeAdminArea').classList.contains('hidden');
    el('storeFloatingCart').classList.toggle('hidden', hideCart);
}

// ==================== CHECKOUT ====================
el('btnOpenStoreCheckout').onclick = () => {
    const allItems = getAllCatalogItems();
    let total = 0;
    let totalSavings = 0;
    const rowsHtml = Object.entries(storeCart)
        .map(([id, qty]) => {
            const item = allItems.find((x) => x.id === id);
            if (!item) return '';
            const sub = Number(item.price || 0) * qty;
            total += sub;
            const disc = calcDiscountInfo(item.price, item.normal_price);
            if (disc.hasDiscount) totalSavings += disc.diff * qty;
            const tag = item.category === 'food' ? 'F&B' : item.category === 'booth' ? 'BOOTH' : 'MERCH';
            return `<div class="flex justify-between">
                <span>[${tag}] ${escapeHtml(item.name)} <strong>x${qty}</strong></span>
                <span class="font-black">${formatRp(sub)}</span>
            </div>`;
        })
        .join('');

    el('stCheckoutSummary').innerHTML = `${rowsHtml}
        ${totalSavings > 0 ? `<div class="flex justify-between text-emerald-700 font-bold pt-1"><span>Total Hemat Diskon Online</span><span>-${formatRp(totalSavings)}</span></div>` : ''}
        <div class="border-t border-slate-200 pt-1.5 mt-1.5 flex justify-between text-sm font-black">
            <span>Total Tagihan</span>
            <span class="text-emerald-700">${formatRp(total)}</span>
        </div>`;
    el('modalStoreCheckout').classList.remove('hidden');
};

el('btnCloseStoreCheckout').onclick = () => el('modalStoreCheckout').classList.add('hidden');

el('formStoreCheckout').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = el('btnSubmitStoreCheckout');
    btn.disabled = true;
    btn.textContent = '⏳ Memproses Pesanan...';

    try {
        const { data: freshEv, error: fErr } = await supabaseClient
            .from('events')
            .select('config')
            .eq('id', currentEventId)
            .single();
        if (fErr) throw fErr;

        const cfg = freshEv?.config || {};
        foodMenuProducts = Array.isArray(cfg.store_food_menu) ? cfg.store_food_menu : [];
        merchProducts = Array.isArray(cfg.store_merch_products) ? cfg.store_merch_products : [];
        boothSlots = Array.isArray(cfg.store_booth_slots) ? cfg.store_booth_slots : [];
        storeOrders = Array.isArray(cfg.store_orders) ? cfg.store_orders : [];

        const items = [];
        let grandTotal = 0;

        for (const [id, reqQty] of Object.entries(storeCart)) {
            let target = foodMenuProducts.find((f) => f.id === id);
            let cat = 'food';
            if (!target) {
                target = merchProducts.find((p) => p.id === id);
                cat = 'merch';
            }
            if (!target) {
                target = boothSlots.find((b) => b.id === id);
                cat = 'booth';
            }
            if (!target || Number(target.qty || 0) < reqQty) {
                throw new Error(`Stok/slot "${target?.name || 'Item'}" tidak mencukupi.`);
            }
            target.qty = Number(target.qty) - reqQty;
            const subtotal = Number(target.price || 0) * reqQty;
            grandTotal += subtotal;
            items.push({
                item_id: target.id,
                category: cat,
                name: target.name,
                variant: target.variant || '',
                price: Number(target.price || 0),
                normal_price: Number(target.normal_price || 0),
                qty: reqQty,
                subtotal
            });
        }

        let proofUrl = '';
        const proofFile = el('stBuyerProof').files[0];
        if (proofFile) {
            proofUrl = await uploadStoreImage(proofFile, 'store_proof');
        }

        const newOrder = {
            order_id: 'STR-' + Date.now().toString().slice(-6),
            created_at: new Date().toISOString(),
            buyer_name: el('stBuyerName').value.trim(),
            buyer_wa: el('stBuyerWa').value.trim(),
            buyer_org: el('stBuyerOrg').value.trim(),
            buyer_note: el('stBuyerNote').value.trim(),
            items,
            total_amount: grandTotal,
            proof_url: proofUrl,
            status: 'Pending'
        };

        storeOrders.unshift(newOrder);
        await saveStoreConfigJsonb();

        storeCart = {};
        el('formStoreCheckout').reset();
        el('modalStoreCheckout').classList.add('hidden');
        renderFoodCatalog();
        renderMerchCatalog();
        renderBoothCatalog();
        renderAdminStoreList();
        renderAdminStoreOrders();
        updateFloatingCart();
        showStoreAlert(`Pesanan ${newOrder.order_id} berhasil dikirim! Harga promo & stok otomatis dikunci.`, 'success');
    } catch (err) {
        showStoreAlert(err.message || 'Gagal memproses pesanan.', 'error');
    } finally {
        btn.disabled = false;
        btn.textContent = '✅ Kirim Pesanan & Kunci Harga Promo';
    }
});

// ==================== ADMIN & VENDOR PORTAL (PIHAK KE-3 HOTEL NARITA) ====================
function openStoreAdminPanel() {
    el('storePublicArea').classList.add('hidden');
    el('storeSideNav').classList.add('hidden');
    el('storeFloatingCart').classList.add('hidden');
    el('storeAdminArea').classList.remove('hidden');

    const isVendor = adminAccessRole === 'vendor';
    el('adminModeBadge').textContent = isVendor
        ? '🍽️ Portal Vendor F&B / Mitra Venue (Akses Terbatas)'
        : '⚙️ Panel Panitia Event Store (Full Akses)';
    el('adminModeTitle').textContent = isVendor
        ? 'Kelola Menu Makanan, Harga Diskon & Pesanan F&B'
        : 'Kelola Menu F&B, Merch, Sewa Booth & Pesanan';

    // Vendor pihak ke-3 hanya lihat tab Menu F&B dan Pesanan F&B
    el('panelVendorPinSetting').classList.toggle('hidden', isVendor);
    document.querySelectorAll('.admin-sub-tab').forEach((btn) => {
        const sub = btn.getAttribute('data-admin-sub');
        const hideForVendor = isVendor && (sub === 'merch' || sub === 'booth');
        btn.classList.toggle('hidden', hideForVendor);
    });
    el('adminSubTabsBar').className = isVendor
        ? 'grid grid-cols-2 gap-1.5 bg-slate-200/80 p-1 rounded-xl'
        : 'grid grid-cols-4 gap-1.5 bg-slate-200/80 p-1 rounded-xl';

    switchAdminSubTab(isVendor ? 'food' : activeAdminSubTab);
}

function switchAdminSubTab(sub) {
    activeAdminSubTab = sub;
    document.querySelectorAll('.admin-sub-tab').forEach((btn) => {
        const s = btn.getAttribute('data-admin-sub');
        btn.classList.toggle('bg-white', s === sub);
        btn.classList.toggle('text-slate-900', s === sub);
        btn.classList.toggle('font-black', s === sub);
        btn.classList.toggle('shadow-xs', s === sub);
        btn.classList.toggle('text-slate-600', s !== sub);
        btn.classList.toggle('font-bold', s !== sub);
    });

    if (sub === 'orders') {
        el('adminPanelCatalogEditor').classList.add('hidden');
        el('adminPanelOrders').classList.remove('hidden');
        renderAdminStoreOrders();
    } else {
        el('adminPanelOrders').classList.add('hidden');
        el('adminPanelCatalogEditor').classList.remove('hidden');
        resetStoreItemForm(sub);
        renderAdminStoreList();
    }
}

function updateLiveDiscountPreview() {
    const disc = calcDiscountInfo(el('inpStoreItemPrice').value, el('inpStoreItemNormalPrice').value);
    const badge = el('previewDiscountBadge');
    if (disc.hasDiscount) {
        badge.textContent = `✅ Tampil di Etalase: Harga Normal ${formatRp(disc.normalPrice)} dicoret → Harga Online ${formatRp(el('inpStoreItemPrice').value)} (HEMAT ${disc.pct}% / ${formatRp(disc.diff)})`;
    } else {
        badge.textContent = 'Isi Harga Normal lebih tinggi dari Harga Online untuk memunculkan label HEMAT %.';
    }
}

function resetStoreItemForm(cat = activeAdminSubTab) {
    el('formStoreItem').reset();
    el('editStoreItemId').value = '';
    el('editStoreItemCategory').value = ['food', 'booth'].includes(cat) ? cat : 'merch';
    el('btnCancelStoreItemEdit').classList.add('hidden');
    el('wrapPreviewStoreItem').classList.add('hidden');
    updateLiveDiscountPreview();

    if (cat === 'food') {
        el('formStoreItemTitle').textContent = '+ Tambah Menu Makanan / Minuman';
        el('lblStoreItemName').textContent = 'Nama Menu Makanan / Minuman *';
        el('inpStoreItemName').placeholder = 'Contoh: Paket Nasi Ayam Bakar Hotel Narita';
        el('lblStoreItemVariant').textContent = 'Nama Resto / Keterangan Paket';
        el('inpStoreItemVariant').placeholder = 'Contoh: By Resto Hotel Narita • Free Es Teh';
        el('lblStoreItemQty').textContent = 'Kuota Porsi Tersedia *';
        el('adminListTitle').textContent = 'Daftar Menu F&B Aktif';
    } else if (cat === 'booth') {
        el('formStoreItemTitle').textContent = '+ Tambah Slot Sewa Booth Kuliner';
        el('lblStoreItemName').textContent = 'Nama Paket Booth *';
        el('inpStoreItemName').placeholder = 'Contoh: Booth Kuliner VIP Depan Kolam';
        el('lblStoreItemVariant').textContent = 'Ukuran & Fasilitas';
        el('inpStoreItemVariant').placeholder = 'Contoh: Tenda 3x3m + 1 Meja + Listrik 450W';
        el('lblStoreItemQty').textContent = 'Jumlah Slot Tersedia *';
        el('adminListTitle').textContent = 'Daftar Paket Booth Aktif';
    } else {
        el('formStoreItemTitle').textContent = '+ Tambah Produk Merchandise';
        el('lblStoreItemName').textContent = 'Nama Produk *';
        el('inpStoreItemName').placeholder = 'Contoh: Kaos Finisher Event';
        el('lblStoreItemVariant').textContent = 'Varian / Ukuran';
        el('inpStoreItemVariant').placeholder = 'Contoh: Size S, M, L, XL';
        el('lblStoreItemQty').textContent = 'Stok Qty *';
        el('adminListTitle').textContent = 'Daftar Produk Merch Aktif';
    }
}

function setupAdminStoreEvents() {
    el('btnToggleStoreAdmin').onclick = () => {
        if (adminAccessRole !== 'panitia') {
            const pin = String(eventRecord?.config?.store_pin || eventRecord?.config?.admin_pin || '1234');
            const input = prompt('Masukkan PIN Panitia Event Store (Default: 1234):');
            if (input === null) return;
            if (input.trim() !== pin) return showStoreAlert('PIN Panitia salah!', 'error');
            adminAccessRole = 'panitia';
        }
        openStoreAdminPanel();
    };

    el('btnToggleVendorPortal').onclick = () => {
        if (!adminAccessRole) {
            const vendorPin = String(eventRecord?.config?.store_vendor_pin || '8888');
            const input = prompt('Masukkan PIN Vendor / Mitra Venue (Hotel Narita):');
            if (input === null) return;
            if (input.trim() !== vendorPin) return showStoreAlert('PIN Vendor salah! Hubungi panitia event.', 'error');
            adminAccessRole = 'vendor';
        }
        openStoreAdminPanel();
    };

    el('btnCloseStoreAdmin').onclick = () => {
        el('storeAdminArea').classList.add('hidden');
        el('storeSideNav').classList.remove('hidden');
        el('storePublicArea').classList.remove('hidden');
        updateFloatingCart();
    };

    el('btnCopyVendorLink').onclick = () => {
        const url = `${window.location.origin}/event-store.html?id=${currentEventId}&tab=food&vendor=1`;
        navigator.clipboard?.writeText(url);
        showStoreAlert(`Link Portal Vendor disalin: ${url} (PIN: ${el('displayVendorPin').textContent})`, 'success');
    };

    el('btnChangeVendorPin').onclick = async () => {
        const curPin = String(eventRecord?.config?.store_vendor_pin || '8888');
        const nextPin = prompt('Masukkan PIN baru untuk Pihak Ke-3 / Vendor F&B:', curPin);
        if (!nextPin || !nextPin.trim()) return;
        try {
            await saveStoreConfigJsonb({ store_vendor_pin: nextPin.trim() });
            el('displayVendorPin').textContent = nextPin.trim();
            showStoreAlert('PIN Vendor berhasil diperbarui!', 'success');
        } catch (err) {
            showStoreAlert('Gagal ubah PIN: ' + err.message, 'error');
        }
    };

    document.querySelectorAll('.admin-sub-tab').forEach((btn) => {
        btn.onclick = () => switchAdminSubTab(btn.getAttribute('data-admin-sub'));
    });

    el('inpStoreItemNormalPrice').addEventListener('input', updateLiveDiscountPreview);
    el('inpStoreItemPrice').addEventListener('input', updateLiveDiscountPreview);

    el('inpStoreItemImg').onchange = (e) => {
        const f = e.target.files[0];
        if (!f) return;
        el('imgPreviewStoreItem').src = URL.createObjectURL(f);
        el('wrapPreviewStoreItem').classList.remove('hidden');
    };

    el('btnCancelStoreItemEdit').onclick = () => resetStoreItemForm(activeAdminSubTab);

    el('formStoreItem').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = el('btnSaveStoreItem');
        btn.disabled = true;
        btn.textContent = '⏳ Menyimpan...';

        try {
            const editId = el('editStoreItemId').value;
            const cat = el('editStoreItemCategory').value;
            const listRef = cat === 'food' ? foodMenuProducts : cat === 'booth' ? boothSlots : merchProducts;

            const name = el('inpStoreItemName').value.trim();
            const variant = el('inpStoreItemVariant').value.trim();
            const normalPrice = Number(el('inpStoreItemNormalPrice').value || 0);
            const price = Number(el('inpStoreItemPrice').value || 0);
            const qty = Number(el('inpStoreItemQty').value || 0);
            const description = el('inpStoreItemDesc').value.trim();
            const imgFile = el('inpStoreItemImg').files[0];

            let imageUrl = '';
            if (editId) {
                imageUrl = listRef.find((x) => x.id === editId)?.image_url || '';
            }
            if (imgFile) {
                imageUrl = await uploadStoreImage(imgFile, cat);
            }

            if (editId) {
                const idx = listRef.findIndex((x) => x.id === editId);
                if (idx !== -1) {
                    listRef[idx] = {
                        ...listRef[idx],
                        name,
                        variant,
                        normal_price: normalPrice,
                        price,
                        qty,
                        description,
                        image_url: imageUrl
                    };
                }
            } else {
                const prefix = cat === 'food' ? 'FNB-' : cat === 'booth' ? 'BTH-' : 'MRC-';
                listRef.unshift({
                    id: prefix + Date.now().toString(36).toUpperCase(),
                    name,
                    variant,
                    normal_price: normalPrice,
                    price,
                    qty,
                    description,
                    image_url: imageUrl
                });
            }

            await saveStoreConfigJsonb();
            resetStoreItemForm(cat);
            renderFoodCatalog();
            renderMerchCatalog();
            renderBoothCatalog();
            renderAdminStoreList();
            showStoreAlert('Menu / Produk berhasil disimpan ke Event Store!', 'success');
        } catch (err) {
            showStoreAlert('Gagal menyimpan item: ' + err.message, 'error');
        } finally {
            btn.disabled = false;
            btn.textContent = '💾 Simpan ke Katalog Store';
        }
    });
}

function renderAdminStoreList() {
    const box = el('adminStoreItemsList');
    const items =
        activeAdminSubTab === 'food'
            ? foodMenuProducts
            : activeAdminSubTab === 'booth'
            ? boothSlots
            : merchProducts;

    if (items.length === 0) {
        box.innerHTML = `<p class="text-xs text-slate-400 text-center py-4">Belum ada item di kategori ini.</p>`;
        return;
    }

    box.innerHTML = items
        .map((it) => {
            const img = it.image_url || 'https://placehold.co/200x200/e2e8f0/64748b?text=Item';
            const disc = calcDiscountInfo(it.price, it.normal_price);
            return `<div class="flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <div class="flex items-center gap-2.5 min-w-0">
                    <img src="${escapeHtml(img)}" class="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0">
                    <div class="min-w-0">
                        <p class="text-xs font-black text-slate-900 truncate">${escapeHtml(it.name)}</p>
                        <p class="text-[11px] font-bold text-emerald-700">
                            ${disc.hasDiscount ? `<span class="line-through text-slate-400 mr-1">${formatRp(disc.normalPrice)}</span>` : ''}
                            ${formatRp(it.price)} • <span class="text-slate-600">Stok: ${it.qty}</span>
                        </p>
                    </div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" data-st-edit="${it.id}" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-[11px] font-bold">Edit</button>
                    <button type="button" data-st-del="${it.id}" class="px-2.5 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-600 text-[11px] font-bold">Hapus</button>
                </div>
            </div>`;
        })
        .join('');

    box.querySelectorAll('[data-st-edit]').forEach((btn) => {
        btn.onclick = () => {
            const id = btn.getAttribute('data-st-edit');
            const item = items.find((x) => x.id === id);
            if (!item) return;
            el('editStoreItemId').value = item.id;
            el('inpStoreItemName').value = item.name;
            el('inpStoreItemVariant').value = item.variant || '';
            el('inpStoreItemNormalPrice').value = item.normal_price || '';
            el('inpStoreItemPrice').value = item.price;
            el('inpStoreItemQty').value = item.qty;
            el('inpStoreItemDesc').value = item.description || '';
            el('formStoreItemTitle').textContent = 'Edit: ' + item.name;
            el('btnCancelStoreItemEdit').classList.remove('hidden');
            updateLiveDiscountPreview();
            if (item.image_url) {
                el('imgPreviewStoreItem').src = item.image_url;
                el('wrapPreviewStoreItem').classList.remove('hidden');
            }
        };
    });

    box.querySelectorAll('[data-st-del]').forEach((btn) => {
        btn.onclick = async () => {
            const id = btn.getAttribute('data-st-del');
            if (!confirm('Hapus item ini dari store?')) return;
            if (activeAdminSubTab === 'food') foodMenuProducts = foodMenuProducts.filter((x) => x.id !== id);
            else if (activeAdminSubTab === 'booth') boothSlots = boothSlots.filter((x) => x.id !== id);
            else merchProducts = merchProducts.filter((x) => x.id !== id);
            await saveStoreConfigJsonb();
            renderFoodCatalog();
            renderMerchCatalog();
            renderBoothCatalog();
            renderAdminStoreList();
        };
    });
}

function renderAdminStoreOrders() {
    const isVendor = adminAccessRole === 'vendor';
    const visibleOrders = isVendor
        ? storeOrders.filter((o) => Array.isArray(o.items) && o.items.some((it) => it.category === 'food'))
        : storeOrders;

    el('adminStoreOrderCount').textContent = visibleOrders.length;
    const box = el('adminStoreOrdersList');
    if (visibleOrders.length === 0) {
        box.innerHTML = `<p class="text-xs text-slate-400 text-center py-6 bg-white rounded-2xl border border-slate-200">
            ${isVendor ? 'Belum ada pesanan Menu F&B masuk.' : 'Belum ada pesanan Store masuk.'}
        </p>`;
        return;
    }

    box.innerHTML = visibleOrders
        .map((o) => {
            const isLunas = o.status === 'Lunas';
            const isBatal = o.status === 'Dibatalkan';
            const badgeCls = isLunas
                ? 'bg-emerald-100 text-emerald-800'
                : isBatal
                ? 'bg-red-100 text-red-700'
                : 'bg-amber-100 text-amber-800';
            const relevantItems = isVendor ? (o.items || []).filter((it) => it.category === 'food') : o.items || [];
            const itemsLi = relevantItems
                .map((it) => {
                    const tag = it.category === 'food' ? 'F&B' : it.category === 'booth' ? 'BOOTH' : 'MERCH';
                    return `<li>[${tag}] ${escapeHtml(it.name)} x${it.qty} (${formatRp(it.subtotal)})</li>`;
                })
                .join('');
            const waNum = String(o.buyer_wa || '').replace(/[^0-9]/g, '').replace(/^0/, '62');
            const waMsg = encodeURIComponent(
                `Halo ${o.buyer_name}, pesanan Event Store (${o.order_id}) Anda berstatus: ${o.status}. Terima kasih!`
            );

            return `<div class="bg-white p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
                <div class="flex justify-between items-center">
                    <span class="font-mono font-black">${escapeHtml(o.order_id)} • ${escapeHtml(o.buyer_name)}</span>
                    <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase ${badgeCls}">${escapeHtml(o.status)}</span>
                </div>
                <p class="text-[11px] text-slate-500">Klub/Brand: <strong>${escapeHtml(o.buyer_org)}</strong> | WA: ${escapeHtml(o.buyer_wa)}</p>
                <ul class="list-disc pl-4 text-slate-700 space-y-0.5">${itemsLi}</ul>
                ${o.buyer_note ? `<p class="text-[11px] italic text-slate-500">Catatan: ${escapeHtml(o.buyer_note)}</p>` : ''}
                <div class="flex items-center justify-between pt-2 border-t border-slate-100 flex-wrap gap-2">
                    <span class="font-black text-emerald-700">Total: ${formatRp(o.total_amount)}</span>
                    <div class="flex items-center gap-1.5">
                        ${o.proof_url ? `<a href="${escapeHtml(o.proof_url)}" target="_blank" class="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-bold">Bukti</a>` : ''}
                        ${waNum ? `<a href="https://wa.me/${waNum}?text=${waMsg}" target="_blank" class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-bold">WA</a>` : ''}
                        ${!isVendor && !isLunas && !isBatal ? `<button type="button" data-ord-acc="${o.order_id}" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold">ACC Lunas</button>` : ''}
                        ${!isVendor && !isBatal ? `<button type="button" data-ord-cancel="${o.order_id}" class="px-2.5 py-1 rounded-lg bg-red-50 text-red-600 font-bold">Batalkan</button>` : ''}
                    </div>
                </div>
            </div>`;
        })
        .join('');

    box.querySelectorAll('[data-ord-acc]').forEach((btn) => {
        btn.onclick = async () => {
            const ord = storeOrders.find((x) => x.order_id === btn.getAttribute('data-ord-acc'));
            if (!ord) return;
            ord.status = 'Lunas';
            await saveStoreConfigJsonb();
            renderAdminStoreOrders();
            showStoreAlert(`Pesanan ${ord.order_id} ditandai Lunas.`, 'success');
        };
    });

    box.querySelectorAll('[data-ord-cancel]').forEach((btn) => {
        btn.onclick = async () => {
            const ord = storeOrders.find((x) => x.order_id === btn.getAttribute('data-ord-cancel'));
            if (!ord || ord.status === 'Dibatalkan') return;
            if (!confirm('Batalkan pesanan dan kembalikan stok/slot?')) return;
            (ord.items || []).forEach((it) => {
                const target =
                    it.category === 'food'
                        ? foodMenuProducts.find((f) => f.id === it.item_id)
                        : it.category === 'booth'
                        ? boothSlots.find((b) => b.id === it.item_id)
                        : merchProducts.find((p) => p.id === it.item_id);
                if (target) target.qty = Number(target.qty || 0) + Number(it.qty || 0);
            });
            ord.status = 'Dibatalkan';
            await saveStoreConfigJsonb();
            renderFoodCatalog();
            renderMerchCatalog();
            renderBoothCatalog();
            renderAdminStoreList();
            renderAdminStoreOrders();
        };
    });
}

initEventStore();
