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

function getSlideImagesClient(slide) {
    if (!slide) return [];
    if (Array.isArray(slide.images)) {
        return slide.images.filter(Boolean);
    }
    return slide.imageUrl ? [slide.imageUrl] : [];
}

function getSlideCaptionsClient(slide) {
    if (!slide || !Array.isArray(slide.imageCaptions)) return [];
    return slide.imageCaptions;
}

function isMobilePhoneDevice() {
    const ua = navigator.userAgent || '';
    const isPhoneUa = /Android.*Mobile|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    const minScreen = Math.min(window.screen?.width || 9999, window.screen?.height || 9999);
    const isSmallScreenTouch = (navigator.maxTouchPoints > 0) && minScreen < 600;
    return isPhoneUa || isSmallScreenTouch;
}

function injectPortraitAndPrintStyles() {
    if (isMobilePhoneDevice()) {
        document.documentElement.classList.add('is-mobile-device');
    } else {
        document.documentElement.classList.remove('is-mobile-device');
    }

    const old = document.getElementById('pitchPortraitPrintStyles');
    if (old) old.remove();

    const style = document.createElement('style');
    style.id = 'pitchPortraitPrintStyles';
    style.textContent = `
        @media screen {
            html, body {
                height: 100dvh !important;
                overflow: hidden !important;
            }
            #deck {
                width: 100% !important;
                max-width: 480px !important;
                margin-left: auto !important;
                margin-right: auto !important;
                padding: 0.45rem 0.65rem !important;
                overflow-y: auto !important;
                scrollbar-width: none;
            }
            #deck::-webkit-scrollbar {
                display: none;
            }
            @media (min-width: 640px) {
                #deck {
                    border-left: 1px solid rgba(255, 255, 255, 0.12);
                    border-right: 1px solid rgba(255, 255, 255, 0.12);
                    box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.65);
                }
            }
            #deck .slide {
                display: none;
                width: 100% !important;
                max-width: 100% !important;
                min-height: 100% !important;
                justify-content: center !important;
                padding: 0.85rem 0.9rem !important;
                border-radius: 1.25rem;
                box-sizing: border-box !important;
            }
            #deck .slide.active {
                display: flex !important;
                flex-direction: column !important;
            }

            /* FULL SCREEN KHUSUS MOBILE PHONE (TANPA UBAH TABLET) */
            html.is-mobile-device #deck {
                width: 100% !important;
                max-width: 100% !important;
                padding: 0 !important;
                margin: 0 !important;
                border-left: none !important;
                border-right: none !important;
                box-shadow: none !important;
            }
            html.is-mobile-device #deck .slide {
                width: 100% !important;
                max-width: 100% !important;
                min-height: 100dvh !important;
                border-radius: 0 !important;
                padding: 4.25rem 1.05rem 6.25rem 1.05rem !important;
            }
            @media (max-width: 599px) {
                #deck {
                    width: 100% !important;
                    max-width: 100% !important;
                    padding: 0 !important;
                    margin: 0 !important;
                    border-left: none !important;
                    border-right: none !important;
                    box-shadow: none !important;
                }
                #deck .slide {
                    width: 100% !important;
                    max-width: 100% !important;
                    min-height: 100dvh !important;
                    border-radius: 0 !important;
                    padding: 4.25rem 1.05rem 6.25rem 1.05rem !important;
                }
            }
            @media (min-width: 700px) {
                html.is-mobile-device #deck .slide {
                    padding: 6.5rem 2.5rem 8.5rem 2.5rem !important;
                }
                html.is-mobile-device #deck .slide h1 {
                    font-size: 3rem !important;
                    line-height: 1.15 !important;
                }
                html.is-mobile-device #deck .slide h2 {
                    font-size: 1.5rem !important;
                    line-height: 1.35 !important;
                }
                html.is-mobile-device #deck .slide h3,
                html.is-mobile-device #deck .slide h4 {
                    font-size: 1.2rem !important;
                    line-height: 1.35 !important;
                }
                html.is-mobile-device #deck .slide p,
                html.is-mobile-device #deck .slide a {
                    font-size: 1.05rem !important;
                    line-height: 1.4 !important;
                }
                html.is-mobile-device #deck .slide span {
                    font-size: 0.95rem !important;
                }
            }

            .print-only-bar {
                display: none !important;
            }
        }

        @media print {
            @page {
                size: A4 portrait;
                margin: 0;
            }
            * {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
                color-adjust: exact !important;
            }
            html, body {
                display: block !important;
                width: 210mm !important;
                height: auto !important;
                min-height: 0 !important;
                overflow: visible !important;
                margin: 0 !important;
                padding: 0 !important;
                background: #ffffff !important;
            }
            header, nav, footer,
            #prevBtn, #nextBtn, #slideDotsContainer,
            #floatIgBtn, #floatWaBtn, #clientZoomModal,
            .no-print {
                display: none !important;
            }
            #deck {
                display: block !important;
                width: 210mm !important;
                max-width: 210mm !important;
                height: auto !important;
                min-height: 0 !important;
                overflow: visible !important;
                padding: 0 !important;
                margin: 0 !important;
                border: none !important;
                box-shadow: none !important;
            }
            #deck .slide {
                display: block !important;
                position: relative !important;
                width: 210mm !important;
                height: 296mm !important;
                min-height: 296mm !important;
                max-height: 296mm !important;
                padding: 0 !important;
                margin: 0 !important;
                border-radius: 0 !important;
                box-sizing: border-box !important;
                overflow: hidden !important;
                page-break-after: always !important;
                break-after: page !important;
            }
            #deck .slide:last-child {
                page-break-after: auto !important;
                break-after: auto !important;
            }
            .print-top-bar {
                display: flex !important;
                position: absolute !important;
                top: 11mm !important;
                left: 15mm !important;
                right: 15mm !important;
            }
            .slide-body-wrap {
                position: absolute !important;
                top: 24mm !important;
                bottom: 22mm !important;
                left: 15mm !important;
                right: 15mm !important;
                display: flex !important;
                flex-direction: column !important;
                justify-content: center !important;
                overflow: hidden !important;
            }
            .print-bottom-bar {
                display: flex !important;
                position: absolute !important;
                bottom: 10mm !important;
                left: 15mm !important;
                right: 15mm !important;
            }
            .print-img-single {
                max-height: 150mm !important;
                width: auto !important;
                max-width: 100% !important;
                margin: 0 auto !important;
            }
            .print-img-multi {
                max-height: 70mm !important;
                width: auto !important;
                max-width: 100% !important;
                margin: 0 auto !important;
            }
        }
    `;
    document.head.appendChild(style);
}

function injectPrintButtonInHeader() {
    if (document.getElementById('btnClientPrintPdf')) return;
    const currentNumEl = document.getElementById('currentSlideNum');
    const pillContainer = currentNumEl ? currentNumEl.parentElement : null;
    if (!pillContainer || !pillContainer.parentElement) return;

    const btn = document.createElement('button');
    btn.id = 'btnClientPrintPdf';
    btn.type = 'button';
    btn.title = 'Simpan / Cetak Proposal ke PDF';
    btn.className = 'no-print px-2.5 py-1 rounded-full bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/50 text-emerald-300 text-[11px] font-black tracking-wide transition cursor-pointer shrink-0';
    btn.innerHTML = '📄 PDF';
    btn.addEventListener('click', () => {
        const currentSlug = resolveSlug();
        const target = currentSlug
            ? `/event-pitch-print.html?brand=${encodeURIComponent(currentSlug)}`
            : '/event-pitch-print.html';
        window.location.href = target;
    });

    pillContainer.parentElement.insertBefore(btn, pillContainer);
}

