import { supabaseClient } from '../src/supabase.js';

const CACHE_PREFIX = 'f1s_startlist_offline_v2_';
let loadedPrintSponsors = [];
let currentPrintEventTitle = 'EVENT TANPA NAMA';
const ASSET_CACHE_NAME = 'f1s-startlist-assets-v1';

document.addEventListener('DOMContentLoaded', async () => {
    setupActionButtons();

    const urlParams = new URLSearchParams(window.location.search);
    const currentEventId = urlParams.get('id');

    if (!currentEventId) {
        alert("ID Event tidak ditemukan!");
        return;
    }

    try {
        if (!navigator.onLine) {
            throw new Error('OFFLINE_MODE');
        }

        // 1. Tarik Data Event Lengkap (Online)
        const { data: eventData, error: eventError } = await supabaseClient
            .from('events')
            .select('*')
            .eq('id', currentEventId)
            .single();

        if (eventError) throw eventError;

        // 2. Tarik Data Sponsor (5 Tier)
        const sponsors = await fetchSponsorsData(currentEventId, eventData?.config?.sponsor_tiers || {});

        // 3. Tarik Data Formasi (event_heats)
        const { data: heats, error: heatsError } = await supabaseClient
            .from('event_heats')
            .select('*')
            .eq('event_id', currentEventId)
            .order('event_number', { ascending: true })
            .order('heat_number', { ascending: true });

        if (heatsError) throw heatsError;

        // Render langsung ke layar
        renderEventHeader(eventData);
        renderSponsorsDOM(sponsors);
        renderHeatsDOM(heats);

        // Simpan data + logo Base64 ke localStorage & aset halaman ke CacheStorage
        await Promise.all([
            cacheStartlistForOffline(currentEventId, eventData, sponsors, heats),
            cachePageAssetsForOffline()
        ]);

        updateStatusBadge('online');

    } catch (err) {
        console.warn("Beralih ke mode offline cache:", err?.message || err);

        const cached = loadOfflineCache(currentEventId);
        if (cached && cached.eventData) {
            renderEventHeader(cached.eventData);
            const cachedTiers = cached.eventData?.config?.sponsor_tiers || {};
            const enrichedCached = (cached.sponsors || []).map(sp => ({
                ...sp,
                _tier: String(sp._tier || cachedTiers[String(sp.id)] || 'silver').toLowerCase()
            }));
            renderSponsorsDOM(enrichedCached);
            renderHeatsDOM(cached.heats || []);
            updateStatusBadge('offline', cached.savedAt);
        } else {
            const container = document.getElementById('heatContainer');
            if (container) {
                container.innerHTML = `
                <div class="text-center p-10 border-2 border-dashed border-amber-300 rounded-2xl bg-amber-50">
                    <h3 class="text-amber-700 font-black text-lg">📡 Mode Offline — Data Belum Tersimpan</h3>
                    <p class="text-slate-600 text-sm mt-2">Halaman ini belum pernah dibuka saat online di perangkat ini. Nyalakan internet sebentar lalu refresh halaman agar data tersimpan otomatis untuk mode offline.</p>
                </div>`;
            }
            updateStatusBadge('offline-empty');
        }
    }
});

function setupActionButtons() {
    const btnPrint = document.getElementById('btnPrintStartlist');
    const btnBack = document.getElementById('btnBackStartlist');

    if (btnBack) {
        btnBack.addEventListener('click', () => {
            if (window.history.length > 1) {
                window.history.back();
            } else {
                window.close();
                setTimeout(() => {
                    window.location.href = '/';
                }, 200);
            }
        });
    }

    if (btnPrint) {
        btnPrint.addEventListener('click', async () => {
            const originalHtml = btnPrint.innerHTML;
            btnPrint.disabled = true;
            btnPrint.innerHTML = '⏳ MENYIAPKAN PDF...';

            try {
                if (document.fonts && document.fonts.ready) {
                    await document.fonts.ready;
                }
                const images = Array.from(document.querySelectorAll('#printWrapper img'));
                await Promise.all(
                    images.map(img => img.complete ? Promise.resolve() : new Promise(res => {
                        img.onload = res;
                        img.onerror = res;
                    }))
                );
            } catch (e) {
                // Abaikan error font/img check agar print tetap lanjut
            }

            setTimeout(() => {
                btnPrint.innerHTML = originalHtml;
                btnPrint.disabled = false;
                window.print();
            }, 150);
        });
    }

    window.addEventListener('online', () => updateStatusBadge('online'));
    window.addEventListener('offline', () => updateStatusBadge('offline'));
}

