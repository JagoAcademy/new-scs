import { supabaseClient } from './supabase.js';
import { renderSlideMarkup } from './event-pitch.js';

let deckSlides = [];
let currentIdx = 0;
let brandName = 'Partner Brand';
let logoUrl = '';
let cpName = 'Bpk/Ibu';

document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    let slug = params.get('brand');

    if (!slug) {
        const parts = window.location.pathname.split('/').filter(Boolean);
        if (parts.length >= 2 && parts[0] === 'event-pitch') {
            slug = parts[1];
        }
    }

    const loading = document.getElementById('loadingScreen');
    const errorScreen = document.getElementById('errorScreen');

    if (!slug) {
        loading.classList.add('hidden');
        errorScreen.classList.remove('hidden');
        errorScreen.classList.add('flex');
        return;
    }

    try {
        const { data, error } = await supabaseClient
            .from('sponsor_pitches')
            .select('*')
            .eq('pitch_slug', slug)
            .single();

        if (error || !data) throw new Error('Deck tidak ditemukan');

        brandName = data.company_name || 'Partner Brand';
        logoUrl = data.corporate_logo || '';
        cpName = data.cp_name || 'Bpk/Ibu';

        if (Array.isArray(data.slides_data) && data.slides_data.length > 0) {
            deckSlides = data.slides_data;
        } else if (typeof data.approach_message === 'string') {
            const parsed = JSON.parse(data.approach_message);
            if (parsed && Array.isArray(parsed.slides)) {
                deckSlides = parsed.slides;
                if (!logoUrl && parsed.brandLogoUrl) logoUrl = parsed.brandLogoUrl;
            }
        }

        if (!deckSlides || deckSlides.length === 0) throw new Error('Isi slide masih kosong');

        document.title = `Proposal Sponsorship — ${brandName} | F1 Swimming`;
        document.getElementById('deckCompanyTitle').innerText = `Proposal Partnership: ${brandName}`;

        if (logoUrl) {
            const navLogo = document.getElementById('navBrandLogo');
            navLogo.src = logoUrl;
            navLogo.classList.remove('hidden');
        }

        renderViewer();
        buildPrintPages();
        bindControls();

        loading.classList.add('hidden');
    } catch (err) {
        console.error(err);
        loading.classList.add('hidden');
        errorScreen.classList.remove('hidden');
        errorScreen.classList.add('flex');
    }
});

function renderViewer() {
    const stage = document.getElementById('clientSlideStage');
    stage.innerHTML = renderSlideMarkup(deckSlides[currentIdx], brandName, logoUrl, currentIdx + 1, deckSlides.length);

    document.getElementById('slideCounterBadge').innerText = `Slide ${currentIdx + 1} / ${deckSlides.length}`;
    document.getElementById('btnPrevSlide').disabled = currentIdx === 0;
    document.getElementById('btnNextSlide').disabled = currentIdx === deckSlides.length - 1;

    const strip = document.getElementById('clientThumbStrip');
    strip.innerHTML = deckSlides.map((s, idx) => `
        <button type="button" data-idx="${idx}" class="client-thumb px-3 py-2 rounded-xl border text-left shrink-0 transition ${idx === currentIdx ? 'bg-cyan-500/20 border-cyan-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600'}">
            <p class="text-[10px] font-black uppercase">Slide ${idx + 1}</p>
            <p class="text-[10px] truncate max-w-[140px]">${s.title || 'Canvas'}</p>
        </button>
    `).join('');

    strip.querySelectorAll('.client-thumb').forEach(btn => {
        btn.addEventListener('click', () => {
            currentIdx = Number(btn.dataset.idx);
            renderViewer();
        });
    });
}

function buildPrintPages() {
    const printBox = document.getElementById('printAllSlides');
    printBox.innerHTML = deckSlides.map((s, idx) => `
        <div class="print-slide-page">
            ${renderSlideMarkup(s, brandName, logoUrl, idx + 1, deckSlides.length)}
        </div>
    `).join('');
}

function bindControls() {
    document.getElementById('btnPrevSlide').addEventListener('click', () => {
        if (currentIdx > 0) { currentIdx--; renderViewer(); }
    });

    document.getElementById('btnNextSlide').addEventListener('click', () => {
        if (currentIdx < deckSlides.length - 1) { currentIdx++; renderViewer(); }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            if (currentIdx < deckSlides.length - 1) { currentIdx++; renderViewer(); }
        } else if (e.key === 'ArrowLeft') {
            if (currentIdx > 0) { currentIdx--; renderViewer(); }
        }
    });

    // Swipe support untuk HP
    let touchStartX = 0;
    const stage = document.getElementById('clientSlideStage');
    stage.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (diff < -45 && currentIdx < deckSlides.length - 1) { currentIdx++; renderViewer(); }
        if (diff > 45 && currentIdx > 0) { currentIdx--; renderViewer(); }
    }, { passive: true });

    document.getElementById('btnFullscreen').addEventListener('click', () => {
        const el = document.getElementById('clientSlideStage');
        if (el.requestFullscreen) el.requestFullscreen();
    });

    document.getElementById('btnPrintPdf').addEventListener('click', () => window.print());

    document.getElementById('btnDiscussWa').addEventListener('click', () => {
        const msg = `Halo tim F1 Swimming, saya ${cpName} dari ${brandName}. Saya sudah meninjau Proposal Slide Event Sponsorship dan tertarik berdiskusi lebih lanjut.`;
        window.open(`https://wa.me/6283146851999?text=${encodeURIComponent(msg)}`, '_blank');
    });
}
