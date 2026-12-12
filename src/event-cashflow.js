import { supabaseClient } from './supabase.js';

let currentEventId = null;
let currentUserId = null;
let isEventMaker = false;
let eventTitle = '';
let currentEventData = null;
let allCashflows = [];
let allRegistrations = [];
let clubSummaries = [];
let expandedClubKeys = new Set();
let totalRegistrasiLunasRp = 0;

function formatRupiah(num) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(Number(num) || 0);
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getAthleteUniqueKey(r) {
    const f1 = String(r.f1_id || '').trim().toUpperCase();
    if (f1 && f1 !== 'ESTAFET-VVIP') {
        return `F1:${f1}`;
    }
    const nama = String(r.nama_peserta || '').trim().toLowerCase();
    const klub = String(r.klub_asal || '').trim().toLowerCase();
    const ku = String(r.kelompok_umur || '').trim().toLowerCase();
    const gender = String(r.gender || '').trim().toLowerCase();
    return `GUEST:${nama}|${klub}|${ku}|${gender}`;
}

document.addEventListener('DOMContentLoaded', async () => {
    // ==========================================
    // TOGGLE DESKTOP/MOBILE VIEW
    // ==========================================
    const btnToggleView = document.getElementById('btnToggleView');
    const viewportMeta = document.getElementById('viewportMeta');
    const iconDesktop = document.getElementById('iconDesktop');
    const iconMobile = document.getElementById('iconMobile');

    let isDesktopMode = localStorage.getItem('scs_desktop_mode') === 'true';

    function applyViewportMode() {
        if (isDesktopMode) {
            viewportMeta.setAttribute('content', 'width=1280');
            if (iconDesktop) iconDesktop.classList.add('hidden');
            if (iconMobile) iconMobile.classList.remove('hidden');
        } else {
            viewportMeta.setAttribute('content', 'width=device-width, initial-scale=1.0');
            if (iconDesktop) iconDesktop.classList.remove('hidden');
            if (iconMobile) iconMobile.classList.add('hidden');
        }
    }
    applyViewportMode();

    if (btnToggleView) {
        btnToggleView.addEventListener('click', () => {
            isDesktopMode = !isDesktopMode;
            localStorage.setItem('scs_desktop_mode', isDesktopMode);
            applyViewportMode();
        });
    }

    // ==========================================
    // TOGGLE DARK MODE
    // ==========================================
    const btnToggleDark = document.getElementById('btnToggleDark');
    const iconMoon = document.getElementById('iconMoon');
    const iconSun = document.getElementById('iconSun');

    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        if (iconMoon) iconMoon.classList.add('hidden');
        if (iconSun) iconSun.classList.remove('hidden');
    }

    if (btnToggleDark) {
        btnToggleDark.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            const isDark = document.documentElement.classList.contains('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            if (iconMoon) iconMoon.classList.toggle('hidden', isDark);
            if (iconSun) iconSun.classList.toggle('hidden', !isDark);
        });
    }

    // ==========================================
    // VALIDASI PARAMETER & AUTH SESSION
    // ==========================================
    const urlParams = new URLSearchParams(window.location.search);
    currentEventId = urlParams.get('id');

    if (!currentEventId) {
        alert("ID Event tidak ditemukan! Mengembalikan ke Dashboard Utama.");
        window.location.replace('/dashboard.html');
        return;
    }

    const btnBack = document.getElementById('btnBackToEvent');
    if (btnBack) btnBack.href = `/event-dashboard.html?id=${currentEventId}`;

    try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (!session) {
            alert("Akses ditolak! Silakan login terlebih dahulu.");
            window.location.replace('/auth.html');
            return;
        }

        currentUserId = session.user.id;
        const currentUserEmail = session.user.email;

        // Ambil detail event
        const { data: eventData, error: eventErr } = await supabaseClient
            .from('events')
            .select('*')
            .eq('id', currentEventId)
            .single();

        if (eventErr || !eventData) throw new Error("Event tidak ditemukan.");
        currentEventData = eventData;

        // Cek apakah user adalah ID Maker Event (Owner langsung atau Owner Club pembuat event)
        if (eventData.owner_id === currentUserId) {
            isEventMaker = true;
        } else if (eventData.club_id) {
            const { data: clubOwner } = await supabaseClient
                .from('clubs')
                .select('owner_id')
                .eq('id', eventData.club_id)
                .maybeSingle();
            if (clubOwner && clubOwner.owner_id === currentUserId) {
                isEventMaker = true;
            }
        }

        // Cek apakah user adalah Kolaborator Event
        let isCollab = false;
        let collabRole = 'Kolaborator';
        const { data: collabData } = await supabaseClient
            .from('event_collaborators')
            .select('id, role')
            .eq('event_id', currentEventId)
            .eq('user_id', currentUserId)
            .maybeSingle();

        if (collabData) {
            isCollab = true;
            collabRole = collabData.role || 'Kolaborator';
        }

        const isSuperAdmin = currentUserEmail === 'radityaraja@gmail.com';
        const canView = isEventMaker || isCollab || isSuperAdmin;

        if (!canView) {
            alert("🛑 Akses Ditolak! Hanya pembuat event dan kolaborator terdaftar yang dapat melihat cashflow event ini.");
            window.location.replace('/dashboard.html');
            return;
        }

        // Tampilkan Header Event
        eventTitle = eventData.event_name;
        document.getElementById('cfEventName').innerText = eventData.event_name;
        document.getElementById('cfEventSubdomain').innerText = `${eventData.subdomain}.f1swimming.com`;

        // Atur UI berdasarkan Hak Akses (Maker vs Kolaborator)
        const roleBadge = document.getElementById('roleBadge');
        const sectionInput = document.getElementById('sectionInputCashflow');
        const collabNotice = document.getElementById('collabReadOnlyNotice');
        const thAksi = document.getElementById('thAksiCashflow');

        if (isEventMaker) {
            roleBadge.innerText = "👑 Event Maker (Full Akses)";
            roleBadge.className = "px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800";
            sectionInput.classList.remove('hidden');
            thAksi.classList.remove('hidden');
            document.getElementById('cfTanggal').value = new Date().toISOString().split('T')[0];
        } else {
            roleBadge.innerText = `👁️ Mode Lihat (${collabRole})`;
            roleBadge.className = "px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800";
            sectionInput.classList.add('hidden');
            thAksi.classList.add('hidden');
            collabNotice.classList.remove('hidden');
        }

        // Setup Filter & Search Cashflow
        document.getElementById('filterTipeCashflow').addEventListener('change', renderCashflowTable);
        document.getElementById('searchCashflow').addEventListener('input', renderCashflowTable);

        // Setup Filter & Search Rekap Klub
        document.getElementById('filterClubRevenueStatus').addEventListener('change', renderClubRevenueTable);
        document.getElementById('searchClubRevenue').addEventListener('input', renderClubRevenueTable);

        // Setup Form Submit (Hanya aktif untuk Event Maker)
        if (isEventMaker) {
            setupCashflowForm();
        }

        // Setup Export Excel
        setupExportExcel();

        // Muat Data
        await loadRegistrationAnalytics();
        await loadCashflows();

    } catch (err) {
        console.error(err);
        alert("Gagal memuat halaman cashflow: " + err.message);
    }
});

