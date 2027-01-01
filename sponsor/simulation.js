import { supabaseClient } from '../src/supabase.js';
import {
    createDefaultVenueConfig,
    normalizeVenueConfig,
    renderVenuePlacementPanel
} from './venue-placement.js';

let currentAdminEmail = '';
let eventsList = [];
let selectedEvent = null;
let allRegistrations = [];
let savedHeatsOrder = [];
let masterSponsors = [];
let customSponsors = [];
let activeSponsorIds = new Set();
let simulatedSponsorTiers = {};
let clubLogoMap = new Map();

let activeViewTab = 'book';
let lanesMax = 8;
let regScope = 'ALL';
let shadowModeEnabled = false;
let shadowResultsMap = new Map();
let shadowMedals = [];

// State Handbook Klub
let selectedHandbookClubKey = '';

// State Medal Tally
let medalActiveSubTab = 'kontingen';
let medalIdleSortMode = 'participants';
let medalRandomSeedMap = new Map();
let medalKontingenList = [];
let medalIndividuList = [];

// State Live Result
let resultSelectedEventNumber = 'ALL';
let cachedBuiltEvents = [];
let cachedActiveSponsors = [];

// State Saved Simulations
let savedSimulations = [];
let lastSavedPreview = null;
let venueConfig = createDefaultVenueConfig();

const ALL_TIERS_LIST = ['main', 'platinum', 'gold', 'silver', 'bronze'];
const TIER_RANK = { all: 0, main: 1, platinum: 2, gold: 3, silver: 4, bronze: 5 };
const TIER_LABELS = {
    all: '🌟 Semua Tier',
    main: '👑 Main',
    platinum: '💎 Platinum',
    gold: '🥇 Gold',
    silver: '🥈 Silver',
    bronze: '🥉 Bronze'
};
const TAB_LABELS = {
    book: 'Buku',
    handbook: 'Handbook',
    medal: 'Medal',
    result: 'Result',
    venue: 'Venue'
};

const el = (id) => document.getElementById(id);
const escapeHtml = (str) =>
    String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

function isValidHttpUrl(url) {
    const clean = String(url || '').trim();
    return /^https?:\/\//i.test(clean);
}

function normalizeTier(raw) {
    const t = String(raw || '').trim().toLowerCase();
    return Object.prototype.hasOwnProperty.call(TIER_RANK, t) ? t : 'silver';
}

function expandSponsorsForAllTiers(sponsors) {
    if (!Array.isArray(sponsors)) return [];
    const out = [];
    sponsors.forEach((sp) => {
        if (sp && sp._tier === 'all') {
            ALL_TIERS_LIST.forEach((t) => out.push({ ...sp, _tier: t, _isAllTier: true }));
        } else if (sp) {
            out.push(sp);
        }
    });
    return out;
}

function normalizeClubKey(name) {
    return String(name || '').trim().toUpperCase().replace(/\s+/g, ' ');
}

function formatDateId(rawDate, fallback = 'Jadwal belum dikonfirmasi') {
    if (!rawDate) return fallback;
    const d = new Date(rawDate);
    if (isNaN(d.getTime())) return String(rawDate);
    return d.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

function formatShortDateTime(rawDate) {
    if (!rawDate) return '-';
    const d = new Date(rawDate);
    if (isNaN(d.getTime())) return '-';
    return d.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });
}

function buildPreviewUrl(token) {
    return `${window.location.origin}/sponsor/preview.html?s=${encodeURIComponent(token)}`;
}

function generateShareToken() {
    const chars = 'abcdefghijkmnpqrstuvwxyz23456789';
    let out = '';
    if (window.crypto?.getRandomValues) {
        const arr = new Uint8Array(12);
        window.crypto.getRandomValues(arr);
        for (let i = 0; i < arr.length; i++) {
            out += chars[arr[i] % chars.length];
        }
        return out;
    }
    for (let i = 0; i < 12; i++) {
        out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
}

function showShareFeedback(msg, type = 'info') {
    const box = el('savedShareFeedback');
    if (!box) return;
    const cls = type === 'error'
        ? 'rounded-lg px-3 py-2 text-[11px] font-bold bg-rose-500/20 border border-rose-400/40 text-rose-200'
        : type === 'success'
            ? 'rounded-lg px-3 py-2 text-[11px] font-bold bg-emerald-500/20 border border-emerald-400/40 text-emerald-200'
            : 'rounded-lg px-3 py-2 text-[11px] font-bold bg-blue-500/20 border border-blue-400/40 text-blue-200';
    box.className = cls;
    box.textContent = msg;
}

async function copyTextSafe(text, successMsg) {
    try {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            showShareFeedback(successMsg, 'success');
            return true;
        }
    } catch (_) {}
    try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showShareFeedback(successMsg, 'success');
        return true;
    } catch (_) {
        showShareFeedback('Gagal menyalin otomatis. Salin manual dari kolom URL.', 'error');
        return false;
    }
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

