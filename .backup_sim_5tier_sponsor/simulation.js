import { supabaseClient } from '../src/supabase.js';

let eventsList = [];
let selectedEvent = null;
let allRegistrations = [];
let savedHeatsOrder = [];
let masterSponsors = [];
let customSponsors = [];
let activeSponsorIds = new Set();
let clubLogoMap = new Map();

let activeViewTab = 'book';
let lanesMax = 8;
let regScope = 'ALL'; // 'ALL' | 'LUNAS'
let shadowModeEnabled = false;
let shadowResultsMap = new Map(); // key: `${eventNum}|${lane}|${nama}` -> { timeStr, rank }

const el = (id) => document.getElementById(id);
const escapeHtml = (str) =>
    String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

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

// ==================== FINA HEATS & SPEARHEAD PATTERN (DARI BOOK.JS) ====================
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
        supabaseClient.from('events').select('*').order('id', { ascending: false })
            .limit(40),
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
            .select('sponsor_ids')
            .eq('event_id', eventId)
            .maybeSingle()
    ]);

    allRegistrations = Array.isArray(regRes.data) ? regRes.data : [];
    savedHeatsOrder = Array.isArray(heatsRes.data) ? heatsRes.data : [];

    // Pre-centang sponsor existing milik event di memori (tidak mengubah DB)
    activeSponsorIds.clear();
    const existingIds = evSpRes?.data?.sponsor_ids || [];
    existingIds.forEach((id) => activeSponsorIds.add(String(id)));
    if (activeSponsorIds.size === 0 && masterSponsors.length > 0) {
        masterSponsors.slice(0, 2).forEach((s) => activeSponsorIds.add(String(s.id)));
    }

    renderSponsorChecklist();
    renderAllSimulationViews();
}

