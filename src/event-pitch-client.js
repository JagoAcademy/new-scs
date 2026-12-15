/* __placementVisualGalleryInjected */

function __buildPlacementClientVisuals(slide, brandName) {
    const imgs = Array.isArray(slide?.images)
        ? slide.images.filter(Boolean)
        : (slide?.imageUrl ? [slide.imageUrl] : []);
    const caps = Array.isArray(slide?.imageCaptions) ? slide.imageCaptions : [];
    const layout = String(slide?.layout || '');
    const isPlacementEx = layout.startsWith('placement_') && layout !== 'placement_overview_12';
    if (imgs.length === 0 && !isPlacementEx) return '';
    if (imgs.length === 0 && isPlacementEx) {
        return `<div class="w-full max-w-3xl mx-auto mt-4 p-6 rounded-2xl border-2 border-dashed border-white/25 bg-white/5 text-center">
            <p class="text-sm font-black uppercase">Contoh Visual Placement (${brandName || 'Partner Brand'})</p>
            <p class="text-xs opacity-75 mt-1">Mockup visual untuk titik placement ini sedang disiapkan.</p>
        </div>`;
    }
    const cols = imgs.length === 1 ? 'grid-cols-1 max-w-3xl' : imgs.length === 2 ? 'grid-cols-1 sm:grid-cols-2 max-w-4xl' : 'grid-cols-1 sm:grid-cols-3 max-w-5xl';
    return `<div class="grid ${cols} gap-3 mx-auto mt-4 w-full">
        ${imgs.map((url, idx) => `
            <a href="${url}" target="_blank" title="Klik untuk perbesar gambar" class="block relative rounded-2xl overflow-hidden border border-white/20 bg-slate-950/60 shadow-2xl group">
                <img src="${url}" class="w-full max-h-[44vh] sm:max-h-[50vh] object-contain mx-auto">
                ${caps[idx] ? `<span class="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-slate-950/85 text-cyan-300 border border-cyan-400/40 text-[10px] font-black uppercase">${caps[idx]}</span>` : ''}
            </a>
        `).join('')}
    </div>`;
}

import { supabaseClient } from './supabase.js';

const DEFAULT_ADMIN_ADS_WA = '6285185223186';
const DEFAULT_EVENT_IG = 'https://instagram.com/f1swimming';

let deckSlides = [];
let currentSlide = 0;
let brandName = 'Partner Brand';
let brandLogoUrl = '';
let eventName = 'F1 Swimming Event';
let eventIgUrl = DEFAULT_EVENT_IG;
let eventIgHandle = '@f1swimming';
let adminAdsWaUrl = `https://wa.me/${DEFAULT_ADMIN_ADS_WA}`;

function esc(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function resolveSlug() {
    const params = new URLSearchParams(window.location.search);
    const qBrand = params.get('brand') || params.get('slug');
    if (qBrand) return qBrand.trim().toLowerCase();

    const pathParts = window.location.pathname.split('/').filter(Boolean);
    if (pathParts.length >= 2 && pathParts[0] === 'event-pitch') {
        return decodeURIComponent(pathParts[1]).trim().toLowerCase();
    }
    const last = pathParts[pathParts.length - 1] || '';
    if (last && !last.endsWith('.html') && last !== 'event-pitch' && last !== 'event-pitch-client') {
        return decodeURIComponent(last).trim().toLowerCase();
    }
    return '';
}

function normalizeInstagram(rawIg) {
    const val = String(rawIg || '').trim();
    if (!val) {
        return { url: DEFAULT_EVENT_IG, label: '@f1swimming' };
    }
    if (/^https?:\/\//i.test(val)) {
        const cleanPath = val.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/+$/, '');
        return {
            url: val,
            label: cleanPath ? `@${cleanPath.split('/')[0]}` : 'IG Event'
        };
    }
    const handle = val.replace(/^@+/, '').replace(/\/+$/, '');
    return {
        url: `https://instagram.com/${handle}`,
        label: `@${handle}`
    };
}