function countNomorLomba(nomorField) {
    if (Array.isArray(nomorField)) return Math.max(1, nomorField.length);
    if (typeof nomorField === 'string' && nomorField.trim()) {
        try {
            const parsed = JSON.parse(nomorField);
            if (Array.isArray(parsed)) return Math.max(1, parsed.length);
        } catch (_) {}
        return 1;
    }
    return 1;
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

function getClubBadgeTint(label) {
    const tints = [
        'bg-blue-100 text-blue-800 border-blue-200',
        'bg-emerald-100 text-emerald-800 border-emerald-200',
        'bg-amber-100 text-amber-900 border-amber-200',
        'bg-indigo-100 text-indigo-800 border-indigo-200',
        'bg-cyan-100 text-cyan-800 border-cyan-200',
        'bg-rose-100 text-rose-800 border-rose-200'
    ];
    let hash = 0;
    const str = String(label || '');
    for (let i = 0; i < str.length; i++) {
        hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
    }
    return tints[hash % tints.length];
}

function renderClubMiniBadge(clubLabel, isIndividuGroup = false, sizeClass = 'w-6 h-6 text-[10px]') {
    const clean = String(clubLabel || '').trim();
    const key = clean.toLowerCase().replace(/\s+/g, ' ');
    const logoUrl = !isIndividuGroup ? (clubLogoMap.get(clean.toLowerCase()) || clubLogoMap.get(key) || '') : '';
    const initials = isIndividuGroup ? '👤' : getClubInitials(clean);
    const tint = isIndividuGroup
        ? 'bg-purple-100 text-purple-700 border-purple-200'
        : getClubBadgeTint(clean);

    const fallbackInner = `<span class="w-full h-full flex items-center justify-center font-black leading-none ${tint}">${escapeHtml(initials)}</span>`;

    if (logoUrl) {
        return `<span class="inline-flex items-center justify-center ${sizeClass} rounded-full bg-white border border-slate-200 shadow-xs overflow-hidden shrink-0 select-none" title="${escapeHtml(clean)}">
            <img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(clean)}" class="w-full h-full object-contain p-0.5" loading="lazy" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
            <span style="display:none" class="w-full h-full items-center justify-center font-black leading-none ${tint}">${escapeHtml(initials)}</span>
        </span>`;
    }

    return `<span class="inline-flex items-center justify-center ${sizeClass} rounded-full border shadow-xs overflow-hidden shrink-0 select-none" title="${escapeHtml(clean)}">${fallbackInner}</span>`;
}

function normalizeKontingenLabel(rawClub) {
    const cleaned = String(rawClub || '').trim();
    if (!cleaned || cleaned === '-' || cleaned.toLowerCase() === 'null' || cleaned.toLowerCase() === 'undefined') {
        return { key: '__INDIVIDU__', label: 'Individu / Non-Klub', isIndividuGroup: true };
    }
    const lower = cleaned.toLowerCase();
    const isIndividu = lower === 'individu' || lower === 'perorangan' || lower === 'non-klub' || lower === 'non klub';
    return {
        key: isIndividu ? '__INDIVIDU__' : lower,
        label: isIndividu ? 'Individu / Non-Klub' : cleaned,
        isIndividuGroup: isIndividu
    };
}

function getMedalIcon(rank) {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
}

// ==================== SHARED STICKY SPONSOR BAR ====================
function buildStickySponsorBarHtml(rawSponsors) {
    if (!Array.isArray(rawSponsors) || rawSponsors.length === 0) return '';
    const sponsors = expandSponsorsForAllTiers(rawSponsors);

    const mains = sponsors.filter((sp) => sp._tier === 'main');
    const others = sponsors.filter((sp) => sp._tier !== 'main');

    const buildStaticMainItem = (sp) => {
        const logo = sp.logo_url || '/images/logo.png';
        const hasValidLink = isValidHttpUrl(sp.link_url);
        const title = hasValidLink ? `${sp.sponsor_name} (Main Sponsor) - Kunjungi Website` : `${sp.sponsor_name} (Main Sponsor)`;
        const inner = `
            <img src="${escapeHtml(logo)}"
                 alt="${escapeHtml(sp.sponsor_name)}"
                 class="h-7 sm:h-8 w-auto max-w-[84px] sm:max-w-[104px] object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[10px] font-black text-amber-900 uppercase whitespace-nowrap">${escapeHtml(sp.sponsor_name)}</span>
        `;
        if (hasValidLink) {
            return `<a href="${escapeHtml(sp.link_url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(title)}"
                       class="sponsor-item bg-white px-2.5 py-1 rounded-lg border-2 border-amber-400 shadow-2xs flex items-center justify-center shrink-0">${inner}</a>`;
        }
        return `<div title="${escapeHtml(title)}" class="sponsor-item bg-white px-2.5 py-1 rounded-lg border-2 border-amber-400 shadow-2xs flex items-center justify-center shrink-0">${inner}</div>`;
    };

    const buildRunningItem = (sp) => {
        const logo = sp.logo_url || '/images/logo.png';
        const hasValidLink = isValidHttpUrl(sp.link_url);
        const title = hasValidLink ? `${sp.sponsor_name} - Kunjungi Website` : sp.sponsor_name;
        const borderCls = sp._tier === 'platinum'
            ? 'border-cyan-400'
            : (sp._tier === 'gold' ? 'border-yellow-300' : 'border-slate-200/90');
        const imgSizeCls = sp._tier === 'platinum'
            ? 'h-7 w-auto max-w-[92px]'
            : (sp._tier === 'gold' ? 'h-6 w-auto max-w-[82px]' : 'h-6 w-auto max-w-[74px]');
        const badgeHtml = sp._tier === 'platinum'
            ? '<span class="text-[7px] font-black bg-cyan-100 text-cyan-800 px-1 py-0.5 rounded uppercase">PLATINUM</span>'
            : '';
        const inner = `
            ${badgeHtml}
            <img src="${escapeHtml(logo)}"
                 alt="${escapeHtml(sp.sponsor_name)}"
                 class="${imgSizeCls} object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[10px] font-black text-slate-600 uppercase whitespace-nowrap">${escapeHtml(sp.sponsor_name)}</span>
        `;
        if (hasValidLink) {
            return `<a href="${escapeHtml(sp.link_url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(title)}"
                       class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${borderCls} flex items-center gap-1.5 justify-center shrink-0">${inner}</a>`;
        }
        return `<div title="${escapeHtml(title)}" class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${borderCls} flex items-center gap-1.5 justify-center shrink-0">${inner}</div>`;
    };

    let mainSectionHtml = '';
    if (mains.length > 0) {
        const fullWidthCls = others.length === 0
            ? 'w-full justify-center px-4'
            : 'shrink-0 px-2.5 sm:px-3.5 border-r border-amber-300/90 shadow-[4px_0_12px_-4px_rgba(0,0,0,0.08)]';
        mainSectionHtml = `
            <div class="bg-gradient-to-r from-amber-50 via-yellow-50/90 to-amber-50/70 py-1.5 flex items-center gap-1.5 sm:gap-2 z-10 ${fullWidthCls}">
                <span class="text-[8px] font-black bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">👑 MAIN</span>
                <div class="flex items-center gap-1.5 sm:gap-2">
                    ${mains.map(buildStaticMainItem).join('')}
                </div>
            </div>
        `;
    }

    let runningSectionHtml = '';
    if (others.length > 0) {
        const repeatTimes = Math.max(1, Math.ceil(8 / others.length));
        const expandedUnit = [];
        for (let r = 0; r < repeatTimes; r++) {
            expandedUnit.push(...others);
        }
        const unitHtml = expandedUnit.map(buildRunningItem).join('');
        const durationSec = Math.max(14, expandedUnit.length * 3.2);

        runningSectionHtml = `
            <div class="sponsor-marquee-viewport flex-1 min-w-0 overflow-hidden py-1.5 flex items-center">
                <div class="sponsor-marquee-track" style="animation-duration: ${durationSec}s;">
                    <div class="sponsor-marquee-group">${unitHtml}</div>
                    <div class="sponsor-marquee-group" aria-hidden="true">${unitHtml}</div>
                </div>
            </div>
        `;
    }

    return mainSectionHtml + runningSectionHtml;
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

// ==================== SUPER ADMIN AUTH CHECK ====================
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
    if (!ALLOWED_ADMINS.includes(String(user.email || '').toLowerCase())) {
        tendangUserAsing(user.email);
        return false;
    }
    currentAdminEmail = String(user.email || '').toLowerCase();
    return true;
}

// ==================== INIT & DATA FETCHING ====================
async function initSimulation() {
    const isAllowed = await verifySuperAdminSession();
    if (!isAllowed) return;

    bindUIEvents();

    const [evRes, spRes, clubsRes] = await Promise.all([
        supabaseClient.from('events').select('*').order('id', { ascending: false }).limit(40),
        supabaseClient.from('master_sponsors').select('*').order('created_at', { ascending: false }),
        supabaseClient.from('clubs').select('*')
    ]);

    clubLogoMap.clear();
    if (Array.isArray(clubsRes.data)) {
        clubsRes.data.forEach((c) => {
            const rawName = String(c.club_name || c.nama_klub || c.name || '').trim();
            const logo = String(c.logo_url || c.logo || c.club_logo || c.image_url || c.avatar_url || '').trim();
            if (rawName && logo) {
                clubLogoMap.set(rawName.toLowerCase(), logo);
                clubLogoMap.set(rawName.toLowerCase().replace(/\s+/g, ' '), logo);
            }
        });
    }

    masterSponsors = Array.isArray(spRes.data) ? spRes.data : [];
    renderSponsorChecklist();

    eventsList = Array.isArray(evRes.data) ? evRes.data : [];
    const sel = el('simEventSelect');
    if (eventsList.length === 0) {
        const msg = evRes.error ? 'Error: ' + evRes.error.message : 'Tidak ada event ditemukan';
        sel.innerHTML = `<option value="">${escapeHtml(msg)}</option>`;
    } else {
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

    await loadSavedSimulations();
}

async function loadSelectedEventData(eventId) {
    selectedEvent = eventsList.find((e) => String(e.id) === String(eventId));
    if (!selectedEvent) return;

    shadowModeEnabled = false;
    shadowResultsMap.clear();
    shadowMedals = [];
    selectedHandbookClubKey = '';
    resultSelectedEventNumber = 'ALL';
    venueConfig = createDefaultVenueConfig();
    el('btnResetShadowMedals').classList.add('hidden');
    if (el('chkShareIncludeShadow')) el('chkShareIncludeShadow').checked = false;
    if (el('inpShareTitle')) el('inpShareTitle').value = selectedEvent.event_name || '';

    const [regRes, heatsRes, evSpRes] = await Promise.all([
        supabaseClient.from('event_registrations').select('*').eq('event_id', eventId),
        supabaseClient
            .from('event_heats')
            .select('sesi, event_number, nomor_lomba, kelompok_umur, gender')
            .eq('event_id', eventId)
            .order('event_number', { ascending: true }),
        supabaseClient.from('event_sponsors').select('*').eq('event_id', eventId).maybeSingle()
    ]);

    allRegistrations = Array.isArray(regRes.data) ? regRes.data : [];
    savedHeatsOrder = Array.isArray(heatsRes.data) ? heatsRes.data : [];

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
                checked ? (currentTier === 'all' ? 'bg-amber-50/90 border-amber-400' : 'bg-blue-50/70 border-blue-400') : 'bg-white border-slate-200 hover:bg-slate-100'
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

// ==================== BUILD SNAPSHOT PAYLOAD & SAVE SHARE LINK ====================
function getSelectedShareTabs() {
    const tabs = [];
    if (el('chkShareTabBook')?.checked) tabs.push('book');
    if (el('chkShareTabHandbook')?.checked) tabs.push('handbook');
    if (el('chkShareTabMedal')?.checked) tabs.push('medal');
    if (el('chkShareTabResult')?.checked) tabs.push('result');
    if (el('chkShareTabVenue')?.checked) tabs.push('venue');
    return tabs;
}

function buildSharePayload(includeShadow) {
    const scopedRegs = getScopedRegistrations();
    const activeSponsors = getActiveSponsors();

    const usedClubLogos = {};
    scopedRegs.forEach((r) => {
        const rawClub = String(r.klub_asal || '').trim();
        if (!rawClub) return;
        const lower = rawClub.toLowerCase();
        const norm = normalizeClubKey(rawClub).toLowerCase();
        const found = clubLogoMap.get(lower) || clubLogoMap.get(norm) || '';
        if (found) {
            usedClubLogos[lower] = found;
            usedClubLogos[norm] = found;
        }
    });

    const cfg = selectedEvent.config || {};
    return {
        version: 1,
        saved_at: new Date().toISOString(),
        lanes_max: lanesMax,
        reg_scope: regScope,
        handbook_default_club: selectedHandbookClubKey || '',
        event: {
            event_name: selectedEvent.event_name || 'EVENT TANPA NAMA',
            start_date: selectedEvent.start_date || selectedEvent.event_date || selectedEvent.tanggal || '',
            event_date: selectedEvent.event_date || '',
            end_date: selectedEvent.end_date || '',
            kota: selectedEvent.kota || '',
            provinsi: selectedEvent.provinsi || '',
            config: {
                nama_kolam: cfg.nama_kolam || '',
                tm_data: {
                    tm_date: cfg.tm_data?.tm_date || '',
                    tm_warmup: cfg.tm_data?.tm_warmup || '',
                    tm_notes: cfg.tm_data?.tm_notes || ''
                }
            }
        },
        sponsors: activeSponsors.map((sp) => ({
            id: String(sp.id),
            sponsor_name: sp.sponsor_name || '',
            tagline: sp.tagline || sp.description || '',
            _tier: normalizeTier(sp._tier || 'silver'),
            logo_url: sp.logo_url || '',
            link_url: isValidHttpUrl(sp.link_url) ? sp.link_url : '',
            target_gender: sp.target_gender || 'ALL',
            target_umur: sp.target_umur || 'ALL'
        })),
        club_logos: usedClubLogos,
        // Tanpa no. HP, email, total biaya, atau status pembayaran
        registrations: scopedRegs.map((r) => ({
            f1_id: r.f1_id || '',
            nama_peserta: r.nama_peserta || '',
            klub_asal: r.klub_asal || 'Individu',
            gender: r.gender || '',
            kelompok_umur: r.kelompok_umur || '',
            nomor_lomba: r.nomor_lomba || [],
            logo_klub: r.logo_klub || r.club_logo || ''
        })),
        heats_order: savedHeatsOrder.map((h) => ({
            sesi: h.sesi || 'Sesi Pagi',
            event_number: h.event_number,
            nomor_lomba: h.nomor_lomba,
            kelompok_umur: h.kelompok_umur,
            gender: h.gender
        })),
        shadow: includeShadow && shadowResultsMap.size > 0
            ? {
                enabled: true,
                results: Object.fromEntries(shadowResultsMap.entries()),
                medals: shadowMedals
            }
            : { enabled: false, results: {}, medals: [] },
        venue: normalizeVenueConfig(venueConfig)
    };
}

async function handleSaveSimulation() {
    if (!selectedEvent) {
        showShareFeedback('Pilih event target simulasi terlebih dahulu.', 'error');
        return;
    }

    const activeSponsors = getActiveSponsors();
    if (activeSponsors.length === 0) {
        const proceed = confirm('Belum ada brand sponsor yang dicentang. Tetap simpan link preview tanpa sponsor?');
        if (!proceed) return;
    }

    const enabledTabs = getSelectedShareTabs();
    if (enabledTabs.length === 0) {
        showShareFeedback('Minimal 1 tampilan preview (Buku / Handbook / Medal / Result / Venue) harus dicentang.', 'error');
        return;
    }

    let defaultTab = el('selShareDefaultTab').value || 'book';
    if (!enabledTabs.includes(defaultTab)) {
        defaultTab = enabledTabs[0];
        el('selShareDefaultTab').value = defaultTab;
    }

    const includeShadow = Boolean(el('chkShareIncludeShadow').checked);
    if (includeShadow && shadowResultsMap.size === 0) {
        showShareFeedback('Klik "Simulasi Podium & Waktu Acak" dulu atau hapus centang "Sertakan Podium & Waktu Acak".', 'error');
        return;
    }

    const title = el('inpShareTitle').value.trim() || selectedEvent.event_name || 'Preview Sponsor F1Swimming';
    const clientName = el('inpShareClient').value.trim();
    const expiryDays = parseInt(el('selShareExpiry').value, 10) || 0;
    const expiresAt = expiryDays > 0 ? new Date(Date.now() + expiryDays * 86400000).toISOString() : null;
    const payload = buildSharePayload(includeShadow);
    const shareToken = generateShareToken();
    const sizeKb = Math.max(1, Math.round(JSON.stringify(payload).length / 1024));

    const btn = el('btnSaveSimulation');
    btn.disabled = true;
    btn.textContent = '⏳ Menyimpan...';

    const { data, error } = await supabaseClient
        .from('sponsor_simulations')
        .insert({
            share_token: shareToken,
            event_id: String(selectedEvent.id),
            title,
            client_name: clientName,
            default_tab: defaultTab,
            enabled_tabs: enabledTabs,
            include_shadow: includeShadow,
            payload,
            is_active: true,
            expires_at: expiresAt,
            created_by: currentAdminEmail || null
        })
        .select('id, share_token, event_id, title, client_name, default_tab, enabled_tabs, include_shadow, is_active, expires_at, view_count, last_viewed_at, created_at')
        .single();

    btn.disabled = false;
    btn.textContent = '💾 Simpan & Buat Link Preview';

    if (error) {
        showShareFeedback('Gagal menyimpan simulasi: ' + error.message, 'error');
        return;
    }

    const url = buildPreviewUrl(data.share_token);
    lastSavedPreview = {
        url,
        title: data.title,
        client_name: data.client_name || ''
    };
    el('inpGeneratedPreviewUrl').value = url;
    el('btnOpenPreviewUrl').href = url;
    el('savedShareResultBox').classList.remove('hidden');
    showShareFeedback(`✅ Link preview tersimpan (${sizeKb} KB snapshot). Siap dikirim ke calon client!`, 'success');

    await loadSavedSimulations();
}

async function loadSavedSimulations() {
    const listBox = el('savedSimulationsList');
    const countEl = el('savedSimulationsCount');
    if (!listBox) return;

    const { data, error } = await supabaseClient
        .from('sponsor_simulations')
        .select('id, share_token, event_id, title, client_name, default_tab, enabled_tabs, include_shadow, is_active, expires_at, view_count, last_viewed_at, created_at')
        .order('created_at', { ascending: false })
        .limit(20);

    if (error) {
        listBox.innerHTML = `<p class="text-[11px] text-rose-300">Gagal memuat riwayat: ${escapeHtml(error.message)}</p>`;
        return;
    }

    savedSimulations = Array.isArray(data) ? data : [];
    if (countEl) countEl.textContent = savedSimulations.length;

    if (savedSimulations.length === 0) {
        listBox.innerHTML = '<p class="text-[11px] text-slate-500 italic">Belum ada link preview yang disimpan.</p>';
        return;
    }

    const nowMs = Date.now();
    listBox.innerHTML = savedSimulations
        .map((row) => {
            const url = buildPreviewUrl(row.share_token);
            const isExpired = row.expires_at ? new Date(row.expires_at).getTime() <= nowMs : false;
            const statusHtml = !row.is_active
                ? '<span class="px-1.5 py-0.5 rounded bg-slate-700 text-slate-300 text-[9px] font-black uppercase">Nonaktif</span>'
                : isExpired
                    ? '<span class="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[9px] font-black uppercase">Expired</span>'
                    : '<span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-black uppercase">Aktif</span>';
            const tabsText = Array.isArray(row.enabled_tabs)
                ? row.enabled_tabs.map((t) => TAB_LABELS[t] || t).join(', ')
                : '-';
            const expText = row.expires_at ? `s/d ${formatShortDateTime(row.expires_at)}` : 'Tanpa batas';

            return `<div class="bg-slate-800/80 border border-slate-700 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-1.5 flex-wrap">
                        ${statusHtml}
                        <span class="font-black text-white truncate">${escapeHtml(row.title)}</span>
                        ${row.client_name ? `<span class="text-amber-300 font-bold">• ${escapeHtml(row.client_name)}</span>` : ''}
                    </div>
                    <p class="text-[10px] text-slate-400 mt-0.5">
                        👁 ${Number(row.view_count || 0)}x dilihat • Tab: ${escapeHtml(tabsText)} • ${escapeHtml(expText)}
                    </p>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" data-copy-sim-url="${escapeHtml(url)}" class="px-2 py-1 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white text-[10px] font-black cursor-pointer">📋 Salin</button>
                    <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="px-2 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[10px] font-black">↗ Buka</a>
                    <button type="button" data-toggle-sim-id="${escapeHtml(row.id)}" data-next-active="${row.is_active ? '0' : '1'}" class="px-2 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 text-[10px] font-bold cursor-pointer">${row.is_active ? 'Matikan' : 'Aktifkan'}</button>
                    <button type="button" data-delete-sim-id="${escapeHtml(row.id)}" data-sim-title="${escapeHtml(row.title)}" class="px-2 py-1 rounded-lg bg-rose-600/80 hover:bg-rose-500 text-white text-[10px] font-bold cursor-pointer">🗑</button>
                </div>
            </div>`;
        })
        .join('');

    listBox.querySelectorAll('[data-copy-sim-url]').forEach((btn) => {
        btn.onclick = () => copyTextSafe(btn.getAttribute('data-copy-sim-url'), 'Link preview disalin ke clipboard!');
    });
    listBox.querySelectorAll('[data-toggle-sim-id]').forEach((btn) => {
        btn.onclick = async () => {
            const id = btn.getAttribute('data-toggle-sim-id');
            const nextActive = btn.getAttribute('data-next-active') === '1';
            const { error } = await supabaseClient
                .from('sponsor_simulations')
                .update({ is_active: nextActive })
                .eq('id', id);
            if (error) return showShareFeedback('Gagal mengubah status: ' + error.message, 'error');
            showShareFeedback(nextActive ? 'Link diaktifkan kembali.' : 'Link dinonaktifkan.', 'info');
            await loadSavedSimulations();
        };
    });
    listBox.querySelectorAll('[data-delete-sim-id]').forEach((btn) => {
        btn.onclick = async () => {
            const id = btn.getAttribute('data-delete-sim-id');
            const title = btn.getAttribute('data-sim-title');
            if (!confirm(`Hapus permanen link preview "${title}"?`)) return;
            const { error } = await supabaseClient
                .from('sponsor_simulations')
                .delete()
                .eq('id', id);
            if (error) return showShareFeedback('Gagal menghapus link: ' + error.message, 'error');
            showShareFeedback('Link preview dihapus.', 'info');
            await loadSavedSimulations();
        };
    });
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

function buildSimHeatsRows(builtEvents) {
    const rows = [];
    builtEvents.forEach((ev) => {
        ev.heats.forEach((h) => {
            rows.push({
                event_number: ev.eventNumber,
                sesi: ev.sesi || 'Sesi Pagi',
                nomor_lomba: ev.nomor,
                kelompok_umur: ev.ku,
                gender: ev.gender,
                heat_number: h.heatNumber,
                total_heats: h.totalHeats,
                lanes_data: h.lanes.map((l) =>
                    l.swimmer
                        ? {
                              lane: l.lane,
                              nama: l.swimmer.nama,
                              klub: l.swimmer.klub,
                              seed_time: l.swimmer.seed_time,
                              f1_id: l.swimmer.f1_id
                          }
                        : { lane: l.lane, nama: null }
                )
            });
        });
    });
    return rows;
}

// ==================== RENDER ALL 4 SIMULATION VIEWS ====================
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
    const builtEvents = buildSimulatedEventsAndHeats();

    cachedBuiltEvents = builtEvents;
    cachedActiveSponsors = activeSponsors;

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
    const lokasiFull = [cfg.nama_kolam ? `${cfg.nama_kolam}` : '', [selectedEvent.kota, selectedEvent.provinsi].filter(Boolean).join(', ')]
        .filter(Boolean)
        .join(' - ') || 'Lokasi belum dikonfirmasi';
    const jadwalBook = formatDateId(selectedEvent.start_date || selectedEvent.event_date || selectedEvent.tanggal);

    renderBookSimulation(builtEvents, activeSponsors, jadwalBook, lokasiFull);
    renderHandbookSimulation(scopedRegs, builtEvents, activeSponsors);
    renderMedalSimulation(scopedRegs, activeSponsors);
    renderResultSimulation(builtEvents, activeSponsors);
    renderVenueSimulation(activeSponsors);
}

// ==================== VIEW 1: BUKU ACARA ====================
function buildSimBookPageHeaderHtml(eventTitle, mainSponsors, pageNum, totalPages) {
    const mainBadgeHtml = mainSponsors.length > 0
        ? `<div class="book-main-badge">
            <div class="flex flex-col items-start gap-0.5 shrink-0">
                <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
                <span class="book-pinpoint-meta book-pinpoint-mini book-pinpoint-main">1 Main</span>
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
                ${mainSponsors.map((sp) => `<img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" onerror="this.style.display='none'">`).join('')}
            </div>
           </div>`
        : '';

    return `
        <div class="book-page-header">
            <div class="text-left flex-1 min-w-0">
                <h3 class="text-xs sm:text-base font-black uppercase text-black tracking-tight leading-snug break-words">${escapeHtml(eventTitle)}</h3>
                <p class="text-[9px] font-bold text-slate-500 mt-0.5 uppercase">Buku Acara Resmi (Official Start List)</p>
            </div>
            <div class="book-page-header-right">
                ${mainBadgeHtml}
                <div class="text-right shrink-0">
                    <p class="text-[11px] sm:text-xs font-black text-slate-900 tracking-wide whitespace-nowrap">Halaman ${pageNum} dari ${totalPages}</p>
                    <p class="text-[8px] sm:text-[9px] font-mono font-bold text-slate-500 whitespace-nowrap">f1swimming.com • SCS</p>
                </div>
            </div>
        </div>
    `;
}

function renderBookLogoItem(sp, imgCls) {
    return `
        <div class="flex items-center justify-center">
            <img src="${escapeHtml(sp.logo_url)}"
                 alt="${escapeHtml(sp.sponsor_name)}"
                 class="${imgCls} transition-transform hover:scale-105"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="bg-white border border-slate-200 px-2.5 py-1 rounded text-[10px] font-black text-slate-600 uppercase">${escapeHtml(sp.sponsor_name)}</span>
        </div>`;
}

function renderBookSimulation(builtEvents, activeSponsors, jadwalText, lokasiText) {
    const eventTitle = selectedEvent.event_name || 'EVENT TANPA NAMA';
    el('bookCoverTitle').textContent = eventTitle;
    el('bookCoverDate').textContent = jadwalText;
    el('bookCoverLocation').textContent = lokasiText;
    el('bookCoverLanes').textContent = `Dokumen Resmi Turnamen • ${lanesMax} Lintasan`;

    const expandedSponsors = expandSponsorsForAllTiers(activeSponsors);
    const mainList = expandedSponsors.filter((s) => s._tier === 'main');
    const specialList = expandedSponsors.filter((s) => ['platinum', 'gold', 'silver'].includes(s._tier));
    const bronzeList = expandedSponsors.filter((s) => s._tier === 'bronze');

    const mainBox = el('bookCoverMainSponsor');
    if (mainList.length > 0) {
        mainBox.classList.remove('hidden');
        mainBox.innerHTML = `
            <div class="sponsor-main-banner">
                <span class="block text-[8px] font-black text-amber-800 uppercase tracking-widest mb-1.5">
                    👑 PRESENTED BY • MAIN SPONSOR
                </span>
                <div class="flex items-center justify-center gap-6 flex-wrap">
                    ${mainList.map((sp) => renderBookLogoItem(sp, '')).join('')}
                </div>
                <div class="book-pinpoint-meta mt-2.5 pt-2 border-t border-amber-300/70 flex flex-wrap items-center justify-center gap-1.5 text-amber-900">
                    <span class="book-pinpoint-pill book-pinpoint-main"><span class="book-pinpoint-num">1</span> 👑 Main Sponsor</span>
                    <span class="text-[8.5px] font-extrabold">Cover Utama &bull; Header Tiap Halaman &bull; Strip Sesi &bull; Footer Akhir</span>
                </div>
            </div>`;
    } else {
        mainBox.classList.add('hidden');
    }

    const coverSpBox = el('bookCoverSponsors');
    const specialLabel = el('bookCoverSpecialLabel');
    if (specialList.length > 0) {
        specialLabel.classList.remove('hidden');
        coverSpBox.innerHTML = buildBookCoverSpecialGroupsHtml(specialList);
    } else {
        specialLabel.classList.add('hidden');
        coverSpBox.innerHTML =
            mainList.length === 0 && bronzeList.length === 0
                ? '<span class="text-xs italic text-slate-300 font-bold">Tanpa Dukungan Sponsor</span>'
                : '';
    }

    const bronzeBox = el('bookCoverBronzeFooter');
    if (bronzeList.length > 0) {
        bronzeBox.classList.remove('hidden');
        bronzeBox.classList.add('flex');
        bronzeBox.innerHTML = `
            <div class="book-bronze-card">
                <div class="flex flex-wrap items-center justify-center gap-1.5">
                    <span class="book-pinpoint-meta book-pinpoint-pill book-pinpoint-bronze"><span class="book-pinpoint-num">5</span> 🥉 Bronze</span>
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Supporting Partners</p>
                </div>
                <div class="sponsor-bronze-footer-logos flex items-center justify-center gap-4 flex-wrap">
                    ${bronzeList.map((sp) => renderBookLogoItem(sp, '')).join('')}
                </div>
                <span class="book-pinpoint-meta book-tier-slot-note text-orange-800">22px &bull; Footer Cover &amp; Footer Akhir Buku</span>
            </div>`;
    } else {
        bronzeBox.classList.add('hidden');
        bronzeBox.classList.remove('flex');
    }

    const container = el('bookHeatsContainer');
    const coverPageNumEl = el('bookCoverPageNum');
    const populatedEvents = builtEvents.filter((ev) => ev.heats.length > 0);

    if (populatedEvents.length === 0) {
        if (coverPageNumEl) coverPageNumEl.textContent = 'Halaman 1 dari 2';
        container.innerHTML = `
            <div class="a4-sheet">
                ${buildSimBookPageHeaderHtml(eventTitle, mainList, 2, 2)}
                <p class="text-center text-xs text-slate-400 py-8 font-bold">Belum ada data peserta pada event ini.</p>
            </div>`;
        return;
    }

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

    const topTierSesiSponsors = expandedSponsors.filter((s) => s._tier === 'main' || s._tier === 'platinum');
    const hasSesiSponsor = topTierSesiSponsors.length > 0;
    const sesiSponsorStrip = hasSesiSponsor
        ? `<div class="bg-amber-50/80 border border-amber-200 px-2.5 sm:px-3 py-1.5 mb-3 rounded-b-md flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                <span class="text-[8px] font-black text-amber-900 uppercase tracking-wider">👑 Session Presented By:</span>
                <span class="book-pinpoint-meta text-[7px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-white/80 text-amber-800 border border-amber-300">Slot Sesi: Main + Platinum</span>
            </div>
            <div class="flex items-center gap-2 sm:gap-3 flex-wrap">
                ${topTierSesiSponsors
                    .map((sp) => {
                        const isMain = sp._tier === 'main';
                        const badge = isMain
                            ? '<span class="book-pinpoint-meta book-pinpoint-mini book-pinpoint-main">1 Main</span>'
                            : '<span class="book-pinpoint-meta book-pinpoint-mini book-pinpoint-platinum">2 Plat</span>';
                        const imgCls = isMain
                            ? 'h-6 sm:h-7 max-w-[96px] sm:max-w-[130px]'
                            : 'h-4 max-w-[78px] sm:max-w-[110px]';
                        return `<div class="flex flex-col items-center gap-0.5">
                            <img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="${imgCls} w-auto object-contain" onerror="this.style.display='none'">
                            ${badge}
                        </div>`;
                    })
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
                            return `<tr class="border-b border-slate-200 text-[10.5px] sm:text-xs text-slate-300">
                                <td class="py-1.5 px-1 sm:px-2 text-center">${lane}</td>
                                <td class="py-1.5 px-1 sm:px-2 italic whitespace-nowrap">--- Kosong ---</td>
                                <td class="py-1.5 px-1 sm:px-2"></td>
                                <td class="py-1.5 px-1 sm:px-2"></td>
                            </tr>`;
                        }
                        return `<tr class="border-b border-slate-200 text-[10.5px] sm:text-xs text-slate-800">
                            <td class="py-1.5 px-1 sm:px-2 text-center font-bold">${lane}</td>
                            <td class="py-1.5 px-1 sm:px-2 font-bold whitespace-nowrap" title="${escapeHtml(String(swimmer.nama).toUpperCase())}">${escapeHtml(String(swimmer.nama).toUpperCase())}</td>
                            <td class="py-1.5 px-1 sm:px-2 font-medium text-slate-600 whitespace-nowrap uppercase" title="${escapeHtml(swimmer.klub)}">${escapeHtml(swimmer.klub)}</td>
                            <td class="py-1.5 px-1 sm:px-2 text-center font-mono text-[10px] sm:text-xs text-slate-500 whitespace-nowrap">${escapeHtml(swimmer.seed_time || 'NT')}</td>
                        </tr>`;
                    })
                    .join('');

                const blockMm = 17 + Math.max(lanesMax, 3) * 7.2;
                const heatCardHtml = `
                    <div class="book-heat-card mb-4">
                        <div class="book-heat-header">
                            <h4 class="font-extrabold text-[10.5px] sm:text-[11px] uppercase text-slate-900 leading-snug break-words min-w-0 flex-1">Event #${ev.eventNumber}: ${escapeHtml(ev.nomor)} - ${escapeHtml(ev.gender)} - ${escapeHtml(ev.ku)}</h4>
                            <span class="book-heat-badge font-bold text-[9.5px] sm:text-[10px] text-slate-700 uppercase shrink-0">SERI/HEAT ${h.heatNumber} of ${h.totalHeats}</span>
                        </div>
                        <div class="w-full overflow-x-auto">
                            <table class="book-heat-table text-left">
                                <thead>
                                    <tr class="text-[8.5px] sm:text-[9px] text-slate-400 uppercase tracking-normal sm:tracking-wider border-b border-slate-200 bg-slate-50/50">
                                        <th class="book-col-lint py-1.5 px-1 sm:px-2 text-center font-bold">LINT</th>
                                        <th class="book-col-nama py-1.5 px-1 sm:px-2 font-bold">NAMA ATLET</th>
                                        <th class="book-col-klub py-1.5 px-1 sm:px-2 font-bold"><span class="book-label-short">KLUB</span><span class="book-label-full">KLUB / SEKOLAH</span></th>
                                        <th class="book-col-seed py-1.5 px-1 sm:px-2 text-center font-bold"><span class="book-label-short">SEED</span><span class="book-label-full">SEED TIME</span></th>
                                    </tr>
                                </thead>
                                <tbody>${rowsHtml}</tbody>
                            </table>
                        </div>
                    </div>`;
                pushChunk(heatCardHtml, blockMm);
            });
        });
    });

    const closingFooter = buildSimBookClosingFooterChunk(expandedSponsors);
    if (closingFooter) {
        pushChunk(closingFooter.html, closingFooter.mm);
    }

    const totalPages = 1 + pages.length;
    if (coverPageNumEl) {
        coverPageNumEl.textContent = `Halaman 1 dari ${totalPages}`;
    }

    container.innerHTML = pages
        .map((chunks, idx) => {
            const pageNum = idx + 2;
            return `
                <div class="a4-sheet">
                    ${buildSimBookPageHeaderHtml(eventTitle, mainList, pageNum, totalPages)}
                    <div>${chunks.join('')}</div>
                </div>`;
        })
        .join('');
}