function updateStatusBadge(state, savedAt = null) {
    const badge = document.getElementById('offlineStatusBadge');
    if (!badge) return;

    badge.classList.remove(
        'hidden',
        'bg-emerald-50', 'text-emerald-700', 'border-emerald-200',
        'bg-amber-50', 'text-amber-700', 'border-amber-200',
        'bg-red-50', 'text-red-700', 'border-red-200'
    );

    if (state === 'online') {
        badge.classList.add('bg-emerald-50', 'text-emerald-700', 'border-emerald-200');
        badge.innerText = '🟢 Siap Offline';
    } else if (state === 'offline') {
        const timeText = savedAt ? ` (${new Date(savedAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })})` : '';
        badge.classList.add('bg-amber-50', 'text-amber-700', 'border-amber-200');
        badge.innerText = `🟠 Mode Offline • Cache Lokal${timeText}`;
    } else {
        badge.classList.add('bg-red-50', 'text-red-700', 'border-red-200');
        badge.innerText = '🔴 Offline • Belum Ada Cache';
    }
}

function renderEventHeader(eventData) {
    if (!eventData) return;

    const evName = eventData.event_name || 'EVENT TANPA NAMA';
    currentPrintEventTitle = evName;
    document.getElementById('coverTitle').innerText = evName;
    const cTitle = document.getElementById('contentTitle');
    if (cTitle) cTitle.innerText = evName;
    const rTitle = document.getElementById('repeatTitle');
    if (rTitle) rTitle.innerText = evName;

    let formattedDate = 'Jadwal belum dikonfirmasi';
    const rawDate = eventData.start_date || eventData.event_date || eventData.tanggal;
    if (rawDate) {
        try {
            const dateObj = new Date(rawDate);
            if (!isNaN(dateObj.getTime())) {
                formattedDate = dateObj.toLocaleDateString('id-ID', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                });
            }
        } catch (e) {}
    }
    document.getElementById('coverDate').innerText = formattedDate;

    const config = eventData.config || {};
    const namaKota = eventData.kota || '';
    const namaProvinsi = eventData.provinsi || '';
    const namaKolam = config.nama_kolam || '';

    let teksLokasiLengkap = '';
    if (namaKolam) teksLokasiLengkap += `${namaKolam} - `;
    if (namaKota && namaProvinsi) {
        teksLokasiLengkap += `${namaKota}, ${namaProvinsi}`;
    } else if (namaKota || namaProvinsi) {
        teksLokasiLengkap += `${namaKota}${namaProvinsi}`;
    }

    document.getElementById('coverLocation').innerText = teksLokasiLengkap || 'Lokasi belum dikonfirmasi';
}

function getPrintTierRank(tier) {
    const map = { main: 1, platinum: 2, gold: 3, silver: 4, bronze: 5 };
    return map[String(tier || '').toLowerCase()] || 4;
}

async function fetchSponsorsData(eventId, configTiers = {}) {
    try {
        const { data: linkData } = await supabaseClient
            .from('event_sponsors')
            .select('*')
            .eq('event_id', eventId)
            .maybeSingle();

        if (!linkData || !linkData.sponsor_ids || linkData.sponsor_ids.length === 0) {
            return [];
        }

        const { data: sponsors } = await supabaseClient
            .from('master_sponsors')
            .select('*')
            .in('id', linkData.sponsor_ids);

        const mergedTiers = { ...(configTiers || {}), ...(linkData?.sponsor_tiers || {}) };
        return (sponsors || []).map(sp => ({
            ...sp,
            _tier: String(mergedTiers[String(sp.id)] || 'silver').toLowerCase()
        })).sort((a, b) => getPrintTierRank(a._tier) - getPrintTierRank(b._tier));
    } catch (err) {
        console.error("Gagal mengambil sponsor:", err);
        return [];
    }
}

