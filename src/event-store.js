import { supabaseClient } from './supabase.js';

let currentEventId = null;
let eventRecord = null;
let activeParticipants = [];
let ticketTypes = [];
let selectedTicketType = { id: 'gelang_default', nama: 'Tiket Gelang', harga: 0 };

let merchProducts = [];
let boothSlots = [];
let storeOrders = [];
let storeCart = {}; // { itemId: qty }
let activePublicTab = 'ticket';
let activeAdminSubTab = 'merch';
let isStoreAdminUnlocked = false;

const el = (id) => document.getElementById(id);
const formatRp = (num) => 'Rp ' + Number(num || 0).toLocaleString('id-ID');
const escapeHtml = (str) =>
    String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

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
    activePublicTab = ['ticket', 'merch', 'booth'].includes(tabName) ? tabName : 'ticket';

    document.querySelectorAll('.store-nav-tab').forEach((btn) => {
        const t = btn.getAttribute('data-store-tab');
        if (t === activePublicTab) {
            const activeBg =
                t === 'ticket'
                    ? 'bg-amber-500 text-slate-950'
                    : t === 'merch'
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-orange-500 text-white';
            btn.className = `store-nav-tab py-2 px-2 rounded-xl text-xs font-black text-center transition cursor-pointer ${activeBg}`;
        } else {
            btn.className =
                'store-nav-tab py-2 px-2 rounded-xl text-xs font-bold text-center transition cursor-pointer bg-slate-800 text-slate-300 hover:text-white';
        }
    });

    el('sectionTabTicket').classList.toggle('hidden', activePublicTab !== 'ticket');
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
            isStoreAdminUnlocked = true;
            openStoreAdminPanel();
        }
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

        // Setup Tiket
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

        // Setup Merch & Booth dari JSONB config
        merchProducts = Array.isArray(cfg.store_merch_products) ? cfg.store_merch_products : [];
        boothSlots = Array.isArray(cfg.store_booth_slots) ? cfg.store_booth_slots : [];
        storeOrders = Array.isArray(cfg.store_orders) ? cfg.store_orders : [];

        renderMerchCatalog();
        renderBoothCatalog();
        renderAdminStoreList();
        renderAdminStoreOrders();
    } catch (err) {
        showStoreAlert('Gagal memuat Event Store: ' + err.message, 'error');
    }
}

async function saveStoreConfigJsonb() {
    const { data: latestRow, error: fetchErr } = await supabaseClient
        .from('events')
        .select('config')
        .eq('id', currentEventId)
        .single();
    if (fetchErr) throw fetchErr;

    const mergedConfig = {
        ...(latestRow?.config || eventRecord?.config || {}),
        store_merch_products: merchProducts,
        store_booth_slots: boothSlots,
        store_orders: storeOrders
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

// ==================== TAB 2 & 3: MERCH & BOOTH CATALOG ====================
function getAllCatalogItems() {
    return [
        ...merchProducts.map((p) => ({ ...p, category: 'merch' })),
        ...boothSlots.map((b) => ({ ...b, category: 'booth' }))
    ];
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
            const img = p.image_url || 'https://placehold.co/400x400/e2e8f0/64748b?text=Merch';
            return `
            <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between ${habis ? 'opacity-65' : ''}">
                <div>
                    <div class="relative aspect-square bg-slate-100">
                        <img src="${escapeHtml(img)}" class="w-full h-full object-cover" loading="lazy">
                        <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-black ${habis ? 'bg-red-600 text-white' : 'bg-slate-900/80 text-white'}">
                            ${habis ? 'Habis' : `Stok: ${stok}`}
                        </span>
                    </div>
                    <div class="p-3">
                        ${p.variant ? `<span class="text-[10px] font-black text-cyan-700 bg-cyan-50 px-1.5 py-0.5 rounded">${escapeHtml(p.variant)}</span>` : ''}
                        <h3 class="text-xs font-black text-slate-900 mt-1 line-clamp-2">${escapeHtml(p.name)}</h3>
                        <p class="text-sm font-black text-cyan-700 mt-1.5">${formatRp(p.price)}</p>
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
                        <p class="text-base font-black text-orange-600 pt-1">${formatRp(b.price)} <span class="text-[10px] font-bold text-slate-400">/ event</span></p>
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
        return `<button type="button" data-cart-inc="${id}" class="w-full py-2 rounded-xl bg-slate-900 hover:bg-cyan-600 text-white text-[11px] font-black transition">${label}</button>`;
    }
    return `<div class="flex items-center justify-between bg-cyan-50 border border-cyan-200 rounded-xl px-2 py-1">
        <button type="button" data-cart-dec="${id}" class="w-7 h-7 rounded-lg bg-white text-slate-900 font-black text-sm">-</button>
        <span class="text-xs font-black text-cyan-950">${inCart}</span>
        <button type="button" data-cart-inc="${id}" class="w-7 h-7 rounded-lg bg-cyan-600 text-white font-black text-sm">+</button>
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
            renderMerchCatalog();
            renderBoothCatalog();
            updateFloatingCart();
        };
    });
}