// ==================== VIEW 2: HANDBOOK KLUB ====================
function computeBookPageNumbers(heats, sponsors = []) {
    const map = new Map();
    if (!Array.isArray(heats) || heats.length === 0) return map;

    const sorted = [...heats].sort((a, b) => {
        const evDiff = Number(a.event_number || 0) - Number(b.event_number || 0);
        if (evDiff !== 0) return evDiff;
        return Number(a.heat_number || 0) - Number(b.heat_number || 0);
    });

    const MAX_MM_PER_PAGE = 248;
    const hasSessionSponsor = Array.isArray(sponsors) && sponsors.some((s) => s._tier === 'all' || s._tier === 'main' || s._tier === 'platinum');
    const sesiMm = hasSessionSponsor ? 23 : 12;

    let currentPage = 2;
    let usedMm = 18;
    let lastSesi = '';
    let hasPageContent = false;

    sorted.forEach((h) => {
        const sesi = h.sesi || 'Sesi Pagi';
        const lanesArr = Array.isArray(h.lanes_data) ? h.lanes_data : [];
        const laneCount = Math.max(lanesArr.length, 3);
        const blockHeightMm = 17 + laneCount * 7.2;

        if (sesi !== lastSesi) {
            if (hasPageContent && usedMm + sesiMm + blockHeightMm > MAX_MM_PER_PAGE) {
                currentPage += 1;
                usedMm = 18;
                hasPageContent = false;
            }
            usedMm += sesiMm;
            hasPageContent = true;
            lastSesi = sesi;
        }

        if (hasPageContent && usedMm + blockHeightMm > MAX_MM_PER_PAGE) {
            currentPage += 1;
            usedMm = 18 + blockHeightMm;
        } else {
            usedMm += blockHeightMm;
        }
        hasPageContent = true;

        const evNum = Number(h.event_number);
        if (!map.has(evNum)) {
            map.set(evNum, currentPage);
        }
    });

    return map;
}

