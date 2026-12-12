import { supabaseClient } from '../src/supabase.js';

let eventsList = [];
let selectedEvent = null;
let allRegistrations = [];
let savedHeatsOrder = [];
let masterSponsors = [];
let customSponsors = [];
let activeSponsorIds = new Set();
let simulatedSponsorTiers = {}; // sponsorId -> 'main' | 'platinum' | 'gold' | 'silver' | 'bronze'
let clubLogoMap = new Map();

let activeViewTab = 'book';
let lanesMax = 8;
let regScope = 'ALL'; // 'ALL' | 'LUNAS'
let shadowModeEnabled = false;
let shadowResultsMap = new Map(); // key: `${eventNum}|${lane}|${nama}` -> { timeStr, rank }

const TIER_RANK = { main: 1, platinum: 2, gold: 3, silver: 4, bronze: 5 };
const TIER_LABELS = {
    main: '👑 Main',
    platinum: '💎 Platinum',
    gold: '🥇 Gold',
    silver: '🥈 Silver',
    bronze: '🥉 Bronze'
};

const el = (id) => document.getElementById(id);
const escapeHtml = (str) =>
    String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

function normalizeTier(raw) {
    const t = String(raw || '').trim().toLowerCase();
    return TIER_RANK[t] ? t : 'silver';
}

function getAthleteUniqueKey(row) {
    const f1Id = String(row.f1_id || '').trim().toUpperCase();
    if (f1Id && f1Id !== 'ESTAFET-VVIP') return `F1:${f1Id}`;
    const nama = String(row.nama_peserta || '').trim().toUpperCase();
    const klub = String(row.klub_asal || 'INDIVIDU').trim().toUpperCase();
    const ku = String(row.kelompok_umur || '').trim().toUpperCase();
    const gender = String(row.gender || '').trim().toUpperCase();
    return `GUEST:${nama}|${klub}|${ku}|${gender}`;
}