function renderSponsorsDOM(sponsors) {
    const coverSponsorDiv = document.getElementById('coverSponsors');
    const mainSponsorDiv = document.getElementById('coverMainSponsor');
    const bronzeFooterDiv = document.getElementById('coverBronzeFooter');
    const contentHeaderDiv = document.getElementById('contentMainSponsorHeader');
    const repeatHeaderDiv = document.getElementById('repeatMainSponsorHeader');
    if (!coverSponsorDiv) return;

    if (!sponsors || sponsors.length === 0) {
        loadedPrintSponsors = [];
        coverSponsorDiv.innerHTML = `<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>`;
        if (mainSponsorDiv) mainSponsorDiv.classList.add('hidden');
        if (bronzeFooterDiv) bronzeFooterDiv.classList.add('hidden');
        if (contentHeaderDiv) contentHeaderDiv.classList.add('hidden');
        if (repeatHeaderDiv) repeatHeaderDiv.classList.add('hidden');
        return;
    }

    const enriched = sponsors.map(sp => ({
        ...sp,
        _tier: String(sp._tier || 'silver').toLowerCase()
    })).sort((a, b) => getPrintTierRank(a._tier) - getPrintTierRank(b._tier));

    loadedPrintSponsors = enriched;

    const mainList = enriched.filter(s => s._tier === 'main');
    const specialList = enriched.filter(s => ['platinum', 'gold', 'silver'].includes(s._tier));
    const bronzeList = enriched.filter(s => s._tier === 'bronze');
    const specialLabelEl = document.getElementById('coverSpecialSponsorLabel');

    const renderLogo = (sp, imgCls = '') => {
        const imgSrc = sp.offline_data_url || sp.logo_url;
        const safeName = String(sp.sponsor_name || 'SPONSOR').replace(/'/g, "\\'");
        return `
            <div class="flex items-center justify-center">
                <img src="${imgSrc}"
                     alt="${sp.sponsor_name}"
                     class="${imgCls} transition-transform hover:scale-105"
                     onerror="this.onerror=null; this.outerHTML='<div class=\\'bg-white border border-slate-200 px-2.5 py-1 rounded text-[10px] font-black text-slate-600 uppercase\\'>${safeName}</div>';">
            </div>`;
    };

    if (mainSponsorDiv) {
        if (mainList.length > 0) {
            mainSponsorDiv.classList.remove('hidden');
            mainSponsorDiv.innerHTML = `
                <div class="sponsor-main-banner">
                    <span class="block text-[8px] font-black text-amber-800 uppercase tracking-widest mb-1.5">
                        👑 PRESENTED BY • MAIN SPONSOR
                    </span>
                    <div class="flex items-center justify-center gap-6 flex-wrap">
                        ${mainList.map(sp => renderLogo(sp, '')).join('')}
                    </div>
                </div>
            `;
        } else {
            mainSponsorDiv.classList.add('hidden');
        }
    }

    const headerBadgesHtml = mainList.length > 0
        ? `<span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>` +
          mainList.map(sp => `<img src="${sp.offline_data_url || sp.logo_url}" alt="${sp.sponsor_name}" class="h-7 w-auto max-w-[90px] object-contain" onerror="this.style.display='none'">`).join('')
        : '';

    [contentHeaderDiv, repeatHeaderDiv].forEach(el => {
        if (!el) return;
        if (mainList.length > 0) {
            el.classList.remove('hidden');
            el.classList.add('flex');
            el.innerHTML = headerBadgesHtml;
        } else {
            el.classList.add('hidden');
        }
    });

    if (specialList.length > 0) {
        if (specialLabelEl) specialLabelEl.classList.remove('hidden');
        coverSponsorDiv.innerHTML = specialList.map(sp => {
            const cls = sp._tier === 'platinum' ? 'sp-tier-platinum' : (sp._tier === 'gold' ? 'sp-tier-gold' : 'sp-tier-silver');
            return renderLogo(sp, cls);
        }).join('');
    } else {
        if (specialLabelEl) specialLabelEl.classList.add('hidden');
        coverSponsorDiv.innerHTML = mainList.length === 0 && bronzeList.length === 0
            ? `<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>`
            : '';
    }

    if (bronzeFooterDiv) {
        if (bronzeList.length > 0) {
            bronzeFooterDiv.classList.remove('hidden');
            bronzeFooterDiv.classList.add('flex');
            bronzeFooterDiv.innerHTML = `
                <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Supporting Partners</p>
                <div class="sponsor-bronze-footer-logos flex items-center justify-center gap-4 flex-wrap">
                    ${bronzeList.map(sp => renderLogo(sp, '')).join('')}
                </div>
            `;
        } else {
            bronzeFooterDiv.classList.add('hidden');
        }
    }
}

function buildPrintContentHeaderHtml(eventTitle, mainSponsors, pageNum, totalPages) {
    const mainBadgeHtml = mainSponsors.length > 0
        ? `<div class="flex items-center gap-2 border-r border-slate-300 pr-3">
            <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
            ${mainSponsors.map(sp => `<img src="${sp.offline_data_url || sp.logo_url}" alt="${sp.sponsor_name}" class="h-8 w-auto max-w-[115px] object-contain" onerror="this.style.display='none'">`).join('')}
           </div>`
        : '';

    return `
        <div class="flex justify-between items-center gap-4 border-b-2 border-black pb-2.5 mb-4 px-1">
            <div class="text-left flex-1 min-w-0">
                <h1 class="text-base font-black uppercase text-black tracking-tight truncate">${eventTitle}</h1>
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

function renderHeatsDOM(heats) {
    const container = document.getElementById('heatContainer');
    const coverPageNumEl = document.getElementById('coverPageNumber');
    const mainSponsors = loadedPrintSponsors.filter(s => s._tier === 'main');

    if (!heats || heats.length === 0) {
        if (coverPageNumEl) coverPageNumEl.innerText = 'Halaman 1 dari 2';
        container.innerHTML = `
            <div class="a4-page content-page">
                ${buildPrintContentHeaderHtml(currentPrintEventTitle, mainSponsors, 2, 2)}
                <div class="text-center p-10 border-2 border-dashed border-red-300 rounded-2xl bg-red-50">
                    <h3 class="text-red-600 font-black text-lg">⚠️ Buku Acara Kosong!</h3>
                    <p class="text-slate-600 text-sm mt-2">Anda belum meng-generate Start List. Harap masuk ke menu "Pusat Cetak > Buku Acara" lalu klik Kunci Start List.</p>
                </div>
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
    heats.forEach(heat => {
        const sesi = heat.sesi || 'SESI UTAMA';
        if (!groupedBySesi[sesi]) groupedBySesi[sesi] = [];
        groupedBySesi[sesi].push(heat);
    });

    const topTierSesiSponsors = loadedPrintSponsors.filter(s => s._tier === 'main' || s._tier === 'platinum');
    const hasSesiSponsor = topTierSesiSponsors.length > 0;
    const sesiSponsorStrip = hasSesiSponsor
        ? `<div class="bg-amber-50/80 border border-amber-200 px-3 py-1.5 mb-3 rounded-b-md flex items-center justify-between gap-2">
            <span class="text-[8px] font-black text-amber-900 uppercase tracking-widest">👑 Session Presented By:</span>
            <div class="flex items-center gap-3 flex-wrap">
                ${topTierSesiSponsors.map(sp => `<img src="${sp.offline_data_url || sp.logo_url}" alt="${sp.sponsor_name}" class="${sp._tier === 'main' ? 'h-7' : 'h-4'} w-auto object-contain" onerror="this.style.display='none'">`).join('')}
            </div>
           </div>`
        : '';

    Object.keys(groupedBySesi).forEach(sesiName => {
        const sesiBannerHtml = `
            <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-sm ${hasSesiSponsor ? 'mb-0 rounded-t-md' : 'mb-3 rounded-md'} print:rounded-none print:border-y-2 print:border-black print:bg-transparent print:text-black">
                --- ${sesiName} ---
            </div>${sesiSponsorStrip}`;
        const sesiMm = hasSesiSponsor ? 23 : 12;
        const firstHeat = groupedBySesi[sesiName][0];
        const firstLanes = firstHeat && Array.isArray(firstHeat.lanes_data) ? firstHeat.lanes_data.length : 3;
        const firstBlockMm = 17 + (Math.max(firstLanes, 3) * 7.2);

        if (currentPageChunks.length > 0 && estUsedMm + sesiMm + firstBlockMm > MAX_MM_PER_PAGE) {
            currentPageChunks = [];
            pages.push(currentPageChunks);
            estUsedMm = 18;
        }
        currentPageChunks.push(sesiBannerHtml);
        estUsedMm += sesiMm;

        groupedBySesi[sesiName].forEach(heat => {
            let tbodyHtml = '';

            const lanesSorted = [...(heat.lanes_data || [])].sort((a, b) => a.lane - b.lane);
            const maxLanes = lanesSorted.length;

            for (let i = 0; i < maxLanes; i++) {
                const swimmer = lanesSorted[i];
                if (swimmer && swimmer.nama) {
                    const namaUpper = String(swimmer.nama).toUpperCase();
                    const klubText = swimmer.klub || 'Individu';
                    tbodyHtml += `
                    <tr class="border-b border-slate-200 text-xs text-slate-800">
                        <td class="py-1.5 px-2 text-center font-bold">${swimmer.lane}</td>
                        <td class="py-1.5 px-2 font-bold truncate max-w-0" title="${namaUpper}">${namaUpper}</td>
                        <td class="py-1.5 px-2 font-medium text-slate-600 truncate max-w-0 uppercase" title="${klubText}">${klubText}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${swimmer.seed_time || 'NT'}</td>
                    </tr>`;
                } else {
                    tbodyHtml += `
                    <tr class="border-b border-slate-200 text-xs text-slate-300">
                        <td class="py-1.5 px-2 text-center">${swimmer ? swimmer.lane : (i + 1)}</td>
                        <td class="py-1.5 px-2 italic truncate max-w-0">--- Kosong ---</td>
                        <td class="py-1.5 px-2 truncate max-w-0"></td>
                        <td class="py-1.5 px-2"></td>
                    </tr>`;
                }
            }

            const laneCount = Math.max(maxLanes, 3);
            const blockMm = 17 + (laneCount * 7.2);
            const heatBlockHtml = `
            <div class="avoid-break mb-4">
                <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                    <h3 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${heat.event_number}: ${heat.nomor_lomba} - ${heat.gender} - ${heat.kelompok_umur}</h3>
                    <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${heat.heat_number} of ${heat.total_heats}</span>
                </div>
                <table class="w-full text-left border-collapse table-fixed">
                    <thead>
                        <tr class="text-[9px] text-slate-400 uppercase tracking-widest border-b border-slate-200 bg-slate-50/50 print:bg-transparent">
                            <th class="py-1.5 px-2 w-10 text-center font-bold">LINT</th>
                            <th class="py-1.5 px-2 w-1/2 font-bold">NAMA ATLET</th>
                            <th class="py-1.5 px-2 w-1/3 font-bold">KLUB / SEKOLAH</th>
                            <th class="py-1.5 px-2 text-center font-bold">SEED TIME</th>
                        </tr>
                    </thead>
                    <tbody>${tbodyHtml}</tbody>
                </table>
            </div>`;

            pushChunk(heatBlockHtml, blockMm);
        });
    });

    const closingFooter = buildBookClosingFooterChunk(loadedPrintSponsors, true);
    if (closingFooter) {
        pushChunk(closingFooter.html, closingFooter.mm);
    }

    const totalPages = 1 + pages.length;
    if (coverPageNumEl) {
        coverPageNumEl.innerText = `Halaman 1 dari ${totalPages}`;
    }

    container.innerHTML = pages.map((chunks, idx) => {
        const pageNum = idx + 2;
        return `
            <div class="a4-page content-page">
                ${buildPrintContentHeaderHtml(currentPrintEventTitle, mainSponsors, pageNum, totalPages)}
                <div>${chunks.join('')}</div>
            </div>
        `;
    }).join('');
}

async function cachePageAssetsForOffline() {
    if (!('caches' in window)) return;
    try {
        const cache = await caches.open(ASSET_CACHE_NAME);
        const urlsToCache = new Set([
            window.location.pathname,
            window.location.href
        ]);

        document.querySelectorAll('link[rel="stylesheet"], script[src]').forEach(el => {
            const url = el.href || el.src;
            if (url && url.startsWith(window.location.origin)) {
                urlsToCache.add(url);
            }
        });

        await Promise.all(
            Array.from(urlsToCache).map(url => cache.add(url).catch(() => {}))
        );
    } catch (e) {
        console.warn("CacheStorage asset gagal:", e);
    }
}

async function cacheStartlistForOffline(eventId, eventData, sponsors, heats) {
    try {
        const sponsorsWithBase64 = await Promise.all(
            (sponsors || []).map(async (sp) => {
                const dataUrl = await imageUrlToBase64(sp.logo_url);
                return { ...sp, offline_data_url: dataUrl };
            })
        );

        const payload = {
            savedAt: Date.now(),
            eventData,
            sponsors: sponsorsWithBase64,
            heats
        };

        localStorage.setItem(`${CACHE_PREFIX}${eventId}`, JSON.stringify(payload));
    } catch (e) {
        try {
            const fallbackPayload = {
                savedAt: Date.now(),
                eventData,
                sponsors,
                heats
            };
            localStorage.setItem(`${CACHE_PREFIX}${eventId}`, JSON.stringify(fallbackPayload));
        } catch (err2) {
            console.warn("Gagal menyimpan cache offline:", err2);
        }
    }
}

function loadOfflineCache(eventId) {
    try {
        const raw = localStorage.getItem(`${CACHE_PREFIX}${eventId}`);
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

async function imageUrlToBase64(url) {
    if (!url || url.startsWith('data:')) return url;
    try {
        const response = await fetch(url, { mode: 'cors' });
        const blob = await response.blob();
        return await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result || url);
            reader.onerror = () => resolve(url);
            reader.readAsDataURL(blob);
        });
    } catch (e) {
        return url;
    }
}