function getActiveSponsors() {
    const combined = [...customSponsors, ...masterSponsors];
    return combined.filter((s) => activeSponsorIds.has(String(s.id)));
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
            const checked = activeSponsorIds.has(String(sp.id));
            return `<label class="flex items-center gap-2.5 p-2 rounded-xl border cursor-pointer transition ${
                checked ? 'bg-blue-50/70 border-blue-400' : 'bg-white border-slate-200 hover:bg-slate-100'
            }">
                <input type="checkbox" data-sim-sp-id="${escapeHtml(sp.id)}" ${checked ? 'checked' : ''} class="rounded text-blue-600">
                <img src="${escapeHtml(sp.logo_url)}" class="w-10 h-6 object-contain bg-white rounded border border-slate-100 p-0.5 shrink-0" onerror="this.style.display='none'">
                <div class="min-w-0">
                    <p class="text-[11px] font-black text-slate-900 truncate">${escapeHtml(sp.sponsor_name)}</p>
                    <p class="text-[10px] text-slate-500 truncate">${escapeHtml(sp.tagline || 'Official Partner')}</p>
                </div>
            </label>`;
        })
        .join('');

    box.querySelectorAll('[data-sim-sp-id]').forEach((chk) => {
        chk.onchange = () => {
            const id = chk.getAttribute('data-sim-sp-id');
            if (chk.checked) activeSponsorIds.add(id);
            else activeSponsorIds.delete(id);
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

    // Gunakan urutan event_heats jika sudah ada, lalu tambahkan nomor lomba baru dari pendaftaran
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
        const swimmers = flattened.filter(
            (s) => s.nomor_lomba === ev.nomor && s.ku === ev.ku && s.gender === ev.gender
        );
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

function renderBookSimulation(builtEvents, activeSponsors, metaText) {
    el('bookCoverTitle').textContent = selectedEvent.event_name || 'EVENT';
    el('bookCoverMeta').textContent = `${metaText} • ${lanesMax} Lintasan`;

    const coverSpBox = el('bookCoverSponsors');
    if (activeSponsors.length === 0) {
        coverSpBox.innerHTML = '<span class="text-xs italic text-slate-400">Belum ada sponsor disuntikkan</span>';
    } else {
        coverSpBox.innerHTML = activeSponsors
            .map(
                (sp) => `
            <div class="bg-white border border-slate-200 rounded-xl px-3 py-2 flex flex-col items-center shadow-2xs">
                <img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="h-10 max-w-[120px] object-contain">
                <span class="text-[9px] font-black text-slate-500 uppercase mt-1">${escapeHtml(sp.sponsor_name)}</span>
            </div>`
            )
            .join('');
    }

    const container = el('bookHeatsContainer');
    const populatedEvents = builtEvents.filter((ev) => ev.heats.length > 0);
    if (populatedEvents.length === 0) {
        container.innerHTML = '<p class="text-center text-xs text-slate-400 py-8">Belum ada data peserta pada event ini.</p>';
        return;
    }

    let heatCounter = 0;
    container.innerHTML = populatedEvents
        .map((ev) => {
            const heatsHtml = ev.heats
                .map((h) => {
                    const sp = activeSponsors.length > 0 ? activeSponsors[heatCounter % activeSponsors.length] : null;
                    heatCounter++;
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

                    const sponsorStrip = sp
                        ? `<div class="mt-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                            <span class="text-[9px] font-black uppercase tracking-wider text-slate-400">Presented By</span>
                            <div class="flex items-center gap-2 min-w-0">
                                <img src="${escapeHtml(sp.logo_url)}" class="h-5 max-w-[80px] object-contain">
                                <span class="text-[10px] font-bold text-slate-700 truncate">${escapeHtml(sp.tagline || sp.sponsor_name)}</span>
                            </div>
                        </div>`
                        : '';

                    return `<div class="border border-slate-200 rounded-xl p-3 bg-white">
                        <div class="flex justify-between items-center border-b-2 border-slate-800 pb-1 mb-1">
                            <h3 class="font-black text-xs uppercase text-slate-900">Event #${ev.eventNumber}: ${escapeHtml(ev.nomor)} - ${escapeHtml(ev.gender)} - ${escapeHtml(ev.ku)}</h3>
                            <span class="text-[10px] font-black text-slate-600 uppercase">SERI/HEAT ${h.heatNumber} OF ${h.totalHeats}</span>
                        </div>
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="text-[9px] text-slate-400 uppercase border-b border-slate-200">
                                    <th class="py-1 px-2 w-10 text-center">LINT</th>
                                    <th class="py-1 px-2">NAMA ATLET</th>
                                    <th class="py-1 px-2">KLUB / SEKOLAH</th>
                                    <th class="py-1 px-2 text-center w-20">SEED</th>
                                </tr>
                            </thead>
                            <tbody>${rowsHtml}</tbody>
                        </table>
                        ${sponsorStrip}
                    </div>`;
                })
                .join('');

            return `<div class="space-y-3">${heatsHtml}</div>`;
        })
        .join('');
}

function renderMedalSimulation(scopedRegs, builtEvents, activeSponsors, metaText) {
    el('medalEventTitle').textContent = selectedEvent.event_name || 'EVENT';
    el('medalEventMeta').textContent = metaText;

    // Bar Sponsor: LOGO DOANG
    const partnerBox = el('medalPartnerWrapper');
    if (activeSponsors.length === 0) {
        partnerBox.innerHTML = '';
    } else {
        const boxWidth = activeSponsors.length === 1 ? '150px' : activeSponsors.length === 2 ? '115px' : '90px';
        partnerBox.innerHTML = `
            <div class="bg-white p-4 rounded-2xl shadow-xs border border-slate-200 text-center">
                <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block">Official Event Partners</span>
                <div class="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
                    ${activeSponsors
                        .map(
                            (sp) => `
                        <div class="bg-white p-2 rounded-xl border border-slate-100 shadow-2xs flex items-center justify-center shrink-0" style="aspect-ratio: 16/9; width: ${boxWidth};">
                            <img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="w-full h-full object-contain">
                        </div>`
                        )
                        .join('')}
                </div>
            </div>`;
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

    // Jika simulasi podium aktif, hitung medali bayangan dari hasil seri/heat bayangan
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
    const box = el('resultHeatsContainer');
    const populated = builtEvents.filter((ev) => ev.heats.length > 0);

    if (populated.length === 0) {
        box.innerHTML = '<div class="bg-white rounded-2xl p-8 text-center text-xs text-slate-400">Belum ada seri/heat yang dapat disimulasikan.</div>';
        return;
    }

    let heatIdxGlobal = 0;
    box.innerHTML = populated
        .map((ev) => {
            return ev.heats
                .map((h) => {
                    const sp = activeSponsors.length > 0 ? activeSponsors[heatIdxGlobal % activeSponsors.length] : null;
                    heatIdxGlobal++;

                    const sponsorHeader = sp
                        ? `<div class="bg-slate-50 px-3.5 py-2 border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap">
                            <div class="flex items-center gap-2">
                                <img src="${escapeHtml(sp.logo_url)}" class="h-6 max-w-[90px] object-contain bg-white px-1.5 py-0.5 rounded border border-slate-200">
                                <span class="text-[11px] font-black text-slate-800">${escapeHtml(sp.sponsor_name)}</span>
                            </div>
                            <span class="text-[10px] font-bold text-blue-700">${escapeHtml(sp.tagline || 'Official Heat Partner')}</span>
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
        const logo = el('inpCustomBrandLogo').value.trim();
        if (!name) return alert('Isi nama brand terlebih dahulu.');

        const id = 'SIM-' + Date.now().toString(36).toUpperCase();
        customSponsors.unshift({
            id,
            sponsor_name: name,
            tagline: tagline || 'Official Event Partner',
            logo_url: logo || `https://placehold.co/320x120/0f172a/fbbf24?text=${encodeURIComponent(name)}`
        });
        activeSponsorIds.add(id);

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
                    ? 'sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-black bg-white text-slate-900 shadow-xs'
                    : 'sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-600';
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