async function loadRegistrationAnalytics() {
    const tbodyClub = document.getElementById('clubRevenueTableBody');
    try {
        const { data, error } = await supabaseClient
            .from('event_registrations')
            .select('id, f1_id, nama_peserta, klub_asal, kelompok_umur, gender, nomor_lomba, total_biaya, status_pembayaran, created_at')
            .eq('event_id', currentEventId)
            .order('created_at', { ascending: false });

        if (error) throw error;

        allRegistrations = data || [];
        computeQuotaAndClubStats();
        updateSummaryCards();
        renderClubRevenueTable();
    } catch (e) {
        console.error('Gagal memuat analitik pendaftaran:', e);
        if (tbodyClub) {
            tbodyClub.innerHTML = `<tr><td colspan="7" class="p-8 text-center text-red-500 font-bold">Gagal memuat data pendaftaran atlet: ${escapeHtml(e.message)}</td></tr>`;
        }
    }
}

function computeQuotaAndClubStats() {
    // 1. Hitung Statistik Terjual, Menunggu Konfirmasi, dan Keranjang
    let terjualRp = 0;
    let terjualNomor = 0;
    const terjualAthletes = new Set();

    let menungguRp = 0;
    let menungguNomor = 0;
    const menungguAthletes = new Set();

    let keranjangRp = 0;
    let keranjangNomor = 0;
    const keranjangAthletes = new Set();

    let slotIndividuBooked = 0; // Lunas + Menunggu Konfirmasi (individu)
    let slotIndividuKeranjang = 0;

    // Map agregasi per klub
    const clubMap = new Map();

    allRegistrations.forEach(reg => {
        const biaya = Number(reg.total_biaya) || 0;
        const nomorArr = Array.isArray(reg.nomor_lomba) ? reg.nomor_lomba : [];
        const jmlNomor = nomorArr.length;
        const athleteKey = getAthleteUniqueKey(reg);
        const isEstafet = String(reg.gender || '').trim() === 'Regu/Tim' || String(reg.f1_id || '').trim().toUpperCase() === 'ESTAFET-VVIP';
        const status = String(reg.status_pembayaran || '').trim();

        const isLunas = status === 'Lunas';
        const isMenunggu = status === 'Menunggu Konfirmasi';

        if (isLunas) {
            terjualRp += biaya;
            terjualNomor += jmlNomor;
            terjualAthletes.add(athleteKey);
            if (!isEstafet) slotIndividuBooked += jmlNomor;
        } else if (isMenunggu) {
            menungguRp += biaya;
            menungguNomor += jmlNomor;
            menungguAthletes.add(athleteKey);
            if (!isEstafet) slotIndividuBooked += jmlNomor;
        } else {
            keranjangRp += biaya;
            keranjangNomor += jmlNomor;
            keranjangAthletes.add(athleteKey);
            if (!isEstafet) slotIndividuKeranjang += jmlNomor;
        }

        // Grouping per Klub
        const rawKlub = String(reg.klub_asal || '').trim() || 'Tanpa Nama Klub';
        const clubKey = rawKlub.toLowerCase();

        if (!clubMap.has(clubKey)) {
            clubMap.set(clubKey, {
                clubKey,
                clubName: rawKlub,
                uniqueAthletes: new Set(),
                lunasAthletes: new Set(),
                unpaidAthletes: new Set(),
                totalNomor: 0,
                lunasRp: 0,
                menungguRp: 0,
                keranjangRp: 0,
                totalRp: 0,
                registrations: []
            });
        }

        const cEntry = clubMap.get(clubKey);
        cEntry.uniqueAthletes.add(athleteKey);
        cEntry.totalNomor += jmlNomor;
        cEntry.totalRp += biaya;
        cEntry.registrations.push(reg);

        if (isLunas) {
            cEntry.lunasRp += biaya;
            cEntry.lunasAthletes.add(athleteKey);
        } else if (isMenunggu) {
            cEntry.menungguRp += biaya;
            cEntry.unpaidAthletes.add(athleteKey);
        } else {
            cEntry.keranjangRp += biaya;
            cEntry.unpaidAthletes.add(athleteKey);
        }
    });

    totalRegistrasiLunasRp = terjualRp;

    // Update Kartu Kuota Terjual (Rp)
    document.getElementById('statKuotaTerjualRp').innerText = formatRupiah(terjualRp);
    let terjualSub = `${terjualAthletes.size} atlet • ${terjualNomor} nomor lunas`;
    if (menungguRp > 0) {
        terjualSub += ` (+ ${formatRupiah(menungguRp)} menunggu konfirmasi)`;
    }
    document.getElementById('statKuotaTerjualSub').innerText = terjualSub;

    // Update Kartu Kuota Keranjang (Rp)
    document.getElementById('statKuotaKeranjangRp').innerText = formatRupiah(keranjangRp);
    document.getElementById('statKuotaKeranjangSub').innerText = `${keranjangAthletes.size} atlet • ${keranjangNomor} nomor di keranjang`;

    // 2. Hitung Kapasitas Total Kuota Lomba & Kuota Bisa Dijual (Rp)
    const configGaya = Array.isArray(currentEventData?.config_gaya) ? currentEventData.config_gaya : [];
    const configKU = Array.isArray(currentEventData?.config_ku) ? currentEventData.config_ku : [];
    const cfg = currentEventData?.config || {};

    let totalKuotaSlot = 0;
    configGaya.forEach(gaya => {
        const jarakList = Array.isArray(gaya.jarak) ? gaya.jarak : [];
        jarakList.forEach(jrk => {
            if (jrk.aktif === false) return;
            const kuotaVal = Number(jrk.kuota || 0);
            if (kuotaVal <= 0) return;

            const tipeKuota = jrk.tipe_kuota || 'per_ku_gender';
            if (tipeKuota === 'total_nomor') {
                totalKuotaSlot += kuotaVal;
            } else {
                const blacklist = Array.isArray(jrk.blacklist_ku)
                    ? jrk.blacklist_ku.map(b => String(b || '').trim().toLowerCase())
                    : [];
                const eligibleKUs = configKU.filter(ku => !blacklist.includes(String(ku.nama || '').trim().toLowerCase()));
                const kuCount = eligibleKUs.length > 0 ? eligibleKUs.length : 1;
                totalKuotaSlot += kuotaVal * kuCount * 2; // 2 = Putra & Putri
            }
        });
    });

    // Tentukan tarif satuan per nomor dari config
    let hargaPerNomor = Number(cfg.tarif_tambahan ?? cfg.biaya_normal ?? 0) || 0;
    if (hargaPerNomor <= 0 && Array.isArray(cfg.tarif_individu) && cfg.tarif_individu.length > 0) {
        const validTarifs = cfg.tarif_individu
            .map(t => ({ qty: Number(t.qty) || 0, price: Number(t.price) || 0 }))
            .filter(t => t.qty > 0 && t.price > 0)
            .sort((a, b) => a.qty - b.qty);
        if (validTarifs.length > 0) {
            hargaPerNomor = Math.round(validTarifs[0].price / validTarifs[0].qty);
        }
    }

    const bisaDijualEl = document.getElementById('statKuotaBisaDijualRp');
    const bisaDijualSubEl = document.getElementById('statKuotaBisaDijualSub');

    if (totalKuotaSlot > 0) {
        const sisaSlot = Math.max(0, totalKuotaSlot - slotIndividuBooked);
        const sisaPotensiRp = sisaSlot * hargaPerNomor;
        bisaDijualEl.innerText = formatRupiah(sisaPotensiRp);

        let subText = `Sisa ${sisaSlot} dari ${totalKuotaSlot} slot (@ ${formatRupiah(hargaPerNomor)})`;
        if (slotIndividuKeranjang > 0) {
            subText += ` • ${slotIndividuKeranjang} di keranjang`;
        }
        bisaDijualSubEl.innerText = subText;
    } else {
        bisaDijualEl.innerText = formatRupiah(0);
        bisaDijualSubEl.innerText = 'Kuota nomor belum diatur di Settings Lomba';
    }

    // Simpan hasil agregasi klub terurut berdasarkan Bayar Lunas terbesar -> Total Tagihan terbesar
    clubSummaries = Array.from(clubMap.values()).sort((a, b) => {
        if (b.lunasRp !== a.lunasRp) return b.lunasRp - a.lunasRp;
        if (b.totalRp !== a.totalRp) return b.totalRp - a.totalRp;
        return a.clubName.localeCompare(b.clubName, 'id');
    });
}

