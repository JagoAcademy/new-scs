import { supabaseClient } from './supabase.js';

const DEFAULT_ADMIN_ADS_WA = '0851-8522-3186';
const DEFAULT_EVENT_IG = '@f1swimming';

function esc(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getSlideImages(slide) {
    if (!slide) return [];
    if (Array.isArray(slide.images)) return slide.images.filter(Boolean);
    return slide.imageUrl ? [slide.imageUrl] : [];
}

function getSlideCaptions(slide) {
    if (!slide || !Array.isArray(slide.imageCaptions)) return [];
    return slide.imageCaptions;
}

function resolveIdentifier() {
    const params = new URLSearchParams(window.location.search);
    const qBrand = params.get('brand') || params.get('slug');
    const qId = params.get('id');
    if (qBrand) return { slug: qBrand.trim().toLowerCase(), id: qId || '' };
    if (qId) return { slug: '', id: qId.trim() };

    const pathParts = window.location.pathname.split('/').filter(Boolean);
    const last = pathParts[pathParts.length - 1] || '';
    if (last && !last.endsWith('.html') && last !== 'event-pitch-print') {
        return { slug: decodeURIComponent(last).trim().toLowerCase(), id: '' };
    }
    return { slug: '', id: '' };
}


function buildAutoCertificateMockupHtml({ brandName = "Partner Brand", brandLogoUrl = "", eventName = "F1 Swimming Championship", isPrint = false }) {
    const cleanBrand = esc(brandName || "Partner Brand");
    const cleanEvent = esc((eventName || "F1 SWIMMING CHAMPIONSHIP").toUpperCase());
    const padOuter = isPrint ? "18px 22px" : "11px 13px";
    const titleSize = isPrint ? "20px" : "13px";
    const subEventSize = isPrint ? "11px" : "7.5px";
    const athleteSize = isPrint ? "16px" : "10.5px";
    const juaraSize = isPrint ? "12px" : "8px";
    const metaSize = isPrint ? "9.5px" : "6.5px";
    const signLabelSize = isPrint ? "9.5px" : "6.2px";
    const signNameSize = isPrint ? "10px" : "6.5px";
    const logoHeight = isPrint ? "30px" : "18px";
    const svgWidth = isPrint ? "74" : "44";
    const svgHeight = isPrint ? "26" : "15";

    const sponsorBadge = brandLogoUrl
        ? `<div style="display:flex;align-items:center;gap:6px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:3px 7px;box-shadow:0 1px 3px rgba(0,0,0,0.06);">
                <span style="font-size:${metaSize};font-weight:800;color:#64748b;letter-spacing:0.06em;text-transform:uppercase;">Supported By</span>
                <img src="${esc(brandLogoUrl)}" alt="${cleanBrand}" style="height:${logoHeight};width:auto;max-width:85px;object-fit:contain;" onerror="this.style.display=\x27none\x27">
           </div>`
        : `<div style="background:#fef3c7;border:1px solid #f59e0b;border-radius:8px;padding:3px 8px;">
                <span style="font-size:${metaSize};font-weight:900;color:#92400e;text-transform:uppercase;">OFFICIAL PARTNER: ${cleanBrand}</span>
           </div>`;

    return `
        <div style="width:100%;aspect-ratio:1.414/1;background:linear-gradient(135deg,#ffffff 0%,#f8fafc 65%,#fefce8 100%);border:3px solid #1e3a8a;border-radius:14px;padding:${padOuter};box-sizing:border-box;position:relative;overflow:hidden;box-shadow:0 14px 32px rgba(0,0,0,0.28);color:#0f172a;display:flex;flex-direction:column;justify-content:space-between;text-align:center;">
            <div style="position:absolute;inset:5px;border:1.5px solid #d97706;border-radius:10px;pointer-events:none;"></div>

            <!-- HEADER SERTIFIKAT -->
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;position:relative;z-index:1;">
                <div style="text-align:left;">
                    <span style="display:inline-block;background:#0f172a;color:#38bdf8;font-size:${metaSize};font-weight:900;padding:2px 6px;border-radius:5px;letter-spacing:0.08em;">F1SWIMMING • VERIFIED</span>
                    <p style="font-size:${metaSize};font-family:monospace;color:#64748b;font-weight:700;margin:2px 0 0 0;">No. CERT/2027/0142</p>
                </div>
                ${sponsorBadge}
            </div>

            <!-- KONTEN UTAMA PRESTASI -->
            <div style="position:relative;z-index:1;margin:auto 0;">
                <p style="font-size:${metaSize};font-weight:900;letter-spacing:0.18em;color:#b45309;text-transform:uppercase;margin:0;">CERTIFICATE OF ACHIEVEMENT</p>
                <h3 style="font-size:${titleSize};font-weight:900;letter-spacing:0.04em;color:#0f172a;text-transform:uppercase;margin:1px 0 2px 0;line-height:1.1;">SERTIFIKAT PRESTASI</h3>
                <p style="font-size:${subEventSize};font-weight:800;color:#1e40af;letter-spacing:0.06em;margin:0 0 5px 0;">${cleanEvent}</p>

                <p style="font-size:${metaSize};color:#475569;margin:0;">Diberikan dengan bangga kepada:</p>
                <div style="display:inline-block;border-bottom:1.5px solid #cbd5e1;padding:1px 14px;margin:2px 0;">
                    <p style="font-size:${athleteSize};font-weight:900;color:#0f172a;letter-spacing:0.03em;margin:0;">MUHAMMAD RAYYAN ALFARIZI</p>
                </div>
                <p style="font-size:${metaSize};font-weight:700;color:#334155;margin:1px 0 4px 0;">Kontingen: <strong>JR ACADEMY SURABAYA</strong> • F1 ID: <span style="font-family:monospace;">F1S-0824</span></p>

                <div style="display:inline-block;background:linear-gradient(90deg,#eff6ff,#fef3c7,#eff6ff);border:1px solid #bfdbfe;border-radius:999px;padding:2px 12px;">
                    <span style="font-size:${juaraSize};font-weight:900;color:#1e3a8a;">🏆 JUARA I — 50M GAYA BEBAS PUTRA (KU 2015) • 00:31.84</span>
                </div>
            </div>

            <!-- 3 TANDA TANGAN LANDSCAPE -->
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;align-items:end;position:relative;z-index:1;padding-top:3px;border-top:1px dashed #cbd5e1;">
                <div style="display:flex;flex-direction:column;align-items:center;">
                    <span style="font-size:${signLabelSize};font-weight:700;color:#64748b;">Mengetahui,</span>
                    <svg width="${svgWidth}" height="${svgHeight}" viewBox="0 0 90 32" fill="none" style="margin:1px 0;">
                        <path d="M12 24 C22 8, 30 28, 42 14 C50 6, 56 26, 76 16" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
                    </svg>
                    <div style="width:86%;border-top:1px solid #334155;padding-top:2px;">
                        <p style="font-size:${signNameSize};font-weight:900;color:#0f172a;margin:0;line-height:1.15;">Ketua Acara</p>
                        <p style="font-size:${metaSize};color:#64748b;margin:0;">Panitia Pelaksana</p>
                    </div>
                </div>

                <div style="display:flex;flex-direction:column;align-items:center;">
                    <span style="font-size:${signLabelSize};font-weight:700;color:#64748b;">Disahkan Oleh,</span>
                    <svg width="${svgWidth}" height="${svgHeight}" viewBox="0 0 90 32" fill="none" style="margin:1px 0;">
                        <path d="M14 20 C25 27, 34 7, 46 21 C54 28, 63 10, 78 14" stroke="#1e3a8a" stroke-width="1.8" stroke-linecap="round"/>
                    </svg>
                    <div style="width:86%;border-top:1px solid #334155;padding-top:2px;">
                        <p style="font-size:${signNameSize};font-weight:900;color:#0f172a;margin:0;line-height:1.15;">Technical Delegate</p>
                        <p style="font-size:${metaSize};color:#64748b;margin:0;">Official Perlombaan</p>
                    </div>
                </div>

                <div style="display:flex;flex-direction:column;align-items:center;">
                    <span style="font-size:${signLabelSize};font-weight:800;color:#b45309;">Official Partner,</span>
                    <svg width="${svgWidth}" height="${svgHeight}" viewBox="0 0 90 32" fill="none" style="margin:1px 0;">
                        <path d="M10 22 C24 10, 32 25, 48 12 C58 5, 64 24, 80 15" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
                    </svg>
                    <div style="width:92%;border-top:1px solid #334155;padding-top:2px;">
                        <p style="font-size:${signNameSize};font-weight:900;color:#0f172a;margin:0;line-height:1.15;">Direktur ${cleanBrand}</p>
                        <p style="font-size:${metaSize};color:#64748b;margin:0;">${cleanBrand}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getThemePalette(themeName) {
    const map = {
        navy: {
            slideBgStyle: 'background: linear-gradient(145deg, #0f172a 0%, #172554 55%, #0f172a 100%); color: #f8fafc;',
            accentText: 'text-cyan-300',
            subAccentText: 'text-blue-300',
            pillClass: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50',
            cardClass: 'bg-white/10 border-white/20 text-white',
            featuredCardClass: 'bg-gradient-to-br from-blue-800/95 to-cyan-950/95 border-2 border-cyan-400 text-white',
            emeraldCardClass: 'bg-emerald-900/55 border-emerald-400/50 text-white',
            subTextClass: 'text-slate-200',
            mutedTextClass: 'text-slate-300'
        },
        emerald: {
            slideBgStyle: 'background: linear-gradient(145deg, #022c22 0%, #064e3b 55%, #021f18 100%); color: #ffffff;',
            accentText: 'text-emerald-300',
            subAccentText: 'text-teal-200',
            pillClass: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50',
            cardClass: 'bg-white/10 border-emerald-300/25 text-white',
            featuredCardClass: 'bg-gradient-to-br from-emerald-800 to-teal-950 border-2 border-emerald-300 text-white',
            emeraldCardClass: 'bg-teal-900/60 border-teal-400/60 text-white',
            subTextClass: 'text-emerald-100',
            mutedTextClass: 'text-emerald-200'
        },
        gold: {
            slideBgStyle: 'background: linear-gradient(145deg, #18120b 0%, #5c330a 55%, #1c1308 100%); color: #ffffff;',
            accentText: 'text-amber-300',
            subAccentText: 'text-yellow-200',
            pillClass: 'bg-amber-500/25 text-amber-200 border-amber-400/50',
            cardClass: 'bg-white/10 border-amber-300/30 text-white',
            featuredCardClass: 'bg-gradient-to-br from-amber-800/95 to-stone-900 border-2 border-amber-400 text-white',
            emeraldCardClass: 'bg-amber-950/70 border-amber-500/60 text-amber-50',
            subTextClass: 'text-amber-100',
            mutedTextClass: 'text-amber-200'
        },
        burgundy: {
            slideBgStyle: 'background: linear-gradient(145deg, #2a0813 0%, #6b1530 55%, #230610 100%); color: #ffffff;',
            accentText: 'text-rose-200',
            subAccentText: 'text-pink-200',
            pillClass: 'bg-rose-500/25 text-rose-100 border-rose-300/50',
            cardClass: 'bg-white/10 border-rose-300/30 text-white',
            featuredCardClass: 'bg-gradient-to-br from-rose-800 to-slate-900 border-2 border-rose-300 text-white',
            emeraldCardClass: 'bg-pink-950/70 border-pink-400/60 text-rose-50',
            subTextClass: 'text-rose-100',
            mutedTextClass: 'text-rose-200'
        },
        light: {
            slideBgStyle: 'background: linear-gradient(145deg, #ffffff 0%, #f1f5f9 55%, #dbeafe 100%); color: #0f172a;',
            accentText: 'text-blue-700',
            subAccentText: 'text-emerald-700',
            pillClass: 'bg-blue-100 text-blue-800 border-blue-300',
            cardClass: 'bg-white border-slate-300 text-slate-900 shadow-md',
            featuredCardClass: 'bg-gradient-to-br from-blue-700 to-slate-900 border-2 border-blue-500 text-white shadow-xl',
            emeraldCardClass: 'bg-emerald-50 border-emerald-400 text-slate-900',
            subTextClass: 'text-slate-700',
            mutedTextClass: 'text-slate-600'
        },
        livin: {
            slideBgStyle: 'background: linear-gradient(145deg, #ffd400 0%, #ffb700 55%, #f59e0b 100%); color: #002b5b;',
            accentText: 'text-blue-950',
            subAccentText: 'text-blue-900',
            pillClass: 'bg-blue-950 text-yellow-300 border-blue-900',
            cardClass: 'bg-white/95 border-blue-950/25 text-slate-900 shadow-lg',
            featuredCardClass: 'bg-blue-950 border-2 border-blue-900 text-white shadow-2xl',
            emeraldCardClass: 'bg-blue-900 text-white border-blue-800',
            subTextClass: 'text-slate-900',
            mutedTextClass: 'text-slate-800'
        }
    };
    return map[themeName] || map.navy;
}

document.addEventListener('DOMContentLoaded', async () => {
    const { slug, id } = resolveIdentifier();
    setupButtons(slug);

    const container = document.getElementById('pitchPagesContainer');
    const badge = document.getElementById('pitchPrintStatusBadge');

    if (!slug && !id) {
        if (badge) badge.innerText = '⚠️ Parameter Kosong';
        container.innerHTML = `
            <div class="a4-page bg-white flex items-center justify-center p-12">
                <div class="text-center border-2 border-dashed border-red-300 rounded-3xl p-10 bg-red-50 max-w-md">
                    <h2 class="text-red-700 font-black text-xl mb-2">Link Cetak Deck Tidak Valid</h2>
                    <p class="text-slate-600 text-sm">Buka halaman ini melalui tombol <strong>📄 PDF</strong> pada halaman Sponsorship Deck.</p>
                </div>
            </div>
        `;
        return;
    }

    try {
        let query = supabaseClient.from('sponsor_pitches').select('*');
        if (slug) {
            query = query.eq('pitch_slug', slug);
        } else {
            query = query.eq('id', id);
        }

        const { data: pitch, error } = await query.maybeSingle();
        if (error) throw error;

        if (!pitch) {
            if (badge) badge.innerText = '📭 Deck Tidak Ditemukan';
            container.innerHTML = `
                <div class="a4-page bg-white flex items-center justify-center p-12">
                    <div class="text-center border-2 border-dashed border-amber-300 rounded-3xl p-10 bg-amber-50 max-w-md">
                        <h2 class="text-amber-800 font-black text-xl mb-2">Proposal Tidak Ditemukan</h2>
                        <p class="text-slate-600 text-sm">Data proposal untuk <strong>${esc(slug || id)}</strong> belum tersimpan di database.</p>
                    </div>
                </div>
            `;
            return;
        }

        const brandName = pitch.company_name || 'Partner Brand';
        let brandLogoUrl = pitch.corporate_logo || '';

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

        let deckSlides = [];
        if (Array.isArray(pitch.slides_data) && pitch.slides_data.length > 0) {
            deckSlides = pitch.slides_data;
        } else if (typeof pitch.slides_data === 'string') {
            try {
                const parsed = JSON.parse(pitch.slides_data);
                if (Array.isArray(parsed)) deckSlides = parsed;
            } catch (_) {}
        }
        if (deckSlides.length === 0 && Array.isArray(parsedMeta.slides) && parsedMeta.slides.length > 0) {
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

        const eventName = parsedMeta.eventName || (deckSlides[0]?.title?.split(' x ')[0]) || 'F1 Swimming Event';
        const contactWa = parsedMeta.eventCpWa || DEFAULT_ADMIN_ADS_WA;
        const contactIg = parsedMeta.eventIg || DEFAULT_EVENT_IG;

        document.title = `Sponsorship Deck: ${eventName} × ${brandName} | F1Swimming`;

        renderA4DeckPages({
            deckSlides,
            brandName,
            brandLogoUrl,
            eventName,
            contactWa,
            contactIg
        });

        if (badge) {
            badge.className = 'px-3.5 py-2 rounded-xl text-xs font-black shadow-lg border bg-emerald-50 text-emerald-800 border-emerald-300';
            badge.innerText = `🟢 ${deckSlides.length} Lembar A4 Siap Cetak`;
        }

        if (new URLSearchParams(window.location.search).get('autoprint') === '1') {
            await waitAssetsReady();
            setTimeout(() => window.print(), 300);
        }
    } catch (err) {
        console.error(err);
        if (badge) badge.innerText = '❌ Gagal Memuat';
        container.innerHTML = `
            <div class="a4-page bg-white flex items-center justify-center p-12">
                <div class="text-center border-2 border-red-300 rounded-3xl p-10 bg-red-50 max-w-md">
                    <h2 class="text-red-700 font-black text-lg mb-2">Gagal Memuat Data Proposal</h2>
                    <p class="text-slate-600 text-xs">${esc(err.message)}</p>
                </div>
            </div>
        `;
    }
});

function setupButtons(slug) {
    const btnBack = document.getElementById('btnBackPitchPrint');
    const btnPrint = document.getElementById('btnPrintPitchDeck');

    if (btnBack) {
        btnBack.addEventListener('click', () => {
            if (window.history.length > 1) {
                window.history.back();
            } else if (slug) {
                window.location.href = `/event-pitch-client.html?brand=${encodeURIComponent(slug)}`;
            } else {
                window.location.href = '/';
            }
        });
    }

    if (btnPrint) {
        btnPrint.addEventListener('click', async () => {
            const oldHtml = btnPrint.innerHTML;
            btnPrint.disabled = true;
            btnPrint.innerHTML = '⏳ MENYIAPKAN PDF...';

            await waitAssetsReady();

            setTimeout(() => {
                btnPrint.innerHTML = oldHtml;
                btnPrint.disabled = false;
                window.print();
            }, 150);
        });
    }
}

async function waitAssetsReady() {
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
    } catch (_) {}
}

function renderA4DeckPages({ deckSlides, brandName, brandLogoUrl, eventName, contactWa, contactIg }) {
    const container = document.getElementById('pitchPagesContainer');
    const total = deckSlides.length;

    container.innerHTML = deckSlides.map((slide, idx) => {
        const p = getThemePalette(slide.theme || 'navy');
        const items = Array.isArray(slide.items) ? slide.items : [];
        const layout = slide.layout || 'cover';
        const slideImgs = getSlideImages(slide);
        const slideCaps = getSlideCaptions(slide);
        const isLastSlide = idx === total - 1;
        const isExamplePlacement = (layout.startsWith('placement_') && layout !== 'placement_overview_12') || layout === 'brand_placement_view';

        const topChrome = `
            <div class="pitch-top-bar">
                <div class="flex items-center gap-2.5">
                    <span class="font-black text-sm tracking-widest uppercase">F1<span class="opacity-80">SWIMMING</span></span>
                    <span class="text-xs font-bold opacity-80">• ${esc(brandName)}</span>
                </div>
                <div class="flex items-center gap-3">
                    ${brandLogoUrl ? `<img src="${esc(brandLogoUrl)}" alt="${esc(brandName)}" class="h-8 w-auto object-contain bg-white rounded-md px-2 py-0.5 shadow-xs" onerror="this.style.display='none'">` : ''}
                    <span class="text-xs font-mono font-bold">Slide ${idx + 1} / ${total}</span>
                </div>
            </div>
        `;

        const bottomChrome = `
            <div class="pitch-bottom-bar text-[11px]">
                <span class="font-bold uppercase tracking-widest">PT Teknologi Prestasi Indonesia • f1swimming.com</span>
                <span class="font-mono font-bold">Halaman ${idx + 1} dari ${total}</span>
            </div>
        `;

        const badgePill = slide.badge
            ? `<div class="mb-3"><span class="${p.pillClass} font-black px-4 py-1.5 rounded-full text-xs tracking-widest uppercase border inline-block">${esc(slide.badge)}</span></div>`
            : '';

        let bodyHtml = '';

        if (layout === 'cover') {
            const partnerBox = brandLogoUrl
                ? `<div class="bg-white rounded-3xl px-8 py-6 shadow-2xl inline-flex flex-col items-center justify-center border border-slate-200">
                        <img src="${esc(brandLogoUrl)}" alt="${esc(brandName)}" class="max-h-24 w-auto object-contain" onerror="this.style.display='none'">
                        <span class="text-[11px] font-black uppercase tracking-widest text-slate-600 mt-2.5">OFFICIAL PARTNER CANDIDATE</span>
                   </div>`
                : `<div class="${p.cardClass} rounded-3xl px-8 py-5 border inline-block shadow-xl">
                        <p class="text-xs font-black uppercase tracking-widest ${p.mutedTextClass}">PREPARED EXCLUSIVELY FOR</p>
                        <p class="text-3xl font-black ${p.accentText} mt-1">${esc(brandName)}</p>
                   </div>`;

            bodyHtml = `
                <div class="text-center w-full">
                    ${badgePill}
                    <h1 class="text-4xl font-black mb-3 tracking-tight uppercase drop-shadow leading-tight">
                        ${esc(slide.title)}
                    </h1>
                    <h2 class="text-base font-semibold ${p.subTextClass} mb-7 leading-relaxed max-w-2xl mx-auto">
                        ${esc(slide.subtitle)}
                    </h2>

                    <div class="mb-7 flex flex-col items-center gap-3">
                        ${slideImgs[0] ? `<img src="${esc(slideImgs[0])}" class="max-h-[75mm] w-auto object-contain rounded-2xl shadow-2xl border border-white/20">` : partnerBox}
                        <p class="text-xs font-black tracking-widest uppercase ${p.accentText}">PT. Teknologi Prestasi Indonesia • <span class="underline">f1swimming.com</span></p>
                    </div>

                    ${items.length > 0 ? `
                        <div class="grid grid-cols-3 gap-4 text-left w-full">
                            ${items.slice(0, 3).map((it, i) => `
                                <div class="${p.cardClass} p-4 rounded-2xl border shadow-lg">
                                    <p class="text-[11px] font-black uppercase tracking-wider ${i === 1 ? p.accentText : p.subAccentText}">${esc(it.tag)}</p>
                                    <h3 class="text-base font-black mt-1 leading-snug">${esc(it.heading)}</h3>
                                    <p class="${p.mutedTextClass} text-xs mt-1 leading-relaxed">${esc(it.desc)}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
        } else if (layout === 'problem_solution') {
            bodyHtml = `
                <div class="w-full">
                    <div class="text-center mb-6">
                        ${badgePill}
                        <h2 class="text-3xl font-black mb-2 tracking-tight leading-tight">${esc(slide.title)}</h2>
                        <p class="text-sm ${p.subTextClass} leading-relaxed max-w-2xl mx-auto">${esc(slide.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-5 text-left w-full">
                        ${items.map((it, i) => {
                            const isSol = i === 1;
                            const boxCls = isSol ? p.emeraldCardClass : p.cardClass;
                            const titleCls = isSol ? 'text-emerald-300' : 'text-rose-300';
                            const icon = isSol ? '🏊‍♂️' : '📊';
                            return `
                                <div class="${boxCls} p-6 rounded-3xl border shadow-xl">
                                    <div class="flex items-center gap-2.5 mb-2">
                                        <span class="text-2xl">${icon}</span>
                                        <p class="text-xs font-black uppercase tracking-widest ${titleCls}">${esc(it.tag)}</p>
                                    </div>
                                    <h3 class="text-xl font-black mb-2 leading-snug">${esc(it.heading)}</h3>
                                    <p class="text-sm ${p.subTextClass} leading-relaxed">${esc(it.desc)}</p>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        } else if (layout === 'audience_stats') {
            bodyHtml = `
                <div class="w-full">
                    <div class="text-center mb-6">
                        ${badgePill}
                        <h2 class="text-3xl font-black mb-2 tracking-tight leading-tight">${esc(slide.title)}</h2>
                        <p class="text-sm ${p.subTextClass} leading-relaxed max-w-2xl mx-auto">${esc(slide.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-4 w-full text-left">
                        ${items.map((it, i) => `
                            <div class="${i === 0 ? p.featuredCardClass : p.cardClass} p-5 rounded-3xl border shadow-xl">
                                <p class="text-4xl font-black ${i === 0 ? 'text-emerald-300' : p.accentText} tracking-tight leading-none">${esc(it.tag)}</p>
                                <h3 class="text-lg font-black mt-2 leading-snug">${esc(it.heading)}</h3>
                                <p class="text-sm ${i === 0 ? 'text-blue-100' : p.subTextClass} leading-relaxed mt-1">${esc(it.desc)}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else if (layout === 'placement_overview_12') {
            bodyHtml = `
                <div class="w-full">
                    <div class="text-center mb-4">
                        ${badgePill}
                        <h2 class="text-2xl font-black mb-1.5 tracking-tight leading-tight">${esc(slide.title)}</h2>
                        <p class="text-xs ${p.subTextClass} leading-snug">${esc(slide.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-2 gap-3 w-full text-left">
                        ${items.map(it => `
                            <div class="${p.cardClass} p-3.5 rounded-2xl border shadow">
                                <p class="text-[10px] font-black uppercase tracking-wider ${p.accentText}">${esc(it.tag)}</p>
                                <h4 class="text-sm font-black mt-0.5 leading-tight">${esc(it.heading)}</h4>
                                <p class="text-[11px] ${p.mutedTextClass} mt-1 leading-snug">${esc(it.desc)}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else if (isExamplePlacement) {
            let galleryHtml = '';
            if (slideImgs.length === 1) {
                const cap = slideCaps[0] || '';
                galleryHtml = `
                    <div class="w-full">
                        <div class="relative rounded-3xl overflow-hidden border border-white/25 bg-black/30 shadow-2xl p-4 flex flex-col items-center justify-center">
                            <img src="${esc(slideImgs[0])}" alt="${esc(slide.title)}" class="max-h-[168mm] w-auto max-w-full object-contain rounded-2xl">
                            ${cap ? `<span class="mt-3 px-4 py-1 rounded-full bg-slate-950/85 text-cyan-300 border border-cyan-400/40 text-xs font-black uppercase tracking-wider">${esc(cap)}</span>` : ''}
                        </div>
                    </div>
                `;
            } else if (slideImgs.length > 1) {
                galleryHtml = `
                    <div class="grid grid-cols-1 gap-4 w-full">
                        ${slideImgs.map((url, i) => {
                            const cap = slideCaps[i] || `Contoh ${i + 1}`;
                            return `
                                <div class="relative rounded-2xl overflow-hidden border border-white/25 bg-black/30 shadow-xl p-3 flex flex-col items-center justify-center">
                                    <img src="${esc(url)}" alt="${esc(cap)}" class="max-h-[76mm] w-auto max-w-full object-contain rounded-xl">
                                    <span class="mt-2 px-3 py-0.5 rounded-full bg-slate-950/85 text-cyan-300 border border-cyan-400/40 text-[11px] font-black uppercase">${esc(cap)}</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                `;
            } else if (layout === 'placement_03') {
                galleryHtml = `
                    <div class="w-full max-w-[168mm] mx-auto space-y-2">
                        ${buildAutoCertificateMockupHtml({ brandName, brandLogoUrl, eventName, isPrint: true })}
                        <p class="text-xs font-bold ${p.mutedTextClass} text-center">Sertifikat Resmi Landscape • Tertandatangani Ketua Acara, Technical Delegate, &amp; Direktur ${esc(brandName)}</p>
                    </div>
                `;
            } else {
                galleryHtml = `
                    <div class="${p.cardClass} w-full rounded-3xl border-2 border-dashed p-12 text-center">
                        <span class="text-5xl block mb-3">🖼️</span>
                        <p class="text-lg font-black uppercase">Contoh Visual Placement (${esc(brandName)})</p>
                        <p class="text-sm ${p.mutedTextClass} mt-1">Mockup visual untuk titik penempatan ini sedang disiapkan.</p>
                    </div>
                `;
            }

            bodyHtml = `
                <div class="text-center w-full">
                    <div class="mb-4">
                        ${badgePill}
                        <h2 class="text-2xl font-black mb-1.5 tracking-tight leading-tight">${esc(slide.title)}</h2>
                        ${slide.subtitle ? `<p class="text-sm ${p.subTextClass} leading-snug max-w-2xl mx-auto">${esc(slide.subtitle)}</p>` : ''}
                    </div>
                    ${galleryHtml}
                    ${items.length > 0 ? `
                        <div class="grid grid-cols-1 gap-2.5 w-full mt-4 text-left">
                            ${items.map(it => `
                                <div class="${p.cardClass} px-4 py-3 rounded-2xl border">
                                    <p class="text-[11px] font-black uppercase ${p.accentText}">${esc(it.tag)}</p>
                                    <p class="text-sm font-black mt-0.5">${esc(it.heading)}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
        } else if (layout === 'sponsorship_tiers') {
            bodyHtml = `
                <div class="w-full">
                    <div class="text-center mb-5">
                        ${badgePill}
                        <h2 class="text-2xl font-black mb-1.5 tracking-tight leading-tight">${esc(slide.title)}</h2>
                        <p class="text-sm ${p.subTextClass} leading-snug">${esc(slide.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-3.5 w-full text-left">
                        ${items.map((it, i) => `
                            <div class="${i === 0 ? p.featuredCardClass : p.cardClass} p-4 rounded-2xl border shadow-lg">
                                <div class="flex items-center gap-2 flex-wrap">
                                    <span class="text-xs font-black uppercase tracking-wider ${i === 0 ? 'text-amber-300' : p.accentText}">${esc(it.tag)}</span>
                                    ${i === 0 ? `<span class="bg-amber-400 text-slate-950 font-black px-2 py-0.5 text-[10px] rounded uppercase">50% OFF</span>` : ''}
                                </div>
                                <h3 class="text-base font-black leading-snug mt-1">${esc(it.heading)}</h3>
                                <p class="text-xs ${i === 0 ? 'text-blue-50' : p.subTextClass} leading-relaxed mt-1">${esc(it.desc)}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else if (layout === 'ad_placement') {
            bodyHtml = `
                <div class="w-full">
                    <div class="text-center mb-5">
                        ${badgePill}
                        <h2 class="text-2xl font-black mb-1.5 tracking-tight leading-tight">${esc(slide.title)}</h2>
                        <p class="text-sm ${p.subTextClass} leading-snug">${esc(slide.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-3.5 w-full text-left">
                        ${items.map(it => `
                            <div class="${p.cardClass} p-4 rounded-2xl border flex items-start gap-3">
                                <span class="${p.accentText} font-black text-base mt-0.5">✓</span>
                                <div>
                                    <p class="text-[11px] font-black uppercase tracking-wider ${p.subAccentText}">${esc(it.tag)}</p>
                                    <h4 class="text-base font-black leading-snug mt-0.5">${esc(it.heading)}</h4>
                                    <p class="text-xs ${p.mutedTextClass} mt-1 leading-relaxed">${esc(it.desc)}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else if (layout === 'image_showcase') {
            bodyHtml = `
                <div class="w-full">
                    <div class="text-center mb-4">
                        ${badgePill}
                        <h2 class="text-2xl font-black leading-tight">${esc(slide.title)}</h2>
                        <p class="text-sm ${p.subTextClass} mt-1.5 leading-snug">${esc(slide.subtitle)}</p>
                    </div>
                    ${slideImgs.length > 0
                        ? `<div class="grid ${slideImgs.length > 1 ? 'grid-cols-2' : 'grid-cols-1'} gap-4 mb-4">
                            ${slideImgs.map(u => `
                                <img src="${esc(u)}" class="${slideImgs.length > 1 ? 'max-h-[82mm]' : 'max-h-[120mm]'} w-auto max-w-full mx-auto object-contain bg-black/30 rounded-2xl shadow-xl border border-white/20 p-2">
                            `).join('')}
                           </div>`
                        : `<div class="${p.cardClass} rounded-3xl border-2 border-dashed p-10 text-center mb-4">
                                <span class="text-4xl block mb-2">🏊‍♂️</span>
                                <p class="text-sm font-black uppercase">Dokumentasi Venue &amp; Atmosfer Event</p>
                           </div>`}
                    <div class="space-y-3 text-left">
                        ${items.map(it => `
                            <div class="${p.cardClass} p-4 rounded-2xl border">
                                <p class="text-[11px] font-black uppercase tracking-widest ${p.accentText}">${esc(it.tag)}</p>
                                <h4 class="text-base font-black mt-0.5">${esc(it.heading)}</h4>
                                <p class="text-xs ${p.mutedTextClass} mt-1 leading-relaxed">${esc(it.desc)}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else if (layout === 'closing_cta' || isLastSlide) {
            bodyHtml = `
                <div class="text-center w-full">
                    ${badgePill}
                    <h2 class="text-3xl font-black mb-2 tracking-tight leading-tight">${esc(slide.title)}</h2>
                    <p class="text-sm ${p.subTextClass} mb-6 leading-relaxed max-w-2xl mx-auto">${esc(slide.subtitle)}</p>

                    <div class="bg-slate-900/80 p-6 rounded-3xl border border-white/20 shadow-2xl text-left space-y-4">
                        ${items.length > 0 ? `
                            <div class="grid grid-cols-1 gap-3">
                                ${items.map(it => `
                                    <div class="bg-white/10 px-4 py-3.5 rounded-2xl border border-white/15">
                                        <p class="text-[11px] font-black uppercase tracking-widest text-emerald-300">${esc(it.tag)}</p>
                                        <h4 class="text-base font-black text-white mt-0.5">${esc(it.heading)}</h4>
                                        <p class="text-xs text-slate-200 leading-relaxed mt-1">${esc(it.desc)}</p>
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}

                        <div class="pt-4 border-t border-white/20 flex items-center justify-between gap-4">
                            <div>
                                <p class="text-xs font-black uppercase tracking-widest text-emerald-300">DIRECT PARTNERSHIP DESK</p>
                                <p class="text-base font-black text-white mt-0.5">Eksklusif untuk ${esc(brandName)} • ${esc(eventName)}</p>
                                <p class="text-xs text-slate-300 mt-1">PT. Teknologi Prestasi Indonesia • f1swimming.com</p>
                            </div>
                            <div class="text-right shrink-0 bg-white/10 px-4 py-3 rounded-2xl border border-white/20">
                                <p class="text-xs font-black text-emerald-300">💬 WhatsApp Admin Ads</p>
                                <p class="text-sm font-mono font-black text-white mt-0.5">${esc(contactWa)}</p>
                                <p class="text-xs font-bold text-pink-300 mt-1">📸 ${esc(contactIg)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            bodyHtml = `
                <div class="text-center w-full">
                    ${badgePill}
                    <h2 class="text-3xl font-black mb-2 tracking-tight leading-tight">${esc(slide.title)}</h2>
                    <p class="text-sm ${p.subTextClass} mb-6 leading-relaxed">${esc(slide.subtitle)}</p>
                    ${items.length > 0 ? `
                        <div class="grid grid-cols-1 gap-4 text-left w-full">
                            ${items.map(it => `
                                <div class="${p.cardClass} p-5 rounded-2xl border shadow-lg">
                                    <p class="text-xs font-black uppercase tracking-widest ${p.accentText}">${esc(it.tag)}</p>
                                    <h4 class="text-lg font-black mt-1">${esc(it.heading)}</h4>
                                    <p class="text-sm ${p.mutedTextClass} mt-1 leading-relaxed">${esc(it.desc)}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
        }

        return `
            <div style="${p.slideBgStyle}" class="a4-page" id="print-slide-${idx + 1}">
                ${topChrome}
                <div class="pitch-body-area">
                    ${bodyHtml}
                </div>
                ${bottomChrome}
            </div>
        `;
    }).join('');
}
