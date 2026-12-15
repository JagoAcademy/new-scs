import { supabaseClient } from './supabase.js';

let currentEventId = null;
let allHeats = [];
let currentSelectedEventNumber = 'ALL';
let activeSponsors = [];
let eventSponsorTiers = {};
let activeRegFilter = null;

let refreshInterval = 30;
let timeLeft = refreshInterval;
let timerId = null;

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function isSwimmerStillActive(atlet) {
    if (!atlet || !atlet.nama) return false;
    if (!activeRegFilter) return true;

    if (activeRegFilter.hasIds && atlet.id_pendaftaran) {
        return activeRegFilter.ids.has(String(atlet.id_pendaftaran));
    }
    if (atlet.f1_id && activeRegFilter.f1Ids.has(String(atlet.f1_id).trim().toLowerCase())) {
        return true;
    }
    const cleanName = String(atlet.nama).trim().toLowerCase();
    return activeRegFilter.names.has(cleanName);
}

async function fetchActiveRegistrationFilter(eventId) {
    let validRegs = [];

    try {
        const { data: regRows, error: regErr } = await supabaseClient
            .from('event_registrations')
            .select('id, f1_id, nama_peserta, klub_asal, status_pembayaran')
            .eq('event_id', eventId);

        if (!regErr && Array.isArray(regRows) && regRows.length > 0) {
            validRegs = regRows.filter(
                r => String(r.status_pembayaran || '').toLowerCase() === 'lunas'
            );
        }
    } catch (_) {}

    if (validRegs.length === 0) {
        try {
            const { data: rpcRows, error: rpcErr } = await supabaseClient
                .rpc('get_public_event_contingents', { p_event_id: String(eventId) });

            if (!rpcErr && Array.isArray(rpcRows) && rpcRows.length > 0) {
                validRegs = rpcRows.filter(
                    r => String(r.status_pembayaran || '').toLowerCase() === 'lunas'
                );
            }
        } catch (_) {}
    }

    if (validRegs.length === 0) return null;

    const ids = new Set();
    const f1Ids = new Set();
    const names = new Set();
    const clubById = new Map();
    const clubByF1 = new Map();
    const clubByName = new Map();

    validRegs.forEach(r => {
        if (r.id) {
            const sid = String(r.id);
            ids.add(sid);
            clubById.set(sid, r.klub_asal || '');
        }
        if (r.f1_id) {
            const sf1 = String(r.f1_id).trim().toLowerCase();
            f1Ids.add(sf1);
            clubByF1.set(sf1, r.klub_asal || '');
        }
        if (r.nama_peserta) {
            const snm = String(r.nama_peserta).trim().toLowerCase();
            names.add(snm);
            clubByName.set(snm, r.klub_asal || '');
        }
    });

    return {
        hasIds: ids.size > 0,
        ids,
        f1Ids,
        names,
        clubById,
        clubByF1,
        clubByName
    };
}

async function trackImpressions(sponsorIdsArray) {
    if (!sponsorIdsArray || sponsorIdsArray.length === 0 || !currentEventId) return;

    const deviceKey = `f1_visited_event_${currentEventId}`;
    const isNewDevice = !localStorage.getItem(deviceKey);

    if (isNewDevice) {
        localStorage.setItem(deviceKey, 'true');
    }

    try {
        const promises = sponsorIdsArray.map(spId =>
            supabaseClient.rpc('increment_impression', {
                p_sponsor_id: spId,
                p_event_id: parseInt(currentEventId),
                p_is_new_device: isNewDevice
            })
        );

        await Promise.all(promises);
    } catch (err) {
        console.error("Gagal mencatat impression:", err);
    }
}

window.trackSponsorClick = function(sponsorId, urlDestination) {
    if (!currentEventId || !sponsorId) return;

    try {
        supabaseClient.rpc('increment_click', {
            p_sponsor_id: sponsorId,
            p_event_id: parseInt(currentEventId)
        }).then(({ error }) => {
            if (error) console.error("Gagal mencatat klik:", error);
        });

        if (urlDestination && urlDestination !== '#') {
            window.open(urlDestination, '_blank', 'noopener,noreferrer');
        }
    } catch (err) {
        console.error("Error tracker klik:", err);
    }
};