window.toggleClubDetail = function(encodedKey) {
    const clubKey = decodeURIComponent(encodedKey);
    if (expandedClubKeys.has(clubKey)) {
        expandedClubKeys.delete(clubKey);
    } else {
        expandedClubKeys.add(clubKey);
    }
    renderClubRevenueTable();
};

function renderClubRevenueTable() {
    const tbody = document.getElementById('clubRevenueTableBody');
    const tfoot = document.getElementById('clubRevenueTableFoot');
    const badge = document.getElementById('clubRevenueSummaryBadge');
    if (!tbody || !tfoot) return;

    const statusFilter = document.getElementById('filterClubRevenueStatus')?.value || 'ALL';
    const keyword = (document.getElementById('searchClubRevenue')?.value || '').toLowerCase().trim();

    const filteredClubs = clubSummaries.filter(c => {
        const pendingTotal = c.menungguRp + c.keranjangRp;
        if (statusFilter === 'LUNAS_ADA' && c.lunasRp <= 0) return false;
        if (statusFilter === 'BELUM_LUNAS' && pendingTotal <= 0) return false;

        if (keyword) {
            const matchClub = c.clubName.toLowerCase().includes(keyword);
            const matchAthlete = c.registrations.some(r => String(r.nama_peserta || '').toLowerCase().includes(keyword));
            if (!matchClub && !matchAthlete) return false;
        }
        return true;
    });

    if (badge) {
        badge.innerText = `${filteredClubs.length} Klub`;
    }

    if (filteredClubs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="p-8 text-center text-slate-400 font-bold">Belum ada data pendaftaran atlet/klub yang sesuai.</td></tr>`;
        tfoot.innerHTML = '';
        return;
    }

    let sumAthletes = 0;
    let sumNomor = 0;
    let sumLunasRp = 0;
    let sumPendingRp = 0;
    let sumTotalRp = 0;

    let html = '';
    filteredClubs.forEach((c, idx) => {
        const totalAthletes = c.uniqueAthletes.size;
        const pendingRp = c.menungguRp + c.keranjangRp;
        const isExpanded = expandedClubKeys.has(c.clubKey);
        const encodedKey = encodeURIComponent(c.clubKey);

        sumAthletes += totalAthletes;
        sumNomor += c.totalNomor;
        sumLunasRp += c.lunasRp;
        sumPendingRp += pendingRp;
        sumTotalRp += c.totalRp;

        html += `
            <tr onclick="window.toggleClubDetail('${encodedKey}')" class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors cursor-pointer">
                <td class="p-4 text-xs font-mono font-bold text-slate-400">${idx + 1}</td>
                <td class="p-4">
                    <div class="flex items-center gap-2">
                        <span class="text-xs font-black text-slate-800 dark:text-slate-100">${escapeHtml(c.clubName)}</span>
                        <span class="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 px-2 py-0.5 rounded-md border border-indigo-100 dark:border-indigo-800">
                            ${isExpanded ? 'Tutup ▲' : 'Detail Atlet ▾'}
                        </span>
                    </div>
                </td>
                <td class="p-4 text-center">
                    <span class="inline-block px-2.5 py-1 rounded-lg text-xs font-black bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                        ${totalAthletes} Atlet
                    </span>
                    <div class="text-[10px] text-slate-400 mt-1 font-medium">
                        ${c.lunasAthletes.size} Lunas${c.unpaidAthletes.size > 0 ? ` • ${c.unpaidAthletes.size} Belum` : ''}
                    </div>
                </td>
                <td class="p-4 text-center text-xs font-bold text-slate-600 dark:text-slate-300">${c.totalNomor} Nomor</td>
                <td class="p-4 text-right font-mono text-sm font-black text-emerald-600 dark:text-emerald-400">${formatRupiah(c.lunasRp)}</td>
                <td class="p-4 text-right font-mono text-xs font-bold ${pendingRp > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400'}">${formatRupiah(pendingRp)}</td>
                <td class="p-4 text-right font-mono text-sm font-black text-slate-800 dark:text-slate-100">${formatRupiah(c.totalRp)}</td>
            </tr>
        `;

        if (isExpanded) {
            const athleteRowsHtml = c.registrations.map(r => {
                const st = String(r.status_pembayaran || '').trim();
                let stBadge = `<span class="px-2 py-0.5 rounded text-[10px] font-black bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">Keranjang</span>`;
                if (st === 'Lunas') {
                    stBadge = `<span class="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">Lunas</span>`;
                } else if (st === 'Menunggu Konfirmasi') {
                    stBadge = `<span class="px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300">Menunggu Konfirmasi</span>`;
                }

                const nomorList = Array.isArray(r.nomor_lomba)
                    ? r.nomor_lomba.map(n => (typeof n === 'object' ? n.gaya : n)).filter(Boolean).join(', ')
                    : '-';

                return `
                    <tr class="border-b border-slate-200/60 dark:border-slate-700/60 last:border-0">
                        <td class="py-2 px-3 text-xs font-bold text-slate-800 dark:text-slate-200">
                            ${escapeHtml(r.nama_peserta)}
                            <span class="ml-1.5 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300">${escapeHtml(r.f1_id || 'TAMU')}</span>
                        </td>
                        <td class="py-2 px-3 text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(r.kelompok_umur || '-')} • ${escapeHtml(r.gender || '-')}</td>
                        <td class="py-2 px-3 text-[11px] text-slate-600 dark:text-slate-300 whitespace-normal max-w-xs">${escapeHtml(nomorList || '-')}</td>
                        <td class="py-2 px-3 text-center">${stBadge}</td>
                        <td class="py-2 px-3 text-right font-mono text-xs font-black text-slate-700 dark:text-slate-200">${formatRupiah(r.total_biaya)}</td>
                    </tr>
                `;
            }).join('');

            html += `
                <tr class="bg-slate-50/80 dark:bg-slate-900/50">
                    <td colspan="7" class="p-4">
                        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-x-auto">
                            <table class="w-full text-left">
                                <thead class="bg-slate-100/80 dark:bg-slate-900/70 text-[10px] uppercase tracking-wider text-slate-500">
                                    <tr>
                                        <th class="py-2 px-3 font-bold">Nama Atlet</th>
                                        <th class="py-2 px-3 font-bold">KU & Gender</th>
                                        <th class="py-2 px-3 font-bold">Nomor Lomba</th>
                                        <th class="py-2 px-3 font-bold text-center">Status</th>
                                        <th class="py-2 px-3 font-bold text-right">Biaya (Rp)</th>
                                    </tr>
                                </thead>
                                <tbody>${athleteRowsHtml}</tbody>
                            </table>
                        </div>
                    </td>
                </tr>
            `;
        }
    });

    tbody.innerHTML = html;
    tfoot.innerHTML = `
        <tr>
            <td colspan="2" class="p-4 text-slate-700 dark:text-slate-200 uppercase tracking-wider">Total (${filteredClubs.length} Klub)</td>
            <td class="p-4 text-center text-slate-800 dark:text-slate-100">${sumAthletes} Atlet</td>
            <td class="p-4 text-center text-slate-700 dark:text-slate-300">${sumNomor} Nomor</td>
            <td class="p-4 text-right font-mono text-sm text-emerald-600 dark:text-emerald-400">${formatRupiah(sumLunasRp)}</td>
            <td class="p-4 text-right font-mono text-xs text-amber-600 dark:text-amber-400">${formatRupiah(sumPendingRp)}</td>
            <td class="p-4 text-right font-mono text-sm text-slate-900 dark:text-white">${formatRupiah(sumTotalRp)}</td>
        </tr>
    `;
}

async function loadCashflows() {
    const tbody = document.getElementById('cashflowTableBody');
    try {
        const { data, error } = await supabaseClient
            .from('event_cashflows')
            .select('*')
            .eq('event_id', currentEventId)
            .order('tanggal', { ascending: false })
            .order('id', { ascending: false });

        if (error) throw error;

        allCashflows = data || [];
        updateSummaryCards();
        renderCashflowTable();
    } catch (err) {
        tbody.innerHTML = `<tr><td colspan="6" class="p-8 text-center text-red-500 font-bold">Gagal memuat data cashflow: ${escapeHtml(err.message)}</td></tr>`;
    }
}

function updateSummaryCards() {
    let totalMasukManual = 0;
    let totalKeluar = 0;

    allCashflows.forEach(item => {
        const val = Number(item.nominal) || 0;
        if (item.tipe === 'MASUK') totalMasukManual += val;
        if (item.tipe === 'KELUAR') totalKeluar += val;
    });

    const totalMasuk = totalRegistrasiLunasRp + totalMasukManual;
    const saldo = totalMasuk - totalKeluar;

    document.getElementById('statTotalMasuk').innerText = formatRupiah(totalMasuk);

    const refRegEl = document.getElementById('statRefRegistrasi');
    if (refRegEl) {
        refRegEl.innerText = totalMasukManual > 0
            ? `Pendaftaran Lunas: ${formatRupiah(totalRegistrasiLunasRp)} + Manual: ${formatRupiah(totalMasukManual)}`
            : `Otomatis dari Pendaftaran Lunas: ${formatRupiah(totalRegistrasiLunasRp)}`;
    }

    document.getElementById('statTotalKeluar').innerText = formatRupiah(totalKeluar);
    document.getElementById('statJumlahTransaksi').innerText = `${allCashflows.length} transaksi tercatat`;

    const saldoEl = document.getElementById('statSaldoBersih');
    saldoEl.innerText = formatRupiah(saldo);
    if (saldo < 0) {
        saldoEl.className = "text-2xl font-black text-rose-600 dark:text-rose-400";
    } else {
        saldoEl.className = "text-2xl font-black text-blue-600 dark:text-blue-400";
    }
}

function renderCashflowTable() {
    const tbody = document.getElementById('cashflowTableBody');
    const filterTipe = document.getElementById('filterTipeCashflow').value;
    const keyword = document.getElementById('searchCashflow').value.toLowerCase().trim();

    const filtered = allCashflows.filter(item => {
        const matchTipe = filterTipe === 'ALL' || item.tipe === filterTipe;
        const matchKeyword = !keyword ||
            (item.keterangan && item.keterangan.toLowerCase().includes(keyword)) ||
            (item.kategori && item.kategori.toLowerCase().includes(keyword)) ||
            (item.metode && item.metode.toLowerCase().includes(keyword));
        return matchTipe && matchKeyword;
    });

    if (filtered.length === 0) {
        const colSpan = isEventMaker ? 6 : 5;
        tbody.innerHTML = `<tr><td colspan="${colSpan}" class="p-8 text-center text-slate-400 font-bold">Belum ada catatan arus kas yang sesuai.</td></tr>`;
        return;
    }

    let html = '';
    filtered.forEach(item => {
        const isMasuk = item.tipe === 'MASUK';
        const badgeTipe = isMasuk
            ? `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 mr-1.5">MASUK</span>`
            : `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 mr-1.5">KELUAR</span>`;

        const nominalClass = isMasuk
            ? 'text-emerald-600 dark:text-emerald-400 font-mono font-black'
            : 'text-rose-600 dark:text-rose-400 font-mono font-black';
        const nominalPrefix = isMasuk ? '+ ' : '- ';

        const buktiHtml = item.bukti_url
            ? `<a href="${escapeHtml(item.bukti_url)}" target="_blank" class="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded-lg text-[11px] font-bold hover:bg-blue-600 hover:text-white transition">📄 Lihat</a>`
            : `<span class="text-xs text-slate-400">-</span>`;

        const aksiHtml = isEventMaker
            ? `<td class="p-4 text-center space-x-1.5">
                    <button onclick="window.editCashflow(${item.id})" class="px-2.5 py-1 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 rounded-lg text-xs font-bold hover:bg-amber-500 hover:text-white transition cursor-pointer">✏️</button>
                    <button onclick="window.deleteCashflow(${item.id})" class="px-2.5 py-1 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 rounded-lg text-xs font-bold hover:bg-red-600 hover:text-white transition cursor-pointer">🗑️</button>
               </td>`
            : '';

        html += `
            <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                <td class="p-4 text-xs font-mono font-bold text-slate-600 dark:text-slate-300">${escapeHtml(item.tanggal)}</td>
                <td class="p-4">
                    <div class="flex items-center">
                        ${badgeTipe}
                        <span class="text-xs font-extrabold text-slate-700 dark:text-slate-200">${escapeHtml(item.kategori)}</span>
                    </div>
                    <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 whitespace-normal max-w-md">${escapeHtml(item.keterangan)}</p>
                </td>
                <td class="p-4 text-xs font-bold text-slate-600 dark:text-slate-300">${escapeHtml(item.metode || '-')}</td>
                <td class="p-4 text-center">${buktiHtml}</td>
                <td class="p-4 text-right text-sm ${nominalClass}">${nominalPrefix}${formatRupiah(item.nominal)}</td>
                ${aksiHtml}
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

function setupCashflowForm() {
    const form = document.getElementById('formCashflow');
    const btnSubmit = document.getElementById('btnSubmitCashflow');
    const btnCancelEdit = document.getElementById('btnCancelEdit');

    btnCancelEdit.addEventListener('click', resetFormCashflow);

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!isEventMaker) {
            alert("Hanya pembuat event yang dapat mengisi atau mengubah data cashflow.");
            return;
        }

        const editId = document.getElementById('editCashflowId').value;
        const tanggal = document.getElementById('cfTanggal').value;
        const tipe = document.getElementById('cfTipe').value;
        const kategori = document.getElementById('cfKategori').value;
        const keterangan = document.getElementById('cfKeterangan').value.trim();
        const nominal = parseFloat(document.getElementById('cfNominal').value);
        const metode = document.getElementById('cfMetode').value;
        const fileInput = document.getElementById('cfBuktiFile').files[0];

        if (!tanggal || !keterangan || isNaN(nominal) || nominal <= 0) {
            alert("Lengkapi tanggal, keterangan, dan nominal yang valid.");
            return;
        }

        if (fileInput && fileInput.size > 2 * 1024 * 1024) {
            alert("Ukuran file bukti maksimal 2MB.");
            return;
        }

        btnSubmit.disabled = true;
        btnSubmit.innerText = "⏳ Menyimpan...";

        try {
            let buktiUrl = null;
            if (editId) {
                const existing = allCashflows.find(c => String(c.id) === String(editId));
                buktiUrl = existing ? existing.bukti_url : null;
            }

            if (fileInput) {
                const fileExt = fileInput.name.split('.').pop();
                const fileName = `cashflow_${currentEventId}_${Date.now()}.${fileExt}`;
                const { error: upErr } = await supabaseClient.storage.from('bukti-transaksi').upload(fileName, fileInput);
                if (upErr) throw upErr;

                const { data: urlData } = supabaseClient.storage.from('bukti-transaksi').getPublicUrl(fileName);
                buktiUrl = urlData.publicUrl;
            }

            const payload = {
                event_id: currentEventId,
                tanggal,
                tipe,
                kategori,
                keterangan,
                nominal,
                metode,
                bukti_url: buktiUrl
            };

            if (editId) {
                const { error: updErr } = await supabaseClient
                    .from('event_cashflows')
                    .update(payload)
                    .eq('id', editId)
                    .eq('event_id', currentEventId);
                if (updErr) throw updErr;
            } else {
                payload.created_by = currentUserId;
                const { error: insErr } = await supabaseClient
                    .from('event_cashflows')
                    .insert([payload]);
                if (insErr) throw insErr;
            }

            resetFormCashflow();
            await loadCashflows();
        } catch (err) {
            alert("Gagal menyimpan transaksi: " + err.message);
        } finally {
            btnSubmit.disabled = false;
            btnSubmit.innerText = document.getElementById('editCashflowId').value ? "💾 Simpan Perubahan" : "💾 Simpan Transaksi";
        }
    });
}

function resetFormCashflow() {
    document.getElementById('editCashflowId').value = '';
    document.getElementById('cfTanggal').value = new Date().toISOString().split('T')[0];
    document.getElementById('cfTipe').value = 'MASUK';
    document.getElementById('cfKategori').value = 'Pendaftaran Peserta';
    document.getElementById('cfKeterangan').value = '';
    document.getElementById('cfNominal').value = '';
    document.getElementById('cfMetode').value = 'Transfer Bank';
    document.getElementById('cfBuktiFile').value = '';
    document.getElementById('formCashflowTitle').innerHTML = '<span>➕</span> Catat Arus Kas Event';
    document.getElementById('btnSubmitCashflow').innerText = '💾 Simpan Transaksi';
    document.getElementById('btnCancelEdit').classList.add('hidden');
}

window.editCashflow = function(id) {
    if (!isEventMaker) return;
    const item = allCashflows.find(c => String(c.id) === String(id));
    if (!item) return;

    document.getElementById('editCashflowId').value = item.id;
    document.getElementById('cfTanggal').value = item.tanggal;
    document.getElementById('cfTipe').value = item.tipe;
    document.getElementById('cfKategori').value = item.kategori;
    document.getElementById('cfKeterangan').value = item.keterangan;
    document.getElementById('cfNominal').value = item.nominal;
    document.getElementById('cfMetode').value = item.metode || 'Transfer Bank';
    document.getElementById('cfBuktiFile').value = '';

    document.getElementById('formCashflowTitle').innerHTML = '<span>✏️</span> Edit Transaksi Cashflow';
    document.getElementById('btnSubmitCashflow').innerText = '💾 Simpan Perubahan';
    document.getElementById('btnCancelEdit').classList.remove('hidden');
    document.getElementById('sectionInputCashflow').scrollIntoView({ behavior: 'smooth' });
};

window.deleteCashflow = async function(id) {
    if (!isEventMaker) return;
    if (!confirm("Yakin ingin menghapus catatan transaksi ini?")) return;

    try {
        const { error } = await supabaseClient
            .from('event_cashflows')
            .delete()
            .eq('id', id)
            .eq('event_id', currentEventId);

        if (error) throw error;
        await loadCashflows();
    } catch (err) {
        alert("Gagal menghapus transaksi: " + err.message);
    }
};

function setupExportExcel() {
    const btnExport = document.getElementById('btnExportCashflowExcel');
    if (!btnExport) return;

    btnExport.addEventListener('click', () => {
        if ((!allCashflows || allCashflows.length === 0) && (!clubSummaries || clubSummaries.length === 0)) {
            alert("Belum ada data cashflow maupun pendaftaran atlet untuk di-export.");
            return;
        }

        const wb = XLSX.utils.book_new();

        let totalMasukManual = 0;
        let totalKeluar = 0;
        (allCashflows || []).forEach(item => {
            const val = Number(item.nominal) || 0;
            if (item.tipe === 'MASUK') totalMasukManual += val;
            if (item.tipe === 'KELUAR') totalKeluar += val;
        });
        const totalMasuk = totalRegistrasiLunasRp + totalMasukManual;
        const saldoAkhir = totalMasuk - totalKeluar;

        const summaryRows = [
            { 'Komponen Cashflow': 'Pemasukan Otomatis (Pendaftaran Lunas)', 'Nominal (Rp)': totalRegistrasiLunasRp },
            { 'Komponen Cashflow': 'Pemasukan Manual (Input Cashflow)', 'Nominal (Rp)': totalMasukManual },
            { 'Komponen Cashflow': 'TOTAL PEMASUKAN', 'Nominal (Rp)': totalMasuk },
            { 'Komponen Cashflow': 'TOTAL PENGELUARAN', 'Nominal (Rp)': totalKeluar },
            { 'Komponen Cashflow': 'SALDO AKHIR (NET)', 'Nominal (Rp)': saldoAkhir }
        ];
        const wsSummary = XLSX.utils.json_to_sheet(summaryRows);
        XLSX.utils.book_append_sheet(wb, wsSummary, "Ringkasan_Arus_Kas");

        if (allCashflows && allCashflows.length > 0) {
            const rows = allCashflows.map((item, idx) => ({
                'No': idx + 1,
                'Tanggal': item.tanggal,
                'Jenis': item.tipe === 'MASUK' ? 'Pemasukan' : 'Pengeluaran',
                'Kategori': item.kategori,
                'Keterangan': item.keterangan,
                'Metode': item.metode || '-',
                'Nominal': Number(item.nominal) || 0,
                'Link Bukti': item.bukti_url || '-'
            }));
            const ws = XLSX.utils.json_to_sheet(rows);
            XLSX.utils.book_append_sheet(wb, ws, "Cashflow_Event");
        }

        if (clubSummaries && clubSummaries.length > 0) {
            const clubRows = clubSummaries.map((c, idx) => ({
                'No': idx + 1,
                'Nama Klub': c.clubName,
                'Total Atlet': c.uniqueAthletes.size,
                'Atlet Lunas': c.lunasAthletes.size,
                'Atlet Belum Lunas': c.unpaidAthletes.size,
                'Total Nomor Lomba': c.totalNomor,
                'Bayar Lunas (Rp)': c.lunasRp,
                'Keranjang / Pending (Rp)': c.menungguRp + c.keranjangRp,
                'Total Tagihan (Rp)': c.totalRp
            }));
            const wsClub = XLSX.utils.json_to_sheet(clubRows);
            XLSX.utils.book_append_sheet(wb, wsClub, "Pendapatan_Per_Klub");

            const athleteDetailRows = allRegistrations.map((r, idx) => ({
                'No': idx + 1,
                'Klub': r.klub_asal || '-',
                'Nama Atlet': r.nama_peserta || '-',
                'F1 ID': r.f1_id || 'TAMU',
                'KU': r.kelompok_umur || '-',
                'Gender': r.gender || '-',
                'Jumlah Nomor': Array.isArray(r.nomor_lomba) ? r.nomor_lomba.length : 0,
                'Nomor Lomba': Array.isArray(r.nomor_lomba)
                    ? r.nomor_lomba.map(n => (typeof n === 'object' ? n.gaya : n)).filter(Boolean).join(', ')
                    : '-',
                'Status Pembayaran': r.status_pembayaran || 'Belum Bayar',
                'Biaya (Rp)': Number(r.total_biaya) || 0
            }));
            const wsDetail = XLSX.utils.json_to_sheet(athleteDetailRows);
            XLSX.utils.book_append_sheet(wb, wsDetail, "Detail_Register_Atlet");
        }

        const safeTitle = (eventTitle || `Event_${currentEventId}`).replace(/[^a-zA-Z0-9_-]/g, '_');
        XLSX.writeFile(wb, `Cashflow_${safeTitle}.xlsx`);
    });
}