function escapeFooterAttr(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function buildBookClosingFooterChunk(sponsors, useOfflineSrc) {
    if (!Array.isArray(sponsors) || sponsors.length === 0) return null;
    const rankMap = { main: 1, platinum: 2, gold: 3, silver: 4, bronze: 5 };
    const sizeMap = {
        main: 'max-height:36px;max-width:140px;',
        platinum: 'max-height:28px;max-width:108px;',
        gold: 'max-height:23px;max-width:92px;',
        silver: 'max-height:19px;max-width:80px;',
        bronze: 'max-height:17px;max-width:72px;'
    };
    const sorted = [...sponsors].sort(
        (a, b) => (rankMap[a._tier] || 4) - (rankMap[b._tier] || 4)
    );
    const mains = sorted.filter((s) => s._tier === 'main');
    const others = sorted.filter((s) => s._tier !== 'main');

    const renderImg = (sp, tierKey) => {
        const src = escapeFooterAttr(useOfflineSrc ? (sp.offline_data_url || sp.logo_url) : sp.logo_url);
        const name = escapeFooterAttr(sp.sponsor_name || 'Sponsor');
        const sizeStyle = sizeMap[tierKey] || sizeMap.silver;
        return '<img src="' + src + '" alt="' + name + '" style="' + sizeStyle + 'width:auto;height:auto;object-fit:contain;" onerror="this.style.display=\'none\'">';
    };

    const heading = mains.length > 0 || others.some((s) => s._tier !== 'bronze')
        ? 'Official Event Sponsors &amp; Partners'
        : 'Supporting Partners';

    const mainRowHtml = mains.length > 0
        ? '<div class="flex items-center justify-center gap-4 flex-wrap' + (others.length > 0 ? ' pb-2 border-b border-slate-200 w-full' : '') + '">' +
          mains.map((sp) => renderImg(sp, 'main')).join('') +
          '</div>'
        : '';

    const otherRowHtml = others.length > 0
        ? '<div class="flex items-center justify-center gap-3 flex-wrap">' +
          others.map((sp) => renderImg(sp, sp._tier)).join('') +
          '</div>'
        : '';

    const html = '<div class="avoid-break mt-6 pt-3 border-t-2 border-slate-300 flex flex-col items-center gap-2">' +
        '<span class="text-[8px] font-black text-slate-500 uppercase tracking-widest">' + heading + '</span>' +
        mainRowHtml +
        otherRowHtml +
        '</div>';

    const mainRows = mains.length > 0 ? Math.ceil(mains.length / 3) : 0;
    const otherRows = others.length > 0 ? Math.ceil(others.length / 5) : 0;
    const mm = 14 + (mainRows * 14) + (otherRows * 11) + (mains.length > 0 && others.length > 0 ? 4 : 0);

    return { html, mm };
}