function updateFloatingCart() {
    let count = 0;
    let total = 0;
    const allItems = getAllCatalogItems();
    Object.entries(storeCart).forEach(([id, qty]) => {
        const found = allItems.find((x) => x.id === id);
        if (found && qty > 0) {
            count += qty;
            total += Number(found.price || 0) * qty;
        }
    });
    el('stCartCount').textContent = count;
    el('stCartTotal').textContent = formatRp(total);
    const hideCart = count <= 0 || activePublicTab === 'ticket' || !el('storeAdminArea').classList.contains('hidden');
    el('storeFloatingCart').classList.toggle('hidden', hideCart);
}

// ==================== CHECKOUT MERCH & BOOTH ====================
el('btnOpenStoreCheckout').onclick = () => {
    const allItems = getAllCatalogItems();
    let total = 0;
    const rowsHtml = Object.entries(storeCart)
        .map(([id, qty]) => {
            const item = allItems.find((x) => x.id === id);
            if (!item) return '';
            const sub = Number(item.price || 0) * qty;
            total += sub;
            return `<div class="flex justify-between">
                <span>[${item.category === 'booth' ? 'BOOTH' : 'MERCH'}] ${escapeHtml(item.name)} <strong>x${qty}</strong></span>
                <span class="font-black">${formatRp(sub)}</span>
            </div>`;
        })
        .join('');

    el('stCheckoutSummary').innerHTML = `${rowsHtml}
        <div class="border-t border-slate-200 pt-1.5 mt-1.5 flex justify-between text-sm font-black">
            <span>Total Tagihan</span>
            <span class="text-cyan-700">${formatRp(total)}</span>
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
        merchProducts = Array.isArray(cfg.store_merch_products) ? cfg.store_merch_products : [];
        boothSlots = Array.isArray(cfg.store_booth_slots) ? cfg.store_booth_slots : [];
        storeOrders = Array.isArray(cfg.store_orders) ? cfg.store_orders : [];

        const items = [];
        let grandTotal = 0;

        for (const [id, reqQty] of Object.entries(storeCart)) {
            let target = merchProducts.find((p) => p.id === id);
            let cat = 'merch';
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
        renderMerchCatalog();
        renderBoothCatalog();
        renderAdminStoreList();
        renderAdminStoreOrders();
        updateFloatingCart();
        showStoreAlert(`Pesanan ${newOrder.order_id} berhasil dikirim! Stok/slot otomatis dikunci.`, 'success');
    } catch (err) {
        showStoreAlert(err.message || 'Gagal memproses pesanan.', 'error');
    } finally {
        btn.disabled = false;
        btn.textContent = '✅ Kirim Pesanan & Kunci Stok';
    }
});

// ==================== ADMIN PANEL (MERCH & BOOTH) ====================
function openStoreAdminPanel() {
    el('storePublicArea').classList.add('hidden');
    el('storeMainTabs').classList.add('hidden');
    el('storeFloatingCart').classList.add('hidden');
    el('storeAdminArea').classList.remove('hidden');
    switchAdminSubTab(activeAdminSubTab);
}

function switchAdminSubTab(sub) {
    activeAdminSubTab = sub;
    document.querySelectorAll('.admin-sub-tab').forEach((btn) => {
        const s = btn.getAttribute('data-admin-sub');
        btn.className =
            s === sub
                ? 'admin-sub-tab py-2 rounded-lg text-xs font-black bg-white text-slate-900 shadow-xs'
                : 'admin-sub-tab py-2 rounded-lg text-xs font-bold text-slate-600';
    });

    if (sub === 'orders') {
        el('adminPanelCatalogEditor').classList.add('hidden');
        el('adminPanelOrders').classList.remove('hidden');
    } else {
        el('adminPanelOrders').classList.add('hidden');
        el('adminPanelCatalogEditor').classList.remove('hidden');
        resetStoreItemForm(sub);
        renderAdminStoreList();
    }
}

function resetStoreItemForm(cat = activeAdminSubTab) {
    el('formStoreItem').reset();
    el('editStoreItemId').value = '';
    el('editStoreItemCategory').value = cat === 'booth' ? 'booth' : 'merch';
    el('btnCancelStoreItemEdit').classList.add('hidden');
    el('wrapPreviewStoreItem').classList.add('hidden');

    if (cat === 'booth') {
        el('formStoreItemTitle').textContent = '+ Tambah Slot Sewa Booth Kuliner';
        el('lblStoreItemName').textContent = 'Nama Paket Booth *';
        el('inpStoreItemName').placeholder = 'Contoh: Booth Kuliner VIP Depan Kolam';
        el('lblStoreItemVariant').textContent = 'Ukuran & Fasilitas';
        el('inpStoreItemVariant').placeholder = 'Contoh: Tenda 3x3m + 1 Meja + Listrik 450W';
        el('lblStoreItemPrice').textContent = 'Harga Sewa (Rp) *';
        el('lblStoreItemQty').textContent = 'Jumlah Slot Tersedia *';
        el('adminListTitle').textContent = 'Daftar Paket Booth Aktif';
    } else {
        el('formStoreItemTitle').textContent = '+ Tambah Produk Merchandise';
        el('lblStoreItemName').textContent = 'Nama Produk *';
        el('inpStoreItemName').placeholder = 'Contoh: Kaos Official Event';
        el('lblStoreItemVariant').textContent = 'Varian / Ukuran';
        el('inpStoreItemVariant').placeholder = 'Contoh: Size S, M, L, XL';
        el('lblStoreItemPrice').textContent = 'Harga Jual (Rp) *';
        el('lblStoreItemQty').textContent = 'Stok Qty *';
        el('adminListTitle').textContent = 'Daftar Produk Merch Aktif';
    }
}

function setupAdminStoreEvents() {
    el('btnToggleStoreAdmin').onclick = () => {
        if (!isStoreAdminUnlocked) {
            const pin = String(eventRecord?.config?.store_pin || eventRecord?.config?.admin_pin || '1234');
            const input = prompt('Masukkan PIN Panitia Event Store (Default: 1234):');
            if (input === null) return;
            if (input.trim() !== pin) return showStoreAlert('PIN Panitia salah!', 'error');
            isStoreAdminUnlocked = true;
        }
        openStoreAdminPanel();
    };

    el('btnCloseStoreAdmin').onclick = () => {
        el('storeAdminArea').classList.add('hidden');
        el('storeMainTabs').classList.remove('hidden');
        el('storePublicArea').classList.remove('hidden');
        updateFloatingCart();
    };

    document.querySelectorAll('.admin-sub-tab').forEach((btn) => {
        btn.onclick = () => switchAdminSubTab(btn.getAttribute('data-admin-sub'));
    });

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
            const listRef = cat === 'booth' ? boothSlots : merchProducts;

            const name = el('inpStoreItemName').value.trim();
            const variant = el('inpStoreItemVariant').value.trim();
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
                    listRef[idx] = { ...listRef[idx], name, variant, price, qty, description, image_url: imageUrl };
                }
            } else {
                listRef.unshift({
                    id: (cat === 'booth' ? 'BTH-' : 'MRC-') + Date.now().toString(36).toUpperCase(),
                    name,
                    variant,
                    price,
                    qty,
                    description,
                    image_url: imageUrl
                });
            }

            await saveStoreConfigJsonb();
            resetStoreItemForm(cat);
            renderMerchCatalog();
            renderBoothCatalog();
            renderAdminStoreList();
            showStoreAlert('Berhasil disimpan ke Event Store!', 'success');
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
    const isBooth = activeAdminSubTab === 'booth';
    const items = isBooth ? boothSlots : merchProducts;

    if (items.length === 0) {
        box.innerHTML = `<p class="text-xs text-slate-400 text-center py-4">Belum ada data ${isBooth ? 'slot booth' : 'produk merch'}.</p>`;
        return;
    }

    box.innerHTML = items
        .map((it) => {
            const img = it.image_url || 'https://placehold.co/200x200/e2e8f0/64748b?text=Item';
            return `<div class="flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <div class="flex items-center gap-2.5 min-w-0">
                    <img src="${escapeHtml(img)}" class="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0">
                    <div class="min-w-0">
                        <p class="text-xs font-black text-slate-900 truncate">${escapeHtml(it.name)}</p>
                        <p class="text-[11px] font-bold text-cyan-700">${formatRp(it.price)} • <span class="text-slate-600">${isBooth ? 'Slot' : 'Stok'}: ${it.qty}</span></p>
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
            el('inpStoreItemPrice').value = item.price;
            el('inpStoreItemQty').value = item.qty;
            el('inpStoreItemDesc').value = item.description || '';
            el('formStoreItemTitle').textContent = 'Edit: ' + item.name;
            el('btnCancelStoreItemEdit').classList.remove('hidden');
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
            if (isBooth) boothSlots = boothSlots.filter((x) => x.id !== id);
            else merchProducts = merchProducts.filter((x) => x.id !== id);
            await saveStoreConfigJsonb();
            renderMerchCatalog();
            renderBoothCatalog();
            renderAdminStoreList();
        };
    });
}