function syncStickySponsorOffset() {
    const header = document.getElementById('mainHeader');
    const stickyBar = document.getElementById('stickySponsorBar');
    if (header && stickyBar) {
        stickyBar.style.top = `${header.offsetHeight}px`;
    }
}

async function resolveEventIdFromContext() {
    const urlParams = new URLSearchParams(window.location.search);
    const paramId = urlParams.get('id') || urlParams.get('event_id');
    if (paramId) return paramId;

    const host = window.location.hostname.toLowerCase();
    if (host.endsWith('.f1swimming.com')) {
        const sub = host.replace('.f1swimming.com', '');
        if (sub && sub !== 'www') {
            const { data } = await supabaseClient
                .from('events')
                .select('id')
                .eq('subdomain', sub)
                .maybeSingle();
            if (data?.id) return data.id;
        }
    }
    return null;
}

function setupHeaderNavigation(eventId) {
    const medalLink = document.getElementById('navLinkMedal');
    const lbLink = document.getElementById('navLinkLeaderboard');
    const homeLink = document.getElementById('navLinkEventHome');
    const shareBtn = document.getElementById('btnShareResult');

    if (medalLink) medalLink.href = `/event-medal.html?id=${encodeURIComponent(eventId)}`;
    if (lbLink) lbLink.href = `/event-leaderboard.html?id=${encodeURIComponent(eventId)}`;

    if (homeLink) {
        const host = window.location.hostname.toLowerCase();
        const isEventSubdomain = host.endsWith('.f1swimming.com') && host !== 'www.f1swimming.com';
        homeLink.href = isEventSubdomain ? '/' : `/event-detail.html?id=${encodeURIComponent(eventId)}`;
    }

    if (shareBtn) {
        shareBtn.addEventListener('click', async () => {
            const shareUrl = window.location.href;
            const title = `Live Result - ${document.getElementById('headerEventName')?.innerText || 'F1Swimming'}`;
            if (navigator.share) {
                try {
                    await navigator.share({
                        title,
                        text: 'Pantau hasil lomba renang secara real-time di sini:',
                        url: shareUrl
                    });
                    return;
                } catch (_) {}
            }
            await navigator.clipboard.writeText(shareUrl);
            alert('✅ Link Live Result berhasil disalin!');
        });
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    currentEventId = await resolveEventIdFromContext();

    if (!currentEventId) return alert("Halaman tidak valid. ID Event tidak ditemukan!");

    setupHeaderNavigation(currentEventId);
    syncStickySponsorOffset();
    window.addEventListener('resize', syncStickySponsorOffset);

    await Promise.all([
        fetchEventName(),
        fetchSponsors(),
        fetchHeatsData(true)
    ]);

    syncStickySponsorOffset();
    startAutoRefresh();
});

async function fetchEventName() {
    try {
        const { data } = await supabaseClient
            .from('events')
            .select('event_name, config')
            .eq('id', currentEventId)
            .single();

        if (data) {
            document.getElementById('headerEventName').innerText = data.event_name;
            document.title = `Live Result: ${data.event_name} | F1Swimming`;
            eventSponsorTiers = data?.config?.sponsor_tiers || {};
            syncStickySponsorOffset();
        }
    } catch (err) {
        console.error(err);
    }
}

async function fetchSponsors() {
    const cacheKey = `f1_event_sponsors_${currentEventId}`;

    try {
        const cachedRaw = sessionStorage.getItem(cacheKey);
        if (cachedRaw) {
            const cachedSponsors = JSON.parse(cachedRaw);
            if (Array.isArray(cachedSponsors) && cachedSponsors.length > 0) {
                activeSponsors = cachedSponsors;
                renderStickySponsorBar();
                if (allHeats.length > 0) {
                    renderResults(currentSelectedEventNumber || 'ALL');
                }
            }
        }
    } catch (_) {}

    try {
        const { data: linkData, error: linkErr } = await supabaseClient
            .from('event_sponsors')
            .select('*')
            .eq('event_id', currentEventId)
            .single();

        if (linkErr || !linkData || !linkData.sponsor_ids || linkData.sponsor_ids.length === 0) return;

        const { data: sponsors, error: spErr } = await supabaseClient
            .from('master_sponsors')
            .select('*')
            .in('id', linkData.sponsor_ids);

        if (spErr || !sponsors || sponsors.length === 0) return;

        const tierRank = { main: 1, platinum: 2, gold: 3, silver: 4, bronze: 5 };
        const mergedTiers = { ...eventSponsorTiers, ...(linkData?.sponsor_tiers || {}) };
        eventSponsorTiers = mergedTiers;
        const orderMap = new Map(linkData.sponsor_ids.map((id, idx) => [String(id), idx]));
        sponsors.forEach(sp => {
            sp._tier = String(mergedTiers[String(sp.id)] || 'silver').toLowerCase();
        });
        sponsors.sort((a, b) => {
            const ra = tierRank[a._tier] ?? 4;
            const rb = tierRank[b._tier] ?? 4;
            if (ra !== rb) return ra - rb;
            return (orderMap.get(String(a.id)) ?? 999) - (orderMap.get(String(b.id)) ?? 999);
        });

        activeSponsors = sponsors;
        try {
            sessionStorage.setItem(cacheKey, JSON.stringify(sponsors));
        } catch (_) {}

        trackImpressions(sponsors.map(sp => sp.id));
        renderStickySponsorBar();

        if (allHeats.length > 0) {
            renderResults(currentSelectedEventNumber || 'ALL');
        }
    } catch (err) {
        console.error("Gagal menarik data sponsor:", err);
    }
}

