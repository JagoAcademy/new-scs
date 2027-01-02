import { supabaseClient } from './supabase.js';

let currentEventId = null;
let eventRecord = null;
let activeParticipants = [];
let ticketTypes = [];
let selectedTicketType = { id: 'gelang_default', nama: 'Tiket Gelang', harga: 0 };

let storeStalls = []; // [{ id, category: 'food'|'swimwear', name, pin, created_at }]
let foodMenuProducts = [];
let swimwearProducts = [];
let merchProducts = [];
let boothSlots = [];
let storeOrders = [];
let storeCart = {}; // { itemId: qty }

let activePublicTab = 'ticket';
let selectedPublicFoodStallFilter = 'ALL';
let selectedPublicSwimStallFilter = 'ALL';
let activeAdminSubTab = 'stalls';
let adminAccessRole = null; // null | 'panitia' | 'stall'
let activeStallSession = null; // { id, category, name, pin } jika role === 'stall'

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
        .upload(path, compressed, { upsert: false });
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
    activePublicTab = ['ticket', 'food', 'swimwear', 'merch', 'booth'].includes(tabName) ? tabName : 'ticket';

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
                    : t === 'swimwear'
                    ? 'bg-sky-600 text-white font-black shadow-xs'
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
    el('sectionTabSwimwear').classList.toggle('hidden', activePublicTab !== 'swimwear');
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
    const isAdminMode = params.get('admin') === '1';
    const stallParamId = params.get('stall');

    document.querySelectorAll('.store-nav-tab').forEach((btn) => {
        btn.addEventListener('click', () => switchPublicTab(btn.getAttribute('data-store-tab')));
    });

    setupTicketTabEvents();
    setupAdminStoreEvents();
    await loadAllStoreData();
    switchPublicTab(initialTab);

    if (isAdminMode) {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (session) {
            adminAccessRole = 'panitia';
            openStoreAdminPanel();
        } else {
            const panitiaPin = String(eventRecord?.config?.store_pin || eventRecord?.config?.admin_pin || '1234');
            const input = prompt(`Masukkan PIN Panitia untuk ${eventRecord?.event_name || 'Event Store'}:`);
            if (input !== null && input.trim() === panitiaPin) {
                adminAccessRole = 'panitia';
                openStoreAdminPanel();
            } else if (input !== null) {
                showStoreAlert('PIN Panitia salah! Menampilkan etalase publik.', 'error');
            }
        }
        return;
    }

    if (stallParamId) {
        const foundStall = storeStalls.find((s) => String(s.id) === String(stallParamId));
        if (!foundStall) {
            showStoreAlert('Link Stall/Tenant tidak ditemukan atau sudah dihapus panitia.', 'error');
            return;
        }
        const input = prompt(`Masukkan PIN Akses untuk "${foundStall.name}":`);
        if (input !== null && input.trim() === String(foundStall.pin)) {
            adminAccessRole = 'stall';
            activeStallSession = { category: 'food', ...foundStall };
            openStoreAdminPanel();
        } else if (input !== null) {
            showStoreAlert(`PIN untuk "${foundStall.name}" salah!`, 'error');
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
        el('btnViewPublicStore').href = `${window.location.pathname}?id=${currentEventId}`;

        const lokasi = [cfg.nama_kolam, eventRecord.kota, eventRecord.provinsi].filter(Boolean).join(' • ');
        const jadwal = eventRecord.start_date || eventRecord.event_date || '';
        el('tixEventLoc').textContent = [jadwal, lokasi].filter(Boolean).join(' | ') || 'Official Swimming Event';

        if (cfg.nama_kolam) {
            el('foodBannerTitle').textContent = `🍱 Menu Makanan & Minuman (${cfg.nama_kolam})`;
        }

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

        storeStalls = Array.isArray(cfg.store_stalls) ? cfg.store_stalls : [];
        foodMenuProducts = Array.isArray(cfg.store_food_menu) ? cfg.store_food_menu : [];
        swimwearProducts = Array.isArray(cfg.store_swimwear_products) ? cfg.store_swimwear_products : [];
        merchProducts = Array.isArray(cfg.store_merch_products) ? cfg.store_merch_products : [];
        boothSlots = Array.isArray(cfg.store_booth_slots) ? cfg.store_booth_slots : [];
        storeOrders = Array.isArray(cfg.store_orders) ? cfg.store_orders : [];

        renderStallFilterChips('food');
        renderStallFilterChips('swimwear');
        renderFoodCatalog();
        renderSwimwearCatalog();
        renderMerchCatalog();
        renderBoothCatalog();
        renderAdminStallsList();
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
        store_stalls: storeStalls,
        store_food_menu: foodMenuProducts,
        store_swimwear_products: swimwearProducts,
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

// ==================== CATALOG CARDS (F&B, SWIMWEAR, MERCH, BOOTH) ====================
function getAllCatalogItems() {
    return [
        ...foodMenuProducts.map((f) => ({ ...f, category: 'food' })),
        ...swimwearProducts.map((s) => ({ ...s, category: 'swimwear' })),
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

function renderStallFilterChips(cat) {
    const isSwim = cat === 'swimwear';
    const wrap = el(isSwim ? 'swimStallFilterWrap' : 'foodStallFilterWrap');
    const matchingStalls = storeStalls.filter((s) => (s.category || 'food') === cat);
    if (matchingStalls.length <= 1) {
        wrap.classList.add('hidden');
        return;
    }
    wrap.classList.remove('hidden');
    const currentFilter = isSwim ? selectedPublicSwimStallFilter : selectedPublicFoodStallFilter;
    const activeColor = isSwim ? 'bg-sky-600 text-white border-sky-600' : 'bg-emerald-600 text-white border-emerald-600';

    const chips = [
        { id: 'ALL', name: isSwim ? 'Semua Store' : 'Semua Stand' },
        ...matchingStalls.map((s) => ({ id: s.id, name: s.name }))
    ];
    wrap.innerHTML = chips
        .map((c) => {
            const active = currentFilter === c.id;
            return `<button type="button" data-filter-stall="${escapeHtml(c.id)}" class="px-3 py-1.5 rounded-full text-[11px] font-black shrink-0 border transition ${
                active ? activeColor : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
            }">${escapeHtml(c.name)}</button>`;
        })
        .join('');

    wrap.querySelectorAll('[data-filter-stall]').forEach((btn) => {
        btn.onclick = () => {
            const chosen = btn.getAttribute('data-filter-stall');
            if (isSwim) {
                selectedPublicSwimStallFilter = chosen;
                renderStallFilterChips('swimwear');
                renderSwimwearCatalog();
            } else {
                selectedPublicFoodStallFilter = chosen;
                renderStallFilterChips('food');
                renderFoodCatalog();
            }
        };
    });
}

function renderFoodCatalog() {
    const grid = el('foodCatalogGrid');
    const list =
        selectedPublicFoodStallFilter === 'ALL'
            ? foodMenuProducts
            : foodMenuProducts.filter((f) => String(f.stall_id) === String(selectedPublicFoodStallFilter));

    if (list.length === 0) {
        grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            Menu makanan & minuman belum tersedia.
        </div>`;
        return;
    }

    grid.innerHTML = list
        .map((f) => {
            const inCart = storeCart[f.id] || 0;
            const stok = Number(f.qty || 0);
            const habis = stok <= 0;
            const disc = calcDiscountInfo(f.price, f.normal_price);
            const stallObj = storeStalls.find((s) => String(s.id) === String(f.stall_id));
            const stallLabel = stallObj?.name || f.stall_name || '';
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
                        <div class="flex flex-wrap gap-1">
                            ${stallLabel ? `<span class="text-[10px] font-black text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded">🏪 ${escapeHtml(stallLabel)}</span>` : ''}
                            ${f.variant ? `<span class="text-[10px] font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">${escapeHtml(f.variant)}</span>` : ''}
                        </div>
                        <h3 class="text-xs font-black text-slate-900 mt-1.5 line-clamp-2">${escapeHtml(f.name)}</h3>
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

function renderSwimwearCatalog() {
    const grid = el('swimwearCatalogGrid');
    const list =
        selectedPublicSwimStallFilter === 'ALL'
            ? swimwearProducts
            : swimwearProducts.filter((s) => String(s.stall_id) === String(selectedPublicSwimStallFilter));

    if (list.length === 0) {
        grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            Koleksi swimwear & perlengkapan renang belum diunggah tenant.
        </div>`;
        return;
    }

    grid.innerHTML = list
        .map((s) => {
            const inCart = storeCart[s.id] || 0;
            const stok = Number(s.qty || 0);
            const habis = stok <= 0;
            const disc = calcDiscountInfo(s.price, s.normal_price);
            const stallObj = storeStalls.find((st) => String(st.id) === String(s.stall_id));
            const stallLabel = stallObj?.name || s.stall_name || '';
            const img = s.image_url || 'https://placehold.co/400x400/e0f2fe/0369a1?text=Swimwear';
            return `
            <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between ${habis ? 'opacity-65' : ''}">
                <div>
                    <div class="relative aspect-square bg-sky-50">
                        <img src="${escapeHtml(img)}" class="w-full h-full object-cover" loading="lazy">
                        ${disc.hasDiscount ? `<span class="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white shadow-xs">DISKON ${disc.pct}%</span>` : ''}
                        <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-black ${habis ? 'bg-red-600 text-white' : 'bg-slate-900/80 text-white'}">
                            ${habis ? 'Habis' : `Stok: ${stok}`}
                        </span>
                    </div>
                    <div class="p-3">
                        <div class="flex flex-wrap gap-1">
                            ${stallLabel ? `<span class="text-[10px] font-black text-sky-800 bg-sky-100 px-1.5 py-0.5 rounded">🩱 ${escapeHtml(stallLabel)}</span>` : ''}
                            ${s.variant ? `<span class="text-[10px] font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">${escapeHtml(s.variant)}</span>` : ''}
                        </div>
                        <h3 class="text-xs font-black text-slate-900 mt-1.5 line-clamp-2">${escapeHtml(s.name)}</h3>
                        ${s.description ? `<p class="text-[11px] text-slate-500 mt-0.5 line-clamp-2">${escapeHtml(s.description)}</p>` : ''}
                        ${renderPriceBlockHtml(s, 'text-sky-700')}
                    </div>
                </div>
                <div class="px-3 pb-3">
                    ${renderCartButtonHtml(s.id, stok, inCart, '+ Pilih Produk')}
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
            Belum ada produk Official Store (Merchandise) yang diunggah panitia untuk event ini.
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
            renderSwimwearCatalog();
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
            renderSwimwearCatalog();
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
            const tag =
                item.category === 'food'
                    ? 'F&B'
                    : item.category === 'swimwear'
                    ? 'SWIMWEAR'
                    : item.category === 'booth'
                    ? 'BOOTH'
                    : 'MERCH';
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
        swimwearProducts = Array.isArray(cfg.store_swimwear_products) ? cfg.store_swimwear_products : [];
        merchProducts = Array.isArray(cfg.store_merch_products) ? cfg.store_merch_products : [];
        boothSlots = Array.isArray(cfg.store_booth_slots) ? cfg.store_booth_slots : [];
        storeOrders = Array.isArray(cfg.store_orders) ? cfg.store_orders : [];

        const items = [];
        let grandTotal = 0;

        for (const [id, reqQty] of Object.entries(storeCart)) {
            let target = foodMenuProducts.find((f) => f.id === id);
            let cat = 'food';
            if (!target) {
                target = swimwearProducts.find((s) => s.id === id);
                cat = 'swimwear';
            }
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
                stall_id: target.stall_id || '',
                stall_name: target.stall_name || '',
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
        renderSwimwearCatalog();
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

// ==================== PANEL KELOLA (PANITIA & TENANT STALL) ====================
function openStoreAdminPanel() {
    el('storePublicArea').classList.add('hidden');
    el('storeSideNav').classList.add('hidden');
    el('storeFloatingCart').classList.add('hidden');
    el('storeAdminArea').classList.remove('hidden');
    el('storeHeaderModeTag').classList.remove('hidden');

    const isStall = adminAccessRole === 'stall' && activeStallSession;
    const stallCat = isStall ? activeStallSession.category || 'food' : null;
    const isSwimStall = stallCat === 'swimwear';

    el('storeHeaderModeTag').textContent = isStall ? `Tenant: ${activeStallSession.name}` : 'Panel Panitia';
    el('adminModeBadge').textContent = isStall
        ? `${isSwimStall ? '🩱' : '🏪'} Portal Tenant: ${activeStallSession.name}`
        : '⚙️ Panel Panitia Event Store';
    el('adminModeTitle').textContent = isStall
        ? isSwimStall
            ? 'Input Produk Swimwear, Harga Promo & Cek Pesanan'
            : 'Input Menu Makanan, Harga Promo Online & Cek Pesanan'
        : 'Buat Tenant, Kelola F&B, Swimwear, Merch & Pesanan';

    document.querySelectorAll('.admin-sub-tab').forEach((btn) => {
        const sub = btn.getAttribute('data-admin-sub');
        const hideForStall = isStall && sub !== stallCat && sub !== 'orders';
        btn.classList.toggle('hidden', hideForStall);
    });

    el('adminSubTabsBar').className = isStall
        ? 'grid grid-cols-2 gap-1.5 bg-slate-200/80 p-1 rounded-xl'
        : 'grid grid-cols-7 gap-1 bg-slate-200/80 p-1 rounded-xl';

    const reqSub = new URLSearchParams(window.location.search).get('sub');
    switchAdminSubTab(isStall ? stallCat : (['tickets', 'stalls', 'food', 'swimwear', 'merch', 'booth', 'orders'].includes(reqSub) ? reqSub : 'tickets'));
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

    el('adminPanelTickets')?.classList.toggle('hidden', sub !== 'tickets');
    el('adminPanelStalls').classList.toggle('hidden', sub !== 'stalls');
    el('adminPanelCatalogEditor').classList.toggle('hidden', !['food', 'swimwear', 'merch', 'booth'].includes(sub));
    el('adminPanelOrders').classList.toggle('hidden', sub !== 'orders');

    if (sub === 'tickets') {
        initAdminTicketManager();
    } else if (sub === 'stalls') {
        renderAdminStallsList();
    } else if (sub === 'orders') {
        renderAdminStoreOrders();
    } else {
        resetStoreItemForm(sub);
        renderAdminStoreList();
    }
}

function populateAdminStallDropdown(cat = 'food', selectedId = '') {
    const sel = el('inpStoreItemStallId');
    if (adminAccessRole === 'stall' && activeStallSession) {
        sel.innerHTML = `<option value="${escapeHtml(activeStallSession.id)}">${escapeHtml(activeStallSession.name)}</option>`;
        return;
    }
    const matching = storeStalls.filter((s) => (s.category || 'food') === cat);
    if (matching.length === 0) {
        sel.innerHTML = `<option value="">-- Umum / Panitia (Belum ada Tenant ${cat === 'swimwear' ? 'Swimwear' : 'F&B'}) --</option>`;
        return;
    }
    sel.innerHTML =
        '<option value="">-- Pilih Stall / Tenant --</option>' +
        matching
            .map(
                (s) =>
                    `<option value="${escapeHtml(s.id)}" ${String(s.id) === String(selectedId) ? 'selected' : ''}>${escapeHtml(s.name)}</option>`
            )
            .join('');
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
    el('editStoreItemCategory').value = ['food', 'swimwear', 'booth'].includes(cat) ? cat : 'merch';
    el('btnCancelStoreItemEdit').classList.add('hidden');
    el('wrapPreviewStoreItem').classList.add('hidden');
    updateLiveDiscountPreview();

    const isTenantCat = cat === 'food' || cat === 'swimwear';
    const showStallPicker = isTenantCat && adminAccessRole === 'panitia';
    el('wrapSelectStallForFood').classList.toggle('hidden', !showStallPicker);
    if (isTenantCat) populateAdminStallDropdown(cat);

    if (cat === 'food') {
        el('formStoreItemTitle').textContent = '+ Tambah Menu Makanan / Minuman';
        el('lblStoreItemName').textContent = 'Nama Menu Makanan / Minuman *';
        el('inpStoreItemName').placeholder = 'Contoh: Paket Nasi Ayam Bakar';
        el('lblStoreItemVariant').textContent = 'Varian / Keterangan Paket';
        el('inpStoreItemVariant').placeholder = 'Contoh: Free Es Teh • Ambil Jam 12.00';
        el('lblStoreItemQty').textContent = 'Kuota Porsi Tersedia *';
        el('adminListTitle').textContent = 'Daftar Menu F&B Aktif';
    } else if (cat === 'swimwear') {
        el('formStoreItemTitle').textContent = '+ Tambah Produk Swimwear & Gear';
        el('lblStoreItemName').textContent = 'Nama Produk Swimwear / Gear *';
        el('inpStoreItemName').placeholder = 'Contoh: Jammer Racing Pro / Kacamata Anti-Fog';
        el('lblStoreItemVariant').textContent = 'Ukuran / Warna';
        el('inpStoreItemVariant').placeholder = 'Contoh: Size 28, 30, 32 • Warna Navy/Black';
        el('lblStoreItemQty').textContent = 'Stok Produk *';
        el('adminListTitle').textContent = 'Daftar Produk Swimwear Aktif';
    } else if (cat === 'booth') {
        el('formStoreItemTitle').textContent = '+ Tambah Slot Sewa Booth Kuliner';
        el('lblStoreItemName').textContent = 'Nama Paket Booth *';
        el('inpStoreItemName').placeholder = 'Contoh: Booth Kuliner VIP Depan Kolam';
        el('lblStoreItemVariant').textContent = 'Ukuran & Fasilitas';
        el('inpStoreItemVariant').placeholder = 'Contoh: Tenda 3x3m + 1 Meja + Listrik 450W';
        el('lblStoreItemQty').textContent = 'Jumlah Slot Tersedia *';
        el('adminListTitle').textContent = 'Daftar Paket Booth Aktif';
    } else {
        el('formStoreItemTitle').textContent = '+ Tambah Produk Official Store (Merchandise)';
        el('lblStoreItemName').textContent = 'Nama Produk *';
        el('inpStoreItemName').placeholder = 'Contoh: Kaos Official Event';
        el('lblStoreItemVariant').textContent = 'Varian / Ukuran';
        el('inpStoreItemVariant').placeholder = 'Contoh: Size S, M, L, XL';
        el('lblStoreItemQty').textContent = 'Stok Qty *';
        el('adminListTitle').textContent = 'Daftar Produk Official Store (Merchandise) Aktif';
    }
}

function setupAdminStoreEvents() {
    document.querySelectorAll('.admin-sub-tab').forEach((btn) => {
        btn.onclick = () => switchAdminSubTab(btn.getAttribute('data-admin-sub'));
    });

    el('formCreateStall').addEventListener('submit', async (e) => {
        e.preventDefault();
        const category = el('inpStallCategory').value || 'food';
        const name = el('inpStallName').value.trim();
        const pin = el('inpStallPin').value.trim();
        if (!name || !pin) return;

        const btn = el('btnSaveStall');
        btn.disabled = true;
        btn.textContent = '⏳ Menyimpan Tenant...';
        try {
            const newStall = {
                id: 'STL-' + Date.now().toString(36).toUpperCase(),
                category,
                name,
                pin,
                created_at: new Date().toISOString()
            };
            storeStalls.unshift(newStall);
            await saveStoreConfigJsonb();
            el('formCreateStall').reset();
            renderAdminStallsList();
            renderStallFilterChips('food');
            renderStallFilterChips('swimwear');
            showStoreAlert(`Tenant "${name}" (${category === 'swimwear' ? 'Swimwear' : 'F&B'}) berhasil dibuat!`, 'success');
        } catch (err) {
            showStoreAlert('Gagal membuat tenant: ' + err.message, 'error');
        } finally {
            btn.disabled = false;
            btn.textContent = '✅ Simpan Tenant & Buat Link Akses';
        }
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
            const listRef =
                cat === 'food'
                    ? foodMenuProducts
                    : cat === 'swimwear'
                    ? swimwearProducts
                    : cat === 'booth'
                    ? boothSlots
                    : merchProducts;

            const name = el('inpStoreItemName').value.trim();
            const variant = el('inpStoreItemVariant').value.trim();
            const normalPrice = Number(el('inpStoreItemNormalPrice').value || 0);
            const price = Number(el('inpStoreItemPrice').value || 0);
            const qty = Number(el('inpStoreItemQty').value || 0);
            const description = el('inpStoreItemDesc').value.trim();
            const imgFile = el('inpStoreItemImg').files[0];

            let stallId = '';
            let stallName = '';
            if (cat === 'food' || cat === 'swimwear') {
                if (adminAccessRole === 'stall' && activeStallSession) {
                    stallId = activeStallSession.id;
                    stallName = activeStallSession.name;
                } else {
                    stallId = el('inpStoreItemStallId').value || '';
                    stallName = storeStalls.find((s) => String(s.id) === String(stallId))?.name || '';
                }
            }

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
                        stall_id: stallId,
                        stall_name: stallName,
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
                const prefix =
                    cat === 'food'
                        ? 'FNB-'
                        : cat === 'swimwear'
                        ? 'SWM-'
                        : cat === 'booth'
                        ? 'BTH-'
                        : 'MRC-';
                listRef.unshift({
                    id: prefix + Date.now().toString(36).toUpperCase(),
                    stall_id: stallId,
                    stall_name: stallName,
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
            renderSwimwearCatalog();
            renderMerchCatalog();
            renderBoothCatalog();
            renderAdminStoreList();
            showStoreAlert('Produk berhasil disimpan ke Event Store!', 'success');
        } catch (err) {
            showStoreAlert('Gagal menyimpan item: ' + err.message, 'error');
        } finally {
            btn.disabled = false;
            btn.textContent = '💾 Simpan ke Katalog Store';
        }
    });
}

function renderAdminStallsList() {
    const box = el('adminStallsList');
    if (currentEventId) {
        const tfBase = `${window.location.origin}/tenant-form.html?id=${encodeURIComponent(currentEventId)}`;
        if (el('btnOpenTenantFormAdmin')) el('btnOpenTenantFormAdmin').href = `${tfBase}&admin=1`;
        if (el('btnOpenTenantFormBlank')) el('btnOpenTenantFormBlank').href = `${tfBase}&blank=1`;
        if (el('btnCopyTenantFormGeneral')) {
            el('btnCopyTenantFormGeneral').onclick = () => {
                navigator.clipboard?.writeText(tfBase);
                showStoreAlert('Link kuesioner tenant umum disalin!', 'success');
            };
        }
    }

    if (storeStalls.length === 0) {
        box.innerHTML = '<p class="text-xs text-slate-400 text-center py-4">Belum ada Stall/Tenant dibuat. Tambahkan di form atas.</p>';
        return;
    }

    box.innerHTML = storeStalls
        .map((st) => {
            const cat = st.category || 'food';
            const isSwim = cat === 'swimwear';
            const tenantUrl = `${window.location.origin}${window.location.pathname}?id=${currentEventId}&stall=${st.id}`;
            const formStallUrl = `${window.location.origin}/tenant-form.html?id=${encodeURIComponent(currentEventId)}&stall=${encodeURIComponent(st.id)}`;
            return `<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div>
                    <div class="flex items-center gap-1.5 flex-wrap">
                        <span class="px-2 py-0.5 rounded text-[10px] font-black ${isSwim ? 'bg-sky-100 text-sky-800' : 'bg-emerald-100 text-emerald-800'}">
                            ${isSwim ? '🩱 SWIMWEAR' : '🍱 F&B'}
                        </span>
                        <p class="text-xs font-black text-slate-900">${escapeHtml(st.name)}</p>
                    </div>
                    <p class="text-[11px] text-slate-600 mt-1">PIN Akses: <span class="font-mono font-black bg-white px-2 py-0.5 rounded border border-slate-300">${escapeHtml(st.pin)}</span></p>
                </div>
                <div class="flex items-center gap-1.5 flex-wrap">
                    <button type="button" data-toggle-cat="${escapeHtml(st.id)}" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-[11px] font-bold">
                        Ubah ke ${isSwim ? 'F&B' : 'Swimwear'}
                    </button>
                    <button type="button" data-copy-stall="${escapeHtml(tenantUrl)}" data-stall-name="${escapeHtml(st.name)}" data-stall-pin="${escapeHtml(st.pin)}" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">
                        📋 Salin Link & PIN
                    </button>
                    <button type="button" data-copy-form-stall="${escapeHtml(formStallUrl)}" data-stall-name="${escapeHtml(st.name)}" class="px-2.5 py-1.5 rounded-lg bg-cyan-600 text-white text-[11px] font-bold">📝 Form Loading</button>
                    <button type="button" data-del-stall="${escapeHtml(st.id)}" class="px-2.5 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-600 text-[11px] font-bold">
                        Hapus
                    </button>
                </div>
            </div>`;
        })
        .join('');

    box.querySelectorAll('[data-toggle-cat]').forEach((btn) => {
        btn.onclick = async () => {
            const id = btn.getAttribute('data-toggle-cat');
            const st = storeStalls.find((x) => String(x.id) === String(id));
            if (!st) return;
            st.category = (st.category || 'food') === 'swimwear' ? 'food' : 'swimwear';
            await saveStoreConfigJsonb();
            renderAdminStallsList();
            renderStallFilterChips('food');
            renderStallFilterChips('swimwear');
            showStoreAlert(`Kategori "${st.name}" diubah ke ${st.category === 'swimwear' ? 'Swimwear' : 'F&B'}.`, 'success');
        };
    });

    box.querySelectorAll('[data-copy-form-stall]').forEach((btn) => {
        btn.onclick = () => {
            const url = btn.getAttribute('data-copy-form-stall');
            const sName = btn.getAttribute('data-stall-name');
            const msg = `Halo tim ${sName}, mohon isi Formulir Kebutuhan Tenant (listrik, barang, & loading H-1/Hari H):\n${url}`;
            navigator.clipboard?.writeText(msg);
            showStoreAlert(`Link form loading untuk "${sName}" disalin!`, 'success');
        };
    });

        box.querySelectorAll('[data-copy-stall]').forEach((btn) => {
        btn.onclick = () => {
            const url = btn.getAttribute('data-copy-stall');
            const sName = btn.getAttribute('data-stall-name');
            const sPin = btn.getAttribute('data-stall-pin');
            const msg = `Link Input Produk & Promo Online (${sName}):\n${url}\nPIN Akses: ${sPin}`;
            navigator.clipboard?.writeText(msg);
            showStoreAlert(`Link & PIN untuk "${sName}" berhasil disalin!`, 'success');
        };
    });

    box.querySelectorAll('[data-del-stall]').forEach((btn) => {
        btn.onclick = async () => {
            const id = btn.getAttribute('data-del-stall');
            if (!confirm('Hapus stall/tenant ini?')) return;
            storeStalls = storeStalls.filter((x) => String(x.id) !== String(id));
            await saveStoreConfigJsonb();
            renderAdminStallsList();
            renderStallFilterChips('food');
            renderStallFilterChips('swimwear');
        };
    });
}

function renderAdminStoreList() {
    const box = el('adminStoreItemsList');
    let items =
        activeAdminSubTab === 'food'
            ? foodMenuProducts
            : activeAdminSubTab === 'swimwear'
            ? swimwearProducts
            : activeAdminSubTab === 'booth'
            ? boothSlots
            : merchProducts;

    if (adminAccessRole === 'stall' && activeStallSession) {
        items = items.filter((it) => String(it.stall_id) === String(activeStallSession.id));
    }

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
                        ${it.stall_name ? `<p class="text-[10px] font-bold text-emerald-700 truncate">🏪 ${escapeHtml(it.stall_name)}</p>` : ''}
                        <p class="text-[11px] font-bold text-slate-700">
                            ${disc.hasDiscount ? `<span class="line-through text-slate-400 mr-1">${formatRp(disc.normalPrice)}</span>` : ''}
                            <span class="text-emerald-700">${formatRp(it.price)}</span> • Stok: ${it.qty}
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
            if (activeAdminSubTab === 'food' || activeAdminSubTab === 'swimwear') {
                populateAdminStallDropdown(activeAdminSubTab, item.stall_id || '');
            }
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
            else if (activeAdminSubTab === 'swimwear') swimwearProducts = swimwearProducts.filter((x) => x.id !== id);
            else if (activeAdminSubTab === 'booth') boothSlots = boothSlots.filter((x) => x.id !== id);
            else merchProducts = merchProducts.filter((x) => x.id !== id);
            await saveStoreConfigJsonb();
            renderFoodCatalog();
            renderSwimwearCatalog();
            renderMerchCatalog();
            renderBoothCatalog();
            renderAdminStoreList();
        };
    });
}

function renderAdminStoreOrders() {
    const isStall = adminAccessRole === 'stall' && activeStallSession;
    const stallCat = isStall ? activeStallSession.category || 'food' : null;
    const visibleOrders = isStall
        ? storeOrders.filter(
              (o) =>
                  Array.isArray(o.items) &&
                  o.items.some((it) => it.category === stallCat && String(it.stall_id) === String(activeStallSession.id))
          )
        : storeOrders;

    el('adminStoreOrderCount').textContent = visibleOrders.length;
    const box = el('adminStoreOrdersList');
    if (visibleOrders.length === 0) {
        box.innerHTML = `<p class="text-xs text-slate-400 text-center py-6 bg-white rounded-2xl border border-slate-200">
            ${isStall ? `Belum ada pesanan masuk untuk ${escapeHtml(activeStallSession.name)}.` : 'Belum ada pesanan Store masuk.'}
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
            const relevantItems = isStall
                ? (o.items || []).filter((it) => it.category === stallCat && String(it.stall_id) === String(activeStallSession.id))
                : o.items || [];
            const itemsLi = relevantItems
                .map((it) => {
                    const tag =
                        it.category === 'food'
                            ? 'F&B'
                            : it.category === 'swimwear'
                            ? 'SWIMWEAR'
                            : it.category === 'booth'
                            ? 'BOOTH'
                            : 'MERCH';
                    const stInfo = it.stall_name ? ` (${escapeHtml(it.stall_name)})` : '';
                    return `<li>[${tag}]${stInfo} ${escapeHtml(it.name)} x${it.qty} (${formatRp(it.subtotal)})</li>`;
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
                        ${!isStall && !isLunas && !isBatal ? `<button type="button" data-ord-acc="${o.order_id}" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold">ACC Lunas</button>` : ''}
                        ${!isStall && !isBatal ? `<button type="button" data-ord-cancel="${o.order_id}" class="px-2.5 py-1 rounded-lg bg-red-50 text-red-600 font-bold">Batalkan</button>` : ''}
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
                        : it.category === 'swimwear'
                        ? swimwearProducts.find((s) => s.id === it.item_id)
                        : it.category === 'booth'
                        ? boothSlots.find((b) => b.id === it.item_id)
                        : merchProducts.find((p) => p.id === it.item_id);
                if (target) target.qty = Number(target.qty || 0) + Number(it.qty || 0);
            });
            ord.status = 'Dibatalkan';
            await saveStoreConfigJsonb();
            renderFoodCatalog();
            renderSwimwearCatalog();
            renderMerchCatalog();
            renderBoothCatalog();
            renderAdminStoreList();
            renderAdminStoreOrders();
        };
    });
}


// ==================== PANEL PANITIA: SETTING HARGA, QRIS & VERIFIKASI TIKET ====================
let cachedStoreTicketRows = [];
let cachedStoreClubRecap = [];
let adminTicketInitialized = false;

function getStoreAthleteKey(row) {
    const f1Id = String(row.f1_id || '').trim().toUpperCase();
    if (f1Id) return `F1:${f1Id}`;
    const nama = String(row.nama_peserta || '').trim().toUpperCase();
    const klub = String(row.klub_asal || 'INDIVIDU').trim().toUpperCase();
    const ku = String(row.kelompok_umur || '').trim().toUpperCase();
    const gender = String(row.gender || '').trim().toUpperCase();
    return `GUEST:${nama}|${klub}|${ku}|${gender}`;
}

function appendStoreTicketTypeRow(item = { nama: 'Tiket Gelang', harga: 0 }) {
    const list = el('ticketTypesEditorList');
    if (!list) return;

    const div = document.createElement('div');
    div.className = 'ticket-type-row grid grid-cols-12 gap-2 items-center';
    div.innerHTML = `
        <div class="col-span-6">
            <input type="text" value="${escapeHtml(item.nama || 'Tiket Gelang')}" placeholder="Nama tipe (misal: Tiket Gelang)" class="input-type-name w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold outline-none">
        </div>
        <div class="col-span-4">
            <input type="number" value="${Number(item.harga || 0)}" placeholder="Harga (Rp)" class="input-type-price w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-black outline-none">
        </div>
        <div class="col-span-2 flex justify-end">
            <button type="button" class="btn-del-type px-2.5 py-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-xl text-xs font-bold">🗑️</button>
        </div>
    `;

    div.querySelector('.btn-del-type').addEventListener('click', () => {
        if (list.querySelectorAll('.ticket-type-row').length <= 1) {
            return showStoreAlert('Minimal harus ada 1 tipe tiket.', 'error');
        }
        div.remove();
    });

    list.appendChild(div);
}

async function initAdminTicketManager() {
    if (adminAccessRole !== 'panitia') return;
    const cfg = eventRecord?.config || {};

    const list = el('ticketTypesEditorList');
    if (list) {
        list.innerHTML = '';
        const types = Array.isArray(cfg.ticket_types) && cfg.ticket_types.length > 0
            ? cfg.ticket_types
            : [{ nama: 'Tiket Gelang', harga: Number(cfg.harga_tiket_htm || 0) }];
        types.forEach(t => appendStoreTicketTypeRow(t));
    }

    if (el('selectSettingAktifHtm')) {
        el('selectSettingAktifHtm').value = cfg.aktif_tiket_htm === false ? 'false' : 'true';
    }
    if (el('inputSettingRekHtm')) {
        el('inputSettingRekHtm').value = cfg.rekening_tiket_htm || '';
    }

    const prevWrap = el('previewQrisTiketWrap');
    const prevImg = el('previewQrisTiketImg');
    if (cfg.qris_tiket_htm && prevWrap && prevImg) {
        prevImg.src = cfg.qris_tiket_htm;
        prevWrap.classList.remove('hidden');
    } else if (prevWrap) {
        prevWrap.classList.add('hidden');
    }

    if (!adminTicketInitialized) {
        adminTicketInitialized = true;

        el('btnAddTicketType')?.addEventListener('click', () => {
            appendStoreTicketTypeRow({ nama: 'Tiket Gelang', harga: 0 });
        });

        el('btnHapusQrisTiket')?.addEventListener('click', () => {
            if (eventRecord?.config) {
                delete eventRecord.config.qris_tiket_htm;
            }
            if (el('inputQrisTiketFile')) el('inputQrisTiketFile').value = '';
            el('previewQrisTiketWrap')?.classList.add('hidden');
        });

        el('btnSimpanSettingHtm')?.addEventListener('click', async () => {
            const rows = document.querySelectorAll('#ticketTypesEditorList .ticket-type-row');
            const parsedTypes = [];
            rows.forEach((row, idx) => {
                const nama = row.querySelector('.input-type-name')?.value.trim() || 'Tiket Gelang';
                const harga = Math.max(0, Number(row.querySelector('.input-type-price')?.value || 0));
                parsedTypes.push({
                    id: `type_${idx + 1}_${Date.now().toString().slice(-3)}`,
                    nama,
                    harga
                });
            });

            if (parsedTypes.length === 0) {
                parsedTypes.push({ id: 'gelang_default', nama: 'Tiket Gelang', harga: 0 });
            }

            const aktif = el('selectSettingAktifHtm').value === 'true';
            const rek = el('inputSettingRekHtm').value.trim();
            const qrisFile = el('inputQrisTiketFile')?.files?.[0];
            const btn = el('btnSimpanSettingHtm');

            btn.textContent = '⏳ Menyimpan...';
            btn.disabled = true;
            try {
                let qrisUrl = eventRecord?.config?.qris_tiket_htm || '';
                if (qrisFile) {
                    btn.textContent = '⏳ Mengunggah QRIS...';
                    qrisUrl = await uploadStoreImage(qrisFile, 'qris_htm');
                }

                await saveStoreConfigJsonb({
                    ticket_types: parsedTypes,
                    harga_tiket_htm: parsedTypes[0].harga,
                    aktif_tiket_htm: aktif,
                    rekening_tiket_htm: rek,
                    qris_tiket_htm: qrisUrl
                });

                // Sinkronkan langsung tampilan etalase publik
                ticketTypes = parsedTypes;
                selectedTicketType = ticketTypes[0];
                if (rek) {
                    el('stTixRekDisplay').textContent = rek;
                    el('stCheckoutRekInfo').textContent = rek;
                }
                if (qrisUrl) {
                    el('previewQrisTiketImg').src = qrisUrl;
                    el('previewQrisTiketWrap')?.classList.remove('hidden');
                    el('stTixQrisImg').src = qrisUrl;
                    el('stTixQrisBox')?.classList.remove('hidden');
                    el('stCheckoutQrisImg').src = qrisUrl;
                    el('stCheckoutQrisWrap')?.classList.remove('hidden');
                } else {
                    el('stTixQrisBox')?.classList.add('hidden');
                    el('stCheckoutQrisWrap')?.classList.add('hidden');
                }

                el('tixClosedBanner').classList.toggle('hidden', aktif);
                el('formStoreTicket').classList.toggle('hidden', !aktif);
                if (aktif) {
                    renderStoreTicketTypes();
                    updateStoreTicketTotal();
                }

                showStoreAlert('Pengaturan Tipe, Harga & QRIS Tiket berhasil disimpan!', 'success');
            } catch (err) {
                showStoreAlert('Gagal menyimpan pengaturan tiket: ' + err.message, 'error');
            } finally {
                btn.textContent = '💾 Simpan Pengaturan Tiket & QRIS';
                btn.disabled = false;
            }
        });

        el('inputSearchTiketHtm')?.addEventListener('input', renderStoreFilteredTicketOrders);
        el('filterStatusTiketHtm')?.addEventListener('change', renderStoreFilteredTicketOrders);
        el('btnCetakRekapTiketKlub')?.addEventListener('click', window.cetakRekapTiketPerKlubStore);
    }

    await loadStoreTransaksiTiketHtm();
}

async function buildStoreClubTicketRecapData() {
    const [regRes, tixRes] = await Promise.all([
        supabaseClient
            .from('event_registrations')
            .select('id, f1_id, klub_asal, nama_peserta, kelompok_umur, gender, status_pembayaran')
            .eq('event_id', currentEventId),
        supabaseClient
            .from('event_tickets')
            .select('*')
            .eq('event_id', currentEventId)
            .order('created_at', { ascending: true })
    ]);

    if (tixRes.error) throw tixRes.error;
    const regRows = (!regRes.error && Array.isArray(regRes.data)) ? regRes.data : [];
    const tixRows = Array.isArray(tixRes.data) ? tixRes.data : [];

    const clubMap = new Map();
    const ensureClub = (rawName) => {
        const clean = (rawName || 'Individu').trim() || 'Individu';
        const key = clean.toUpperCase();
        if (!clubMap.has(key)) {
            clubMap.set(key, {
                klub: clean,
                pesertaCount: 0,
                athleteKeys: new Set(),
                tiketLunas: 0,
                tiketPending: 0,
                totalNominalLunas: 0,
                typeBreakdown: new Map(),
                orders: []
            });
        }
        return clubMap.get(key);
    };

    regRows.forEach(r => {
        if (String(r.status_pembayaran || '').toLowerCase() === 'lunas') {
            const clubEntry = ensureClub(r.klub_asal);
            clubEntry.athleteKeys.add(getStoreAthleteKey(r));
            clubEntry.pesertaCount = clubEntry.athleteKeys.size;
        }
    });

    tixRows.forEach(t => {
        const entry = ensureClub(t.klub_asal);
        const st = String(t.status_pembayaran || 'Pending').toLowerCase();
        const qty = Number(t.jumlah_tiket || 0);
        const tipe = (t.tipe_tiket || 'Tiket Gelang').trim();

        if (st === 'lunas') {
            entry.tiketLunas += qty;
            entry.totalNominalLunas += Number(t.total_harga || 0);
            entry.typeBreakdown.set(tipe, (entry.typeBreakdown.get(tipe) || 0) + qty);
        } else if (st === 'pending') {
            entry.tiketPending += qty;
        }

        if (st !== 'ditolak') {
            entry.orders.push({
                kode: t.kode_tiket,
                pemesan: t.nama_pembeli,
                atlet: t.nama_atlet || '',
                tipe,
                qty,
                status: st === 'lunas' ? 'TERVERIFIKASI' : 'PENDING'
            });
        }
    });

    const recapList = Array.from(clubMap.values())
        .filter(c => c.tiketLunas > 0 || c.tiketPending > 0 || c.pesertaCount > 0)
        .sort((a, b) => a.klub.localeCompare(b.klub, 'id'));

    cachedStoreClubRecap = recapList;
    return { tixRows, recapList };
}

function renderStoreFilteredTicketOrders() {
    const container = el('listTransaksiTiketContainer');
    if (!container) return;

    const keyword = (el('inputSearchTiketHtm')?.value || '').trim().toLowerCase();
    const filterStatus = el('filterStatusTiketHtm')?.value || 'ALL';

    const filtered = [...cachedStoreTicketRows].reverse().filter(r => {
        const st = String(r.status_pembayaran || 'Pending');
        if (filterStatus !== 'ALL' && st.toLowerCase() !== filterStatus.toLowerCase()) {
            return false;
        }
        if (keyword) {
            const hay = [r.kode_tiket, r.nama_pembeli, r.klub_asal, r.nama_atlet, r.tipe_tiket, r.no_wa]
                .filter(Boolean)
                .join(' ')
                .toLowerCase();
            if (!hay.includes(keyword)) return false;
        }
        return true;
    });

    if (filtered.length === 0) {
        container.innerHTML = '<p class="text-xs text-slate-400 text-center py-6 border border-dashed border-slate-200 rounded-xl">Tidak ada pemesanan tiket yang cocok dengan filter.</p>';
        return;
    }

    container.innerHTML = filtered.map(r => {
        const st = String(r.status_pembayaran || 'Pending');
        const isLunas = st.toLowerCase() === 'lunas';
        const isDitolak = st.toLowerCase() === 'ditolak';
        const statusText = isLunas ? 'TERVERIFIKASI' : (isDitolak ? 'DITOLAK' : 'MENUNGGU VERIFIKASI');
        const badgeCls = isLunas
            ? 'bg-emerald-100 text-emerald-800'
            : (isDitolak ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-800');

        return `
            <div class="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="space-y-1 text-xs">
                    <div class="flex items-center gap-2 flex-wrap">
                        <span class="font-mono font-black text-slate-900">${escapeHtml(r.kode_tiket)}</span>
                        <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase ${badgeCls}">${statusText}</span>
                        <span class="font-black text-amber-700">${escapeHtml(r.tipe_tiket || 'Tiket Gelang')} • ${r.jumlah_tiket} Tiket (${formatRp(r.total_harga)})</span>
                    </div>
                    <p class="font-bold text-slate-700 uppercase">${escapeHtml(r.klub_asal)} ${r.nama_atlet ? `(${escapeHtml(r.nama_atlet)})` : ''}</p>
                    <p class="text-[11px] text-slate-500">Pemesan: ${escapeHtml(r.nama_pembeli)} (${escapeHtml(r.no_wa || '-')})</p>
                </div>
                <div class="flex items-center gap-1.5 flex-wrap shrink-0">
                    ${r.bukti_url ? `<a href="${escapeHtml(r.bukti_url)}" target="_blank" class="px-2.5 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-[11px] font-bold hover:bg-blue-100">Cek Bukti</a>` : ''}
                    ${isLunas ? `<button type="button" onclick="window.cetakTiketSatuanStore(${r.id})" class="px-2.5 py-1.5 bg-slate-900 text-white rounded-lg text-[11px] font-bold hover:bg-slate-700">🖨️ Struk</button>` : ''}
                    ${!isLunas ? `<button type="button" onclick="window.verifTiketHtmStore(${r.id}, 'Lunas')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold">ACC Lunas</button>` : ''}
                    ${!isDitolak ? `<button type="button" onclick="window.verifTiketHtmStore(${r.id}, 'Ditolak')" class="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg text-[11px] font-bold">Tolak</button>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

async function loadStoreTransaksiTiketHtm() {
    const container = el('listTransaksiTiketContainer');
    const rekapBox = el('rekapKlubTiketContainer');
    const badge = el('badgeRingkasanTiket');
    if (!container) return;

    container.innerHTML = '<p class="text-xs text-slate-400 text-center py-6">Memuat daftar pemesanan...</p>';
    if (rekapBox) rekapBox.innerHTML = '<p class="text-xs text-slate-400 text-center py-3">Menghitung rekap per klub...</p>';

    try {
        const { tixRows: rows, recapList } = await buildStoreClubTicketRecapData();
        cachedStoreTicketRows = rows;

        const totalLunas = rows
            .filter(r => String(r.status_pembayaran || '').toLowerCase() === 'lunas')
            .reduce((acc, r) => acc + Number(r.jumlah_tiket || 0), 0);
        if (badge) badge.textContent = `${totalLunas} Tiket Terverifikasi`;

        if (rekapBox) {
            const clubsWithTickets = recapList.filter(c => c.tiketLunas > 0 || c.tiketPending > 0);
            if (clubsWithTickets.length === 0) {
                rekapBox.innerHTML = '<p class="text-xs text-slate-400 text-center py-3">Belum ada data pembelian tiket pada klub manapun.</p>';
            } else {
                rekapBox.innerHTML = clubsWithTickets.map(c => {
                    const breakdownText = Array.from(c.typeBreakdown.entries())
                        .map(([tp, q]) => `${tp}: ${q}`)
                        .join(', ');
                    return `
                        <div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs">
                            <div class="min-w-0">
                                <p class="font-black text-slate-800 uppercase truncate">${escapeHtml(c.klub)}</p>
                                <p class="text-[11px] text-slate-500 truncate">
                                    ${c.pesertaCount} Peserta ${breakdownText ? `• ${escapeHtml(breakdownText)}` : ''}
                                </p>
                            </div>
                            <div class="text-right shrink-0">
                                <span class="inline-block bg-emerald-100 text-emerald-800 font-black px-2.5 py-1 rounded-lg text-xs">
                                    ${c.tiketLunas} Tiket
                                </span>
                                ${c.tiketPending > 0 ? `<span class="block text-[10px] font-bold text-amber-600 mt-0.5">+${c.tiketPending} pending</span>` : ''}
                            </div>
                        </div>
                    `;
                }).join('');
            }
        }

        renderStoreFilteredTicketOrders();
    } catch (err) {
        container.innerHTML = `<p class="text-xs text-red-500 font-bold text-center py-4">Gagal memuat pemesanan: ${escapeHtml(err.message)}</p>`;
    }
}

async function syncStoreVerifiedTicketToCashflow(ticketRow) {
    if (!ticketRow || Number(ticketRow.total_harga || 0) <= 0) return;
    try {
        const cfg = eventRecord?.config || {};
        const syncedCodes = Array.isArray(cfg.synced_ticket_codes) ? cfg.synced_ticket_codes : [];
        if (syncedCodes.includes(ticketRow.kode_tiket)) return;

        const desc = `Tiket HTM (${ticketRow.tipe_tiket || 'Tiket Gelang'}) x${ticketRow.jumlah_tiket} - ${ticketRow.klub_asal} [${ticketRow.kode_tiket}]`;
        const todayStr = new Date().toISOString().slice(0, 10);

        await supabaseClient.from('event_cashflow').insert([{
            event_id: currentEventId,
            tipe: 'MASUK',
            kategori: 'Tiket HTM',
            keterangan: desc,
            nominal: Number(ticketRow.total_harga || 0),
            tanggal: todayStr
        }]);

        await saveStoreConfigJsonb({
            synced_ticket_codes: [...syncedCodes, ticketRow.kode_tiket]
        });
    } catch (e) {
        console.warn('[SCS] Sync cashflow tiket dilewati:', e?.message || e);
    }
}

window.verifTiketHtmStore = async function(ticketId, newStatus) {
    try {
        const { error } = await supabaseClient
            .from('event_tickets')
            .update({ status_pembayaran: newStatus })
            .eq('id', ticketId)
            .eq('event_id', currentEventId);
        if (error) throw error;

        if (String(newStatus).toLowerCase() === 'lunas') {
            const targetRow = cachedStoreTicketRows.find(r => String(r.id) === String(ticketId));
            if (targetRow) await syncStoreVerifiedTicketToCashflow(targetRow);
        }

        await loadStoreTransaksiTiketHtm();
        showStoreAlert(`Status tiket berhasil diubah ke ${newStatus}.`, 'success');
    } catch (err) {
        showStoreAlert('Gagal memperbarui status pemesanan: ' + err.message, 'error');
    }
};

window.cetakTiketSatuanStore = function(ticketId) {
    const t = cachedStoreTicketRows.find(r => String(r.id) === String(ticketId));
    if (!t) return showStoreAlert('Data tiket tidak ditemukan.', 'error');

    const printWin = window.open('', '_blank');
    if (!printWin) return showStoreAlert('Popup diblokir browser. Izinkan pop-up untuk mencetak struk.', 'error');

    printWin.document.write(`<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Struk Tiket Gelang - ${escapeHtml(t.kode_tiket)}</title>
    <style>
        @page { size: A6 portrait; margin: 10mm; }
        body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 0; }
        .card { border: 2px solid #0f172a; border-radius: 12px; padding: 14px; }
        .top { border-bottom: 2px dashed #94a3b8; padding-bottom: 10px; margin-bottom: 10px; text-align: center; }
        .badge { display: inline-block; background: #dcfce7; color: #166534; font-size: 10px; font-weight: bold; padding: 3px 8px; border-radius: 99px; }
        h1 { font-size: 14px; margin: 6px 0 2px; text-transform: uppercase; }
        .kode { font-family: monospace; font-size: 20px; font-weight: 900; letter-spacing: 1px; margin: 4px 0; }
        .row { display: flex; justify-content: space-between; font-size: 11px; padding: 4px 0; border-bottom: 1px solid #f1f5f9; }
        .qty-box { margin-top: 10px; background: #fef3c7; border: 1px solid #f59e0b; border-radius: 8px; padding: 8px; text-align: center; }
        .no-print { text-align: right; margin-bottom: 8px; }
        @media print { .no-print { display: none; } }
    </style>
</head>
<body>
    <div class="no-print">
        <button onclick="window.print()" style="padding:6px 12px; background:#0f172a; color:#fff; border:none; border-radius:6px; font-weight:bold; cursor:pointer;">🖨️ Print</button>
    </div>
    <div class="card">
        <div class="top">
            <span class="badge">✅ TERVERIFIKASI LUNAS</span>
            <h1>${escapeHtml(eventRecord?.event_name || 'EVENT RENANG')}</h1>
            <div class="kode">${escapeHtml(t.kode_tiket)}</div>
        </div>
        <div class="row"><span>Pemesan:</span><strong>${escapeHtml(t.nama_pembeli)}</strong></div>
        <div class="row"><span>Klub / Sekolah:</span><strong>${escapeHtml(t.klub_asal)}</strong></div>
        <div class="row"><span>Atlet Terkait:</span><strong>${escapeHtml(t.nama_atlet || 'Kolektif Klub')}</strong></div>
        <div class="row"><span>Tipe Tiket:</span><strong>${escapeHtml(t.tipe_tiket || 'Tiket Gelang')}</strong></div>
        <div class="row"><span>Total Bayar:</span><strong>${formatRp(t.total_harga)}</strong></div>
        <div class="qty-box">
            <div style="font-size:10px; font-weight:bold; text-transform:uppercase;">Jatah Pengambilan Loket</div>
            <div style="font-size:20px; font-weight:900;">${t.jumlah_tiket} TIKET GELANG</div>
        </div>
    </div>
    <script>window.onload = () => setTimeout(() => window.print(), 250);</script>
</body>
</html>`);
    printWin.document.close();
};

window.cetakRekapTiketPerKlubStore = async function() {
    try {
        const { recapList } = await buildStoreClubTicketRecapData();
        const rowsToPrint = recapList.filter(c => c.tiketLunas > 0 || c.tiketPending > 0);

        if (rowsToPrint.length === 0) {
            return showStoreAlert('Belum ada data pemesanan tiket masuk untuk dicetak.', 'error');
        }

        let totalAtlet = 0;
        let totalLunas = 0;
        let totalPending = 0;

        const tableRowsHtml = rowsToPrint.map((c, idx) => {
            totalAtlet += c.pesertaCount;
            totalLunas += c.tiketLunas;
            totalPending += c.tiketPending;

            const detailOrders = c.orders.map(o =>
                `<div>• <strong>${escapeHtml(o.pemesan)}</strong> (${escapeHtml(o.kode)}): ${o.qty} ${escapeHtml(o.tipe)} ${o.atlet ? `- ${escapeHtml(o.atlet)}` : ''} <em>[${o.status}]</em></div>`
            ).join('');

            return `
                <tr>
                    <td style="text-align:center;">${idx + 1}</td>
                    <td><strong>${escapeHtml(c.klub)}</strong></td>
                    <td style="text-align:center;">${c.pesertaCount}</td>
                    <td style="text-align:center; font-size:14px;"><strong>${c.tiketLunas}</strong></td>
                    <td style="text-align:center;">${c.tiketPending > 0 ? c.tiketPending : '-'}</td>
                    <td style="font-size:11px; line-height:1.4;">${detailOrders || '-'}</td>
                    <td style="text-align:center;">[ &nbsp;&nbsp; ] Sudah Diambil</td>
                </tr>
            `;
        }).join('');

        const printWin = window.open('', '_blank');
        if (!printWin) return showStoreAlert('Popup diblokir browser. Izinkan pop-up untuk mencetak rekap tiket.', 'error');

        printWin.document.write(`<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Rekap Tiket Gelang per Klub - ${escapeHtml(eventRecord?.event_name || 'EVENT')}</title>
    <style>
        @page { size: A4 portrait; margin: 14mm; }
        body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 0; }
        .header { border-bottom: 3px solid #0f172a; padding-bottom: 10px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: flex-end; }
        .header h1 { margin: 0; font-size: 18px; text-transform: uppercase; }
        .header p { margin: 4px 0 0; font-size: 12px; color: #475569; }
        table { width: 100%; border-collapse: collapse; font-size: 12px; }
        th, td { border: 1px solid #94a3b8; padding: 8px 7px; vertical-align: top; }
        th { background: #f1f5f9; font-weight: bold; text-transform: uppercase; font-size: 11px; }
        tfoot td { background: #f8fafc; font-weight: bold; }
        .no-print { margin-bottom: 14px; text-align: right; }
        @media print { .no-print { display: none; } }
    </style>
</head>
<body>
    <div class="no-print">
        <button onclick="window.print()" style="padding:8px 16px; background:#0f172a; color:#fff; border:none; border-radius:6px; font-weight:bold; cursor:pointer;">🖨️ Print / Simpan PDF</button>
    </div>
    <div class="header">
        <div>
            <h1>REKAP PENGAMBILAN TIKET GELANG PER KLUB</h1>
            <p><strong>${escapeHtml(eventRecord?.event_name || '')}</strong></p>
        </div>
        <div style="text-align:right; font-size:11px; color:#475569;">
            Dicetak: ${new Date().toLocaleString('id-ID')}
        </div>
    </div>
    <table>
        <thead>
            <tr>
                <th style="width:32px;">No</th>
                <th>Klub / Sekolah Asal</th>
                <th style="width:65px;">Peserta</th>
                <th style="width:85px;">Tiket ACC</th>
                <th style="width:65px;">Pending</th>
                <th>Rincian Pemesan & Tipe Tiket</th>
                <th style="width:125px;">Checklist Loket</th>
            </tr>
        </thead>
        <tbody>
            ${tableRowsHtml}
        </tbody>
        <tfoot>
            <tr>
                <td colspan="2" style="text-align:right;">TOTAL KESELURUHAN</td>
                <td style="text-align:center;">${totalAtlet}</td>
                <td style="text-align:center; font-size:14px;">${totalLunas}</td>
                <td style="text-align:center;">${totalPending}</td>
                <td colspan="2"></td>
            </tr>
        </tfoot>
    </table>
    <script>window.onload = () => setTimeout(() => window.print(), 300);</script>
</body>
</html>`);
        printWin.document.close();
    } catch (err) {
        showStoreAlert('Gagal menyiapkan halaman cetak rekap tiket: ' + err.message, 'error');
    }
};

initEventStore();