function renderAdminStoreOrders() {
    el('adminStoreOrderCount').textContent = storeOrders.length;
    const box = el('adminStoreOrdersList');
    if (storeOrders.length === 0) {
        box.innerHTML = '<p class="text-xs text-slate-400 text-center py-6 bg-white rounded-2xl border border-slate-200">Belum ada pesanan Merch atau Booth masuk.</p>';
        return;
    }

    box.innerHTML = storeOrders
        .map((o) => {
            const isLunas = o.status === 'Lunas';
            const isBatal = o.status === 'Dibatalkan';
            const badgeCls = isLunas
                ? 'bg-emerald-100 text-emerald-800'
                : isBatal
                ? 'bg-red-100 text-red-700'
                : 'bg-amber-100 text-amber-800';
            const itemsLi = (o.items || [])
                .map((it) => `<li>[${it.category === 'booth' ? 'BOOTH' : 'MERCH'}] ${escapeHtml(it.name)} x${it.qty} (${formatRp(it.subtotal)})</li>`)
                .join('');
            const waNum = String(o.buyer_wa || '').replace(/[^0-9]/g, '').replace(/^0/, '62');
            const waMsg = encodeURIComponent(
                `Halo ${o.buyer_name}, pesanan Event Store (${o.order_id}) senilai ${formatRp(o.total_amount)} berstatus: ${o.status}. Terima kasih!`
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
                    <span class="font-black text-cyan-700">Total: ${formatRp(o.total_amount)}</span>
                    <div class="flex items-center gap-1.5">
                        ${o.proof_url ? `<a href="${escapeHtml(o.proof_url)}" target="_blank" class="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-bold">Bukti</a>` : ''}
                        ${waNum ? `<a href="https://wa.me/${waNum}?text=${waMsg}" target="_blank" class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-bold">WA</a>` : ''}
                        ${!isLunas && !isBatal ? `<button type="button" data-ord-acc="${o.order_id}" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold">ACC Lunas</button>` : ''}
                        ${!isBatal ? `<button type="button" data-ord-cancel="${o.order_id}" class="px-2.5 py-1 rounded-lg bg-red-50 text-red-600 font-bold">Batalkan</button>` : ''}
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
                    it.category === 'booth'
                        ? boothSlots.find((b) => b.id === it.item_id)
                        : merchProducts.find((p) => p.id === it.item_id);
                if (target) target.qty = Number(target.qty || 0) + Number(it.qty || 0);
            });
            ord.status = 'Dibatalkan';
            await saveStoreConfigJsonb();
            renderMerchCatalog();
            renderBoothCatalog();
            renderAdminStoreList();
            renderAdminStoreOrders();
        };
    });
}

initEventStore();