function renderStickySponsorBar() {
    const stickyBar = document.getElementById('stickySponsorBar');
    const stickyContent = document.getElementById('stickySponsorContent');
    if (!stickyBar || !stickyContent || activeSponsors.length === 0) return;

    const mains = activeSponsors.filter(sp => sp._tier === 'main');
    const others = activeSponsors.filter(sp => sp._tier !== 'main');

    const buildStaticMainItem = (sp) => {
        const logo = sp.logo_url || '/images/logo.png';
        const link = sp.link_url || '#';
        const hasValidLink = link && link !== '#';
        const title = hasValidLink ? `${sp.sponsor_name} (Main Sponsor) - Kunjungi Website` : `${sp.sponsor_name} (Main Sponsor)`;
        return `
            <a href="${escapeHtml(link)}"
               ${hasValidLink ? 'target="_blank" rel="noopener noreferrer"' : ''}
               onclick="event.preventDefault(); trackSponsorClick(${sp.id}, '${escapeHtml(link)}')"
               title="${escapeHtml(title)}"
               class="sponsor-item bg-white px-2.5 py-1 rounded-lg border-2 border-amber-400 shadow-2xs flex items-center justify-center shrink-0">
                <img src="${escapeHtml(logo)}"
                     alt="${escapeHtml(sp.sponsor_name)}"
                     class="h-7 sm:h-8 w-auto max-w-[84px] sm:max-w-[104px] object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[10px] font-black text-amber-900 uppercase\\'>${escapeHtml(sp.sponsor_name)}</span>';">
            </a>
        `;
    };

    const buildRunningItem = (sp) => {
        const logo = sp.logo_url || '/images/logo.png';
        const link = sp.link_url || '#';
        const hasValidLink = link && link !== '#';
        const title = hasValidLink ? `${sp.sponsor_name} - Kunjungi Website` : sp.sponsor_name;
        const borderCls = sp._tier === 'platinum'
            ? 'border-cyan-400'
            : (sp._tier === 'gold' ? 'border-yellow-300' : 'border-slate-200/90');
        const imgSizeCls = sp._tier === 'platinum'
            ? 'h-7 w-auto max-w-[92px]'
            : (sp._tier === 'gold' ? 'h-6 w-auto max-w-[82px]' : 'h-6 w-auto max-w-[74px]');

        return `
            <a href="${escapeHtml(link)}"
               ${hasValidLink ? 'target="_blank" rel="noopener noreferrer"' : ''}
               onclick="event.preventDefault(); trackSponsorClick(${sp.id}, '${escapeHtml(link)}')"
               title="${escapeHtml(title)}"
               class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${borderCls} flex items-center gap-1.5 justify-center shrink-0">
                ${sp._tier === 'platinum' ? '<span class="text-[7px] font-black bg-cyan-100 text-cyan-800 px-1 py-0.5 rounded uppercase">PLATINUM</span>' : ''}
                <img src="${escapeHtml(logo)}"
                     alt="${escapeHtml(sp.sponsor_name)}"
                     class="${imgSizeCls} object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[10px] font-black text-slate-600 uppercase\\'>${escapeHtml(sp.sponsor_name)}</span>';">
            </a>
        `;
    };

    let mainSectionHtml = '';
    if (mains.length > 0) {
        const fullWidthCls = others.length === 0 ? 'w-full justify-center px-4' : 'shrink-0 px-2.5 sm:px-3.5 border-r border-amber-300/90 shadow-[4px_0_12px_-4px_rgba(0,0,0,0.08)]';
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

    stickyContent.innerHTML = mainSectionHtml + runningSectionHtml;
    stickyBar.classList.remove('hidden');
    syncStickySponsorOffset();
}

function buildHeatSponsorHeaderHtml(heat) {
    if (!activeSponsors || activeSponsors.length === 0) return '';

    const heatGender = String(heat.gender || '').toUpperCase();
    const heatKU = String(heat.kelompok_umur || '').toUpperCase();

    let matchedSponsors = activeSponsors.filter(sp => {
        let matchGender = false;
        let matchUmur = false;

        if (!sp.target_gender || sp.target_gender === 'ALL') {
            matchGender = true;
        } else {
            matchGender = heatGender.includes(sp.target_gender.toUpperCase());
        }

        if (!sp.target_umur || sp.target_umur === 'ALL') {
            matchUmur = true;
        } else if (sp.target_umur === 'KIDS') {
            const kidsKeywords = ['PEMULA', 'TAHUN', 'THN', 'SD', 'TK', 'GRUP', 'GROUP', 'KIDS', 'UMUR', 'YOUTH'];
            matchUmur = kidsKeywords.some(kw => heatKU.includes(kw));
        } else if (sp.target_umur === 'ADULT') {
            const adultKeywords = ['OPEN', 'SENIOR', 'DEWASA', 'MAHASISWA', 'MASTER', 'BEBAS'];
            matchUmur = adultKeywords.some(kw => heatKU.includes(kw));
        }

        return matchGender && matchUmur;
    });

    if (matchedSponsors.length === 0) {
        matchedSponsors = activeSponsors.filter(
            sp => (!sp.target_gender || sp.target_gender === 'ALL') && (!sp.target_umur || sp.target_umur === 'ALL')
        );
    }

    if (matchedSponsors.length === 0) {
        matchedSponsors = activeSponsors;
    }

    const nonBronze = matchedSponsors.filter(s => s._tier !== 'bronze');
    const poolBase = nonBronze.length > 0 ? nonBronze : matchedSponsors;
    const weightedPool = [];
    poolBase.forEach(s => {
        const w = s._tier === 'main' ? 3 : (s._tier === 'platinum' ? 2 : 1);
        for (let i = 0; i < w; i++) weightedPool.push(s);
    });

    const evNum = parseInt(heat.event_number) || 1;
    const spIndex = Math.abs(evNum - 1) % weightedPool.length;
    const sp = weightedPool[spIndex];

    const logo = sp.logo_url || '/images/logo.png';
    const link = sp.link_url || '#';
    const tagline = sp.tagline || sp.description || '';
    const hasValidLink = link && link !== '#';
    const title = hasValidLink ? `${sp.sponsor_name} - Kunjungi Website` : sp.sponsor_name;

    return `
        <a href="${escapeHtml(link)}"
           ${hasValidLink ? 'target="_blank" rel="noopener noreferrer"' : ''}
           onclick="event.preventDefault(); trackSponsorClick(${sp.id}, '${escapeHtml(link)}')"
           title="${escapeHtml(title)}"
           aria-label="${escapeHtml(title)}"
           class="w-full outline-none focus:outline-none cursor-pointer flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 hover:from-blue-50/70 hover:to-blue-50/40 transition-colors border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">
            <div class="flex-1 min-w-0 text-left">
                <p class="text-xs md:text-sm font-extrabold text-slate-800 group-hover:text-blue-800 leading-snug break-words transition-colors">
                    ${escapeHtml(sp.sponsor_name)}
                </p>
                ${tagline ? `<p class="text-[11px] font-medium text-slate-600 leading-relaxed break-words mt-1">${escapeHtml(tagline)}</p>` : ''}
                ${hasValidLink ? '<span class="inline-flex items-center gap-0.5 text-[9px] font-bold text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded-full mt-1.5">Kunjungi ↗</span>' : ''}
            </div>
            <div class="sponsor-cta-box relative bg-white p-1.5 rounded-lg border border-blue-200/80 shadow-sm flex items-center justify-center shrink-0 mt-0.5"
                 style="aspect-ratio: 16/9; width: 74px;">
                <img src="${escapeHtml(logo)}"
                     alt="${escapeHtml(sp.sponsor_name)}"
                     class="w-full h-full object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[8px] font-bold text-slate-500 text-center leading-tight uppercase\\'>${escapeHtml(sp.sponsor_name)}</span>';">
            </div>
        </a>
    `;
}

async function fetchHeatsData(isFirstLoad = false) {
    const icon = document.getElementById('iconRefresh');
    if (icon) icon.classList.add('spin-anim');

    try {
        const regFilterPromise = fetchActiveRegistrationFilter(currentEventId);

        const { data: heatsData, error: heatsErr } = await supabaseClient
            .from('event_heats')
            .select('id, event_id, event_number, heat_number, total_heats, nomor_lomba, gender, kelompok_umur, lanes_data')
            .eq('event_id', currentEventId)
            .order('event_number', { ascending: true })
            .order('heat_number', { ascending: true });

        if (heatsErr) throw heatsErr;
        allHeats = heatsData || [];

        if (isFirstLoad) {
            populateEventDropdown();
        }
        renderResults(currentSelectedEventNumber || 'ALL');

        regFilterPromise.then(regFilter => {
            if (regFilter) {
                activeRegFilter = regFilter;
                renderResults(currentSelectedEventNumber || 'ALL');
            }
        });
    } catch (err) {
        console.error("Gagal memuat data Live Result:", err);
    } finally {
        if (icon) setTimeout(() => icon.classList.remove('spin-anim'), 400);
    }
}

function populateEventDropdown() {
    const selectEvent = document.getElementById('selectEvent');
    if (!selectEvent) return;

    selectEvent.innerHTML = '<option value="ALL">-- Semua Nomor Lomba --</option>';

    const uniqueEvents = [...new Map(allHeats.map(item => [item.event_number, item])).values()];
    uniqueEvents.forEach(ev => {
        const label = `Event #${ev.event_number}: ${ev.nomor_lomba} - ${ev.gender} - ${ev.kelompok_umur}`;
        selectEvent.innerHTML += `<option value="${ev.event_number}">${escapeHtml(label)}</option>`;
    });

    selectEvent.value = currentSelectedEventNumber || 'ALL';

    selectEvent.onchange = (e) => {
        currentSelectedEventNumber = e.target.value || 'ALL';
        renderResults(currentSelectedEventNumber);
    };
}

function renderResults(eventNumber) {
    const container = document.getElementById('resultContainer');
    if (!container) return;

    let heatsToShow = [];
    if (!eventNumber || eventNumber === 'ALL') {
        heatsToShow = allHeats;
    } else {
        heatsToShow = allHeats.filter(h => String(h.event_number) === String(eventNumber));
    }

    if (heatsToShow.length === 0) {
        container.innerHTML = `
            <div class="text-center py-10 bg-white rounded-2xl border border-slate-200">
                <div class="text-3xl mb-2">🏊‍♂️</div>
                <h3 class="text-sm font-bold text-slate-600">Belum ada data Seri/Heat untuk nomor lomba ini.</h3>
            </div>`;
        return;
    }

    const groupedMap = new Map();
    heatsToShow.forEach(heat => {
        const groupKey = `${heat.event_number}__${heat.nomor_lomba}__${heat.gender}__${heat.kelompok_umur}`;
        if (!groupedMap.has(groupKey)) {
            groupedMap.set(groupKey, {
                event_number: heat.event_number,
                nomor_lomba: heat.nomor_lomba,
                gender: heat.gender,
                kelompok_umur: heat.kelompok_umur,
                heats: []
            });
        }
        groupedMap.get(groupKey).heats.push(heat);
    });

    const groups = Array.from(groupedMap.values());
    let htmlContent = '';

    groups.forEach(group => {
        let heatsHtml = '';

        group.heats.forEach(heat => {
            let lanesHtml = `
                <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                    <div class="w-8 text-center">LN</div>
                    <div class="flex-1 pl-2">ATLET & KLUB</div>
                    <div class="w-20 text-right pr-1">WAKTU</div>
                </div>
            `;

            const rawLanes = Array.isArray(heat.lanes_data) ? heat.lanes_data : [];
            const activeLanes = rawLanes.filter(isSwimmerStillActive);

            activeLanes.forEach(atlet => {
                let timeDisplay = atlet.waktu_tempuh || 'NT';
                let timeColorClass = "text-slate-400";

                if (timeDisplay !== 'NT' && timeDisplay !== 'DQ') {
                    timeColorClass = "text-emerald-600";
                } else if (timeDisplay === 'DQ') {
                    timeColorClass = "text-red-500";
                }

                let latestKlub = atlet.klub || 'Individu';
                if (activeRegFilter) {
                    if (atlet.id_pendaftaran && activeRegFilter.clubById.has(String(atlet.id_pendaftaran))) {
                        latestKlub = activeRegFilter.clubById.get(String(atlet.id_pendaftaran)) || latestKlub;
                    } else if (atlet.f1_id && activeRegFilter.clubByF1.has(String(atlet.f1_id).trim().toLowerCase())) {
                        latestKlub = activeRegFilter.clubByF1.get(String(atlet.f1_id).trim().toLowerCase()) || latestKlub;
                    } else {
                        const nmKey = String(atlet.nama).trim().toLowerCase();
                        if (activeRegFilter.clubByName.has(nmKey)) {
                            latestKlub = activeRegFilter.clubByName.get(nmKey) || latestKlub;
                        }
                    }
                }

                lanesHtml += `
                <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                    <div class="w-8 flex justify-center shrink-0">
                        <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${atlet.lane}</div>
                    </div>
                    <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                        <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${escapeHtml(atlet.nama)}</p>
                        <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${escapeHtml(latestKlub)}</p>
                    </div>
                    <div class="w-20 shrink-0 text-right pr-1">
                        <span class="font-mono text-xs font-black tracking-wider ${timeColorClass}">
                            ${escapeHtml(timeDisplay)}
                        </span>
                    </div>
                </div>`;
            });

            if (activeLanes.length === 0) {
                lanesHtml += `<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>`;
            }

            const heatSponsorHeader = buildHeatSponsorHeaderHtml(heat);

            heatsHtml += `
            <div class="heat-card-perf bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                <div class="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 z-10"></div>
                ${heatSponsorHeader}
                <div class="pl-2 mb-2.5 flex items-center justify-between">
                    <span class="text-[11px] font-black text-slate-800 uppercase tracking-wider">SERI / HEAT ${heat.heat_number}</span>
                    <span class="text-[10px] font-bold text-slate-400 uppercase">Dari ${heat.total_heats} Seri</span>
                </div>
                <div class="bg-slate-50/50 rounded-lg p-2 border border-slate-100">
                    ${lanesHtml}
                </div>
            </div>`;
        });

        htmlContent += `
        <section class="space-y-3">
            <div class="bg-slate-900 text-white px-4 py-3.5 rounded-xl shadow-md flex items-center justify-between gap-3">
                <div>
                    <span class="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">EVENT #${group.event_number}</span>
                    <h2 class="text-sm md:text-base font-black uppercase leading-snug">${escapeHtml(group.nomor_lomba)} - ${escapeHtml(group.gender)}</h2>
                    <p class="text-[11px] font-bold text-slate-300 uppercase mt-0.5">${escapeHtml(group.kelompok_umur)}</p>
                </div>
                <span class="text-[10px] font-black bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-700 shrink-0">
                    ${group.heats.length} Seri
                </span>
            </div>

            <div class="space-y-3">
                ${heatsHtml}
            </div>
        </section>
        `;
    });

    container.innerHTML = htmlContent;
}

function startAutoRefresh() {
    const textEl = document.getElementById('countdownText');
    const barEl = document.getElementById('refreshProgressBar');

    timerId = setInterval(() => {
        timeLeft--;
        if (textEl) textEl.innerText = `${timeLeft}s`;

        const percent = (timeLeft / refreshInterval) * 100;
        if (barEl) barEl.style.width = `${percent}%`;

        if (timeLeft <= 0) {
            triggerManualRefresh();
        }
    }, 1000);
}

document.getElementById('btnRefresh')?.addEventListener('click', () => {
    triggerManualRefresh();
});

function triggerManualRefresh() {
    fetchHeatsData(false);

    timeLeft = refreshInterval;
    const textEl = document.getElementById('countdownText');
    const barEl = document.getElementById('refreshProgressBar');
    if (textEl) textEl.innerText = `${timeLeft}s`;
    if (barEl) barEl.style.width = `100%`;
}