function findHeatInfoForSwimmer(simHeats, eventPageMap, athleteName, nomorLomba, ku, gender) {
    const targetName = String(athleteName || '').trim().toUpperCase();
    const targetNomor = String(nomorLomba || '').trim().toUpperCase();
    const targetKu = String(ku || '').trim().toUpperCase();
    const targetGender = String(gender || '').trim().toUpperCase();

    for (const h of simHeats) {
        if (String(h.nomor_lomba || '').trim().toUpperCase() !== targetNomor) continue;
        if (String(h.kelompok_umur || '').trim().toUpperCase() !== targetKu) continue;
        const hGender = String(h.gender || '').trim().toUpperCase();
        if (hGender !== targetGender && targetGender !== 'REGU/TIM') continue;

        const lanes = Array.isArray(h.lanes_data) ? h.lanes_data : [];
        const laneObj = lanes.find((l) => l && l.nama && String(l.nama).trim().toUpperCase() === targetName);
        if (laneObj) {
            const evNum = Number(h.event_number);
            return {
                eventNumber: evNum,
                sesi: h.sesi || 'Sesi Pagi',
                heatNumber: h.heat_number,
                totalHeats: h.total_heats,
                lane: laneObj.lane,
                pageNumber: eventPageMap.get(evNum) || '-'
            };
        }
    }

    const fallbackHeat = simHeats.find(
        (h) =>
            String(h.nomor_lomba || '').trim().toUpperCase() === targetNomor &&
            String(h.kelompok_umur || '').trim().toUpperCase() === targetKu &&
            String(h.gender || '').trim().toUpperCase() === targetGender
    );
    if (fallbackHeat) {
        const evNum = Number(fallbackHeat.event_number);
        return {
            eventNumber: evNum,
            sesi: fallbackHeat.sesi || 'Sesi Pagi',
            heatNumber: '-',
            totalHeats: fallbackHeat.total_heats || '-',
            lane: '-',
            pageNumber: eventPageMap.get(evNum) || '-'
        };
    }

    return { eventNumber: '-', sesi: '-', heatNumber: '-', totalHeats: '-', lane: '-', pageNumber: '-' };
}