function normalizeWhatsappUrl(rawWa, bName, evName, tierLabel = '') {
    let digits = String(rawWa || '').replace(/\D/g, '');
    if (digits.startsWith('0')) {
        digits = '62' + digits.slice(1);
    }
    if (!digits) {
        digits = DEFAULT_ADMIN_ADS_WA;
    }
    const tierPart = tierLabel ? ` (Paket *${tierLabel}*)` : '';
    const text = `Halo Admin Ads F1Swimming, saya dari *${bName}* tertarik membahas kerja sama sponsorship${tierPart} untuk event *${evName}*.`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

document.addEventListener('DOMContentLoaded', async () => {
    const slug = resolveSlug();
    const deckEl = document.getElementById('deck');

    if (!slug) {
        deckEl.innerHTML = `
            <div class="text-center m-auto max-w-lg bg-slate-800/80 p-8 rounded-3xl border border-slate-700">
                <p class="text-4xl mb-3">🔍</p>
                <h1 class="text-xl md:text-2xl font-black text-white mb-2">Link Proposal Tidak Valid</h1>
                <p class="text-sm text-slate-400">Pastikan Anda membuka tautan resmi proposal sponsorship dari F1Swimming.</p>
            </div>
        `;
        return;
    }

    try {
        const { data: pitch, error } = await supabaseClient
            .from('sponsor_pitches')
            .select('*')
            .eq('pitch_slug', slug)
            .maybeSingle();

        if (error) throw error;
        if (!pitch) {
            deckEl.innerHTML = `
                <div class="text-center m-auto max-w-lg bg-slate-800/80 p-8 rounded-3xl border border-slate-700">
                    <p class="text-4xl mb-3">📭</p>
                    <h1 class="text-xl md:text-2xl font-black text-white mb-2">Proposal Tidak Ditemukan</h1>
                    <p class="text-sm text-slate-400">Deck kemitraan untuk <span class="text-emerald-400 font-mono">${esc(slug)}</span> belum tersedia atau telah diperbarui.</p>
                </div>
            `;
            return;
        }

        brandName = pitch.company_name || 'Partner Brand';
        brandLogoUrl = pitch.corporate_logo || '';

        let parsedMeta = {};
        if (typeof pitch.approach_message === 'string') {
            try {
                parsedMeta = JSON.parse(pitch.approach_message) || {};
            } catch (_) {}
        }

        if (!brandLogoUrl && parsedMeta.brandLogoUrl) {
            brandLogoUrl = parsedMeta.brandLogoUrl;
        }
        if (!brandLogoUrl && Array.isArray(pitch.brand_ids) && pitch.brand_ids.length > 0) {
            const { data: spList } = await supabaseClient
                .from('master_sponsors')
                .select('logo_url')
                .in('id', pitch.brand_ids);
            if (spList && spList[0]?.logo_url) {
                brandLogoUrl = spList[0].logo_url;
            }
        }

        if (Array.isArray(pitch.slides_data) && pitch.slides_data.length > 0) {
            deckSlides = pitch.slides_data;
        } else if (Array.isArray(parsedMeta.slides) && parsedMeta.slides.length > 0) {
            deckSlides = parsedMeta.slides;
        }

        if (deckSlides.length === 0) {
            deckSlides = [{
                layout: 'cover',
                theme: 'navy',
                badge: 'EXCLUSIVE SPONSORSHIP PROPOSAL',
                title: `F1 Swimming Championship x ${brandName}`,
                subtitle: 'Kolaborasi strategis menjangkau ribuan atlet muda, orang tua, dan komunitas renang aktif secara terukur.',
                items: []
            }];
        }

        eventName = parsedMeta.eventName || (deckSlides[0]?.title?.split(' x ')[0]) || 'F1 Swimming Event';

        const igInfo = normalizeInstagram(parsedMeta.eventIg);
        eventIgUrl = igInfo.url;
        eventIgHandle = igInfo.label;

        const rawCpWa = parsedMeta.eventCpWa || DEFAULT_ADMIN_ADS_WA;
        adminAdsWaUrl = normalizeWhatsappUrl(rawCpWa, brandName, eventName);

        // Update SEO Title & Top/Floating Chrome
        document.title = `Sponsorship Deck: ${eventName} × ${brandName} | F1Swimming`;
        document.getElementById('headerBrandName').innerText = brandName;
        document.getElementById('headerBrandBadge').classList.remove('hidden');

        if (brandLogoUrl) {
            const logoEl = document.getElementById('headerBrandLogo');
            logoEl.src = brandLogoUrl;
            logoEl.classList.remove('hidden');
        }

        const igBtn = document.getElementById('floatIgBtn');
        const igLabel = document.getElementById('floatIgLabel');
        if (igBtn) igBtn.href = eventIgUrl;
        if (igLabel) igLabel.innerText = eventIgHandle;

        const waBtn = document.getElementById('floatWaBtn');
        if (waBtn) waBtn.href = adminAdsWaUrl;

        renderAllSlides(rawCpWa);
        setupNavigation();
    } catch (err) {
        console.error(err);
        deckEl.innerHTML = `
            <div class="text-center m-auto max-w-lg bg-slate-800/80 p-8 rounded-3xl border border-red-800">
                <p class="text-3xl mb-2">⚠️</p>
                <p class="text-sm font-bold text-red-400">Gagal memuat slide: ${esc(err.message)}</p>
            </div>
        `;
    }
});

function getThemePalette(themeName) {
    const map = {
        navy: {
            bodyBg: '#0f172a',
            accentText: 'text-emerald-400',
            subAccentText: 'text-blue-400',
            pillClass: 'bg-blue-900/50 text-blue-300 border-blue-700/60',
            cardClass: 'bg-slate-800/90 border-slate-700 text-slate-100',
            featuredCardClass: 'bg-gradient-to-br from-blue-900 to-slate-800 border-2 border-blue-500 text-white',
            emeraldCardClass: 'bg-emerald-900/30 border-emerald-700/60 text-slate-100',
            subTextClass: 'text-slate-300',
            mutedTextClass: 'text-slate-400'
        },
        emerald: {
            bodyBg: '#022c22',
            accentText: 'text-emerald-300',
            subAccentText: 'text-teal-300',
            pillClass: 'bg-emerald-900/60 text-emerald-300 border-emerald-600/60',
            cardClass: 'bg-emerald-950/80 border-emerald-800 text-white',
            featuredCardClass: 'bg-gradient-to-br from-emerald-800 to-teal-950 border-2 border-emerald-400 text-white',
            emeraldCardClass: 'bg-teal-900/40 border-teal-600/60 text-white',
            subTextClass: 'text-emerald-100',
            mutedTextClass: 'text-emerald-300/80'
        },
        gold: {
            bodyBg: '#18120b',
            accentText: 'text-amber-400',
            subAccentText: 'text-yellow-300',
            pillClass: 'bg-amber-900/50 text-amber-300 border-amber-600/60',
            cardClass: 'bg-stone-900/90 border-amber-800/60 text-white',
            featuredCardClass: 'bg-gradient-to-br from-amber-900/80 to-stone-900 border-2 border-amber-400 text-white',
            emeraldCardClass: 'bg-amber-950/60 border-amber-700/60 text-amber-50',
            subTextClass: 'text-amber-100/90',
            mutedTextClass: 'text-amber-200/70'
        },
        burgundy: {
            bodyBg: '#2a0813',
            accentText: 'text-rose-300',
            subAccentText: 'text-pink-300',
            pillClass: 'bg-rose-950/80 text-rose-200 border-rose-600/50',
            cardClass: 'bg-rose-950/75 border-rose-800/70 text-white',
            featuredCardClass: 'bg-gradient-to-br from-rose-900 to-slate-900 border-2 border-rose-400 text-white',
            emeraldCardClass: 'bg-pink-950/60 border-pink-700/60 text-rose-50',
            subTextClass: 'text-rose-100',
            mutedTextClass: 'text-rose-200/75'
        },
        light: {
            bodyBg: '#f8fafc',
            accentText: 'text-blue-600',
            subAccentText: 'text-emerald-600',
            pillClass: 'bg-blue-100 text-blue-700 border-blue-300',
            cardClass: 'bg-white border-slate-200 text-slate-900 shadow-lg',
            featuredCardClass: 'bg-gradient-to-br from-blue-600 to-slate-900 border-2 border-blue-500 text-white shadow-xl',
            emeraldCardClass: 'bg-emerald-50 border-emerald-300 text-slate-900',
            subTextClass: 'text-slate-600',
            mutedTextClass: 'text-slate-500'
        },
        livin: {
            bodyBg: '#facc15',
            accentText: 'text-blue-950',
            subAccentText: 'text-blue-800',
            pillClass: 'bg-blue-950 text-yellow-300 border-blue-900',
            cardClass: 'bg-white/95 border-blue-950/20 text-slate-900 shadow-xl',
            featuredCardClass: 'bg-blue-950 border-2 border-blue-900 text-white shadow-2xl',
            emeraldCardClass: 'bg-blue-900 text-white border-blue-800',
            subTextClass: 'text-slate-800',
            mutedTextClass: 'text-slate-700'
        }
    };
    return map[themeName] || map.navy;
}

function renderAllSlides(rawCpWa) {
    const deckEl = document.getElementById('deck');
    document.getElementById('totalSlideNum').innerText = deckSlides.length;

    deckEl.innerHTML = deckSlides.map((slide, idx) => {
        const p = getThemePalette(slide.theme || 'navy');
        const items = Array.isArray(slide.items) ? slide.items : [];
        const layout = slide.layout || 'cover';

        const badgePill = slide.badge
            ? `<div class="mb-4"><span class="${p.pillClass} font-black px-4 py-1.5 rounded-full text-xs tracking-widest uppercase border inline-block">${esc(slide.badge)}</span></div>`
            : '';

        let innerHtml = '';

        if (layout === 'cover') {
            const partnerBox = brandLogoUrl
                ? `<div class="bg-white rounded-3xl p-5 md:p-6 shadow-2xl inline-flex flex-col items-center justify-center border-2 border-slate-200">
                        <img src="${esc(brandLogoUrl)}" alt="${esc(brandName)}" class="max-h-20 md:max-h-28 w-auto object-contain">
                        <span class="text-[10px] font-black uppercase tracking-widest text-slate-500 mt-2">OFFICIAL PARTNER CANDIDATE</span>
                   </div>`
                : `<div class="${p.cardClass} rounded-3xl px-8 py-5 border inline-block shadow-xl">
                        <p class="text-[10px] font-black uppercase tracking-widest ${p.mutedTextClass}">PREPARED EXCLUSIVELY FOR</p>
                        <p class="text-2xl md:text-3xl font-black ${p.accentText} mt-1">${esc(brandName)}</p>
                   </div>`;

            innerHtml = `
                <div class="slide flex-col text-center w-full max-w-5xl m-auto" data-theme="${esc(slide.theme || 'navy')}" id="slide-${idx + 1}">
                    ${badgePill}
                    <h1 class="text-3xl sm:text-5xl md:text-6xl font-black mb-4 tracking-tight uppercase drop-shadow-lg leading-tight">
                        ${esc(slide.title)}
                    </h1>
                    <h2 class="text-base sm:text-xl md:text-2xl font-bold ${p.subTextClass} mb-8 max-w-3xl mx-auto leading-relaxed">
                        ${esc(slide.subtitle)}
                    </h2>

                    <div class="mb-8 flex flex-col items-center gap-3">
                        ${slide.imageUrl ? `<img src="${esc(slide.imageUrl)}" class="w-full max-w-xl h-48 md:h-60 object-cover rounded-3xl shadow-2xl border border-slate-700 mb-2">` : partnerBox}
                        <p class="text-xs md:text-sm font-black tracking-widest uppercase ${p.accentText} mt-2">PT. Teknologi Prestasi Indonesia • <span class="underline">www.f1swimming.com</span></p>
                    </div>

                    ${__buildPlacementClientVisuals(slide, typeof deckData !== "undefined" ? deckData.brandName : "")}${items.length > 0 ? `
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-left max-w-4xl mx-auto w-full">
                            ${items.map((it, i) => `
                                <div class="${p.cardClass} p-6 rounded-3xl border shadow-xl">
                                    <p class="text-xs font-black uppercase tracking-widest ${i === 1 ? p.accentText : p.subAccentText} mb-1">${esc(it.tag)}</p>
                                    <h3 class="text-lg md:text-xl font-black mb-1.5">${esc(it.heading)}</h3>
                                    <p class="${p.mutedTextClass} text-xs md:text-sm leading-relaxed">${esc(it.desc)}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
        } else if (layout === 'problem_solution') {
            innerHtml = `
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${esc(slide.theme || 'navy')}" id="slide-${idx + 1}">
                    <div class="text-center mb-8 md:mb-10">
                        ${badgePill}
                        <h2 class="text-2xl md:text-5xl font-black mb-3 tracking-tight">${esc(slide.title)}</h2>
                        <p class="text-sm md:text-xl ${p.subTextClass} max-w-3xl mx-auto">${esc(slide.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-left">
                        ${items.map((it, i) => {
                            const isSol = i === 1;
                            const boxCls = isSol ? p.emeraldCardClass : p.cardClass;
                            const titleCls = isSol ? 'text-emerald-400' : 'text-red-400';
                            const icon = isSol ? '🏊‍♂️' : '📊';
                            return `
                                <div class="${boxCls} p-6 md:p-8 rounded-3xl border shadow-xl">
                                    <div class="text-3xl md:text-4xl mb-3">${icon}</div>
                                    <p class="text-xs font-black uppercase tracking-widest ${titleCls} mb-1">${esc(it.tag)}</p>
                                    <h3 class="text-xl md:text-2xl font-black mb-4">${esc(it.heading)}</h3>
                                    <p class="text-sm md:text-base ${p.subTextClass} leading-relaxed">${esc(it.desc)}</p>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        } else if (layout === 'audience_stats') {
            const cols = items.length === 1 ? 'md:grid-cols-1 max-w-xl mx-auto' : items.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3';
            innerHtml = `
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${esc(slide.theme || 'navy')}" id="slide-${idx + 1}">
                    <div class="text-center mb-8 md:mb-12">
                        ${badgePill}
                        <h2 class="text-2xl md:text-5xl font-black mb-3 tracking-tight">${esc(slide.title)}</h2>
                        <p class="text-sm md:text-xl ${p.subTextClass} max-w-3xl mx-auto">${esc(slide.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 ${cols} gap-6 md:gap-8 w-full">
                        ${items.map((it, i) => `
                            <div class="${i === 0 ? p.featuredCardClass : p.cardClass} p-6 md:p-8 rounded-3xl border shadow-xl flex flex-col justify-between">
                                <div>
                                    <p class="text-3xl md:text-5xl font-black ${i === 0 ? 'text-emerald-300' : p.accentText} mb-3 tracking-tight">${esc(it.tag)}</p>
                                    <h3 class="text-lg md:text-2xl font-black mb-2">${esc(it.heading)}</h3>
                                </div>
                                <p class="text-xs md:text-sm ${i === 0 ? 'text-blue-100' : p.subTextClass} leading-relaxed mt-3 pt-3 border-t border-current/15">${esc(it.desc)}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else if (layout === 'sponsorship_tiers') {
            innerHtml = `
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${esc(slide.theme || 'navy')}" id="slide-${idx + 1}">
                    <div class="text-center mb-8">
                        ${badgePill}
                        <h2 class="text-2xl md:text-5xl font-black mb-2 tracking-tight">${esc(slide.title)}</h2>
                        <p class="text-sm md:text-lg ${p.subTextClass} max-w-3xl mx-auto">${esc(slide.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 w-full">
                        ${items.map((it, i) => {
                            const isFeatured = i === 0 || i === 2;
                            const tierWaLink = normalizeWhatsappUrl(rawCpWa, brandName, eventName, it.tag);
                            return `
                                <div class="${i === 0 ? p.featuredCardClass : p.cardClass} p-6 rounded-3xl border shadow-xl flex flex-col justify-between relative overflow-hidden">
                                    ${isFeatured ? `<div class="absolute top-0 right-0 ${i === 0 ? 'bg-amber-400 text-slate-950' : 'bg-emerald-500 text-slate-950'} font-black px-3.5 py-1 text-[10px] rounded-bl-xl uppercase">${i === 0 ? 'DISKON 50%' : 'FREE BOOTH 3×3M'}</div>` : ''}
                                    <div>
                                        <p class="text-xs font-black uppercase tracking-widest ${i === 0 ? 'text-amber-300' : p.accentText} mb-1.5 mt-1">${esc(it.tag)}</p>
                                        <h3 class="text-lg md:text-xl font-black pb-3 mb-3 border-b border-current/15">${esc(it.heading)}</h3>
                                        <p class="text-xs md:text-sm ${i === 0 ? 'text-blue-50' : p.subTextClass} leading-relaxed">${esc(it.desc)}</p>
                                    </div>
                                    <a href="${tierWaLink}" target="_blank" rel="noopener noreferrer" class="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl ${i === 0 ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950' : 'bg-slate-700/80 hover:bg-emerald-600 text-white'} font-black text-xs uppercase tracking-wider transition">
                                        💬 Kunci Slot Ini
                                    </a>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        } else if (layout === 'ad_placement') {
            const brandMiniLogo = brandLogoUrl
                ? `<img src="${esc(brandLogoUrl)}" class="h-6 w-auto object-contain">`
                : `<span class="text-xs font-black text-amber-700 uppercase">${esc(brandName)}</span>`;

            innerHtml = `
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${esc(slide.theme || 'navy')}" id="slide-${idx + 1}">
                    <div class="text-center mb-6 md:mb-8">
                        ${badgePill}
                        <h2 class="text-2xl md:text-4xl font-black mb-2 tracking-tight">${esc(slide.title)}</h2>
                        <p class="text-xs md:text-base ${p.subTextClass} max-w-3xl mx-auto">${esc(slide.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start w-full">
                        <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            ${items.map(it => `
                                <div class="${p.cardClass} p-4 rounded-2xl border flex items-start gap-3">
                                    <span class="${p.accentText} font-black text-sm mt-0.5">✓</span>
                                    <div>
                                        <p class="text-[10px] font-black uppercase tracking-wider ${p.subAccentText}">${esc(it.tag)}</p>
                                        <h4 class="text-sm md:text-base font-black leading-snug">${esc(it.heading)}</h4>
                                        <p class="text-xs ${p.mutedTextClass} mt-1 leading-relaxed">${esc(it.desc)}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        <div class="lg:col-span-4 space-y-4">
                            <div class="bg-slate-950 border-2 border-slate-700 rounded-3xl p-4 shadow-2xl text-slate-100 space-y-3">
                                <div class="bg-red-600 text-white text-center py-1.5 rounded-xl font-black text-[10px] uppercase tracking-widest">
                                    📱 LIVE RESULT &amp; MEDAL STANDING
                                </div>
                                <div class="bg-white rounded-2xl p-3 flex items-center justify-between text-slate-900 shadow">
                                    <div>
                                        <p class="text-[10px] font-black uppercase text-emerald-700">OFFICIAL PARTNER BANNER</p>
                                        <p class="text-xs font-extrabold">Tayang di setiap refresh hasil lomba</p>
                                    </div>
                                    <div class="bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-200">${brandMiniLogo}</div>
                                </div>
                                <div class="bg-emerald-950/90 border border-emerald-500/40 rounded-2xl p-3.5 space-y-2">
                                    <p class="text-xs font-black text-emerald-400 uppercase tracking-wider">🏊‍♂️ VENUE &amp; BOOTH ACTIVATION</p>
                                    <div class="grid grid-cols-2 gap-2 text-[11px] font-bold text-slate-200">
                                        <span class="bg-white/10 px-2.5 py-1.5 rounded-xl">🏁 Jembatan Start</span>
                                        <span class="bg-white/10 px-2.5 py-1.5 rounded-xl">👕 Jersey Panitia</span>
                                        <span class="bg-white/10 px-2.5 py-1.5 rounded-xl">📸 Entrance 3D</span>
                                        <span class="bg-white/10 px-2.5 py-1.5 rounded-xl">🏆 UPP Podium</span>
                                        <span class="bg-white/10 px-2.5 py-1.5 rounded-xl">🚩 Umbul-Umbul</span>
                                        <span class="bg-amber-400 text-slate-950 font-black px-2.5 py-1.5 rounded-xl">⛺ Booth 3×3m</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else if (layout === 'image_showcase') {
            innerHtml = `
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${esc(slide.theme || 'navy')}" id="slide-${idx + 1}">
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
                        <div class="lg:col-span-5 space-y-4">
                            ${badgePill}
                            <h2 class="text-2xl md:text-4xl font-black leading-tight">${esc(slide.title)}</h2>
                            <p class="text-sm md:text-base ${p.subTextClass} leading-relaxed">${esc(slide.subtitle)}</p>
                            <div class="space-y-3 pt-2">
                                ${items.map(it => `
                                    <div class="${p.cardClass} p-4 rounded-2xl border">
                                        <p class="text-[10px] font-black uppercase tracking-widest ${p.accentText}">${esc(it.tag)}</p>
                                        <h4 class="text-sm md:text-base font-black mt-0.5">${esc(it.heading)}</h4>
                                        <p class="text-xs ${p.mutedTextClass} mt-1">${esc(it.desc)}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <div class="lg:col-span-7">
                            ${slide.imageUrl
                                ? `<img src="${esc(slide.imageUrl)}" class="w-full max-h-[420px] object-cover rounded-3xl shadow-2xl border border-slate-700">`
                                : `<div class="${p.cardClass} rounded-3xl border-2 border-dashed p-12 text-center">
                                        <span class="text-5xl block mb-3">🏊‍♂️</span>
                                        <p class="text-base font-black uppercase">Dokumentasi Venue &amp; Atmosfer Event</p>
                                   </div>`}
                        </div>
                    </div>
                </div>
            `;
        } else {
            // closing_cta atau default
            innerHtml = `
                <div class="slide flex-col w-full max-w-5xl text-center m-auto" data-theme="${esc(slide.theme || 'navy')}" id="slide-${idx + 1}">
                    ${badgePill}
                    <h2 class="text-3xl md:text-5xl font-black mb-3 tracking-tight drop-shadow-xl leading-tight">${esc(slide.title)}</h2>
                    <p class="text-sm md:text-xl ${p.subTextClass} mb-8 max-w-3xl mx-auto leading-relaxed">${esc(slide.subtitle)}</p>

                    <div class="bg-slate-800/85 p-6 md:p-10 rounded-3xl border border-slate-700 shadow-2xl relative overflow-hidden backdrop-blur-md text-left">
                        <div class="absolute top-0 right-0 w-48 h-48 bg-emerald-600 rounded-full mix-blend-overlay filter blur-[70px] opacity-25 translate-x-1/3 -translate-y-1/3"></div>
                        <div class="absolute bottom-0 left-0 w-48 h-48 bg-blue-600 rounded-full mix-blend-overlay filter blur-[70px] opacity-25 -translate-x-1/3 translate-y-1/3"></div>

                        <div class="relative z-10 space-y-6">
                            ${items.length > 0 ? `
                                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    ${items.map(it => `
                                        <div class="bg-slate-900/70 p-5 rounded-2xl border border-slate-700/80">
                                            <p class="text-xs font-black uppercase tracking-widest text-emerald-400 mb-1">${esc(it.tag)}</p>
                                            <h4 class="text-base md:text-lg font-black text-white mb-1.5">${esc(it.heading)}</h4>
                                            <p class="text-xs md:text-sm text-slate-300 leading-relaxed">${esc(it.desc)}</p>
                                        </div>
                                    `).join('')}
                                </div>
                            ` : ''}

                            <div class="pt-4 border-t border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div>
                                    <p class="text-xs font-black uppercase tracking-widest text-emerald-400">DIRECT PARTNERSHIP DESK</p>
                                    <p class="text-base md:text-lg font-black text-white">Eksklusif untuk ${esc(brandName)} • ${esc(eventName)}</p>
                                </div>
                                <div class="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                                    <a href="${eventIgUrl}" target="_blank" rel="noopener noreferrer" class="flex-1 sm:flex-initial text-center px-5 py-3 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 hover:opacity-90 text-white font-black text-xs md:text-sm shadow-lg transition">
                                        📸 ${esc(eventIgHandle)}
                                    </a>
                                    <a href="${adminAdsWaUrl}" target="_blank" rel="noopener noreferrer" class="flex-1 sm:flex-initial text-center px-6 py-3 rounded-full bg-[#25D366] hover:bg-emerald-400 text-slate-950 font-black text-xs md:text-sm shadow-[0_0_20px_rgba(37,211,102,0.45)] transition">
                                        💬 Hubungi Admin Ads F1Swimming
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        return innerHtml;
    }).join('');

    renderDots();
}

function renderDots() {
    const dotsBox = document.getElementById('slideDotsContainer');
    if (!dotsBox) return;
    dotsBox.innerHTML = deckSlides.map((_, idx) => `
        <button type="button" data-slide-idx="${idx}" aria-label="Slide ${idx + 1}" class="slide-dot h-2.5 rounded-full transition-all cursor-pointer ${idx === currentSlide ? 'w-7 bg-emerald-400' : 'w-2.5 bg-slate-600 hover:bg-slate-400'}"></button>
    `).join('');

    dotsBox.querySelectorAll('.slide-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            currentSlide = Number(dot.dataset.slideIdx);
            updateSlides();
        });
    });
}

function updateSlides() {
    const slideEls = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentIndicator = document.getElementById('currentSlideNum');
    const deck = document.getElementById('deck');
    const totalSlides = slideEls.length;

    slideEls.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index === currentSlide) {
            slide.classList.add('active');
            const theme = slide.dataset.theme || 'navy';
            const palette = getThemePalette(theme);
            document.body.style.backgroundColor = palette.bodyBg;
            if (theme === 'light' || theme === 'livin') {
                document.body.classList.remove('text-slate-100');
                document.body.classList.add('text-slate-900');
            } else {
                document.body.classList.remove('text-slate-900');
                document.body.classList.add('text-slate-100');
            }
        }
    });

    if (currentIndicator) currentIndicator.innerText = currentSlide + 1;
    if (prevBtn) prevBtn.disabled = currentSlide === 0;

    if (nextBtn) {
        if (currentSlide === totalSlides - 1) {
            nextBtn.innerHTML = '💬 Hubungi Admin Ads &rarr;';
            nextBtn.onclick = () => window.open(adminAdsWaUrl, '_blank', 'noopener,noreferrer');
        } else {
            nextBtn.innerHTML = 'Next &rarr;';
            nextBtn.onclick = () => {
                if (currentSlide < totalSlides - 1) {
                    currentSlide++;
                    updateSlides();
                }
            };
        }
    }

    renderDots();
    if (deck) deck.scrollTop = 0;
}

function setupNavigation() {
    const prevBtn = document.getElementById('prevBtn');
    const deck = document.getElementById('deck');

    prevBtn.addEventListener('click', () => {
        if (currentSlide > 0) {
            currentSlide--;
            updateSlides();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            if (currentSlide < deckSlides.length - 1) {
                currentSlide++;
                updateSlides();
            }
        } else if (e.key === 'ArrowLeft') {
            if (currentSlide > 0) {
                currentSlide--;
                updateSlides();
            }
        }
    });

    // Touch swipe support untuk HP & Tablet
    let touchStartX = 0;
    let touchStartY = 0;
    deck.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    deck.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].screenX - touchStartX;
        const dy = e.changedTouches[0].screenY - touchStartY;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            if (dx < 0 && currentSlide < deckSlides.length - 1) {
                currentSlide++;
                updateSlides();
            } else if (dx > 0 && currentSlide > 0) {
                currentSlide--;
                updateSlides();
            }
        }
    }, { passive: true });

    updateSlides();
}