function getClubInitials(label) {
    const words = String(label || '')
        .replace(/[^a-zA-Z0-9\s]/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
    if (words.length === 0) return '🏊';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
}

function renderClubMiniBadge(clubLabel) {
    const clean = String(clubLabel || 'Individu').trim();
    const logoUrl = clubLogoMap.get(clean.toLowerCase()) || '';
    const initials = getClubInitials(clean);
    if (logoUrl) {
        return `<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white border border-slate-200 overflow-hidden shrink-0">
            <img src="${escapeHtml(logoUrl)}" class="w-full h-full object-contain p-0.5" onerror="this.style.display='none'">
        </span>`;
    }
    return `<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-800 border border-blue-200 text-[10px] font-black shrink-0">${escapeHtml(initials)}</span>`;
}

// ==================== FINA HEATS & SPEARHEAD PATTERN ====================
function calculateFinaHeats(totalPeserta, jumlahLintasan) {
    if (totalPeserta === 0) return [];
    const totalHeats = Math.ceil(totalPeserta / jumlahLintasan);
    const heats = Array(totalHeats).fill(jumlahLintasan);
    let shortfall = totalHeats * jumlahLintasan - totalPeserta;
    const limitBagi = Math.min(totalHeats, 2);
    let i = 0;
    while (shortfall > 0) {
        heats[i % limitBagi]--;
        shortfall--;
        i++;
    }
    return heats;
}

function generateSpearheadPattern(lanes) {
    const pattern = [];
    const start = Math.floor((lanes + 1) / 2);
    let toggle = true;
    let l = start;
    let r = start + 1;

    pattern.push(start);
    for (let i = 1; i < lanes; i++) {
        if (toggle && r <= lanes) {
            pattern.push(r);
            r++;
        } else if (!toggle && l - 1 >= 1) {
            l--;
            pattern.push(l);
        } else {
            if (r <= lanes) {
                pattern.push(r);
                r++;
            } else {
                l--;
                pattern.push(l);
            }
        }
        toggle = !toggle;
    }
    return pattern;
}

// ==================== INIT & DATA FETCHING ====================
const ALLOWED_ADMINS = [
    'radityaraja@gmail.com',
    'fajar@f1swimming.com',
    'jagorenangakademi@gmail.com',
    'indra@f1swimming.com',
    'donybaktiar.me@gmail.com'
];

function tendangUserAsing(email) {
    document.body.innerHTML = `
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:5rem;margin-bottom:16px;">🛑</span>
            <h1 style="font-size:1.75rem;font-weight:900;text-transform:uppercase;margin-bottom:8px;">Akses Internal F1Swimming!</h1>
            <p style="color:#94a3b8;font-size:0.875rem;">Email (${escapeHtml(email || 'Guest')}) tidak memiliki izin akses Super Admin.</p>
        </div>`;
    setTimeout(() => window.location.replace('/dashboard.html'), 2500);
}

function tendangUser() {
    document.body.innerHTML = `
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:5rem;margin-bottom:16px;">🗿</span>
            <h1 style="font-size:2rem;font-weight:900;text-transform:uppercase;">Boss Pintunya lewat Super Admin 🤣</h1>
        </div>`;
    setTimeout(() => window.location.replace('/admin.html'), 2000);
}

async function verifySuperAdminSession() {
    if (sessionStorage.getItem('aztec_key') !== 'buka_sesame') {
        tendangUser();
        return false;
    }
    const { data: { user }, error } = await supabaseClient.auth.getUser();
    if (error || !user) {
        window.location.replace('/auth.html');
        return false;
    }
    if (!ALLOWED_ADMINS.includes(user.email)) {
        tendangUserAsing(user.email);
        return false;
    }
    return true;
}

async function initSimulation() {
    const isAllowed = await verifySuperAdminSession();
    if (!isAllowed) return;

    bindUIEvents();

    const [evRes, spRes, clubsRes] = await Promise.all([
        supabaseClient.from('events').select('*').order('id', { ascending: false }).limit(40),
        supabaseClient
            .from('master_sponsors')
            .select('*')
            .order('created_at', { ascending: false }),
        supabaseClient.from('clubs').select('*')
    ]);

    if (Array.isArray(clubsRes.data)) {
        clubsRes.data.forEach((c) => {
            const nm = String(c.club_name || c.nama_klub || c.name || '').trim().toLowerCase();
            const logo = String(c.logo_url || c.logo || c.club_logo || '').trim();
            if (nm && logo) clubLogoMap.set(nm, logo);
        });
    }

    masterSponsors = Array.isArray(spRes.data) ? spRes.data : [];
    renderSponsorChecklist();

    eventsList = Array.isArray(evRes.data) ? evRes.data : [];
    const sel = el('simEventSelect');
    if (eventsList.length === 0) {
        const msg = evRes.error ? 'Error: ' + evRes.error.message : 'Tidak ada event ditemukan';
        sel.innerHTML = '<option value="">' + msg + '</option>';
        return;
    }

    sel.innerHTML =
        '<option value="">-- Pilih Event yang Sedang Berjalan / Terdaftar --</option>' +
        eventsList
            .map((ev) => {
                const dt = ev.start_date || ev.event_date || '';
                return `<option value="${escapeHtml(ev.id)}">${escapeHtml(ev.event_name)} ${dt ? `(${escapeHtml(dt)})` : ''}</option>`;
            })
            .join('');

    const urlId = new URLSearchParams(window.location.search).get('id');
    if (urlId && eventsList.some((e) => String(e.id) === String(urlId))) {
        sel.value = urlId;
        await loadSelectedEventData(urlId);
    } else if (eventsList[0]) {
        sel.value = eventsList[0].id;
        await loadSelectedEventData(eventsList[0].id);
    }
}

async function loadSelectedEventData(eventId) {
    selectedEvent = eventsList.find((e) => String(e.id) === String(eventId));
    if (!selectedEvent) return;

    shadowModeEnabled = false;
    shadowResultsMap.clear();
    el('btnResetShadowMedals').classList.add('hidden');

    const [regRes, heatsRes, evSpRes] = await Promise.all([
        supabaseClient
            .from('event_registrations')
            .select('*')
            .eq('event_id', eventId),
        supabaseClient
            .from('event_heats')
            .select('sesi, event_number, nomor_lomba, kelompok_umur, gender')
            .eq('event_id', eventId)
            .order('event_number', { ascending: true }),
        supabaseClient
            .from('event_sponsors')
            .select('*')
            .eq('event_id', eventId)
            .maybeSingle()
    ]);

    allRegistrations = Array.isArray(regRes.data) ? regRes.data : [];
    savedHeatsOrder = Array.isArray(heatsRes.data) ? heatsRes.data : [];

    // Pre-centang sponsor & tier existing milik event di memori (tidak mengubah DB)
    activeSponsorIds.clear();
    simulatedSponsorTiers = {};

    const savedTiers = {
        ...(selectedEvent?.config?.sponsor_tiers || {}),
        ...(evSpRes?.data?.sponsor_tiers || {})
    };
    Object.keys(savedTiers).forEach((k) => {
        simulatedSponsorTiers[String(k)] = normalizeTier(savedTiers[k]);
    });

    const existingIds = evSpRes?.data?.sponsor_ids || [];
    existingIds.forEach((id) => {
        const sid = String(id);
        activeSponsorIds.add(sid);
        if (!simulatedSponsorTiers[sid]) simulatedSponsorTiers[sid] = 'silver';
    });

    if (activeSponsorIds.size === 0 && masterSponsors.length > 0) {
        masterSponsors.slice(0, 2).forEach((s, idx) => {
            const sid = String(s.id);
            activeSponsorIds.add(sid);
            if (!simulatedSponsorTiers[sid]) {
                simulatedSponsorTiers[sid] = idx === 0 ? 'main' : 'platinum';
            }
        });
    }

    renderSponsorChecklist();
    renderAllSimulationViews();
}

function getActiveSponsors() {
    const combined = [...customSponsors, ...masterSponsors];
    return combined
        .filter((s) => activeSponsorIds.has(String(s.id)))
        .map((s) => ({
            ...s,
            _tier: normalizeTier(simulatedSponsorTiers[String(s.id)] || s._tier || 'silver')
        }))
        .sort((a, b) => (TIER_RANK[a._tier] ?? 4) - (TIER_RANK[b._tier] ?? 4));
}

function renderSponsorChecklist() {
    const box = el('simSponsorsChecklist');
    const combined = [...customSponsors, ...masterSponsors];
    if (combined.length === 0) {
        box.innerHTML = '<p class="text-xs text-slate-400 col-span-full">Belum ada master sponsor. Klik "+ Brand Custom" untuk menambahkan.</p>';
        return;
    }

    box.innerHTML = combined
        .map((sp) => {
            const sid = String(sp.id);
            const checked = activeSponsorIds.has(sid);
            const currentTier = normalizeTier(simulatedSponsorTiers[sid] || sp._tier || 'silver');
            const tierOpts = Object.keys(TIER_LABELS)
                .map((tKey) => `<option value="${tKey}" ${currentTier === tKey ? 'selected' : ''}>${TIER_LABELS[tKey]}</option>`)
                .join('');

            return `<div class="flex items-center justify-between gap-2 p-2 rounded-xl border transition ${
                checked ? 'bg-blue-50/70 border-blue-400' : 'bg-white border-slate-200 hover:bg-slate-100'
            }">
                <label class="flex items-center gap-2 min-w-0 flex-1 cursor-pointer">
                    <input type="checkbox" data-sim-sp-id="${escapeHtml(sid)}" ${checked ? 'checked' : ''} class="rounded text-blue-600 shrink-0">
                    <img src="${escapeHtml(sp.logo_url)}" class="w-9 h-6 object-contain bg-white rounded border border-slate-100 p-0.5 shrink-0" onerror="this.style.display='none'">
                    <div class="min-w-0">
                        <p class="text-[11px] font-black text-slate-900 truncate">${escapeHtml(sp.sponsor_name)}</p>
                        <p class="text-[9px] text-slate-500 truncate">${escapeHtml(sp.tagline || 'Official Partner')}</p>
                    </div>
                </label>
                <select data-sim-tier-id="${escapeHtml(sid)}" class="px-1.5 py-1 rounded-lg border border-slate-300 bg-white text-[10px] font-black text-slate-800 shrink-0 cursor-pointer">
                    ${tierOpts}
                </select>
            </div>`;
        })
        .join('');

    box.querySelectorAll('[data-sim-sp-id]').forEach((chk) => {
        chk.onchange = () => {
            const id = chk.getAttribute('data-sim-sp-id');
            if (chk.checked) {
                activeSponsorIds.add(id);
                if (!simulatedSponsorTiers[id]) simulatedSponsorTiers[id] = 'silver';
            } else {
                activeSponsorIds.delete(id);
            }
            renderSponsorChecklist();
            renderAllSimulationViews();
        };
    });

    box.querySelectorAll('[data-sim-tier-id]').forEach((sel) => {
        sel.onchange = () => {
            const id = sel.getAttribute('data-sim-tier-id');
            simulatedSponsorTiers[id] = normalizeTier(sel.value);
            activeSponsorIds.add(id);
            renderSponsorChecklist();
            renderAllSimulationViews();
        };
    });
}

function getScopedRegistrations() {
    if (regScope === 'LUNAS') {
        return allRegistrations.filter((r) => String(r.status_pembayaran || '').toLowerCase() === 'lunas');
    }
    return allRegistrations;
}

// ==================== BUILD SCHEDULE & HEATS IN MEMORY ====================
function buildSimulatedEventsAndHeats() {
    const scopedRegs = getScopedRegistrations();
    const flattened = [];

    scopedRegs.forEach((atlet) => {
        if (!Array.isArray(atlet.nomor_lomba)) return;
        atlet.nomor_lomba.forEach((nomor) => {
            const namaLomba = typeof nomor === 'object' && nomor !== null ? nomor.gaya : nomor;
            const seedTime = typeof nomor === 'object' && nomor !== null ? nomor.seed_time || 'NT' : 'NT';
            if (!namaLomba) return;
            flattened.push({
                id_pendaftaran: atlet.id,
                f1_id: atlet.f1_id,
                nama: atlet.nama_peserta,
                klub: atlet.klub_asal || 'Individu',
                gender: atlet.gender,
                ku: atlet.kelompok_umur,
                nomor_lomba: namaLomba,
                seed_time: seedTime,
                status_pembayaran: atlet.status_pembayaran
            });
        });
    });

    const eventCombos = [];
    const seenKeys = new Set();

    savedHeatsOrder.forEach((row) => {
        const key = `${row.nomor_lomba}|${row.kelompok_umur}|${row.gender}`;
        if (!seenKeys.has(key)) {
            seenKeys.add(key);
            eventCombos.push({
                eventNumber: row.event_number,
                sesi: row.sesi || 'Sesi Pagi',
                nomor: row.nomor_lomba,
                ku: row.kelompok_umur,
                gender: row.gender
            });
        }
    });

    let nextNum = eventCombos.length > 0 ? Math.max(...eventCombos.map((e) => Number(e.eventNumber || 0))) + 1 : 1;
    flattened.forEach((item) => {
        const key = `${item.nomor_lomba}|${item.ku}|${item.gender}`;
        if (!seenKeys.has(key)) {
            seenKeys.add(key);
            eventCombos.push({
                eventNumber: nextNum++,
                sesi: 'Sesi Pagi',
                nomor: item.nomor_lomba,
                ku: item.ku,
                gender: item.gender
            });
        }
    });

    const spearhead = generateSpearheadPattern(lanesMax);

    return eventCombos.map((ev) => {
        const isEstafet = String(ev.nomor || '').toLowerCase().includes('estafet');
        const swimmers = flattened.filter((s) => {
            if (s.nomor_lomba !== ev.nomor || s.ku !== ev.ku) return false;
            if (s.gender === ev.gender) return true;
            if (s.gender === 'Regu/Tim' && isEstafet) return true;
            return false;
        });
        swimmers.sort((a, b) => {
            if (a.seed_time === 'NT' && b.seed_time === 'NT') return a.nama.localeCompare(b.nama);
            if (a.seed_time === 'NT') return -1;
            if (b.seed_time === 'NT') return 1;
            return b.seed_time.localeCompare(a.seed_time);
        });

        const dist = calculateFinaHeats(swimmers.length, lanesMax);
        const heats = [];
        let cursor = 0;

        dist.forEach((countInHeat, hIdx) => {
            const slice = swimmers.slice(cursor, cursor + countInHeat);
            cursor += countInHeat;
            slice.sort((a, b) => {
                if (a.seed_time === 'NT' && b.seed_time === 'NT') return a.nama.localeCompare(b.nama);
                if (a.seed_time === 'NT') return 1;
                if (b.seed_time === 'NT') return -1;
                return a.seed_time.localeCompare(b.seed_time);
            });

            const assigned = {};
            for (let k = 0; k < countInHeat; k++) {
                assigned[spearhead[k]] = slice[k];
            }

            const lanes = [];
            for (let ln = 1; ln <= lanesMax; ln++) {
                lanes.push({ lane: ln, swimmer: assigned[ln] || null });
            }

            heats.push({
                heatNumber: hIdx + 1,
                totalHeats: dist.length,
                lanes
            });
        });

        return { ...ev, swimmersCount: swimmers.length, heats };
    });
}

// ==================== RENDER ALL 3 SIMULATION VIEWS ====================
function renderAllSimulationViews() {
    if (!selectedEvent) return;

    const scopedRegs = getScopedRegistrations();
    const lunasCount = new Set(
        allRegistrations
            .filter((r) => String(r.status_pembayaran || '').toLowerCase() === 'lunas')
            .map(getAthleteUniqueKey)
    ).size;
    const totalUniqueCount = new Set(allRegistrations.map(getAthleteUniqueKey)).size;
    const activeSponsors = getActiveSponsors();

    el('simStatsSummary').innerHTML = `
        <div>
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Total Atlet Terdaftar</span>
            <strong class="text-sm text-amber-300">${totalUniqueCount} Atlet</strong> <span class="text-[11px] text-slate-300">(${lunasCount} Lunas)</span>
        </div>
        <div class="text-right">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Sponsor Disuntikkan</span>
            <strong class="text-sm text-emerald-300">${activeSponsors.length} Brand</strong>
        </div>
    `;

    const cfg = selectedEvent.config || {};
    const lokasi = [cfg.nama_kolam, selectedEvent.kota, selectedEvent.provinsi].filter(Boolean).join(' • ');
    const jadwal = selectedEvent.start_date || selectedEvent.event_date || '';
    const metaText = [jadwal, lokasi].filter(Boolean).join(' | ') || 'Official Swimming Championship';

    const builtEvents = buildSimulatedEventsAndHeats();

    renderBookSimulation(builtEvents, activeSponsors, metaText);
    renderMedalSimulation(scopedRegs, builtEvents, activeSponsors, metaText);
    renderResultSimulation(builtEvents, activeSponsors);
}

function buildSimBookPageHeaderHtml(eventTitle, mainSponsors, pageNum, totalPages) {
    const mainBadgeHtml = mainSponsors.length > 0
        ? `<div class="flex items-center gap-2 border-r border-slate-300 pr-3">
            <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
            ${mainSponsors.map((sp) => `<img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="h-8 w-auto max-w-[115px] object-contain" onerror="this.style.display='none'">`).join('')}
           </div>`
        : '';

    return `
        <div class="flex justify-between items-center gap-4 border-b-2 border-black pb-2.5 mb-4 px-1">
            <div class="text-left flex-1 min-w-0">
                <h3 class="text-sm sm:text-base font-black uppercase text-black tracking-tight truncate">${escapeHtml(eventTitle)}</h3>
                <p class="text-[9px] font-bold text-slate-500 mt-0.5 uppercase">Buku Acara Resmi (Official Start List)</p>
            </div>
            <div class="flex items-center gap-3 shrink-0">
                ${mainBadgeHtml}
                <div class="text-right pr-1">
                    <p class="text-xs font-black text-slate-900 tracking-wide">Halaman ${pageNum} dari ${totalPages}</p>
                    <p class="text-[9px] font-mono font-bold text-slate-500">f1swimming.com • SCS</p>
                </div>
            </div>
        </div>
    `;
}

function renderBookSimulation(builtEvents, activeSponsors, metaText) {
    const eventTitle = selectedEvent.event_name || 'EVENT';
    el('bookCoverTitle').textContent = eventTitle;
    el('bookCoverMeta').textContent = `${metaText} • ${lanesMax} Lintasan`;

    const mainList = activeSponsors.filter((s) => s._tier === 'main');
    const specialList = activeSponsors.filter((s) => ['platinum', 'gold', 'silver'].includes(s._tier));
    const bronzeList = activeSponsors.filter((s) => s._tier === 'bronze');

    const mainBox = el('bookCoverMainSponsor');
    if (mainList.length > 0) {
        mainBox.classList.remove('hidden');
        mainBox.innerHTML = `
            <div class="border-2 border-amber-400 bg-gradient-to-br from-amber-50 via-white to-amber-100/70 rounded-2xl px-5 py-3 shadow-sm">
                <span class="block text-[9px] font-black text-amber-800 uppercase tracking-widest mb-2">
                    👑 PRESENTED BY • MAIN SPONSOR
                </span>
                <div class="flex items-center justify-center gap-6 flex-wrap">
                    ${mainList
                        .map(
                            (sp) => `<img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="max-h-20 max-w-[220px] object-contain" onerror="this.style.display='none'">`
                        )
                        .join('')}
                </div>
            </div>`;
    } else {
        mainBox.classList.add('hidden');
    }

    const coverSpBox = el('bookCoverSponsors');
    const specialLabel = el('bookCoverSpecialLabel');
    if (specialList.length > 0) {
        specialLabel.classList.remove('hidden');
        coverSpBox.innerHTML = specialList
            .map((sp) => {
                const sizeCls =
                    sp._tier === 'platinum'
                        ? 'max-h-10 max-w-[125px]'
                        : sp._tier === 'gold'
                        ? 'max-h-8 max-w-[105px]'
                        : 'max-h-6 max-w-[85px]';
                return `<img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="${sizeCls} object-contain" onerror="this.style.display='none'">`;
            })
            .join('');
    } else {
        specialLabel.classList.add('hidden');
        coverSpBox.innerHTML =
            mainList.length === 0 && bronzeList.length === 0
                ? '<span class="text-xs italic text-slate-400">Belum ada sponsor disuntikkan</span>'
                : '';
    }

    const bronzeBox = el('bookCoverBronzeFooter');
    if (bronzeList.length > 0) {
        bronzeBox.classList.remove('hidden');
        bronzeBox.classList.add('flex');
        bronzeBox.innerHTML = `
            <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Supporting Partners</p>
            <div class="flex items-center justify-center gap-4 flex-wrap">
                ${bronzeList
                    .map(
                        (sp) => `<img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="max-h-6 max-w-[80px] object-contain" onerror="this.style.display='none'">`
                    )
                    .join('')}
            </div>`;
    } else {
        bronzeBox.classList.add('hidden');
    }

    const container = el('bookHeatsContainer');
    const coverPageNumEl = el('bookCoverPageNum');
    const populatedEvents = builtEvents.filter((ev) => ev.heats.length > 0);

    if (populatedEvents.length === 0) {
        if (coverPageNumEl) coverPageNumEl.textContent = 'Halaman 1 dari 2';
        container.innerHTML = `
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-8">
                ${buildSimBookPageHeaderHtml(eventTitle, mainList, 2, 2)}
                <p class="text-center text-xs text-slate-400 py-8">Belum ada data peserta pada event ini.</p>
            </div>`;
        return;
    }

    // Paginasi per lembar halaman A4 (sinkron dengan book.js & print-startlist.js)
    const MAX_MM_PER_PAGE = 248;
    const pages = [[]];
    let currentPageChunks = pages[0];
    let estUsedMm = 18;

    const pushChunk = (htmlChunk, mmNeeded) => {
        if (currentPageChunks.length > 0 && estUsedMm + mmNeeded > MAX_MM_PER_PAGE) {
            currentPageChunks = [];
            pages.push(currentPageChunks);
            estUsedMm = 18;
        }
        currentPageChunks.push(htmlChunk);
        estUsedMm += mmNeeded;
    };

    const groupedBySesi = {};
    populatedEvents.forEach((ev) => {
        const sName = ev.sesi || 'Sesi Pagi';
        if (!groupedBySesi[sName]) groupedBySesi[sName] = [];
        groupedBySesi[sName].push(ev);
    });

    const topTierSesiSponsors = activeSponsors.filter((s) => s._tier === 'main' || s._tier === 'platinum');
    const hasSesiSponsor = topTierSesiSponsors.length > 0;
    const sesiSponsorStrip = hasSesiSponsor
        ? `<div class="bg-amber-50/80 border border-amber-200 px-3 py-1.5 mb-3 rounded-b-md flex items-center justify-between gap-2">
            <span class="text-[8px] font-black text-amber-900 uppercase tracking-widest">👑 Session Presented By:</span>
            <div class="flex items-center gap-3 flex-wrap">
                ${topTierSesiSponsors
                    .map(
                        (sp) => `<img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="${sp._tier === 'main' ? 'h-7' : 'h-4'} w-auto object-contain" onerror="this.style.display='none'">`
                    )
                    .join('')}
            </div>
           </div>`
        : '';

    Object.keys(groupedBySesi).forEach((sesiName) => {
        const sesiBannerHtml = `
            <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-xs sm:text-sm ${hasSesiSponsor ? 'mb-0 rounded-t-md' : 'mb-3 rounded-md'}">
                --- ${escapeHtml(sesiName)} ---
            </div>${sesiSponsorStrip}`;
        const sesiMm = hasSesiSponsor ? 23 : 12;
        const firstBlockMm = 17 + Math.max(lanesMax, 3) * 7.2;

        if (currentPageChunks.length > 0 && estUsedMm + sesiMm + firstBlockMm > MAX_MM_PER_PAGE) {
            currentPageChunks = [];
            pages.push(currentPageChunks);
            estUsedMm = 18;
        }
        currentPageChunks.push(sesiBannerHtml);
        estUsedMm += sesiMm;

        groupedBySesi[sesiName].forEach((ev) => {
            ev.heats.forEach((h) => {
                const rowsHtml = h.lanes
                    .map(({ lane, swimmer }) => {
                        if (!swimmer) {
                            return `<tr class="border-b border-slate-100 text-[11px] text-slate-300">
                                <td class="py-1.5 px-2 text-center">${lane}</td>
                                <td class="py-1.5 px-2 italic">--- Kosong ---</td>
                                <td class="py-1.5 px-2"></td>
                                <td class="py-1.5 px-2 text-center"></td>
                            </tr>`;
                        }
                        const isLunas = String(swimmer.status_pembayaran || '').toLowerCase() === 'lunas';
                        return `<tr class="border-b border-slate-200 text-xs text-slate-800">
                            <td class="py-1.5 px-2 text-center font-black">${lane}</td>
                            <td class="py-1.5 px-2 font-bold uppercase">
                                ${escapeHtml(swimmer.nama)}
                                ${!isLunas ? '<span class="ml-1 text-[9px] font-black bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded">TERDAFTAR</span>' : ''}
                            </td>
                            <td class="py-1.5 px-2 text-slate-600 uppercase font-medium">${escapeHtml(swimmer.klub)}</td>
                            <td class="py-1.5 px-2 text-center font-mono text-slate-500">${escapeHtml(swimmer.seed_time)}</td>
                        </tr>`;
                    })
                    .join('');

                const blockMm = 17 + Math.max(lanesMax, 3) * 7.2;
                const heatCardHtml = `
                    <div class="mb-4">
                        <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                            <h4 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${ev.eventNumber}: ${escapeHtml(ev.nomor)} - ${escapeHtml(ev.gender)} - ${escapeHtml(ev.ku)}</h4>
                            <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${h.heatNumber} of ${h.totalHeats}</span>
                        </div>
                        <table class="w-full text-left border-collapse table-fixed">
                            <thead>
                                <tr class="text-[9px] text-slate-400 uppercase tracking-widest border-b border-slate-200 bg-slate-50/50">
                                    <th class="py-1.5 px-2 w-10 text-center font-bold">LINT</th>
                                    <th class="py-1.5 px-2 w-1/2 font-bold">NAMA ATLET</th>
                                    <th class="py-1.5 px-2 w-1/3 font-bold">KLUB / SEKOLAH</th>
                                    <th class="py-1.5 px-2 text-center font-bold">SEED TIME</th>
                                </tr>
                            </thead>
                            <tbody>${rowsHtml}</tbody>
                        </table>
                    </div>`;
                pushChunk(heatCardHtml, blockMm);
            });
        });
    });

    if (bronzeList.length > 0) {
        pushChunk(
            `<div class="mt-6 pt-3 border-t-2 border-slate-300 flex flex-col items-center gap-1.5">
                <span class="text-[8px] font-black text-slate-500 uppercase tracking-widest">Supporting Partners</span>
                <div class="flex items-center justify-center gap-4 flex-wrap">
                    ${bronzeList
                        .map(
                            (sp) => `<img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="h-6 w-auto object-contain" onerror="this.style.display='none'">`
                        )
                        .join('')}
                </div>
            </div>`,
            18
        );
    }

    const totalPages = 1 + pages.length;
    if (coverPageNumEl) {
        coverPageNumEl.textContent = `Halaman 1 dari ${totalPages}`;
    }

    container.innerHTML = pages
        .map((chunks, idx) => {
            const pageNum = idx + 2;
            return `
                <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-8">
                    ${buildSimBookPageHeaderHtml(eventTitle, mainList, pageNum, totalPages)}
                    <div>${chunks.join('')}</div>
                </div>`;
        })
        .join('');
}

function renderMedalSimulation(scopedRegs, builtEvents, activeSponsors, metaText) {
    el('medalEventTitle').textContent = selectedEvent.event_name || 'EVENT';
    el('medalEventMeta').textContent = metaText;

    const partnerBox = el('medalPartnerWrapper');
    if (activeSponsors.length === 0) {
        partnerBox.innerHTML = '';
    } else {
        const mains = activeSponsors.filter((s) => s._tier === 'main');
        const others = activeSponsors.filter((s) => s._tier !== 'main');

        let html = '<div class="space-y-3">';
        if (mains.length > 0) {
            html += `
                <div class="bg-gradient-to-r from-amber-50 via-white to-amber-50 p-4 rounded-2xl shadow-xs border-2 border-amber-400 text-center">
                    <span class="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-2.5 block">👑 Presented By • Main Sponsor</span>
                    <div class="flex items-center justify-center gap-5 flex-wrap">
                        ${mains
                            .map(
                                (sp) => `
                            <div class="bg-white px-4 py-2 rounded-xl border border-amber-200 shadow-2xs flex items-center justify-center">
                                <img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="h-14 max-w-[180px] object-contain">
                            </div>`
                            )
                            .join('')}
                    </div>
                </div>`;
        }
        if (others.length > 0) {
            html += `
                <div class="bg-white p-4 rounded-2xl shadow-xs border border-slate-200 text-center">
                    <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block">Official Event Partners</span>
                    <div class="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
                        ${others
                            .map((sp) => {
                                const hCls =
                                    sp._tier === 'platinum'
                                        ? 'h-10 max-w-[130px]'
                                        : sp._tier === 'gold'
                                        ? 'h-8 max-w-[110px]'
                                        : 'h-6 max-w-[90px]';
                                return `
                                <div class="bg-white px-3 py-2 rounded-xl border border-slate-100 shadow-2xs flex items-center justify-center shrink-0">
                                    <img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="${hCls} object-contain">
                                </div>`;
                            })
                            .join('')}
                    </div>
                </div>`;
        }
        html += '</div>';
        partnerBox.innerHTML = html;
    }

    // Agregasi Kontingen dari semua peserta terpilih
    const klubMap = new Map();
    scopedRegs.forEach((r) => {
        const rawKlub = String(r.klub_asal || '').trim() || 'Individu / Non-Klub';
        const key = rawKlub.toLowerCase();
        if (!klubMap.has(key)) {
            klubMap.set(key, {
                label: rawKlub,
                athletes: new Set(),
                emas: 0,
                perak: 0,
                perunggu: 0
            });
        }
        klubMap.get(key).athletes.add(getAthleteUniqueKey(r));
    });

    if (shadowModeEnabled) {
        builtEvents.forEach((ev) => {
            const rankedSwimmers = [];
            ev.heats.forEach((h) => {
                h.lanes.forEach(({ lane, swimmer }) => {
                    if (!swimmer) return;
                    const res = shadowResultsMap.get(`${ev.eventNumber}|${lane}|${swimmer.nama}`);
                    if (res) rankedSwimmers.push({ swimmer, ms: res.ms });
                });
            });
            rankedSwimmers.sort((a, b) => a.ms - b.ms);
            rankedSwimmers.slice(0, 3).forEach((entry, idx) => {
                const kObj = klubMap.get(String(entry.swimmer.klub || '').trim().toLowerCase());
                if (!kObj) return;
                if (idx === 0) kObj.emas++;
                else if (idx === 1) kObj.perak++;
                else if (idx === 2) kObj.perunggu++;
            });
        });
    }

    const sortedClubs = Array.from(klubMap.values()).sort((a, b) => {
        if (b.emas !== a.emas) return b.emas - a.emas;
        if (b.perak !== a.perak) return b.perak - a.perak;
        if (b.perunggu !== a.perunggu) return b.perunggu - a.perunggu;
        return b.athletes.size - a.athletes.size;
    });

    el('medalKontingenCount').textContent = `${sortedClubs.length} Kontingen`;
    const tbody = el('simTbodyKontingen');
    if (sortedClubs.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="py-8 text-center text-slate-400 font-bold">Belum ada kontingen terdaftar.</td></tr>';
        return;
    }

    tbody.innerHTML = sortedClubs
        .map((k, idx) => {
            const total = k.emas + k.perak + k.perunggu;
            return `<tr class="hover:bg-slate-50">
                <td class="py-3 px-3 text-center font-black ${total > 0 ? 'text-amber-600' : 'text-slate-400'}">${total > 0 ? idx + 1 : '-'}</td>
                <td class="py-3 px-3">
                    <div class="flex items-center gap-2">
                        ${renderClubMiniBadge(k.label)}
                        <span class="font-black text-slate-900 uppercase">${escapeHtml(k.label)}</span>
                    </div>
                </td>
                <td class="py-3 px-2 text-center font-bold text-slate-600">${k.athletes.size}</td>
                <td class="py-3 px-2 text-center font-black ${k.emas > 0 ? 'text-amber-600' : 'text-slate-300'}">${k.emas}</td>
                <td class="py-3 px-2 text-center font-black ${k.perak > 0 ? 'text-slate-700' : 'text-slate-300'}">${k.perak}</td>
                <td class="py-3 px-2 text-center font-black ${k.perunggu > 0 ? 'text-orange-700' : 'text-slate-300'}">${k.perunggu}</td>
                <td class="py-3 px-3 text-center font-black text-slate-900 bg-slate-50">${total}</td>
            </tr>`;
        })
        .join('');
}

function renderResultSimulation(builtEvents, activeSponsors) {
    el('resultEventTitle').textContent = selectedEvent.event_name || 'EVENT';

    // 1. Sticky Sponsor Bar (Semua tier tampil termasuk Bronze)
    const stickyBar = el('resultStickySponsorBar');
    if (activeSponsors.length === 0) {
        stickyBar.classList.add('hidden');
    } else {
        stickyBar.classList.remove('hidden');
        stickyBar.innerHTML =
            `<span class="text-[9px] font-black text-slate-400 uppercase tracking-widest shrink-0">Supported by:</span>` +
            activeSponsors
                .map((sp) => {
                    const borderCls =
                        sp._tier === 'main'
                            ? 'border-amber-400 ring-1 ring-amber-400'
                            : sp._tier === 'platinum'
                            ? 'border-cyan-400'
                            : 'border-slate-200';
                    const badge =
                        sp._tier === 'main'
                            ? '<span class="text-[8px] font-black bg-amber-400 text-slate-950 px-1 py-0.5 rounded uppercase">MAIN</span>'
                            : sp._tier === 'platinum'
                            ? '<span class="text-[8px] font-black bg-cyan-100 text-cyan-800 px-1 py-0.5 rounded uppercase">PLATINUM</span>'
                            : '';
                    return `<div class="bg-white px-2.5 py-1 rounded-lg border ${borderCls} flex items-center gap-1.5 shrink-0">
                        ${badge}
                        <img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="h-7 w-auto max-w-[90px] object-contain">
                    </div>`;
                })
                .join('');
    }

    const box = el('resultHeatsContainer');
    const populated = builtEvents.filter((ev) => ev.heats.length > 0);

    if (populated.length === 0) {
        box.innerHTML = '<div class="bg-white rounded-2xl p-8 text-center text-xs text-slate-400">Belum ada seri/heat yang dapat disimulasikan.</div>';
        return;
    }

    // 2. Weighted pool per-Seri/Heat: Main 3x, Platinum 2x, Gold 1x, Silver 1x (Bronze tidak masuk slot card)
    const nonBronze = activeSponsors.filter((s) => s._tier !== 'bronze');
    const poolBase = nonBronze.length > 0 ? nonBronze : activeSponsors;
    const weightedPool = [];
    poolBase.forEach((s) => {
        const w = s._tier === 'main' ? 3 : s._tier === 'platinum' ? 2 : 1;
        for (let i = 0; i < w; i++) weightedPool.push(s);
    });

    const tierPillMap = {
        main: '<span class="text-[8px] font-black bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded uppercase">👑 MAIN SPONSOR</span>',
        platinum: '<span class="text-[8px] font-black bg-cyan-100 text-cyan-900 px-1.5 py-0.5 rounded uppercase">💎 PLATINUM</span>',
        gold: '<span class="text-[8px] font-black bg-yellow-100 text-yellow-900 px-1.5 py-0.5 rounded uppercase">🥇 GOLD</span>',
        silver: '<span class="text-[8px] font-black bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded uppercase">🥈 SILVER</span>'
    };

    box.innerHTML = populated
        .map((ev) => {
            const evNum = parseInt(ev.eventNumber, 10) || 1;
            const sp = weightedPool.length > 0 ? weightedPool[Math.abs(evNum - 1) % weightedPool.length] : null;

            return ev.heats
                .map((h) => {
                    const sponsorHeader = sp
                        ? `<div class="bg-gradient-to-r from-slate-50 to-blue-50/40 px-3.5 py-2.5 border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap">
                            <div class="flex items-center gap-2 min-w-0">
                                ${tierPillMap[sp._tier] || ''}
                                <span class="text-xs font-extrabold text-slate-900 truncate">${escapeHtml(sp.sponsor_name)}</span>
                                ${sp.tagline ? `<span class="text-[11px] text-slate-500 hidden sm:inline truncate">• ${escapeHtml(sp.tagline)}</span>` : ''}
                            </div>
                            <div class="bg-white px-2 py-1 rounded-lg border border-blue-200 shrink-0">
                                <img src="${escapeHtml(sp.logo_url)}" class="h-6 max-w-[85px] object-contain">
                            </div>
                        </div>`
                        : '';

                    const rows = h.lanes
                        .filter((l) => l.swimmer)
                        .map(({ lane, swimmer }) => {
                            const shadow = shadowResultsMap.get(`${ev.eventNumber}|${lane}|${swimmer.nama}`);
                            const timeDisplay = shadow ? shadow.timeStr : 'READY / STARTLIST';
                            return `<div class="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                                <div class="flex items-center gap-2.5 min-w-0">
                                    <span class="w-6 h-6 rounded-lg bg-slate-900 text-white font-black text-[11px] flex items-center justify-center shrink-0">${lane}</span>
                                    <div class="min-w-0">
                                        <p class="font-black text-slate-900 uppercase truncate">${escapeHtml(swimmer.nama)}</p>
                                        <p class="text-[11px] font-bold text-slate-500 uppercase truncate">${escapeHtml(swimmer.klub)}</p>
                                    </div>
                                </div>
                                <span class="font-mono font-black px-2.5 py-1 rounded-lg shrink-0 ${
                                    shadow ? 'bg-emerald-100 text-emerald-900' : 'bg-slate-100 text-slate-500 text-[10px]'
                                }">${escapeHtml(timeDisplay)}</span>
                            </div>`;
                        })
                        .join('');

                    return `<div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                        <div class="bg-slate-900 text-white px-3.5 py-2.5 flex items-center justify-between gap-2">
                            <span class="text-xs font-black uppercase text-amber-400">Event #${ev.eventNumber} • ${escapeHtml(ev.nomor)} (${escapeHtml(ev.ku)} ${escapeHtml(ev.gender)})</span>
                            <span class="text-[10px] font-black bg-white/10 px-2 py-0.5 rounded">SERI/HEAT ${h.heatNumber}/${h.totalHeats}</span>
                        </div>
                        ${sponsorHeader}
                        <div class="divide-y divide-slate-100">${rows}</div>
                    </div>`;
                })
                .join('');
        })
        .join('');
}

// ==================== EVENTS & SHADOW GENERATOR ====================
function bindUIEvents() {
    el('simEventSelect').onchange = (e) => {
        if (e.target.value) loadSelectedEventData(e.target.value);
    };
    el('simLanesSelect').onchange = (e) => {
        lanesMax = parseInt(e.target.value, 10) || 8;
        renderAllSimulationViews();
    };
    el('simRegScopeSelect').onchange = (e) => {
        regScope = e.target.value || 'ALL';
        renderAllSimulationViews();
    };

    el('btnToggleCustomBrandForm').onclick = () => {
        el('customBrandFormBox').classList.toggle('hidden');
    };

    el('btnAddCustomBrand').onclick = () => {
        const name = el('inpCustomBrandName').value.trim();
        const tagline = el('inpCustomBrandTagline').value.trim();
        const tier = normalizeTier(el('inpCustomBrandTier')?.value || 'silver');
        const logo = el('inpCustomBrandLogo').value.trim();
        if (!name) return alert('Isi nama brand terlebih dahulu.');

        const id = 'SIM-' + Date.now().toString(36).toUpperCase();
        customSponsors.unshift({
            id,
            sponsor_name: name,
            tagline: tagline || 'Official Event Partner',
            _tier: tier,
            logo_url: logo || `https://placehold.co/320x120/0f172a/fbbf24?text=${encodeURIComponent(name)}`
        });
        activeSponsorIds.add(id);
        simulatedSponsorTiers[id] = tier;

        el('inpCustomBrandName').value = '';
        el('inpCustomBrandTagline').value = '';
        el('inpCustomBrandLogo').value = '';
        el('customBrandFormBox').classList.add('hidden');

        renderSponsorChecklist();
        renderAllSimulationViews();
    };

    document.querySelectorAll('.sim-view-tab').forEach((btn) => {
        btn.onclick = () => {
            activeViewTab = btn.getAttribute('data-sim-tab');
            document.querySelectorAll('.sim-view-tab').forEach((b) => {
                const active = b.getAttribute('data-sim-tab') === activeViewTab;
                b.className = active
                    ? 'sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-black bg-white text-slate-900 shadow-xs cursor-pointer'
                    : 'sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-600 cursor-pointer';
            });
            el('simPanelBook').classList.toggle('hidden', activeViewTab !== 'book');
            el('simPanelMedal').classList.toggle('hidden', activeViewTab !== 'medal');
            el('simPanelResult').classList.toggle('hidden', activeViewTab !== 'result');
        };
    });

    el('btnGenerateShadowMedals').onclick = () => {
        const built = buildSimulatedEventsAndHeats();
        shadowResultsMap.clear();
        built.forEach((ev) => {
            ev.heats.forEach((h) => {
                h.lanes.forEach(({ lane, swimmer }) => {
                    if (!swimmer) return;
                    const ms = Math.floor(26000 + Math.random() * 24000);
                    const sec = Math.floor(ms / 1000);
                    const centi = Math.floor((ms % 1000) / 10)
                        .toString()
                        .padStart(2, '0');
                    shadowResultsMap.set(`${ev.eventNumber}|${lane}|${swimmer.nama}`, {
                        ms,
                        timeStr: `00:${String(sec).padStart(2, '0')}.${centi}`
                    });
                });
            });
        });
        shadowModeEnabled = true;
        el('btnResetShadowMedals').classList.remove('hidden');
        renderAllSimulationViews();
    };

    el('btnResetShadowMedals').onclick = () => {
        shadowModeEnabled = false;
        shadowResultsMap.clear();
        el('btnResetShadowMedals').classList.add('hidden');
        renderAllSimulationViews();
    };
}

initSimulation();