function renderHandbookSimulation(scopedRegs, builtEvents, activeSponsors) {
    const badgeEl = el('simHandbookClubBadge');
    const selEl = el('simHandbookClubSelect');
    const statusEl = el('simHandbookStatusInfo');
    const areaEl = el('simHandbookArea');
    const hideSponsor = Boolean(el('simHandbookHideSponsor')?.checked);

    const clubMap = new Map();
    scopedRegs.forEach((r) => {
        const rawClub = (r.klub_asal || 'INDIVIDU').trim();
        const key = rawClub.toUpperCase();
        const normKey = normalizeClubKey(rawClub);
        if (!clubMap.has(key)) {
            const logoUrl =
                clubLogoMap.get(rawClub.toLowerCase()) ||
                clubLogoMap.get(normKey.toLowerCase()) ||
                r.logo_klub ||
                r.club_logo ||
                '';
            clubMap.set(key, { key, name: rawClub, logoUrl, rows: [] });
        }
        clubMap.get(key).rows.push(r);
    });

    const clubList = Array.from(clubMap.values()).sort((a, b) => a.name.localeCompare(b.name, 'id'));
    badgeEl.textContent = `${clubList.length} Klub Terdaftar`;

    if (clubList.length === 0) {
        selEl.innerHTML = '<option value="">Belum ada peserta terdaftar</option>';
        statusEl.textContent = '';
        areaEl.innerHTML = '<div class="a4-sheet text-center text-xs text-slate-400 font-bold py-10">Belum ada kontingen untuk ditampilkan pada Handbook Klub.</div>';
        return;
    }

    if (!selectedHandbookClubKey || !clubMap.has(selectedHandbookClubKey)) {
        const richestClub = [...clubList].sort((a, b) => {
            const ca = new Set(a.rows.map(getAthleteUniqueKey)).size;
            const cb = new Set(b.rows.map(getAthleteUniqueKey)).size;
            return cb - ca || a.name.localeCompare(b.name, 'id');
        })[0];
        selectedHandbookClubKey = richestClub.key;
    }

    selEl.innerHTML = clubList
        .map((c) => {
            const uniqueCount = new Set(c.rows.map(getAthleteUniqueKey)).size;
            return `<option value="${escapeHtml(c.key)}" ${c.key === selectedHandbookClubKey ? 'selected' : ''}>${escapeHtml(c.name)} (${uniqueCount} Atlet)</option>`;
        })
        .join('');

    const club = clubMap.get(selectedHandbookClubKey);
    const simHeats = buildSimHeatsRows(builtEvents);
    const eventPageMap = computeBookPageNumbers(simHeats, activeSponsors);

    const cfg = selectedEvent.config || {};
    const formattedDate = formatDateId(selectedEvent.start_date || selectedEvent.event_date || '', 'Jadwal Event');
    const lokasi = [cfg.nama_kolam, selectedEvent.kota, selectedEvent.provinsi].filter(Boolean).join(', ') || 'Lokasi Kolam';

    const athleteMap = new Map();
    let totalEntries = 0;

    club.rows.forEach((row) => {
        const aKey = getAthleteUniqueKey(row);
        if (!athleteMap.has(aKey)) {
            athleteMap.set(aKey, {
                nama: row.nama_peserta || 'ATLET',
                f1_id: row.f1_id || '-',
                ku: row.kelompok_umur || '-',
                gender: row.gender || '-',
                events: []
            });
        }
        const athlete = athleteMap.get(aKey);
        const nomorArr = Array.isArray(row.nomor_lomba) ? row.nomor_lomba : [];
        nomorArr.forEach((item) => {
            const gaya = typeof item === 'object' && item !== null ? item.gaya : item;
            const seed = typeof item === 'object' && item !== null ? item.seed_time || 'NT' : 'NT';
            if (!gaya) return;
            totalEntries += 1;
            const heatInfo = findHeatInfoForSwimmer(simHeats, eventPageMap, row.nama_peserta, gaya, row.kelompok_umur, row.gender);
            athlete.events.push({ nomor: gaya, seed_time: seed, ...heatInfo });
        });
    });

    const athletes = Array.from(athleteMap.values()).sort((a, b) => a.nama.localeCompare(b.nama, 'id'));
    athletes.forEach((at) => {
        at.events.sort((a, b) => Number(a.eventNumber || 9999) - Number(b.eventNumber || 9999));
    });

    statusEl.textContent = `Menampilkan Handbook ${club.name}: ${athletes.length} Atlet • ${totalEntries} Nomor Lomba.`;

    const logoBlockHtml = club.logoUrl
        ? `<img src="${escapeHtml(club.logoUrl)}" alt="${escapeHtml(club.name)}" onerror="this.style.display='none'" class="w-28 h-28 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`
        : '';

    const sponsorBlockHtml = (() => {
        if (hideSponsor || !activeSponsors || activeSponsors.length === 0) return '';
        const expandedSponsors = expandSponsorsForAllTiers(activeSponsors);
        const mains = expandedSponsors.filter((s) => s._tier === 'main');
        const others = expandedSponsors.filter((s) => ['platinum', 'gold', 'silver'].includes(s._tier));
        const bronzes = expandedSponsors.filter((s) => s._tier === 'bronze');
        return `
            <div class="w-full max-w-lg mx-auto space-y-2.5 pt-2">
                ${mains.length > 0 ? `
                    <div class="p-2.5 rounded-2xl bg-amber-50 border border-amber-300">
                        <span class="text-[8px] font-black text-amber-800 uppercase tracking-widest block mb-1.5">👑 Presented By • Main Sponsor</span>
                        <div class="flex items-center justify-center gap-5 flex-wrap">
                            ${mains.map((sp) => `<img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="h-14 w-auto max-w-[160px] object-contain" onerror="this.style.display='none'">`).join('')}
                        </div>
                    </div>` : ''}
                ${others.length > 0 ? `
                    <div>
                        <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest block mb-1">Official Event Partners</span>
                        <div class="flex items-center justify-center gap-3 flex-wrap">
                            ${others.map((sp) => `<img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="${sp._tier === 'platinum' ? 'h-9' : (sp._tier === 'gold' ? 'h-7' : 'h-5')} w-auto object-contain" onerror="this.style.display='none'">`).join('')}
                        </div>
                    </div>` : ''}
                ${bronzes.length > 0 ? `
                    <div class="pt-2 border-t border-slate-200">
                        <span class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest block mb-1">🥉 Bronze &amp; Supporting Partners</span>
                        <div class="flex items-center justify-center gap-3 flex-wrap">
                            ${bronzes.map((sp) => `<img src="${escapeHtml(sp.logo_url)}" alt="${escapeHtml(sp.sponsor_name)}" class="h-5 w-auto object-contain" onerror="this.style.display='none'">`).join('')}
                        </div>
                    </div>` : ''}
            </div>`;
    })();

    const tm = cfg.tm_data || {};
    const tmLines = String(tm.tm_notes || '')
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
    const tmPointsHtml =
        tmLines.length > 0
            ? `<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${tmLines
                  .map((line) => `<li>${escapeHtml(line.replace(/^\d+[\.\)]\s*/, ''))}</li>`)
                  .join('')}</ol>`
            : `<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Keputusan dan tata tertib perlombaan akan tampil di sini setelah diperbarui oleh panitia.</p>
               </div>`;

    const athletesHtml = athletes
        .map((at, idx) => {
            const rowsHtml = at.events
                .map(
                    (ev) => `
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${ev.eventNumber !== '-' ? `#${ev.eventNumber}` : '-'}</td>
                        <td class="py-1.5 px-2 text-slate-600">${escapeHtml(ev.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${escapeHtml(ev.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${ev.heatNumber !== '-' ? `Seri ${ev.heatNumber}/${ev.totalHeats}` : '-'}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${ev.lane !== '-' ? `Lint. ${ev.lane}` : '-'}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${escapeHtml(ev.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${ev.pageNumber !== '-' ? `Hal. ${ev.pageNumber}` : '-'}</td>
                    </tr>`
                )
                .join('');

            return `
            <div class="hb-athlete-card mb-4 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${idx + 1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${escapeHtml(at.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${escapeHtml(at.ku)} • ${escapeHtml(at.gender)} • ID: ${escapeHtml(at.f1_id)}</span>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse min-w-[540px]">
                        <thead>
                            <tr class="bg-slate-100 text-[9px] font-black uppercase text-slate-600 border-b border-slate-300">
                                <th class="py-1.5 px-2 text-center w-14">Event</th>
                                <th class="py-1.5 px-2 w-24">Sesi</th>
                                <th class="py-1.5 px-2">Nomor Perlombaan</th>
                                <th class="py-1.5 px-2 text-center w-20">Seri</th>
                                <th class="py-1.5 px-2 text-center w-16">Lintasan</th>
                                <th class="py-1.5 px-2 text-center w-16">Seed</th>
                                <th class="py-1.5 px-2 text-center w-20 bg-amber-100 text-amber-950">Buku Acara</th>
                            </tr>
                        </thead>
                        <tbody>${rowsHtml}</tbody>
                    </table>
                </div>
            </div>`;
        })
        .join('');

    areaEl.innerHTML = `
        <div class="a4-sheet hb-cover space-y-5">
            <div class="w-full flex justify-between items-center text-[10px] font-mono font-bold text-slate-400">
                <span>F1SWIMMING.COM</span>
                <span>OFFICIAL TEAM HANDBOOK</span>
            </div>

            <div class="space-y-5 my-auto">
                <div>
                    <span class="inline-block px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black uppercase tracking-widest mb-3">
                        Dokumen Resmi Kontingen
                    </span>
                    <h2 class="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight leading-tight">
                        ${escapeHtml(selectedEvent.event_name || 'KEJUARAAN RENANG')}
                    </h2>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${escapeHtml(formattedDate)} &nbsp;|&nbsp; 📍 ${escapeHtml(lokasi)}</p>
                </div>

                <div class="py-5 px-6 sm:px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${logoBlockHtml}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h3 class="text-xl sm:text-2xl font-black text-slate-900 uppercase mt-0.5">${escapeHtml(club.name)}</h3>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${athletes.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Registered</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${totalEntries}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Nomor Lomba</span>
                        </div>
                    </div>
                </div>
            </div>

            ${sponsorBlockHtml}

            <div class="w-full pt-4 border-t border-slate-200 text-[10px] text-slate-400 flex justify-between gap-2 flex-wrap">
                <span>Berisi Hasil Technical Meeting &amp; Indeks Halaman Buku Acara</span>
                <span class="font-bold text-slate-600">Halaman 1</span>
            </div>
        </div>

        <div class="a4-sheet hb-page flex flex-col justify-between gap-5">
            <div class="space-y-4">
                <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3">
                    <div>
                        <h3 class="text-sm sm:text-base font-black text-slate-900 uppercase">Hasil Technical Meeting (TM)</h3>
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${escapeHtml(selectedEvent.event_name)} • Kontingen: ${escapeHtml(club.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${escapeHtml(tm.tm_date || 'Sesuai jadwal panitia')}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan &amp; Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${escapeHtml(tm.tm_warmup || 'Sesuai susunan sesi di Buku Acara')}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
                    <h4 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan &amp; Tata Tertib Perlombaan
                    </h4>
                    ${tmPointsHtml}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
                <span>${escapeHtml(club.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <div class="a4-sheet hb-page">
            <div class="flex flex-wrap justify-between items-center gap-2 border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h3 class="text-sm sm:text-base font-black text-slate-900 uppercase">Daftar Atlet &amp; Indeks Buku Acara</h3>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${escapeHtml(club.name)} (${athletes.length} Atlet • ${totalEntries} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${simHeats.length > 0 ? 'Start List Terkunci ✓' : 'Menunggu Kunci Start List'}
                </span>
            </div>

            ${athletesHtml}
        </div>
    `;
}

// ==================== VIEW 3: MEDAL TALLY ====================
function getMedalRandomWeight(key) {
    if (!medalRandomSeedMap.has(key)) medalRandomSeedMap.set(key, Math.random());
    return medalRandomSeedMap.get(key);
}

function sortMedalStandings(a, b) {
    if (b.emas !== a.emas) return b.emas - a.emas;
    if (b.perak !== a.perak) return b.perak - a.perak;
    if (b.perunggu !== a.perunggu) return b.perunggu - a.perunggu;

    if (medalIdleSortMode === 'random') {
        return getMedalRandomWeight(a.key) - getMedalRandomWeight(b.key);
    }

    if ((b.athleteCount || 0) !== (a.athleteCount || 0)) {
        return (b.athleteCount || 0) - (a.athleteCount || 0);
    }
    if ((b.entryCount || 0) !== (a.entryCount || 0)) {
        return (b.entryCount || 0) - (a.entryCount || 0);
    }
    return a.label.localeCompare(b.label, 'id');
}

function computeOlympicRanks(sortedItems) {
    let currentRank = 0;
    return sortedItems.map((item, idx) => {
        if (item.total === 0) return { ...item, displayRank: '-', isTied: false };
        if (idx === 0) {
            currentRank = 1;
            return { ...item, displayRank: '1', isTied: false };
        }
        const prev = sortedItems[idx - 1];
        const sameMedals = prev.emas === item.emas && prev.perak === item.perak && prev.perunggu === item.perunggu;
        if (sameMedals) return { ...item, displayRank: `=${currentRank}`, isTied: true };
        currentRank = idx + 1;
        return { ...item, displayRank: String(currentRank), isTied: false };
    });
}

function buildMedalAggregations(medals, registrations) {
    const kontingenMap = new Map();
    const individuMap = new Map();
    const uniqueGlobalAthletes = new Set();

    registrations.forEach((reg) => {
        const klubInfo = normalizeKontingenLabel(reg.klub_asal);
        const nama = String(reg.nama_peserta || 'Tanpa Nama').trim();
        const athleteUid = `${nama.toLowerCase().replace(/\s+/g, ' ')}__${klubInfo.key}`;
        const entries = countNomorLomba(reg.nomor_lomba);
        uniqueGlobalAthletes.add(athleteUid);

        if (!kontingenMap.has(klubInfo.key)) {
            kontingenMap.set(klubInfo.key, {
                key: klubInfo.key,
                label: klubInfo.label,
                isIndividuGroup: klubInfo.isIndividuGroup,
                athleteSet: new Set(),
                athleteNames: new Set(),
                athleteCount: 0,
                entryCount: 0,
                emas: 0,
                perak: 0,
                perunggu: 0,
                total: 0,
                items: []
            });
        }
        const kEntry = kontingenMap.get(klubInfo.key);
        kEntry.athleteSet.add(athleteUid);
        kEntry.athleteNames.add(nama);
        kEntry.athleteCount = kEntry.athleteSet.size;
        kEntry.entryCount += entries;

        const indKey = `${nama.toLowerCase()}__${klubInfo.key}`;
        if (!individuMap.has(indKey)) {
            individuMap.set(indKey, {
                key: indKey,
                label: nama,
                klubLabel: klubInfo.label,
                kelompokUmur: reg.kelompok_umur || '',
                gender: reg.gender || '',
                athleteCount: 1,
                entryCount: 0,
                emas: 0,
                perak: 0,
                perunggu: 0,
                total: 0,
                items: []
            });
        }
        individuMap.get(indKey).entryCount += entries;
    });

    medals.forEach((m) => {
        const klubInfo = normalizeKontingenLabel(m.klub_asal);
        const nama = String(m.nama_peserta || 'Tanpa Nama').trim();

        if (!kontingenMap.has(klubInfo.key)) {
            kontingenMap.set(klubInfo.key, {
                key: klubInfo.key,
                label: klubInfo.label,
                isIndividuGroup: klubInfo.isIndividuGroup,
                athleteSet: new Set([`lb_${nama.toLowerCase()}`]),
                athleteNames: new Set([nama]),
                athleteCount: 1,
                entryCount: 1,
                emas: 0,
                perak: 0,
                perunggu: 0,
                total: 0,
                items: []
            });
        }
        const kEntry = kontingenMap.get(klubInfo.key);
        if (m.peringkat === 1) kEntry.emas++;
        else if (m.peringkat === 2) kEntry.perak++;
        else if (m.peringkat === 3) kEntry.perunggu++;
        kEntry.total++;
        kEntry.items.push(m);

        const indKey = `${nama.toLowerCase()}__${klubInfo.key}`;
        if (!individuMap.has(indKey)) {
            individuMap.set(indKey, {
                key: indKey,
                label: nama,
                klubLabel: klubInfo.label,
                kelompokUmur: m.kelompok_umur || '',
                gender: m.gender || '',
                athleteCount: 1,
                entryCount: 1,
                emas: 0,
                perak: 0,
                perunggu: 0,
                total: 0,
                items: []
            });
        }
        const iEntry = individuMap.get(indKey);
        if (m.peringkat === 1) iEntry.emas++;
        else if (m.peringkat === 2) iEntry.perak++;
        else if (m.peringkat === 3) iEntry.perunggu++;
        iEntry.total++;
        iEntry.items.push(m);
    });

    medalKontingenList = Array.from(kontingenMap.values());
    medalIndividuList = Array.from(individuMap.values());

    el('medalStatTotalGold').textContent = medals.filter((m) => m.peringkat === 1).length;
    el('medalStatTotalSilver').textContent = medals.filter((m) => m.peringkat === 2).length;
    el('medalStatTotalBronze').textContent = medals.filter((m) => m.peringkat === 3).length;
    el('medalStatTotalKontingen').textContent = medalKontingenList.length;
    el('medalStatTotalAtlet').textContent = Math.max(uniqueGlobalAthletes.size, medalIndividuList.length);
    el('medalCountKontingen').textContent = medalKontingenList.length;
    el('medalCountIndividu').textContent = medalIndividuList.length;

    const idleBanner = el('medalIdleNoticeBanner');
    const statusPill = el('medalLiveStatusPill');
    if (medals.length === 0) {
        idleBanner.classList.remove('hidden');
        statusPill.textContent = '⏳ Pre-Race / Idle Lineup';
        statusPill.className = 'inline-flex items-center gap-1.5 bg-blue-500/25 text-blue-100 border border-blue-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider';
    } else {
        idleBanner.classList.add('hidden');
        statusPill.textContent = `🟢 Live Standings • ${medals.length} Medali`;
        statusPill.className = 'inline-flex items-center gap-1.5 bg-emerald-500/25 text-emerald-200 border border-emerald-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider';
    }
}

function renderMedalViews() {
    const query = (el('medalSearchInput')?.value || '').trim().toLowerCase();

    el('medalBtnSortToolbar').textContent =
        medalIdleSortMode === 'random' ? '🎲 Urut: Posisi Acak' : '👥 Urut: Peserta Terbanyak';
    el('medalBtnToggleIdleSort').textContent =
        medalIdleSortMode === 'random' ? '👥 Urut Peserta Terbanyak' : '🎲 Acak Posisi';

    const tbodyKontingen = el('medalTbodyKontingen');
    const sortedKontingen = computeOlympicRanks([...medalKontingenList].sort(sortMedalStandings));
    const filteredKontingen = sortedKontingen.filter((k) => {
        if (!query) return true;
        if (k.label.toLowerCase().includes(query)) return true;
        if (Array.from(k.athleteNames || []).some((nm) => nm.toLowerCase().includes(query))) return true;
        return k.items.some(
            (it) =>
                String(it.nama_peserta || '').toLowerCase().includes(query) ||
                String(it.nomor_lomba || '').toLowerCase().includes(query)
        );
    });

    if (filteredKontingen.length === 0) {
        tbodyKontingen.innerHTML = '<tr><td colspan="7" class="py-10 px-4 text-center text-slate-400 font-bold">Belum ada data kontingen yang terdaftar pada event ini.</td></tr>';
    } else {
        tbodyKontingen.innerHTML = filteredKontingen
            .map((k, idx) => {
                const detailId = `sim_detail_kontingen_${idx}`;
                const hasMedals = k.total > 0;
                const isTop1 = hasMedals && (k.displayRank === '1' || k.displayRank === '=1');

                let rankBadgeHtml = '<span class="font-black text-slate-400">-</span>';
                if (hasMedals) {
                    if (k.displayRank === '1' || k.displayRank === '=1') {
                        rankBadgeHtml = `<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-black text-xs shadow-xs">${k.displayRank}</span>`;
                    } else if (k.displayRank === '2' || k.displayRank === '=2') {
                        rankBadgeHtml = `<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-slate-200 text-slate-900 font-black text-xs">${k.displayRank}</span>`;
                    } else if (k.displayRank === '3' || k.displayRank === '=3') {
                        rankBadgeHtml = `<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-orange-200 text-orange-950 font-black text-xs">${k.displayRank}</span>`;
                    } else {
                        rankBadgeHtml = `<span class="font-black text-slate-700">${k.displayRank}</span>`;
                    }
                }

                let detailContentHtml = '';
                if (k.items.length > 0) {
                    detailContentHtml = k.items
                        .sort((a, b) => a.peringkat - b.peringkat)
                        .map(
                            (it) => `
                            <div class="flex flex-wrap items-center justify-between gap-2 py-1.5 px-3 bg-white rounded-lg border border-slate-200/80 text-xs">
                                <div class="flex items-center gap-2">
                                    <span class="text-base">${getMedalIcon(it.peringkat)}</span>
                                    <span class="font-extrabold text-slate-800 uppercase">${escapeHtml(it.nama_peserta)}</span>
                                    <span class="text-slate-500 font-semibold">• ${escapeHtml(it.nomor_lomba)} (${escapeHtml(it.kelompok_umur || '')} ${escapeHtml(it.gender || '')})</span>
                                </div>
                                <span class="font-mono font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">⏱️ ${escapeHtml(it.catatan_waktu || '-')}</span>
                            </div>`
                        )
                        .join('');
                } else {
                    const namesList = Array.from(k.athleteNames || []).sort((a, b) => a.localeCompare(b, 'id'));
                    detailContentHtml = `
                        <div class="bg-white rounded-lg border border-slate-200/80 p-3 text-xs">
                            <p class="font-bold text-slate-500 mb-1.5">🏊‍♂️ Daftar Atlet Terdaftar (${namesList.length} Atlet • ${k.entryCount} Nomor):</p>
                            <div class="flex flex-wrap gap-1.5">
                                ${namesList.map((nm) => `<span class="bg-slate-100 text-slate-700 font-bold px-2.5 py-1 rounded-md uppercase text-[11px]">${escapeHtml(nm)}</span>`).join('')}
                            </div>
                        </div>`;
                }

                return `
                    <tr class="hover:bg-blue-50/40 transition cursor-pointer ${isTop1 ? 'bg-amber-50/50' : ''}" onclick="document.getElementById('${detailId}').classList.toggle('hidden')">
                        <td class="py-3.5 px-3 text-center">${rankBadgeHtml}</td>
                        <td class="py-3.5 px-3">
                            <div class="flex items-center gap-2 min-w-0">
                                ${renderClubMiniBadge(k.label, k.isIndividuGroup, 'w-6 h-6 text-[10px]')}
                                <div class="flex items-center gap-1.5 flex-wrap min-w-0">
                                    <span class="font-black text-slate-900 uppercase">${escapeHtml(k.label)}</span>
                                    ${k.isIndividuGroup ? '<span class="text-[9px] font-black bg-purple-100 text-purple-700 px-2 py-0.5 rounded uppercase">Individu</span>' : ''}
                                    <span class="text-[10px] text-blue-600 font-bold">▾</span>
                                </div>
                            </div>
                        </td>
                        <td class="py-3.5 px-2 text-center font-bold text-slate-500">${k.athleteCount}</td>
                        <td class="py-3.5 px-2 text-center font-black ${k.emas > 0 ? 'text-amber-600' : 'text-slate-300'}">${k.emas}</td>
                        <td class="py-3.5 px-2 text-center font-black ${k.perak > 0 ? 'text-slate-700' : 'text-slate-300'}">${k.perak}</td>
                        <td class="py-3.5 px-2 text-center font-black ${k.perunggu > 0 ? 'text-orange-700' : 'text-slate-300'}">${k.perunggu}</td>
                        <td class="py-3.5 px-3 text-center font-black ${hasMedals ? 'text-blue-950 bg-slate-100/80' : 'text-slate-400 bg-slate-50'}">${k.total}</td>
                    </tr>
                    <tr id="${detailId}" class="hidden bg-slate-50">
                        <td colspan="7" class="p-3"><div class="space-y-1.5">${detailContentHtml}</div></td>
                    </tr>`;
            })
            .join('');
    }

    const tbodyIndividu = el('medalTbodyIndividu');
    const sortedIndividu = computeOlympicRanks([...medalIndividuList].sort(sortMedalStandings));
    const filteredIndividu = sortedIndividu.filter((ind) => {
        if (!query) return true;
        return (
            ind.label.toLowerCase().includes(query) ||
            ind.klubLabel.toLowerCase().includes(query) ||
            ind.items.some((it) => String(it.nomor_lomba || '').toLowerCase().includes(query))
        );
    });

    if (filteredIndividu.length === 0) {
        tbodyIndividu.innerHTML = '<tr><td colspan="7" class="py-10 px-4 text-center text-slate-400 font-bold">Belum ada data atlet terdaftar yang sesuai filter.</td></tr>';
    } else {
        tbodyIndividu.innerHTML = filteredIndividu
            .map((ind) => {
                const hasMedals = ind.total > 0;
                const isTop1 = hasMedals && (ind.displayRank === '1' || ind.displayRank === '=1');
                const badgesNomor = ind.items.length > 0
                    ? ind.items
                          .sort((a, b) => a.peringkat - b.peringkat)
                          .map((it) => `<span class="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-50 border border-amber-200 text-slate-800 px-2 py-0.5 rounded-md mr-1 mt-1">${getMedalIcon(it.peringkat)} ${escapeHtml(it.nomor_lomba)} (${escapeHtml(it.catatan_waktu || '-')})</span>`)
                          .join('')
                    : `<span class="inline-block text-[10px] font-semibold text-slate-400 mt-0.5">${escapeHtml([ind.kelompokUmur, ind.gender].filter(Boolean).join(' • ') || 'Terdaftar')}</span>`;

                return `
                    <tr class="hover:bg-blue-50/40 transition ${isTop1 ? 'bg-amber-50/50' : ''}">
                        <td class="py-3.5 px-3 text-center font-black ${hasMedals ? 'text-amber-600' : 'text-slate-400'}">${ind.displayRank}</td>
                        <td class="py-3.5 px-3">
                            <p class="font-black text-slate-900 uppercase">${escapeHtml(ind.label)}</p>
                            <div class="flex items-center gap-1.5 mt-0.5">
                                ${renderClubMiniBadge(ind.klubLabel, ind.klubLabel === 'Individu / Non-Klub', 'w-4 h-4 text-[8px]')}
                                <p class="text-[11px] font-bold text-slate-500 truncate">${escapeHtml(ind.klubLabel)}</p>
                            </div>
                            <div>${badgesNomor}</div>
                        </td>
                        <td class="py-3.5 px-2 text-center font-bold text-slate-500">${ind.entryCount}</td>
                        <td class="py-3.5 px-2 text-center font-black ${ind.emas > 0 ? 'text-amber-600' : 'text-slate-300'}">${ind.emas}</td>
                        <td class="py-3.5 px-2 text-center font-black ${ind.perak > 0 ? 'text-slate-700' : 'text-slate-300'}">${ind.perak}</td>
                        <td class="py-3.5 px-2 text-center font-black ${ind.perunggu > 0 ? 'text-orange-700' : 'text-slate-300'}">${ind.perunggu}</td>
                        <td class="py-3.5 px-3 text-center font-black ${hasMedals ? 'text-blue-950 bg-slate-100/80' : 'text-slate-400 bg-slate-50'}">${ind.total}</td>
                    </tr>`;
            })
            .join('');
    }

    const panelRincian = el('medalPanelRincian');
    const filteredRincian = shadowMedals.filter((m) => {
        if (!query) return true;
        return (
            String(m.nama_peserta || '').toLowerCase().includes(query) ||
            String(m.klub_asal || '').toLowerCase().includes(query) ||
            String(m.nomor_lomba || '').toLowerCase().includes(query)
        );
    });

    if (filteredRincian.length === 0) {
        panelRincian.innerHTML = `
            <div class="bg-white rounded-2xl p-8 border border-slate-200 text-center">
                <span class="text-4xl block mb-2">⏱️</span>
                <p class="text-slate-700 font-black text-sm">Belum Ada Nomor Lomba yang Selesai / Dipublish Wasit</p>
                <p class="text-xs text-slate-400 mt-1">Klik "🎲 Simulasi Podium &amp; Waktu Acak" di panel atas untuk melihat simulasi perolehan medali per nomor.</p>
            </div>`;
    } else {
        const groupedByNomor = filteredRincian.reduce((acc, cur) => {
            const key = `${cur.nomor_lomba} ${cur.gender || ''} ${cur.kelompok_umur || ''}`.trim();
            if (!acc[key]) acc[key] = [];
            acc[key].push(cur);
            return acc;
        }, {});

        panelRincian.innerHTML = Object.entries(groupedByNomor)
            .map(([nomorTitle, list]) => {
                list.sort((a, b) => a.peringkat - b.peringkat);
                const rows = list
                    .map((item) => {
                        const klInfo = normalizeKontingenLabel(item.klub_asal);
                        return `
                            <div class="p-3.5 flex items-center justify-between gap-3">
                                <div class="flex items-center gap-3 min-w-0">
                                    <span class="text-2xl shrink-0">${getMedalIcon(item.peringkat)}</span>
                                    <div class="min-w-0">
                                        <p class="font-black text-slate-800 text-xs md:text-sm uppercase truncate">${escapeHtml(item.nama_peserta)}</p>
                                        <div class="flex items-center gap-1.5 mt-0.5">
                                            ${renderClubMiniBadge(klInfo.label, klInfo.isIndividuGroup, 'w-4 h-4 text-[8px]')}
                                            <p class="text-[11px] font-bold text-slate-500 truncate">${escapeHtml(klInfo.label)}</p>
                                        </div>
                                    </div>
                                </div>
                                <span class="font-mono text-xs font-black bg-sky-100 text-sky-800 px-2.5 py-1 rounded-lg shrink-0">⏱️ ${escapeHtml(item.catatan_waktu || '-')}</span>
                            </div>`;
                    })
                    .join('');

                return `
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div class="bg-slate-900 px-4 py-2.5 text-xs font-black text-amber-400 uppercase tracking-wide">
                            🏊‍♂️ ${escapeHtml(nomorTitle)}
                        </div>
                        <div class="divide-y divide-slate-100">${rows}</div>
                    </div>`;
            })
            .join('');
    }
}

function switchMedalTab(tabName) {
    medalActiveSubTab = tabName;
    const printSubLabel = el('medalPrintSubTabLabel');
    if (printSubLabel) {
        const subMap = {
            kontingen: 'Klasemen Medali — Kontingen',
            individu: 'Klasemen Medali — Individu',
            rincian: 'Rincian Medali per Nomor Lomba'
        };
        printSubLabel.textContent = subMap[tabName] || 'Klasemen Medali';
    }
    const tabs = {
        kontingen: { btn: el('medalTabKontingen'), panel: el('medalPanelKontingen') },
        individu: { btn: el('medalTabIndividu'), panel: el('medalPanelIndividu') },
        rincian: { btn: el('medalTabRincian'), panel: el('medalPanelRincian') }
    };
    Object.entries(tabs).forEach(([key, obj]) => {
        if (!obj.btn || !obj.panel) return;
        if (key === tabName) {
            obj.btn.className = 'flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-black bg-white text-blue-950 shadow-sm transition cursor-pointer';
            obj.panel.classList.remove('hidden');
        } else {
            obj.btn.className = 'flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer';
            obj.panel.classList.add('hidden');
        }
    });
}

function renderMedalSimulation(scopedRegs, activeSponsors) {
    el('medalEventName').textContent = selectedEvent.event_name || 'EVENT';
    const lokasi = [selectedEvent.kota, selectedEvent.provinsi].filter(Boolean).join(', ');
    const tgl = selectedEvent.event_date
        ? (selectedEvent.end_date && selectedEvent.end_date !== selectedEvent.event_date ? `${selectedEvent.event_date} s/d ${selectedEvent.end_date}` : selectedEvent.event_date)
        : (selectedEvent.start_date || '');
    el('medalEventMeta').textContent = [lokasi, tgl].filter(Boolean).join(' • ') || 'Klasemen Medali Resmi';

    const stickyBar = el('medalStickySponsorBar');
    const stickyContent = el('medalStickySponsorContent');
    if (activeSponsors.length > 0) {
        stickyContent.innerHTML = buildStickySponsorBarHtml(activeSponsors);
        stickyBar.classList.remove('hidden');
    } else {
        stickyContent.innerHTML = '';
        stickyBar.classList.add('hidden');
    }

    buildMedalAggregations(shadowMedals, scopedRegs);
    switchMedalTab(medalActiveSubTab);
    renderMedalViews();
}

// ==================== VIEW 4: LIVE RESULT ====================
function buildHeatSponsorHeaderHtml(ev, rawActiveSponsors) {
    if (!rawActiveSponsors || rawActiveSponsors.length === 0) return '';
    const activeSponsors = expandSponsorsForAllTiers(rawActiveSponsors);

    const heatGender = String(ev.gender || '').toUpperCase();
    const heatKU = String(ev.ku || '').toUpperCase();

    let matchedSponsors = activeSponsors.filter((sp) => {
        let matchGender = false;
        let matchUmur = false;

        if (!sp.target_gender || sp.target_gender === 'ALL') {
            matchGender = true;
        } else {
            matchGender = heatGender.includes(String(sp.target_gender).toUpperCase());
        }

        if (!sp.target_umur || sp.target_umur === 'ALL') {
            matchUmur = true;
        } else if (sp.target_umur === 'KIDS') {
            const kidsKeywords = ['PEMULA', 'TAHUN', 'THN', 'SD', 'TK', 'GRUP', 'GROUP', 'KIDS', 'UMUR', 'YOUTH'];
            matchUmur = kidsKeywords.some((kw) => heatKU.includes(kw));
        } else if (sp.target_umur === 'ADULT') {
            const adultKeywords = ['OPEN', 'SENIOR', 'DEWASA', 'MAHASISWA', 'MASTER', 'BEBAS'];
            matchUmur = adultKeywords.some((kw) => heatKU.includes(kw));
        }

        return matchGender && matchUmur;
    });

    if (matchedSponsors.length === 0) {
        matchedSponsors = activeSponsors.filter(
            (sp) => (!sp.target_gender || sp.target_gender === 'ALL') && (!sp.target_umur || sp.target_umur === 'ALL')
        );
    }
    if (matchedSponsors.length === 0) matchedSponsors = activeSponsors;

    const nonBronze = matchedSponsors.filter((s) => s._tier !== 'bronze');
    const poolBase = nonBronze.length > 0 ? nonBronze : matchedSponsors;
    const weightedPool = [];
    poolBase.forEach((s) => {
        const w = s._tier === 'main' ? 3 : (s._tier === 'platinum' ? 2 : 1);
        for (let i = 0; i < w; i++) weightedPool.push(s);
    });

    const evNum = parseInt(ev.eventNumber, 10) || 1;
    const spIndex = Math.abs(evNum - 1) % weightedPool.length;
    const sp = weightedPool[spIndex];

    const logo = sp.logo_url || '/images/logo.png';
    const tagline = sp.tagline || sp.description || '';
    const hasValidLink = isValidHttpUrl(sp.link_url);
    const title = hasValidLink ? `${sp.sponsor_name} - Kunjungi Website` : sp.sponsor_name;

    const inner = `
        <div class="flex-1 min-w-0 text-left">
            <p class="text-xs md:text-sm font-extrabold text-slate-800 group-hover:text-blue-800 leading-snug break-words transition-colors">
                ${escapeHtml(sp.sponsor_name)}
            </p>
            ${tagline ? `<p class="text-[11px] font-medium text-slate-600 leading-relaxed break-words mt-1">${escapeHtml(tagline)}</p>` : ''}
            ${hasValidLink ? '<span class="inline-flex items-center gap-0.5 text-[9px] font-bold text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded-full mt-1.5">Kunjungi ↗</span>' : ''}
        </div>
        <div class="relative bg-white p-1.5 rounded-lg border border-blue-200/80 shadow-sm flex items-center justify-center shrink-0 mt-0.5"
             style="aspect-ratio: 16/9; width: 74px;">
            <img src="${escapeHtml(logo)}"
                 alt="${escapeHtml(sp.sponsor_name)}"
                 class="w-full h-full object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[8px] font-bold text-slate-500 text-center leading-tight uppercase">${escapeHtml(sp.sponsor_name)}</span>
        </div>`;

    if (hasValidLink) {
        return `<a href="${escapeHtml(sp.link_url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(title)}"
                   class="w-full cursor-pointer flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 hover:from-blue-50/70 hover:to-blue-50/40 transition-colors border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">${inner}</a>`;
    }
    return `<div title="${escapeHtml(title)}"
                 class="w-full flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">${inner}</div>`;
}

function populateResultEventDropdown(populatedEvents) {
    const sel = el('resultSelectEvent');
    if (!sel) return;

    sel.innerHTML =
        '<option value="ALL">-- Semua Nomor Lomba --</option>' +
        populatedEvents
            .map(
                (ev) => `<option value="${escapeHtml(ev.eventNumber)}">Event #${escapeHtml(ev.eventNumber)}: ${escapeHtml(ev.nomor)} - ${escapeHtml(ev.gender)} - ${escapeHtml(ev.ku)}</option>`
            )
            .join('');

    const exists = resultSelectedEventNumber === 'ALL' || populatedEvents.some((e) => String(e.eventNumber) === String(resultSelectedEventNumber));
    if (!exists) resultSelectedEventNumber = 'ALL';
    sel.value = resultSelectedEventNumber;
    updateResultPrintFilterLabel();
}

function updateResultPrintFilterLabel() {
    const sel = el('resultSelectEvent');
    const lbl = el('resultPrintFilterLabel');
    if (!lbl || !sel) return;
    const opt = sel.options[sel.selectedIndex];
    const txt = opt ? opt.textContent.replace(/^--\s*|\s*--$/g, '') : 'Semua Nomor Lomba';
    lbl.textContent = 'Filter: ' + txt;
}

function renderResultHeats(builtEvents, activeSponsors) {
    const container = el('resultContainer');
    const populated = builtEvents.filter((ev) => ev.heats.length > 0);
    const filtered =
        resultSelectedEventNumber === 'ALL'
            ? populated
            : populated.filter((ev) => String(ev.eventNumber) === String(resultSelectedEventNumber));

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="text-center py-10 bg-white rounded-2xl border border-slate-200">
                <div class="text-3xl mb-2">🏊‍♂️</div>
                <h3 class="text-sm font-bold text-slate-600">Belum ada data Seri/Heat untuk nomor lomba ini.</h3>
            </div>`;
        return;
    }

    container.innerHTML = filtered
        .map((ev) => {
            const sponsorHeader = buildHeatSponsorHeaderHtml(ev, activeSponsors);

            const heatsHtml = ev.heats
                .map((h) => {
                    const activeLanes = h.lanes.filter((l) => l.swimmer);
                    let lanesHtml = `
                        <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                            <div class="w-8 text-center">LN</div>
                            <div class="flex-1 pl-2">ATLET &amp; KLUB</div>
                            <div class="w-20 text-right pr-1">WAKTU</div>
                        </div>`;

                    if (activeLanes.length === 0) {
                        lanesHtml += '<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>';
                    } else {
                        lanesHtml += activeLanes
                            .map(({ lane, swimmer }) => {
                                const shadow = shadowResultsMap.get(`${ev.eventNumber}|${lane}|${swimmer.nama}`);
                                const timeDisplay = shadow ? shadow.timeStr : 'NT';
                                const timeColorClass = timeDisplay !== 'NT' && timeDisplay !== 'DQ'
                                    ? 'text-emerald-600'
                                    : (timeDisplay === 'DQ' ? 'text-red-500' : 'text-slate-400');

                                return `
                                    <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                                        <div class="w-8 flex justify-center shrink-0">
                                            <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${lane}</div>
                                        </div>
                                        <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                                            <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${escapeHtml(swimmer.nama)}</p>
                                            <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${escapeHtml(swimmer.klub || 'Individu')}</p>
                                        </div>
                                        <div class="w-20 shrink-0 text-right pr-1">
                                            <span class="font-mono text-xs font-black tracking-wider ${timeColorClass}">${escapeHtml(timeDisplay)}</span>
                                        </div>
                                    </div>`;
                            })
                            .join('');
                    }

                    return `
                        <div class="result-heat-card bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                            <div class="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 z-10"></div>
                            ${sponsorHeader}
                            <div class="pl-2 mb-2.5 flex items-center justify-between">
                                <span class="text-[11px] font-black text-slate-800 uppercase tracking-wider">SERI / HEAT ${h.heatNumber}</span>
                                <span class="text-[10px] font-bold text-slate-400 uppercase">Dari ${h.totalHeats} Seri</span>
                            </div>
                            <div class="bg-slate-50/50 rounded-lg p-2 border border-slate-100">
                                ${lanesHtml}
                            </div>
                        </div>`;
                })
                .join('');

            return `
                <section class="space-y-3">
                    <div class="bg-slate-900 text-white px-4 py-3.5 rounded-xl shadow-md flex items-center justify-between gap-3">
                        <div class="min-w-0">
                            <span class="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">EVENT #${escapeHtml(ev.eventNumber)}</span>
                            <h3 class="text-sm md:text-base font-black uppercase leading-snug">${escapeHtml(ev.nomor)} - ${escapeHtml(ev.gender)}</h3>
                            <p class="text-[11px] font-bold text-slate-300 uppercase mt-0.5">${escapeHtml(ev.ku)}</p>
                        </div>
                        <span class="text-[10px] font-black bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-700 shrink-0">
                            ${ev.heats.length} Seri
                        </span>
                    </div>
                    <div class="space-y-3">${heatsHtml}</div>
                </section>`;
        })
        .join('');
}

function renderResultSimulation(builtEvents, activeSponsors) {
    el('resultHeaderEventName').textContent = selectedEvent.event_name || 'EVENT';

    const stickyBar = el('resultStickySponsorBar');
    const stickyContent = el('resultStickySponsorContent');
    if (activeSponsors.length > 0) {
        stickyContent.innerHTML = buildStickySponsorBarHtml(activeSponsors);
        stickyBar.classList.remove('hidden');
    } else {
        stickyContent.innerHTML = '';
        stickyBar.classList.add('hidden');
    }

    const populated = builtEvents.filter((ev) => ev.heats.length > 0);
    populateResultEventDropdown(populated);
    renderResultHeats(builtEvents, activeSponsors);
}

// ==================== SWITCH MAIN TAB ====================
function switchMainSimTab(tabName) {
    activeViewTab = tabName;
    document.querySelectorAll('.sim-view-tab').forEach((b) => {
        const active = b.getAttribute('data-sim-tab') === activeViewTab;
        b.className = active
            ? 'sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-black bg-white text-slate-900 shadow-xs cursor-pointer'
            : 'sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-600 cursor-pointer';
    });
    el('simPanelBook').classList.toggle('hidden', activeViewTab !== 'book');
    el('simPanelHandbook').classList.toggle('hidden', activeViewTab !== 'handbook');
    el('simPanelMedal').classList.toggle('hidden', activeViewTab !== 'medal');
    el('simPanelResult').classList.toggle('hidden', activeViewTab !== 'result');
    el('simPanelVenue')?.classList.toggle('hidden', activeViewTab !== 'venue');

    const printBtnLbl = el('lblFloatingPrintTab');
    if (printBtnLbl) {
        const labels = {
            book: 'Cetak Buku Acara',
            handbook: 'Cetak Handbook',
            medal: 'Cetak Medal Tally',
            result: 'Cetak Live Result',
            venue: 'Cetak Venue Placement'
        };
        printBtnLbl.textContent = labels[activeViewTab] || 'Cetak Tab';
    }
}

const PRINT_TAB_TITLES = {
    book: 'Buku_Acara',
    handbook: 'Handbook_Klub',
    medal: 'Medal_Tally',
    result: 'Live_Result',
    venue: 'Venue_Placement'
};

function sanitizeFilenamePart(str) {
    return String(str || 'Event')
        .replace(/[^a-zA-Z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 50) || 'Event';
}

function applyPrintOrientation() {
    const orient = el('selPrintOrientation')?.value === 'landscape' ? 'landscape' : 'portrait';
    document.body.setAttribute('data-print-orient', orient);
    let styleEl = el('dynamicPrintPageStyle');
    if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = 'dynamicPrintPageStyle';
        document.head.appendChild(styleEl);
    }
    styleEl.textContent = `@page { size: A4 ${orient}; margin: 8mm; }`;
    return orient;
}

let printRestoreTimer = null;
function printSimulationTab(targetTab) {
    const tab = PRINT_TAB_TITLES[targetTab] ? targetTab : activeViewTab;
    if (!selectedEvent) {
        alert('Pilih event target simulasi terlebih dahulu sebelum mencetak.');
        return;
    }
    if (printRestoreTimer) {
        clearTimeout(printRestoreTimer);
        printRestoreTimer = null;
    }

    const prevTab = activeViewTab;
    const prevTitle = document.title;
    applyPrintOrientation();

    if (tab === 'result') updateResultPrintFilterLabel();
    switchMainSimTab(tab);
    document.body.setAttribute('data-printing-tab', tab);

    const evSlug = sanitizeFilenamePart(selectedEvent.event_name);
    const extraSlug = tab === 'handbook' && selectedHandbookClubKey
        ? '_' + sanitizeFilenamePart(selectedHandbookClubKey)
        : (tab === 'medal' ? '_' + medalActiveSubTab : '');
    document.title = `${PRINT_TAB_TITLES[tab]}${extraSlug}_${evSlug}`;

    let restored = false;
    const restoreAfterPrint = () => {
        if (restored) return;
        restored = true;
        if (printRestoreTimer) {
            clearTimeout(printRestoreTimer);
            printRestoreTimer = null;
        }
        document.body.removeAttribute('data-printing-tab');
        document.title = prevTitle;
        if (prevTab && prevTab !== activeViewTab) {
            switchMainSimTab(prevTab);
        }
        window.removeEventListener('afterprint', restoreAfterPrint);
    };
    window.addEventListener('afterprint', restoreAfterPrint);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            setTimeout(() => {
                try {
                    window.print();
                } finally {
                    printRestoreTimer = setTimeout(restoreAfterPrint, 60000);
                }
            }, 120);
        });
    });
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

    // Save & Share Preview
    el('btnSaveSimulation').onclick = handleSaveSimulation;
    el('btnRefreshSavedSims').onclick = loadSavedSimulations;
    el('btnCopyPreviewUrl').onclick = () => {
        const url = el('inpGeneratedPreviewUrl').value;
        if (url) copyTextSafe(url, 'Link preview disalin!');
    };
    el('btnCopyPreviewWa').onclick = () => {
        if (!lastSavedPreview?.url) return;
        const clientPart = lastSavedPreview.client_name ? ` ${lastSavedPreview.client_name}` : '';
        const msg = `Halo tim${clientPart}, berikut link preview penempatan brand di platform F1Swimming (${lastSavedPreview.title}):\n${lastSavedPreview.url}`;
        copyTextSafe(msg, 'Pesan WhatsApp + link preview disalin!');
    };

    // Handbook controls
    el('simHandbookClubSelect').onchange = (e) => {
        selectedHandbookClubKey = e.target.value;
        renderHandbookSimulation(getScopedRegistrations(), cachedBuiltEvents, cachedActiveSponsors);
    };
    el('simHandbookHideSponsor').onchange = () => {
        renderHandbookSimulation(getScopedRegistrations(), cachedBuiltEvents, cachedActiveSponsors);
    };

    // Medal Tally controls
    el('medalTabKontingen').onclick = () => switchMedalTab('kontingen');
    el('medalTabIndividu').onclick = () => switchMedalTab('individu');
    el('medalTabRincian').onclick = () => switchMedalTab('rincian');
    el('medalSearchInput').oninput = () => renderMedalViews();
    const toggleMedalSort = () => {
        if (medalIdleSortMode === 'participants') {
            medalIdleSortMode = 'random';
            medalRandomSeedMap.clear();
            medalKontingenList.forEach((k) => medalRandomSeedMap.set(k.key, Math.random()));
            medalIndividuList.forEach((i) => medalRandomSeedMap.set(i.key, Math.random()));
        } else {
            medalIdleSortMode = 'participants';
        }
        renderMedalViews();
    };
    el('medalBtnSortToolbar').onclick = toggleMedalSort;
    el('medalBtnToggleIdleSort').onclick = toggleMedalSort;
    el('medalNavToResult').onclick = () => switchMainSimTab('result');

    // Live Result controls
    el('resultSelectEvent').onchange = (e) => {
        resultSelectedEventNumber = e.target.value || 'ALL';
        renderResultHeats(cachedBuiltEvents, cachedActiveSponsors);
    };
    el('resultNavToMedal').onclick = () => switchMainSimTab('medal');

    // Custom Brand form
    el('btnToggleCustomBrandForm').onclick = () => {
        el('customBrandFormBox').classList.toggle('hidden');
    };
    el('btnAddCustomBrand').onclick = () => {
        const name = el('inpCustomBrandName').value.trim();
        const tagline = el('inpCustomBrandTagline').value.trim();
        const tier = normalizeTier(el('inpCustomBrandTier')?.value || 'silver');
        const logo = el('inpCustomBrandLogo').value.trim();
        const link = el('inpCustomBrandLink').value.trim();
        if (!name) return alert('Isi nama brand terlebih dahulu.');

        const id = 'SIM-' + Date.now().toString(36).toUpperCase();
        customSponsors.unshift({
            id,
            sponsor_name: name,
            tagline: tagline || 'Official Event Partner',
            _tier: tier,
            logo_url: logo || `https://placehold.co/320x120/0f172a/fbbf24?text=${encodeURIComponent(name)}`,
            link_url: isValidHttpUrl(link) ? link : '#',
            target_gender: 'ALL',
            target_umur: 'ALL'
        });
        activeSponsorIds.add(id);
        simulatedSponsorTiers[id] = tier;

        el('inpCustomBrandName').value = '';
        el('inpCustomBrandTagline').value = '';
        el('inpCustomBrandLogo').value = '';
        el('inpCustomBrandLink').value = '';
        el('customBrandFormBox').classList.add('hidden');

        renderSponsorChecklist();
        renderAllSimulationViews();
    };

    document.querySelectorAll('.sim-view-tab').forEach((btn) => {
        btn.onclick = () => switchMainSimTab(btn.getAttribute('data-sim-tab'));
    });

    el('btnGenerateShadowMedals').onclick = () => {
        const built = buildSimulatedEventsAndHeats();
        shadowResultsMap.clear();
        shadowMedals = [];

        built.forEach((ev) => {
            const rankedSwimmers = [];
            ev.heats.forEach((h) => {
                h.lanes.forEach(({ lane, swimmer }) => {
                    if (!swimmer) return;
                    const ms = Math.floor(26000 + Math.random() * 24000);
                    const sec = Math.floor(ms / 1000);
                    const centi = Math.floor((ms % 1000) / 10)
                        .toString()
                        .padStart(2, '0');
                    const timeStr = `00:${String(sec).padStart(2, '0')}.${centi}`;
                    shadowResultsMap.set(`${ev.eventNumber}|${lane}|${swimmer.nama}`, { ms, timeStr });
                    rankedSwimmers.push({ swimmer, ms, timeStr });
                });
            });

            rankedSwimmers.sort((a, b) => a.ms - b.ms);
            rankedSwimmers.slice(0, 3).forEach((entry, idx) => {
                shadowMedals.push({
                    peringkat: idx + 1,
                    nama_peserta: entry.swimmer.nama,
                    klub_asal: entry.swimmer.klub,
                    nomor_lomba: ev.nomor,
                    kelompok_umur: ev.ku,
                    gender: ev.gender,
                    catatan_waktu: entry.timeStr
                });
            });
        });

        shadowModeEnabled = true;
        el('btnResetShadowMedals').classList.remove('hidden');
        if (el('chkShareIncludeShadow')) el('chkShareIncludeShadow').checked = true;
        renderAllSimulationViews();
    };

    el('btnResetShadowMedals').onclick = () => {
        shadowModeEnabled = false;
        shadowResultsMap.clear();
        shadowMedals = [];
        el('btnResetShadowMedals').classList.add('hidden');
        if (el('chkShareIncludeShadow')) el('chkShareIncludeShadow').checked = false;
        renderAllSimulationViews();
    };
    // Tombol Cetak Per Tab & Orientasi
    if (el('selPrintOrientation')) {
        el('selPrintOrientation').onchange = applyPrintOrientation;
    }
    applyPrintOrientation();
    document.querySelectorAll('[data-print-tab]').forEach((btn) => {
        btn.onclick = () => printSimulationTab(btn.getAttribute('data-print-tab'));
    });
    if (el('btnFloatingPrintActiveTab')) {
        el('btnFloatingPrintActiveTab').onclick = () => printSimulationTab(activeViewTab);
    }
    if (el('resultSelectEvent')) {
        el('resultSelectEvent').addEventListener('change', updateResultPrintFilterLabel);
    }
    switchMainSimTab(activeViewTab);
}

initSimulation();

function buildBookCoverSpecialGroupsHtml(specialList) {
    const groups = [
        {
            tier: 'platinum',
            num: '2',
            label: '💎 Platinum',
            size: '44px',
            note: 'Cover + Strip Sesi + Footer Akhir',
            pillCls: 'book-pinpoint-platinum',
            cardCls: 'book-tier-group-platinum',
            noteCls: 'text-cyan-800',
            logoCls: 'sp-tier-platinum'
        },
        {
            tier: 'gold',
            num: '3',
            label: '🥇 Gold',
            size: '32px',
            note: 'Cover + Footer Akhir',
            pillCls: 'book-pinpoint-gold',
            cardCls: 'book-tier-group-gold',
            noteCls: 'text-amber-800',
            logoCls: 'sp-tier-gold'
        },
        {
            tier: 'silver',
            num: '4',
            label: '🥈 Silver',
            size: '24px',
            note: 'Cover + Footer Akhir',
            pillCls: 'book-pinpoint-silver',
            cardCls: 'book-tier-group-silver',
            noteCls: 'text-slate-600',
            logoCls: 'sp-tier-silver'
        }
    ];

    return groups
        .map((g) => {
            const items = specialList.filter((sp) => sp._tier === g.tier);
            if (items.length === 0) return '';
            const logosHtml = items.map((sp) => renderBookLogoItem(sp, g.logoCls)).join('');
            return `<div class="book-tier-group ${g.cardCls}">
                <span class="book-pinpoint-meta book-pinpoint-pill ${g.pillCls}"><span class="book-pinpoint-num">${g.num}</span> ${g.label}</span>
                <div class="book-tier-logos">${logosHtml}</div>
                <span class="book-pinpoint-meta book-tier-slot-note ${g.noteCls}">${g.size} &bull; ${g.note}</span>
            </div>`;
        })
        .join('');
}

function initBookPinPointToggle() {
    const mount = () => {
        const mainAnchor = el('bookCoverMainSponsor');
        if (!mainAnchor || el('bookPinPointToggleBar')) return;
        const coverSheet = mainAnchor.closest('.a4-sheet');
        if (!coverSheet || !coverSheet.parentNode) return;

        const bar = document.createElement('div');
        bar.id = 'bookPinPointToggleBar';
        bar.className = 'no-print book-pinpoint-toggle-bar';
        bar.innerHTML = `
            <label class="inline-flex items-center gap-2 cursor-pointer select-none">
                <input type="checkbox" id="chkShowBookPinPoints" class="w-4 h-4 accent-amber-600 cursor-pointer" checked>
                <span class="text-[11px] font-black text-slate-800">Tampilkan Pin Point Tier (1&ndash;5)</span>
            </label>
            <span class="text-[10px] font-bold text-slate-500">Matikan centang untuk tampilan / cetak Buku Acara resmi polos</span>
        `;
        coverSheet.parentNode.insertBefore(bar, coverSheet);

        const chk = bar.querySelector('#chkShowBookPinPoints');
        const sync = () => {
            document.body.classList.toggle('hide-book-pinpoints', !chk.checked);
        };
        chk.addEventListener('change', sync);
        sync();
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount);
    } else {
        mount();
    }
}
initBookPinPointToggle();

function buildSimBookClosingFooterChunk(sponsors) {
    if (!Array.isArray(sponsors) || sponsors.length === 0) return null;
    const rankMap = { main: 1, platinum: 2, gold: 3, silver: 4, bronze: 5 };
    const metaMap = {
        main: { size: 'max-height:36px;max-width:140px;', badge: '1 Main', cls: 'book-pinpoint-main' },
        platinum: { size: 'max-height:28px;max-width:108px;', badge: '2 Plat', cls: 'book-pinpoint-platinum' },
        gold: { size: 'max-height:23px;max-width:92px;', badge: '3 Gold', cls: 'book-pinpoint-gold' },
        silver: { size: 'max-height:19px;max-width:80px;', badge: '4 Silv', cls: 'book-pinpoint-silver' },
        bronze: { size: 'max-height:17px;max-width:72px;', badge: '5 Bronze', cls: 'book-pinpoint-bronze' }
    };
    const sorted = [...sponsors].sort(
        (a, b) => (rankMap[a._tier] || 4) - (rankMap[b._tier] || 4)
    );
    const mains = sorted.filter((s) => s._tier === 'main');
    const others = sorted.filter((s) => s._tier !== 'main');

    const renderItem = (sp) => {
        const meta = metaMap[sp._tier] || metaMap.silver;
        const src = escapeHtml(sp.logo_url);
        const name = escapeHtml(sp.sponsor_name || 'Sponsor');
        return '<div class="flex flex-col items-center gap-0.5">' +
            '<img src="' + src + '" alt="' + name + '" style="' + meta.size + 'width:auto;height:auto;object-fit:contain;" onerror="this.style.display=\'none\'">' +
            '<span class="book-pinpoint-meta book-pinpoint-mini ' + meta.cls + '">' + meta.badge + '</span>' +
            '</div>';
    };

    const heading = mains.length > 0 || others.some((s) => s._tier !== 'bronze')
        ? 'Official Event Sponsors &amp; Partners'
        : 'Supporting Partners';

    const mainRowHtml = mains.length > 0
        ? '<div class="flex items-center justify-center gap-4 flex-wrap' + (others.length > 0 ? ' pb-2 border-b border-slate-200 w-full' : '') + '">' +
          mains.map(renderItem).join('') +
          '</div>'
        : '';

    const otherRowHtml = others.length > 0
        ? '<div class="flex items-center justify-center gap-3 flex-wrap">' +
          others.map(renderItem).join('') +
          '</div>'
        : '';

    const html = '<div class="avoid-break mt-6 pt-3 border-t-2 border-slate-300 flex flex-col items-center gap-2" style="break-inside:avoid;page-break-inside:avoid;">' +
        '<span class="text-[8px] font-black text-slate-500 uppercase tracking-widest">' + heading + '</span>' +
        mainRowHtml +
        otherRowHtml +
        '</div>';

    const mainRows = mains.length > 0 ? Math.ceil(mains.length / 3) : 0;
    const otherRows = others.length > 0 ? Math.ceil(others.length / 5) : 0;
    const mm = 18 + (mainRows * 16) + (otherRows * 13) + (mains.length > 0 && others.length > 0 ? 4 : 0);

    return { html, mm };
}


// ==================== VIEW 5: VENUE PLACEMENT ====================
function renderVenueSimulation(activeSponsors = cachedActiveSponsors) {
    const container = el('simPanelVenue');
    if (!container || !selectedEvent) return;
    const cfg = selectedEvent.config || {};
    const lokasi = [cfg.nama_kolam || '', [selectedEvent.kota, selectedEvent.provinsi].filter(Boolean).join(', ')]
        .filter(Boolean)
        .join(' - ') || 'Lokasi belum dikonfirmasi';
    const jadwal = formatDateId(selectedEvent.start_date || selectedEvent.event_date || selectedEvent.tanggal);

    renderVenuePlacementPanel({
        container,
        mode: 'admin',
        eventMeta: {
            event_name: selectedEvent.event_name || 'EVENT TANPA NAMA',
            lokasi,
            jadwal
        },
        sponsors: activeSponsors,
        venueConfig,
        supabaseClient,
        storageBucket: 'sponsor-ads',
        storagePrefix: 'venue-placement',
        onConfigChange: (nextCfg) => {
            venueConfig = normalizeVenueConfig(nextCfg);
        }
    });
}