function openClientZoomModal(url, caption = '') {
    let modal = document.getElementById('clientZoomModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'clientZoomModal';
        modal.className = 'fixed inset-0 z-[9999] bg-black/90 backdrop-blur-sm hidden flex-col items-center justify-center p-4 cursor-zoom-out';
        modal.innerHTML = `
            <button type="button" id="clientZoomCloseBtn" class="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-black">✕ Tutup</button>
            <img id="clientZoomImg" src="" alt="Preview" class="max-w-[95vw] max-h-[82vh] object-contain rounded-2xl shadow-2xl border border-white/20">
            <p id="clientZoomCap" class="mt-3 text-xs font-black uppercase tracking-wider text-cyan-300 text-center"></p>
        `;
        modal.addEventListener('click', () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        });
        document.body.appendChild(modal);
    }
    const imgEl = document.getElementById('clientZoomImg');
    const capEl = document.getElementById('clientZoomCap');
    if (imgEl) imgEl.src = url || '';
    if (capEl) {
        capEl.textContent = caption || '';
        capEl.style.display = caption ? 'block' : 'none';
    }
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}
window.openClientZoomModal = openClientZoomModal;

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
    injectPortraitAndPrintStyles();
    injectPrintButtonInHeader();

    const slug = resolveSlug();
    const deckEl = document.getElementById('deck');

    if (!slug) {
        deckEl.innerHTML = `
            <div class="text-center m-auto max-w-sm bg-slate-800/80 p-6 rounded-3xl border border-slate-700">
                <p class="text-3xl mb-2">🔍</p>
                <h1 class="text-lg font-black text-white mb-1.5">Link Proposal Tidak Valid</h1>
                <p class="text-xs text-slate-400">Pastikan Anda membuka tautan resmi proposal sponsorship dari F1Swimming.</p>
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
                <div class="text-center m-auto max-w-sm bg-slate-800/80 p-6 rounded-3xl border border-slate-700">
                    <p class="text-3xl mb-2">📭</p>
                    <h1 class="text-lg font-black text-white mb-1.5">Proposal Tidak Ditemukan</h1>
                    <p class="text-xs text-slate-400">Deck kemitraan untuk <span class="text-emerald-400 font-mono">${esc(slug)}</span> belum tersedia atau telah diperbarui.</p>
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

        const autoPrint = new URLSearchParams(window.location.search).get('print') === '1';
        if (autoPrint) {
            setTimeout(() => window.print(), 750);
        }
    } catch (err) {
        console.error(err);
        deckEl.innerHTML = `
            <div class="text-center m-auto max-w-sm bg-slate-800/80 p-6 rounded-3xl border border-red-800">
                <p class="text-2xl mb-1.5">⚠️</p>
                <p class="text-xs font-bold text-red-400">Gagal memuat slide: ${esc(err.message)}</p>
            </div>
        `;
    }
});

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
                <img src="${esc(brandLogoUrl)}" alt="${cleanBrand}" style="height:${logoHeight};width:auto;max-width:85px;object-fit:contain;" onerror="this.style.display='none'">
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

function buildAutoStartingBlockMockupHtml({ brandName = "Partner Brand", brandLogoUrl = "", eventName = "F1 Swimming Championship" }) {
    const cleanBrand = esc(brandName || "Partner Brand");
    const cleanEvent = esc((eventName || "F1 SWIMMING CHAMPIONSHIP").toUpperCase());

    const bridgeLogoHtml = brandLogoUrl
        ? `<img src="${esc(brandLogoUrl)}" alt="${cleanBrand}" style="height:22px;width:auto;max-width:96px;object-fit:contain;" onerror="this.style.display='none'">`
        : `<span style="font-size:10px;font-weight:900;color:#0f172a;letter-spacing:0.04em;text-transform:uppercase;">${cleanBrand}</span>`;

    const blockLogoHtml = brandLogoUrl
        ? `<img src="${esc(brandLogoUrl)}" alt="${cleanBrand}" style="height:14px;width:auto;max-width:56px;object-fit:contain;" onerror="this.style.display='none'">`
        : `<span style="font-size:7px;font-weight:900;color:#0f172a;text-transform:uppercase;line-height:1;">${cleanBrand}</span>`;

    const lanes = [1, 2, 3];

    return `
        <div style="width:100%;aspect-ratio:16/9.5;background:linear-gradient(180deg,#0f172a 0%,#172554 44%,#0284c7 45%,#0369a1 100%);border:2.5px solid #38bdf8;border-radius:14px;box-sizing:border-box;position:relative;overflow:hidden;box-shadow:0 14px 32px rgba(0,0,0,0.3);display:flex;flex-direction:column;justify-content:space-between;color:#ffffff;">

            <!-- 1. JEMBATAN START (OVERHEAD START BRIDGE) -->
            <div style="padding:8px 10px 0 10px;position:relative;z-index:2;">
                <div style="background:linear-gradient(90deg,#0f172a 0%,#1e3a8a 50%,#0f172a 100%);border:1.5px solid #fbbf24;border-radius:10px;padding:5px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;box-shadow:0 6px 16px rgba(0,0,0,0.35);">
                    <div style="text-align:left;min-width:0;">
                        <span style="display:inline-block;background:#fbbf24;color:#0f172a;font-size:6.5px;font-weight:900;padding:1.5px 5px;border-radius:4px;letter-spacing:0.08em;">JEMBATAN START</span>
                        <p style="font-size:7px;font-weight:800;color:#e0f2fe;margin:2px 0 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:110px;">${cleanEvent}</p>
                    </div>

                    <div style="background:#ffffff;border:1.5px solid #e2e8f0;border-radius:8px;padding:3px 10px;display:flex;align-items:center;gap:6px;box-shadow:0 2px 6px rgba(0,0,0,0.18);shrink:0;">
                        ${bridgeLogoHtml}
                        <span style="font-size:6.5px;font-weight:900;color:#1e40af;border-left:1px solid #cbd5e1;padding-left:6px;text-transform:uppercase;line-height:1.15;text-align:left;">OFFICIAL<br>START LINE</span>
                    </div>

                    <div style="text-align:right;min-width:0;">
                        <span style="display:inline-block;background:rgba(56,189,248,0.2);border:1px solid rgba(56,189,248,0.5);color:#7dd3fc;font-size:6.5px;font-weight:900;padding:1.5px 5px;border-radius:4px;">F1SWIMMING</span>
                        <p style="font-size:6.5px;font-weight:700;color:#bae6fd;margin:2px 0 0 0;">MAIN CAMERA VIEW</p>
                    </div>
                </div>
                <div style="display:flex;justify-content:space-between;padding:0 12px;">
                    <div style="width:6px;height:14px;background:repeating-linear-gradient(45deg,#475569,#475569 3px,#94a3b8 3px,#94a3b8 6px);"></div>
                    <div style="width:6px;height:14px;background:repeating-linear-gradient(45deg,#475569,#475569 3px,#94a3b8 3px,#94a3b8 6px);"></div>
                </div>
            </div>

            <!-- 2. POOL DECK & 3 STARTING BLOCKS -->
            <div style="position:relative;z-index:2;margin-top:auto;">
                <div style="background:linear-gradient(180deg,#cbd5e1 0%,#94a3b8 100%);border-top:2px solid #f8fafc;border-bottom:3px solid #0f172a;padding:4px 14px 6px 14px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;align-items:end;">
                    ${lanes.map(ln => `
                        <div style="display:flex;flex-direction:column;align-items:center;">
                            <div style="width:78%;height:7px;background:linear-gradient(90deg,#1e293b,#334155);border-top:2px solid #38bdf8;border-radius:4px 4px 0 0;display:flex;align-items:center;justify-content:space-between;padding:0 4px;">
                                <span style="font-size:5.5px;font-weight:900;color:#38bdf8;">LN ${ln}</span>
                                <span style="width:12px;height:2px;background:#fbbf24;border-radius:2px;"></span>
                            </div>
                            <div style="width:72%;background:linear-gradient(180deg,#f8fafc 0%,#e2e8f0 100%);border:1.5px solid #1e3a8a;border-radius:0 0 6px 6px;padding:3px 4px;box-shadow:0 4px 8px rgba(15,23,42,0.35);display:flex;flex-direction:column;align-items:center;gap:2px;">
                                <div style="width:100%;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #cbd5e1;padding-bottom:1px;">
                                    <span style="background:#0f172a;color:#ffffff;font-size:6.5px;font-weight:900;padding:0.5px 4px;border-radius:3px;">${ln}</span>
                                    <span style="font-size:5.5px;font-weight:800;color:#475569;text-transform:uppercase;">PARTNER</span>
                                </div>
                                <div style="height:17px;display:flex;align-items:center;justify-content:center;width:100%;">
                                    ${blockLogoHtml}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <!-- 3. LINTASAN KOLAM RENANG -->
                <div style="background:linear-gradient(180deg,#0284c7 0%,#0369a1 100%);padding:6px 14px 7px 14px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;position:relative;">
                    ${lanes.map(ln => `
                        <div style="text-align:center;border-left:2px dashed #fbbf24;border-right:2px dashed #fbbf24;padding:2px 0;">
                            <span style="display:inline-block;background:rgba(15,23,42,0.45);color:#e0f2fe;font-size:6.5px;font-weight:900;letter-spacing:0.1em;padding:1.5px 7px;border-radius:999px;">LINTASAN ${ln}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

function buildAutoUppPodiumMockupHtml({ brandName = "Partner Brand", brandLogoUrl = "", eventName = "F1 Swimming Championship" }) {
    const cleanBrand = esc(brandName || "Partner Brand");
    const cleanEvent = esc((eventName || "F1 SWIMMING CHAMPIONSHIP").toUpperCase());

    const heroLogo = brandLogoUrl
        ? `<img src="${esc(brandLogoUrl)}" alt="${cleanBrand}" style="height:22px;width:auto;max-width:88px;object-fit:contain;" onerror="this.style.display='none'">`
        : `<span style="font-size:9.5px;font-weight:900;color:#0f172a;letter-spacing:0.04em;text-transform:uppercase;white-space:nowrap;">${cleanBrand}</span>`;

    const gridSponsorCell = brandLogoUrl
        ? `<div style="display:flex;align-items:center;justify-content:center;padding:1.5px 3px;"><img src="${esc(brandLogoUrl)}" alt="${cleanBrand}" style="height:12px;width:auto;max-width:52px;object-fit:contain;" onerror="this.style.display='none'"></div>`
        : `<div style="display:flex;align-items:center;justify-content:center;padding:1.5px 3px;"><span style="font-size:6px;font-weight:900;color:#1e3a8a;text-transform:uppercase;letter-spacing:0.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:56px;">${cleanBrand}</span></div>`;

    const gridEventCell = `<div style="display:flex;align-items:center;justify-content:center;padding:1.5px 3px;"><span style="font-size:5.2px;font-weight:900;color:#0284c7;letter-spacing:0.06em;border:1px solid #bae6fd;background:#f0f9ff;padding:1px 4px;border-radius:3px;white-space:nowrap;">F1SWIMMING</span></div>`;

    const rowA = gridSponsorCell + gridEventCell + gridSponsorCell + gridEventCell;
    const rowB = gridEventCell + gridSponsorCell + gridEventCell + gridSponsorCell;

    return `
        <div style="width:100%;aspect-ratio:16/10;background:radial-gradient(circle at 55% 22%,#1e293b 0%,#0f172a 58%,#090d16 100%);border:2.5px solid #38bdf8;border-radius:14px;box-sizing:border-box;position:relative;overflow:hidden;box-shadow:0 14px 32px rgba(0,0,0,0.34);color:#ffffff;">

            <!-- AMBIENT ARENA FLOOR & SPOTLIGHT -->
            <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(56,189,248,0.08) 0%,transparent 52%,rgba(15,23,42,0.92) 68%,#060911 100%);pointer-events:none;"></div>

            <!-- KARPET PANGGUNG GELAP PERSPEKTIF 3/4 -->
            <div style="position:absolute;left:5%;right:4%;bottom:3%;height:34%;background:linear-gradient(135deg,#1e293b 0%,#0f172a 55%,#050811 100%);border:1.5px solid rgba(56,189,248,0.35);border-radius:6px;transform:perspective(500px) rotateX(56deg) rotateZ(-7deg);transform-origin:center bottom;box-shadow:0 10px 24px rgba(0,0,0,0.75);"></div>

            <!-- BACKDROP WALL BOX 3D PERSPEKTIF 3/4 -->
            <div style="position:absolute;left:8%;right:8%;top:6.5%;height:68%;display:flex;align-items:stretch;transform:perspective(780px) rotateY(15deg) skewY(-2.5deg);transform-origin:left center;z-index:2;">

                <!-- KETEBALAN RANGKA BOX SAMPING KIRI (3D DEPTH) -->
                <div style="width:15px;background:linear-gradient(180deg,#64748b 0%,#334155 48%,#1e293b 100%);border-left:1.5px solid #94a3b8;border-top:1.5px solid #94a3b8;border-bottom:2px solid #090d16;border-radius:4px 0 0 4px;box-shadow:-6px 10px 18px rgba(0,0,0,0.6);display:flex;flex-direction:column;justify-content:space-between;padding:6px 0;align-items:center;">
                    <span style="width:3px;height:14px;background:rgba(255,255,255,0.22);border-radius:2px;"></span>
                    <span style="width:3px;height:14px;background:rgba(255,255,255,0.14);border-radius:2px;"></span>
                </div>

                <!-- BIDANG DEPAN BACKDROP (HEADER NAVY + STEP-AND-REPEAT PUTIH) -->
                <div style="flex:1;display:flex;flex-direction:column;border-top:1.5px solid #60a5fa;border-right:1.5px solid #cbd5e1;border-bottom:2.5px solid #0f172a;border-radius:0 5px 5px 0;overflow:hidden;box-shadow:10px 14px 26px rgba(0,0,0,0.55);background:#ffffff;">

                    <!-- TOP HEADER BANNER -->
                    <div style="background:linear-gradient(120deg,#0f172a 0%,#1e3a8a 52%,#1d4ed8 100%);padding:6px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;border-bottom:2px solid #fbbf24;">
                        <div style="min-width:0;flex:1;">
                            <div style="display:flex;align-items:center;gap:4px;margin-bottom:2px;">
                                <span style="background:#0284c7;color:#ffffff;font-size:5.2px;font-weight:900;padding:1px 4px;border-radius:3px;letter-spacing:0.08em;">F1SWIMMING</span>
                                <span style="font-size:5.2px;font-weight:800;color:#fde68a;letter-spacing:0.08em;">UPP PODIUM STAGE</span>
                            </div>
                            <p style="font-size:8.5px;font-weight:900;color:#ffffff;letter-spacing:0.05em;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 3px rgba(0,0,0,0.4);">${cleanEvent}</p>
                        </div>

                        <!-- HERO SPONSOR PLAQUE DI HEADER -->
                        <div style="background:#ffffff;border:1.5px solid #fbbf24;border-radius:6px;padding:3px 7px;display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 3px 8px rgba(0,0,0,0.3);">
                            <span style="font-size:4.2px;font-weight:900;color:#1e40af;letter-spacing:0.08em;line-height:1;">PRESENTED BY</span>
                            ${heroLogo}
                        </div>
                    </div>

                    <!-- LOWER STEP-AND-REPEAT SPONSOR WALL -->
                    <div style="flex:1;background:linear-gradient(135deg,#ffffff 0%,#f8fafc 60%,#e2e8f0 100%);padding:5px 8px 22px 8px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">
                        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;align-items:center;">
                            ${rowA}
                        </div>
                        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;align-items:center;">
                            ${rowB}
                        </div>
                        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;align-items:center;">
                            ${rowA}
                        </div>

                        <!-- STRIP PARTNER BAWAH BACKDROP -->
                        <div style="border-top:1px solid #cbd5e1;padding-top:2px;display:flex;align-items:center;justify-content:space-between;font-size:5px;font-weight:900;color:#334155;letter-spacing:0.08em;">
                            <span>OFFICIAL PARTNER</span>
                            <span style="color:#0f172a;text-transform:uppercase;">${cleanBrand}</span>
                            <span>WALL OF FAME</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- PODIUM STAND JUARA 3D (2 - 1 - 3) PERSPEKTIF 3/4 -->
            <div style="position:absolute;bottom:6%;left:52%;transform:translateX(-48%) perspective(680px) rotateY(13deg) skewY(-2.2deg);width:64%;max-width:290px;z-index:4;filter:drop-shadow(0 10px 14px rgba(0,0,0,0.7));">
                <div style="display:grid;grid-template-columns:1fr 1.16fr 1fr;align-items:end;">

                    <!-- PODIUM 2 (KIRI) -->
                    <div style="display:flex;flex-direction:column;">
                        <div style="height:9px;background:linear-gradient(90deg,#60a5fa,#3b82f6);clip-path:polygon(12% 0%,100% 0%,100% 100%,0% 100%);"></div>
                        <div style="height:44px;background:linear-gradient(180deg,#1d70b8 0%,#14528f 100%);border-left:5px solid #1e3a8a;border-right:1px solid rgba(15,23,42,0.3);border-radius:0 0 0 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;">
                            <div style="width:22px;height:22px;border-radius:999px;background:#ffffff;color:#1d70b8;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 5px rgba(0,0,0,0.28);">2</div>
                            <span style="font-size:4.8px;font-weight:900;color:#dbeafe;letter-spacing:0.08em;">JUARA II</span>
                        </div>
                    </div>

                    <!-- PODIUM 1 (TENGAH - TERTINGGI) -->
                    <div style="display:flex;flex-direction:column;position:relative;z-index:2;">
                        <div style="height:10px;background:linear-gradient(90deg,#7dd3fc,#38bdf8);clip-path:polygon(8% 0%,92% 0%,100% 100%,0% 100%);"></div>
                        <div style="height:62px;background:linear-gradient(180deg,#2596de 0%,#1872b8 100%);border-left:6px solid #1e40af;box-shadow:0 0 14px rgba(0,0,0,0.28);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:0 4px;">
                            <div style="width:26px;height:26px;border-radius:999px;background:#ffffff;color:#2596de;font-size:14px;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 7px rgba(0,0,0,0.3);">1</div>
                            <span style="background:rgba(255,255,255,0.94);color:#0f172a;font-size:5px;font-weight:900;padding:1px 6px;border-radius:999px;max-width:92%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;">${cleanBrand}</span>
                        </div>
                    </div>

                    <!-- PODIUM 3 (KANAN) -->
                    <div style="display:flex;flex-direction:column;">
                        <div style="height:8px;background:linear-gradient(90deg,#3b82f6,#2563eb);clip-path:polygon(0% 0%,88% 0%,100% 100%,0% 100%);"></div>
                        <div style="height:34px;background:linear-gradient(180deg,#165aa6 0%,#0f3f78 100%);border-left:1px solid rgba(15,23,42,0.35);border-radius:0 0 4px 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;">
                            <div style="width:20px;height:20px;border-radius:999px;background:#ffffff;color:#165aa6;font-size:11px;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 5px rgba(0,0,0,0.28);">3</div>
                            <span style="font-size:4.6px;font-weight:900;color:#dbeafe;letter-spacing:0.08em;">JUARA III</span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    `;
}

function buildAutoJerseyMockupHtml({ brandName = "Partner Brand", brandLogoUrl = "", eventName = "F1 Swimming Championship" }) {
    const cleanBrand = esc(brandName || "Partner Brand");
    const cleanEvent = esc((eventName || "F1 SWIMMING CHAMPIONSHIP").toUpperCase());

    const frontMainLogo = brandLogoUrl
        ? `<img src="${esc(brandLogoUrl)}" alt="${cleanBrand}" style="height:20px;width:auto;max-width:74px;object-fit:contain;" onerror="this.style.display='none'">`
        : `<span style="font-size:8px;font-weight:900;color:#0f172a;text-transform:uppercase;line-height:1.1;">${cleanBrand}</span>`;

    const backMainLogo = brandLogoUrl
        ? `<img src="${esc(brandLogoUrl)}" alt="${cleanBrand}" style="height:24px;width:auto;max-width:84px;object-fit:contain;" onerror="this.style.display='none'">`
        : `<span style="font-size:9px;font-weight:900;color:#0f172a;text-transform:uppercase;line-height:1.1;">${cleanBrand}</span>`;

    const jerseySvg = (isBack = false) => `
        <svg viewBox="0 0 200 185" style="width:100%;height:100%;display:block;filter:drop-shadow(0 6px 12px rgba(15,23,42,0.22));">
            <defs>
                <linearGradient id="jerseyBody_${isBack ? 'b' : 'f'}" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#0f172a"/>
                    <stop offset="55%" stop-color="#1e3a8a"/>
                    <stop offset="100%" stop-color="#0f172a"/>
                </linearGradient>
            </defs>
            <path d="M66 16 L36 30 L14 66 L38 80 L52 58 L52 172 L148 172 L148 58 L162 80 L186 66 L164 30 L134 16 Q100 30 66 16 Z"
                  fill="url(#jerseyBody_${isBack ? 'b' : 'f'})" stroke="#38bdf8" stroke-width="2"/>
            <path d="M36 30 L52 58 L46 62 L30 34 Z" fill="#38bdf8"/>
            <path d="M164 30 L148 58 L154 62 L170 34 Z" fill="#fbbf24"/>
            <rect x="52" y="72" width="4" height="96" fill="#38bdf8" opacity="0.7"/>
            <rect x="144" y="72" width="4" height="96" fill="#fbbf24" opacity="0.7"/>
            ${isBack
                ? `<path d="M68 16 Q100 25 132 16 Q100 31 68 16 Z" fill="#38bdf8"/>`
                : `<path d="M68 16 Q100 38 132 16 L124 23 Q100 44 76 23 Z" fill="#fbbf24"/>
                   <rect x="97" y="29" width="6" height="22" rx="2" fill="#38bdf8"/>`
            }
        </svg>
    `;

    return `
        <div style="width:100%;aspect-ratio:16/9.5;background:linear-gradient(135deg,#ffffff 0%,#f8fafc 60%,#e0f2fe 100%);border:2.5px solid #1e3a8a;border-radius:14px;padding:8px 12px;box-sizing:border-box;position:relative;overflow:hidden;box-shadow:0 14px 32px rgba(0,0,0,0.28);color:#0f172a;display:flex;flex-direction:column;justify-content:space-between;">

            <!-- HEADER MOCKUP JERSEY -->
            <div style="text-align:center;border-bottom:1px dashed #cbd5e1;padding-bottom:4px;">
                <p style="font-size:9px;font-weight:900;letter-spacing:0.12em;color:#0f172a;text-transform:uppercase;margin:0;">OFFICIAL COMMITTEE JERSEY MOCKUP</p>
                <p style="font-size:6.5px;font-weight:700;color:#475569;margin:1px 0 0 0;">SERAGAM RESMI PANITIA — ${cleanEvent} × ${cleanBrand}</p>
            </div>

            <!-- 2 KOLOM: TAMPAK DEPAN & TAMPAK BELAKANG -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center;margin:auto 0;padding:2px 0;">

                <!-- SISI KIRI: TAMPAK DEPAN -->
                <div style="display:flex;flex-direction:column;align-items:center;">
                    <div style="position:relative;width:142px;height:132px;">
                        ${jerseySvg(false)}
                        <div style="position:absolute;top:38px;left:43px;right:43px;display:flex;align-items:center;justify-content:space-between;">
                            <span style="background:#0284c7;color:#ffffff;font-size:5px;font-weight:900;padding:1px 3px;border-radius:2px;">F1S</span>
                            <span style="background:#fbbf24;color:#0f172a;font-size:5px;font-weight:900;padding:1px 3px;border-radius:2px;">CREW</span>
                        </div>
                        <div style="position:absolute;top:56px;left:41px;right:41px;background:#ffffff;border-radius:6px;padding:3px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 5px rgba(0,0,0,0.25);">
                            <span style="font-size:4.5px;font-weight:900;color:#64748b;letter-spacing:0.06em;text-transform:uppercase;margin-bottom:1px;">OFFICIAL PARTNER</span>
                            ${frontMainLogo}
                        </div>
                    </div>
                    <p style="font-size:7px;font-weight:900;color:#0f172a;text-transform:uppercase;margin:2px 0 0 0;letter-spacing:0.05em;">TAMPAK DEPAN</p>
                    <p style="font-size:5.5px;font-weight:700;color:#64748b;margin:0;">(FRONT SIDE)</p>
                </div>

                <!-- SISI KANAN: TAMPAK BELAKANG -->
                <div style="display:flex;flex-direction:column;align-items:center;">
                    <div style="position:relative;width:142px;height:132px;">
                        ${jerseySvg(true)}
                        <div style="position:absolute;top:32px;left:38px;right:38px;text-align:center;">
                            <span style="display:block;font-size:8.5px;font-weight:900;color:#fbbf24;letter-spacing:0.14em;line-height:1;">PANITIA</span>
                            <span style="display:block;font-size:4.8px;font-weight:800;color:#bae6fd;letter-spacing:0.06em;margin-top:1px;">OFFICIAL COMMITTEE</span>
                        </div>
                        <div style="position:absolute;top:54px;left:39px;right:39px;background:#ffffff;border-radius:6px;padding:4px 5px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,0.25);">
                            <span style="font-size:4.5px;font-weight:900;color:#1e40af;letter-spacing:0.06em;text-transform:uppercase;margin-bottom:1px;">SUPPORTED BY</span>
                            ${backMainLogo}
                        </div>
                    </div>
                    <p style="font-size:7px;font-weight:900;color:#0f172a;text-transform:uppercase;margin:2px 0 0 0;letter-spacing:0.05em;">TAMPAK BELAKANG</p>
                    <p style="font-size:5.5px;font-weight:700;color:#64748b;margin:0;">(BACK SIDE)</p>
                </div>

            </div>

            <!-- FOOTER SPEC JERSEY -->
            <div style="display:flex;align-items:center;justify-content:center;gap:6px;border-top:1px dashed #cbd5e1;padding-top:3px;">
                <span style="background:#0f172a;color:#38bdf8;font-size:6px;font-weight:900;padding:1.5px 6px;border-radius:4px;">DRY-FIT UV PRO</span>
                <span style="background:#eff6ff;border:1px solid #bfdbfe;color:#1e3a8a;font-size:6px;font-weight:800;padding:1.5px 6px;border-radius:4px;">FULL SUBLIMATION PRINT</span>
                <span style="background:#fef3c7;border:1px solid #fde68a;color:#92400e;font-size:6px;font-weight:800;padding:1.5px 6px;border-radius:4px;">100% TIM PANITIA &amp; WASIT</span>
            </div>
        </div>
    `;
}

function getThemePalette(themeName) {
    const map = {
        navy: {
            bodyBg: '#0f172a',
            slideBgStyle: 'background: linear-gradient(145deg, #0f172a 0%, #172554 55%, #0f172a 100%); color: #f8fafc;',
            accentText: 'text-cyan-300',
            subAccentText: 'text-blue-300',
            pillClass: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50',
            cardClass: 'bg-white/10 border-white/20 text-white',
            featuredCardClass: 'bg-gradient-to-br from-blue-800/90 to-cyan-950/90 border-2 border-cyan-400 text-white',
            emeraldCardClass: 'bg-emerald-900/50 border-emerald-400/50 text-white',
            subTextClass: 'text-slate-200',
            mutedTextClass: 'text-slate-300'
        },
        emerald: {
            bodyBg: '#022c22',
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
            bodyBg: '#18120b',
            slideBgStyle: 'background: linear-gradient(145deg, #18120b 0%, #5c330a 55%, #1c1308 100%); color: #ffffff;',
            accentText: 'text-amber-300',
            subAccentText: 'text-yellow-200',
            pillClass: 'bg-amber-500/25 text-amber-200 border-amber-400/50',
            cardClass: 'bg-white/10 border-amber-300/30 text-white',
            featuredCardClass: 'bg-gradient-to-br from-amber-800/90 to-stone-900 border-2 border-amber-400 text-white',
            emeraldCardClass: 'bg-amber-950/70 border-amber-500/60 text-amber-50',
            subTextClass: 'text-amber-100',
            mutedTextClass: 'text-amber-200'
        },
        burgundy: {
            bodyBg: '#2a0813',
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
            bodyBg: '#f8fafc',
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
            bodyBg: '#facc15',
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

function renderAllSlides(rawCpWa) {
    const deckEl = document.getElementById('deck');
    document.getElementById('totalSlideNum').innerText = deckSlides.length;

    deckEl.innerHTML = deckSlides.map((slide, idx) => {
        const p = getThemePalette(slide.theme || 'navy');
        const items = Array.isArray(slide.items) ? slide.items : [];
        const layout = slide.layout || 'cover';
        const slideImgs = getSlideImagesClient(slide);
        const slideCaps = getSlideCaptionsClient(slide);
        const isLastSlide = idx === deckSlides.length - 1;
        const isExamplePlacement = (layout.startsWith('placement_') && layout !== 'placement_overview_12') || layout === 'brand_placement_view';

        const printTopChrome = `
            <div class="print-only-bar print-top-bar items-center justify-between pb-2 border-b border-current/20">
                <div class="flex items-center gap-2">
                    <span class="font-black text-xs tracking-widest uppercase">F1<span class="opacity-80">SWIMMING</span></span>
                    <span class="text-[10px] font-bold opacity-75">• ${esc(brandName)}</span>
                </div>
                <div class="flex items-center gap-2">
                    ${brandLogoUrl ? `<img src="${esc(brandLogoUrl)}" class="h-7 w-auto object-contain bg-white rounded-md px-1.5 py-0.5">` : ''}
                    <span class="text-[10px] font-mono font-bold opacity-80">Slide ${idx + 1} / ${deckSlides.length}</span>
                </div>
            </div>
        `;

        const printBottomChrome = `
            <div class="print-only-bar print-bottom-bar items-center justify-between pt-2 border-t border-current/20 text-[9px] opacity-80">
                <span class="font-bold uppercase tracking-widest">PT Teknologi Prestasi Indonesia • f1swimming.com</span>
                <span class="font-mono font-bold">Halaman ${idx + 1} dari ${deckSlides.length}</span>
            </div>
        `;

        const badgePill = slide.badge
            ? `<div class="mb-2"><span class="${p.pillClass} font-black px-3 py-1 rounded-full text-[10px] tracking-widest uppercase border inline-block">${esc(slide.badge)}</span></div>`
            : '';

        let contentHtml = '';

        if (layout === 'cover') {
            const partnerBox = brandLogoUrl
                ? `<div class="bg-white rounded-2xl px-4 py-3 shadow-xl inline-flex flex-col items-center justify-center border border-slate-200">
                        <img src="${esc(brandLogoUrl)}" alt="${esc(brandName)}" class="max-h-16 w-auto object-contain">
                        <span class="text-[9px] font-black uppercase tracking-widest text-slate-600 mt-1.5">OFFICIAL PARTNER CANDIDATE</span>
                   </div>`
                : `<div class="${p.cardClass} rounded-2xl px-5 py-3 border inline-block shadow-lg">
                        <p class="text-[9px] font-black uppercase tracking-widest ${p.mutedTextClass}">PREPARED EXCLUSIVELY FOR</p>
                        <p class="text-xl font-black ${p.accentText} mt-0.5">${esc(brandName)}</p>
                   </div>`;

            contentHtml = `
                <div class="text-center w-full">
                    ${badgePill}
                    <h1 class="text-2xl sm:text-3xl font-black mb-2 tracking-tight uppercase drop-shadow leading-tight">
                        ${esc(slide.title)}
                    </h1>
                    <h2 class="text-xs sm:text-sm font-semibold ${p.subTextClass} mb-4 leading-snug">
                        ${esc(slide.subtitle)}
                    </h2>

                    <div class="mb-4 flex flex-col items-center gap-2">
                        ${slideImgs[0] ? `<img src="${esc(slideImgs[0])}" class="print-img-single w-full h-40 object-cover rounded-2xl shadow-xl border border-white/20">` : partnerBox}
                        <p class="text-[10px] font-black tracking-widest uppercase ${p.accentText}">PT. Teknologi Prestasi Indonesia • <span class="underline">f1swimming.com</span></p>
                    </div>

                    ${items.length > 0 ? `
                        <div class="grid grid-cols-3 gap-2 text-left w-full">
                            ${items.slice(0, 3).map((it, i) => `
                                <div class="${p.cardClass} p-2.5 rounded-2xl border shadow">
                                    <p class="text-[8px] font-black uppercase tracking-wider ${i === 1 ? p.accentText : p.subAccentText} truncate">${esc(it.tag)}</p>
                                    <h3 class="text-[11px] font-black mt-0.5 leading-tight">${esc(it.heading)}</h3>
                                    <p class="${p.mutedTextClass} text-[9px] mt-0.5 leading-tight">${esc(it.desc)}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
        } else if (layout === 'problem_solution') {
            contentHtml = `
                <div class="w-full">
                    <div class="text-center mb-3.5">
                        ${badgePill}
                        <h2 class="text-xl sm:text-2xl font-black mb-1.5 tracking-tight leading-tight">${esc(slide.title)}</h2>
                        <p class="text-xs ${p.subTextClass} leading-snug">${esc(slide.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-3 text-left w-full">
                        ${items.map((it, i) => {
                            const isSol = i === 1;
                            const boxCls = isSol ? p.emeraldCardClass : p.cardClass;
                            const titleCls = isSol ? 'text-emerald-300' : 'text-rose-300';
                            const icon = isSol ? '🏊‍♂️' : '📊';
                            return `
                                <div class="${boxCls} p-4 rounded-2xl border shadow-lg">
                                    <div class="flex items-center gap-2 mb-1">
                                        <span class="text-lg">${icon}</span>
                                        <p class="text-[10px] font-black uppercase tracking-widest ${titleCls}">${esc(it.tag)}</p>
                                    </div>
                                    <h3 class="text-sm font-black mb-1 leading-snug">${esc(it.heading)}</h3>
                                    <p class="text-xs ${p.subTextClass} leading-relaxed">${esc(it.desc)}</p>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        } else if (layout === 'audience_stats') {
            contentHtml = `
                <div class="w-full">
                    <div class="text-center mb-3.5">
                        ${badgePill}
                        <h2 class="text-xl sm:text-2xl font-black mb-1.5 tracking-tight leading-tight">${esc(slide.title)}</h2>
                        <p class="text-xs ${p.subTextClass} leading-snug">${esc(slide.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-2.5 w-full text-left">
                        ${items.map((it, i) => `
                            <div class="${i === 0 ? p.featuredCardClass : p.cardClass} p-3.5 rounded-2xl border shadow-lg">
                                <p class="text-2xl font-black ${i === 0 ? 'text-emerald-300' : p.accentText} tracking-tight leading-none">${esc(it.tag)}</p>
                                <h3 class="text-sm font-black mt-1 leading-snug">${esc(it.heading)}</h3>
                                <p class="text-[11px] ${i === 0 ? 'text-blue-100' : p.subTextClass} leading-snug mt-1">${esc(it.desc)}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else if (layout === 'placement_overview_12') {
            contentHtml = `
                <div class="w-full">
                    <div class="text-center mb-2.5">
                        ${badgePill}
                        <h2 class="text-lg sm:text-xl font-black mb-1 tracking-tight leading-tight">${esc(slide.title)}</h2>
                        <p class="text-[11px] ${p.subTextClass} leading-snug">${esc(slide.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-2 gap-1.5 w-full text-left">
                        ${items.map(it => `
                            <div class="${p.cardClass} p-2 rounded-xl border shadow flex flex-col justify-between">
                                <div>
                                    <p class="text-[8px] font-black uppercase tracking-wider ${p.accentText} truncate">${esc(it.tag)}</p>
                                    <h4 class="text-[11px] font-black mt-0.5 leading-tight">${esc(it.heading)}</h4>
                                </div>
                                <p class="text-[9px] ${p.mutedTextClass} mt-0.5 leading-tight">${esc(it.desc)}</p>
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
                        <div onclick="window.openClientZoomModal('${esc(slideImgs[0])}', '${esc(cap)}')" title="Ketuk untuk perbesar gambar" class="cursor-zoom-in relative rounded-2xl overflow-hidden border border-white/25 bg-black/35 shadow-2xl p-2 flex items-center justify-center group">
                            <img src="${esc(slideImgs[0])}" alt="${esc(slide.title)}" class="print-img-single w-full max-h-[46dvh] object-contain rounded-xl transition-transform duration-200 group-hover:scale-[1.01]">
                            ${cap ? `<span class="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-lg bg-slate-950/85 text-cyan-300 border border-cyan-400/40 text-[10px] font-black uppercase">${esc(cap)}</span>` : ''}
                            <span class="no-print absolute top-2 right-2 px-2 py-0.5 rounded-md bg-slate-950/80 text-white/90 text-[9px] font-bold">🔍 Zoom</span>
                        </div>
                    </div>
                `;
            } else if (slideImgs.length > 1) {
                galleryHtml = `
                    <div class="grid grid-cols-1 gap-2 w-full">
                        ${slideImgs.map((url, i) => {
                            const cap = slideCaps[i] || `Contoh ${i + 1}`;
                            return `
                                <div onclick="window.openClientZoomModal('${esc(url)}', '${esc(cap)}')" title="Ketuk untuk perbesar gambar" class="cursor-zoom-in relative rounded-2xl overflow-hidden border border-white/25 bg-black/35 shadow-xl p-1.5 flex items-center justify-center group">
                                    <img src="${esc(url)}" alt="${esc(cap)}" class="print-img-multi w-full max-h-[22dvh] object-contain rounded-lg">
                                    <span class="absolute bottom-1.5 left-2 px-2 py-0.5 rounded bg-slate-950/85 text-cyan-300 border border-cyan-400/40 text-[9px] font-black uppercase">${esc(cap)}</span>
                                    <span class="no-print absolute top-1.5 right-2 px-1.5 py-0.5 rounded bg-slate-950/80 text-white/90 text-[8px] font-bold">🔍 Zoom</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                `;
            } else if (layout === 'placement_03') {
                galleryHtml = `
                    <div class="w-full space-y-1.5">
                        ${buildAutoCertificateMockupHtml({ brandName, brandLogoUrl, eventName, isPrint: false })}
                        <p class="text-[10px] font-bold ${p.mutedTextClass} text-center">✨ Auto-Preview Sertifikat Landscape (Logo ${esc(brandName)} &amp; 3 Tanda Tangan Resmi)</p>
                    </div>
                `;
            } else if (layout === 'placement_06') {
                galleryHtml = `
                    <div class="w-full space-y-1.5">
                        ${buildAutoStartingBlockMockupHtml({ brandName, brandLogoUrl, eventName })}
                        <p class="text-[10px] font-bold ${p.mutedTextClass} text-center">✨ Auto-Preview Jembatan Start &amp; Starting Block (Branding ${esc(brandName)})</p>
                    </div>
                `;
            } else if (layout === 'placement_07') {
                galleryHtml = `
                    <div class="w-full space-y-1.5">
                        ${buildAutoJerseyMockupHtml({ brandName, brandLogoUrl, eventName })}
                        <p class="text-[10px] font-bold ${p.mutedTextClass} text-center">✨ Auto-Preview Jersey Resmi Panitia Depan &amp; Belakang (${esc(brandName)})</p>
                    </div>
                `;
            } else if (layout === 'placement_10') {
                galleryHtml = `
                    <div class="w-full space-y-1.5">
                        ${buildAutoUppPodiumMockupHtml({ brandName, brandLogoUrl, eventName })}
                        <p class="text-[10px] font-bold ${p.mutedTextClass} text-center">✨ Auto-Preview Backdrop UPP &amp; Podium Juara 1–2–3 (${esc(brandName)})</p>
                    </div>
                `;
            } else {
                galleryHtml = `
                    <div class="${p.cardClass} w-full rounded-2xl border-2 border-dashed p-8 text-center">
                        <span class="text-3xl block mb-1.5">🖼️</span>
                        <p class="text-sm font-black uppercase">Contoh Visual Placement (${esc(brandName)})</p>
                        <p class="text-xs ${p.mutedTextClass} mt-1">Mockup visual untuk titik penempatan ini sedang disiapkan.</p>
                    </div>
                `;
            }

            contentHtml = `
                <div class="text-center w-full">
                    <div class="mb-3">
                        ${badgePill}
                        <h2 class="text-lg sm:text-xl font-black mb-1 tracking-tight leading-tight">${esc(slide.title)}</h2>
                        ${slide.subtitle ? `<p class="text-xs ${p.subTextClass} leading-snug">${esc(slide.subtitle)}</p>` : ''}
                    </div>
                    ${galleryHtml}
                    ${items.length > 0 ? `
                        <div class="grid grid-cols-1 gap-1.5 w-full mt-2.5 text-left">
                            ${items.map(it => `
                                <div class="${p.cardClass} px-3 py-2 rounded-xl border">
                                    <p class="text-[9px] font-black uppercase ${p.accentText}">${esc(it.tag)}</p>
                                    <p class="text-xs font-black">${esc(it.heading)}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
        } else if (layout === 'sponsorship_tiers') {
            contentHtml = `
                <div class="w-full">
                    <div class="text-center mb-2.5">
                        ${badgePill}
                        <h2 class="text-lg sm:text-xl font-black mb-0.5 tracking-tight leading-tight">${esc(slide.title)}</h2>
                        <p class="text-[11px] ${p.subTextClass} leading-snug">${esc(slide.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-2 w-full text-left">
                        ${items.map((it, i) => {
                            const tierWaLink = normalizeWhatsappUrl(rawCpWa, brandName, eventName, it.tag);
                            return `
                                <div class="${i === 0 ? p.featuredCardClass : p.cardClass} p-2.5 rounded-2xl border shadow flex items-center justify-between gap-2.5">
                                    <div class="min-w-0 flex-1">
                                        <div class="flex items-center gap-1.5 flex-wrap">
                                            <span class="text-[9px] font-black uppercase tracking-wider ${i === 0 ? 'text-amber-300' : p.accentText}">${esc(it.tag)}</span>
                                            ${i === 0 ? `<span class="bg-amber-400 text-slate-950 font-black px-1.5 py-0.2 text-[8px] rounded uppercase">50% OFF</span>` : ''}
                                        </div>
                                        <h3 class="text-xs font-black leading-tight mt-0.5">${esc(it.heading)}</h3>
                                        <p class="text-[10px] ${i === 0 ? 'text-blue-50' : p.subTextClass} leading-tight mt-0.5">${esc(it.desc)}</p>
                                    </div>
                                    <a href="${tierWaLink}" target="_blank" rel="noopener noreferrer" class="no-print shrink-0 px-2.5 py-2 rounded-xl ${i === 0 ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950' : 'bg-slate-700/90 hover:bg-emerald-600 text-white'} font-black text-[10px] uppercase tracking-wide transition">
                                        💬 Pilih
                                    </a>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        } else if (layout === 'ad_placement') {
            contentHtml = `
                <div class="w-full">
                    <div class="text-center mb-3">
                        ${badgePill}
                        <h2 class="text-lg sm:text-xl font-black mb-1 tracking-tight leading-tight">${esc(slide.title)}</h2>
                        <p class="text-xs ${p.subTextClass} leading-snug">${esc(slide.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-2 w-full text-left">
                        ${items.map(it => `
                            <div class="${p.cardClass} p-2.5 rounded-xl border flex items-start gap-2">
                                <span class="${p.accentText} font-black text-xs mt-0.5">✓</span>
                                <div>
                                    <p class="text-[9px] font-black uppercase tracking-wider ${p.subAccentText}">${esc(it.tag)}</p>
                                    <h4 class="text-xs font-black leading-snug">${esc(it.heading)}</h4>
                                    <p class="text-[10px] ${p.mutedTextClass} mt-0.5 leading-tight">${esc(it.desc)}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else if (layout === 'image_showcase') {
            contentHtml = `
                <div class="w-full">
                    <div class="text-center mb-3">
                        ${badgePill}
                        <h2 class="text-xl font-black leading-tight">${esc(slide.title)}</h2>
                        <p class="text-xs ${p.subTextClass} mt-1 leading-snug">${esc(slide.subtitle)}</p>
                    </div>
                    ${slideImgs.length > 0
                        ? `<div class="grid ${slideImgs.length > 1 ? 'grid-cols-2' : 'grid-cols-1'} gap-2 mb-3">
                            ${slideImgs.map((u, i) => `
                                <img onclick="window.openClientZoomModal('${esc(u)}', '${esc(slideCaps[i] || '')}')" src="${esc(u)}" class="${slideImgs.length > 1 ? 'print-img-multi' : 'print-img-single'} cursor-zoom-in w-full max-h-[34dvh] object-contain bg-black/35 rounded-2xl shadow-xl border border-white/20">
                            `).join('')}
                           </div>`
                        : `<div class="${p.cardClass} rounded-2xl border-2 border-dashed p-6 text-center mb-3">
                                <span class="text-3xl block mb-1">🏊‍♂️</span>
                                <p class="text-xs font-black uppercase">Dokumentasi Venue &amp; Atmosfer Event</p>
                           </div>`}
                    <div class="space-y-2 text-left">
                        ${items.map(it => `
                            <div class="${p.cardClass} p-2.5 rounded-xl border">
                                <p class="text-[9px] font-black uppercase tracking-widest ${p.accentText}">${esc(it.tag)}</p>
                                <h4 class="text-xs font-black mt-0.5">${esc(it.heading)}</h4>
                                <p class="text-[10px] ${p.mutedTextClass} mt-0.5">${esc(it.desc)}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else if (layout === 'closing_cta' || isLastSlide) {
            contentHtml = `
                <div class="text-center w-full">
                    ${badgePill}
                    <h2 class="text-xl sm:text-2xl font-black mb-1.5 tracking-tight leading-tight">${esc(slide.title)}</h2>
                    <p class="text-xs ${p.subTextClass} mb-3.5 leading-snug">${esc(slide.subtitle)}</p>

                    <div class="bg-slate-900/75 p-4 rounded-3xl border border-white/20 shadow-2xl text-left space-y-3">
                        ${items.length > 0 ? `
                            <div class="grid grid-cols-1 gap-2">
                                ${items.map(it => `
                                    <div class="bg-white/10 px-3 py-2.5 rounded-xl border border-white/15">
                                        <p class="text-[9px] font-black uppercase tracking-widest text-emerald-300">${esc(it.tag)}</p>
                                        <h4 class="text-xs font-black text-white mt-0.5">${esc(it.heading)}</h4>
                                        <p class="text-[10px] text-slate-200 leading-snug mt-0.5">${esc(it.desc)}</p>
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}

                        <div class="pt-2.5 border-t border-white/20 space-y-2.5">
                            <div>
                                <p class="text-[10px] font-black uppercase tracking-widest text-emerald-300">DIRECT PARTNERSHIP DESK</p>
                                <p class="text-xs font-black text-white">Eksklusif untuk ${esc(brandName)} • ${esc(eventName)}</p>
                            </div>
                            <div class="grid grid-cols-1 gap-2">
                                <a href="${adminAdsWaUrl}" target="_blank" rel="noopener noreferrer" class="w-full text-center px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-lg transition">
                                    💬 Hubungi Admin Ads F1Swimming
                                </a>
                                <a href="${eventIgUrl}" target="_blank" rel="noopener noreferrer" class="w-full text-center px-4 py-2 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 hover:opacity-90 text-white font-black text-xs shadow transition">
                                    📸 ${esc(eventIgHandle)}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            contentHtml = `
                <div class="text-center w-full">
                    ${badgePill}
                    <h2 class="text-xl sm:text-2xl font-black mb-1.5 tracking-tight leading-tight">${esc(slide.title)}</h2>
                    <p class="text-xs ${p.subTextClass} mb-3.5 leading-snug">${esc(slide.subtitle)}</p>
                    ${items.length > 0 ? `
                        <div class="grid grid-cols-1 gap-2.5 text-left w-full">
                            ${items.map(it => `
                                <div class="${p.cardClass} p-3.5 rounded-2xl border shadow">
                                    <p class="text-[9px] font-black uppercase tracking-widest ${p.accentText}">${esc(it.tag)}</p>
                                    <h4 class="text-sm font-black mt-0.5">${esc(it.heading)}</h4>
                                    <p class="text-xs ${p.mutedTextClass} mt-0.5 leading-snug">${esc(it.desc)}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
        }

        return `
            <div style="${p.slideBgStyle}" class="slide flex-col w-full m-auto" data-theme="${esc(slide.theme || 'navy')}" id="slide-${idx + 1}">
                ${printTopChrome}
                <div class="slide-body-wrap w-full my-auto">
                    ${contentHtml}
                </div>
                ${printBottomChrome}
            </div>
        `;
    }).join('');

    renderDots();
}

function renderDots() {
    const dotsBox = document.getElementById('slideDotsContainer');
    if (!dotsBox) return;
    dotsBox.innerHTML = deckSlides.map((_, idx) => `
        <button type="button" data-slide-idx="${idx}" aria-label="Slide ${idx + 1}" class="slide-dot h-2 rounded-full transition-all cursor-pointer ${idx === currentSlide ? 'w-5 bg-emerald-400' : 'w-2 bg-slate-600 hover:bg-slate-400'}"></button>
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
            nextBtn.innerHTML = '💬 Admin Ads &rarr;';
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
