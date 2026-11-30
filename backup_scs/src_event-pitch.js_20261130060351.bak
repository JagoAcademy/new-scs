import { supabaseClient } from './supabase.js';

let currentUser = null;
let allEvents = [];
let savedDecks = [];
let brandLogoUrl = '';
let activeSlideIndex = 0;

const LAYOUT_LABELS = {
    cover: 'Cover Proposal (Hero)',
    problem_solution: 'Problem & Solusi Ad-Tech',
    audience_stats: 'Statistik & Target Audiens',
    sponsorship_tiers: 'Paket Sponsorship (3 Tier)',
    ad_placement: 'Simulasi Penempatan Brand',
    image_showcase: 'Visual / Foto Event',
    closing_cta: 'Closing & CTA WhatsApp'
};

function esc(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function createDefaultSlide(index = 0, brandName = 'Partner Brand', eventName = 'F1 Swimming Championship') {
    if (index === 0) {
        return {
            id: 'slide_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            layout: 'cover',
            theme: 'navy',
            badge: 'EXCLUSIVE SPONSORSHIP PROPOSAL',
            title: `${eventName} x ${brandName}`,
            subtitle: 'Kolaborasi strategis menjangkau ribuan atlet muda, orang tua, dan komunitas renang aktif secara terukur.',
            imageUrl: '',
            items: [
                { tag: 'LOKASI', heading: 'Surabaya & Jawa Timur', desc: 'Kompetisi Aquatik Berstandar Digital' },
                { tag: 'AUDIENS', heading: '1.500+ Atlet & Keluarga', desc: 'Engagement Tinggi Sepanjang Event' },
                { tag: 'TEKNOLOGI', heading: 'Live Result & Ad-Tech', desc: 'Eksposur Real-Time di Smartphone' }
            ]
        };
    }
    return {
        id: 'slide_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        layout: 'audience_stats',
        theme: 'navy',
        badge: `CANVAS ${index + 1}`,
        title: 'Mengapa Bermitra di Event Ini?',
        subtitle: 'Paparan brand langsung di momen paling emosional dan krusial bagi orang tua & atlet.',
        imageUrl: '',
        items: [
            { tag: '500+', heading: 'Atlet Kompetisi', desc: 'Kelompok Umur 6–18 Tahun' },
            { tag: '2.000+', heading: 'Pengunjung & Orang Tua', desc: 'Decision Maker Pembelian Keluarga' },
            { tag: '35.000+', heading: 'Pageview Live Result', desc: 'Di-refresh berkali-kali saat lomba' }
        ]
    };
}

function createFiveStarterSlides(brandName = 'Partner Brand', eventName = 'F1 Swimming Championship') {
    return [
        createDefaultSlide(0, brandName, eventName),
        {
            id: 's2_' + Date.now(),
            layout: 'problem_solution',
            theme: 'navy',
            badge: 'THE OPPORTUNITY',
            title: 'Bukan Sekadar Spanduk di Pinggir Kolam',
            subtitle: 'Kami menggabungkan branding fisik di venue dengan injeksi iklan digital presisi di sistem Live Result.',
            imageUrl: '',
            items: [
                { tag: 'MASALAH UMUM', heading: 'Sponsorship Konvensional Sulit Diukur', desc: 'Logo hanya tercetak di backdrop tanpa interaksi langsung ke smartphone audiens.' },
                { tag: 'SOLUSI F1 SWIMMING', heading: 'On-Venue + Real-Time Digital Ads', desc: 'Brand tampil di setiap nomor lomba, sertifikat digital, dan area start/finish kolam.' }
            ]
        },
        {
            id: 's3_' + Date.now(),
            layout: 'audience_stats',
            theme: 'emerald',
            badge: 'AUDIENCE INSIGHT',
            title: 'Profil & Jangkauan Audiens Kompetisi',
            subtitle: 'Segmen keluarga aktif peduli kesehatan, nutrisi, pendidikan, dan gaya hidup olahraga.',
            imageUrl: '',
            items: [
                { tag: '72%', heading: 'Orang Tua & Keluarga', desc: 'Hadir mendampingi penuh dari pagi hingga sore' },
                { tag: '30+ Klub', heading: 'Kontingen Peserta', desc: 'Jaringan pelatih dan komunitas se-Jawa Timur' },
                { tag: '100% Digital', heading: 'Startlist & Live Timing', desc: 'Akses wajib via HP seluruh peserta & penonton' }
            ]
        },
        {
            id: 's4_' + Date.now(),
            layout: 'sponsorship_tiers',
            theme: 'gold',
            badge: 'INVESTMENT PACKAGES',
            title: `Pilihan Paket Kemitraan ${brandName}`,
            subtitle: 'Skema fleksibel yang dapat disesuaikan dengan target KPI kampanye brand Anda.',
            imageUrl: '',
            items: [
                { tag: 'SILVER PARTNER', heading: 'Rp 3.500.000', desc: 'Logo di Live Result 5 Nomor Lomba, Adlibs MC 4x, Booth/Umbul-umbul Venue.' },
                { tag: 'GOLD PARTNER', heading: 'Rp 7.500.000', desc: 'Logo di Semua Nomor Lomba, Banner Pop-Up Digital, Booth Strategis 3x3m, Adlibs 10x.' },
                { tag: 'TITLE SPONSOR', heading: 'Rp 15.000.000', desc: 'Nama Brand di Judul Event, Eksklusif Kategori Produk, Branding Podium & E-Sertifikat.' }
            ]
        },
        {
            id: 's5_' + Date.now(),
            layout: 'closing_cta',
            theme: 'navy',
            badge: 'LET’S COLLABORATE',
            title: `Siap Mengamankan Slot Eksklusif untuk ${brandName}?`,
            subtitle: 'Slot per kategori industri dibatasi agar brand Anda tampil dominan tanpa kompetitor langsung.',
            imageUrl: '',
            items: [
                { tag: 'STEP 1', heading: 'Pilih Paket / Custom Benefit', desc: 'Sesuaikan kebutuhan aktivasi produk & target audiens' },
                { tag: 'STEP 2', heading: 'Kirim Aset Logo & Link CTA', desc: 'Tim kami siapkan integrasi digital & produksi venue' },
                { tag: 'STEP 3', heading: 'Laporan Performa Pasca-Event', desc: 'Data impresi, klik digital, dan dokumentasi lengkap' }
            ]
        }
    ];
}

let slides = [createDefaultSlide(0)];

async function compressImage(file, maxWidth = 1280, quality = 0.8) {
    return new Promise((resolve) => {
        const img = new Image();
        const reader = new FileReader();
        reader.onload = (e) => { img.src = e.target.result; };
        img.onload = () => {
            const scale = Math.min(1, maxWidth / img.width);
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            canvas.toBlob((blob) => resolve(blob || file), 'image/jpeg', quality);
        };
        img.onerror = () => resolve(file);
        reader.readAsDataURL(file);
    });
}

async function uploadToSponsorBucket(file, prefix = 'pitch_asset') {
    const compressed = await compressImage(file);
    const fileName = `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}.jpg`;
    const filePath = `event_pitches/${fileName}`;
    const { error } = await supabaseClient.storage.from('sponsor-ads').upload(filePath, compressed, {
        contentType: 'image/jpeg',
        upsert: true
    });
    if (error) throw error;
    const { data } = supabaseClient.storage.from('sponsor-ads').getPublicUrl(filePath);
    return data.publicUrl;
}

document.addEventListener('DOMContentLoaded', async () => {
    const savedWfhUser = localStorage.getItem('wfh_user') || sessionStorage.getItem('wfh_user');
    const { data: { session } } = await supabaseClient.auth.getSession();

    if (savedWfhUser) {
        currentUser = JSON.parse(savedWfhUser);
        currentUser.id = currentUser.admin_id;
    } else if (session) {
        currentUser = session.user;
    } else {
        alert('Akses ditolak. Wajib Login terlebih dahulu!');
        window.location.href = '/auth.html';
        return;
    }

    await loadInitialData();
    bindEvents();
    renderAll();
});

async function loadInitialData() {
    try {
        const [{ data: events }, { data: pitches }] = await Promise.all([
            supabaseClient.from('events').select('id, event_name, event_date, kota, provinsi').order('id', { ascending: false }).limit(50),
            supabaseClient.from('sponsor_pitches').select('*').order('created_at', { ascending: false }).limit(100)
        ]);

        allEvents = events || [];
        const selEv = document.getElementById('selectRefEvent');
        allEvents.forEach(ev => {
            selEv.innerHTML += `<option value="${ev.id}">${esc(ev.event_name)} (${esc(ev.kota || 'Indonesia')})</option>`;
        });

        savedDecks = (pitches || []).filter(p => {
            if (p.target_type === 'event_deck') return true;
            if (Array.isArray(p.slides_data) && p.slides_data.length > 0) return true;
            if (typeof p.approach_message === 'string' && p.approach_message.includes('"__is_event_deck":true')) return true;
            return false;
        });

        const selHist = document.getElementById('selectPitchHistory');
        savedDecks.forEach(d => {
            selHist.innerHTML += `<option value="${d.id}">${esc(d.company_name)} (/event-pitch/${esc(d.pitch_slug)})</option>`;
        });
    } catch (err) {
        console.error('Gagal memuat data awal:', err);
    }
}

function bindEvents() {
    const inputBrandName = document.getElementById('inputBrandName');
    const inputPitchSlug = document.getElementById('inputPitchSlug');

    document.getElementById('btnToggleMeta').addEventListener('click', () => {
        document.getElementById('metaDrawer').classList.toggle('hidden');
    });

    inputBrandName.addEventListener('input', () => {
        const slug = inputBrandName.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        inputPitchSlug.value = slug;
        updateSlugHeader();
        renderStage();
    });

    inputPitchSlug.addEventListener('input', updateSlugHeader);

    document.getElementById('selectRefEvent').addEventListener('change', (e) => {
        const ev = allEvents.find(item => String(item.id) === String(e.target.value));
        if (!ev) return;
        const brandName = inputBrandName.value.trim() || 'Partner Brand';
        slides[0].title = `${ev.event_name} x ${brandName}`;
        if (slides[0].items && slides[0].items[0]) {
            slides[0].items[0].heading = [ev.kota, ev.provinsi].filter(Boolean).join(', ') || 'Indonesia';
            if (ev.event_date) slides[0].items[0].desc = `Tanggal Pelaksanaan: ${ev.event_date}`;
        }
        renderAll();
    });

    document.getElementById('selectPitchHistory').addEventListener('change', (e) => {
        const deck = savedDecks.find(d => String(d.id) === String(e.target.value));
        if (!deck) return;
        inputBrandName.value = deck.company_name || '';
        inputPitchSlug.value = deck.pitch_slug || '';
        document.getElementById('inputPicName').value = deck.cp_name || '';
        document.getElementById('inputPicWa').value = deck.cp_wa || '';
        brandLogoUrl = deck.corporate_logo || '';

        let parsedSlides = null;
        if (Array.isArray(deck.slides_data) && deck.slides_data.length > 0) {
            parsedSlides = deck.slides_data;
        } else if (typeof deck.approach_message === 'string') {
            try {
                const parsed = JSON.parse(deck.approach_message);
                if (parsed && Array.isArray(parsed.slides)) parsedSlides = parsed.slides;
            } catch (_) {}
        }

        if (parsedSlides && parsedSlides.length > 0) {
            slides = parsedSlides;
            activeSlideIndex = 0;
        }
        updateSlugHeader();
        showClientLinks(deck.pitch_slug);
        renderAll();
    });

    document.getElementById('inputBrandLogo').addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            brandLogoUrl = await uploadToSponsorBucket(file, 'brand_logo');
            renderStage();
        } catch (err) {
            alert('Gagal upload logo: ' + err.message);
        }
    });

    document.getElementById('btnAddCanvas').addEventListener('click', () => {
        const brandName = inputBrandName.value.trim() || 'Partner Brand';
        slides.push(createDefaultSlide(slides.length, brandName));
        activeSlideIndex = slides.length - 1;
        renderAll();
    });

    document.getElementById('btnAutoTemplate5').addEventListener('click', () => {
        if (!confirm('Isi workspace dengan 5 Canvas Template Proposal lengkap? (Canvas saat ini akan diganti)')) return;
        const brandName = inputBrandName.value.trim() || 'Partner Brand';
        const evId = document.getElementById('selectRefEvent').value;
        const ev = allEvents.find(item => String(item.id) === String(evId));
        slides = createFiveStarterSlides(brandName, ev ? ev.event_name : 'F1 Swimming Championship');
        activeSlideIndex = 0;
        renderAll();
    });

    document.getElementById('btnDuplicateSlide').addEventListener('click', () => {
        const copy = JSON.parse(JSON.stringify(slides[activeSlideIndex]));
        copy.id = 'slide_' + Date.now();
        slides.splice(activeSlideIndex + 1, 0, copy);
        activeSlideIndex++;
        renderAll();
    });

    document.getElementById('btnDeleteSlide').addEventListener('click', () => {
        if (slides.length <= 1) return alert('Minimal harus ada 1 Canvas!');
        slides.splice(activeSlideIndex, 1);
        activeSlideIndex = Math.max(0, activeSlideIndex - 1);
        renderAll();
    });

    document.getElementById('btnMoveSlidePrev').addEventListener('click', () => {
        if (activeSlideIndex <= 0) return;
        [slides[activeSlideIndex - 1], slides[activeSlideIndex]] = [slides[activeSlideIndex], slides[activeSlideIndex - 1]];
        activeSlideIndex--;
        renderAll();
    });

    document.getElementById('btnMoveSlideNext').addEventListener('click', () => {
        if (activeSlideIndex >= slides.length - 1) return;
        [slides[activeSlideIndex + 1], slides[activeSlideIndex]] = [slides[activeSlideIndex], slides[activeSlideIndex + 1]];
        activeSlideIndex++;
        renderAll();
    });

    // Inspector Bindings (Live update stage tanpa menghilangkan fokus input)
    document.getElementById('propLayout').addEventListener('change', (e) => {
        slides[activeSlideIndex].layout = e.target.value;
        renderFilmstrip();
        renderStage();
    });

    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            slides[activeSlideIndex].theme = btn.dataset.theme;
            updateThemeButtonsUI(btn.dataset.theme);
            renderFilmstrip();
            renderStage();
        });
    });

    document.getElementById('propBadge').addEventListener('input', (e) => {
        slides[activeSlideIndex].badge = e.target.value;
        renderStage();
    });

    document.getElementById('propTitle').addEventListener('input', (e) => {
        slides[activeSlideIndex].title = e.target.value;
        renderFilmstrip();
        renderStage();
    });

    document.getElementById('propSubtitle').addEventListener('input', (e) => {
        slides[activeSlideIndex].subtitle = e.target.value;
        renderStage();
    });

    document.getElementById('btnAddSlideItem').addEventListener('click', () => {
        const s = slides[activeSlideIndex];
        if (!Array.isArray(s.items)) s.items = [];
        s.items.push({ tag: 'HIGHLIGHT', heading: 'Poin Keunggulan Baru', desc: 'Deskripsi singkat benefit untuk brand.' });
        renderInspectorItems();
        renderStage();
    });

    document.getElementById('propSlideImage').addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            const url = await uploadToSponsorBucket(file, 'slide_visual');
            slides[activeSlideIndex].imageUrl = url;
            document.getElementById('btnClearSlideImage').classList.remove('hidden');
            renderStage();
        } catch (err) {
            alert('Gagal upload gambar slide: ' + err.message);
        }
    });

    document.getElementById('btnClearSlideImage').addEventListener('click', () => {
        slides[activeSlideIndex].imageUrl = '';
        document.getElementById('propSlideImage').value = '';
        document.getElementById('btnClearSlideImage').classList.add('hidden');
        renderStage();
    });

    document.getElementById('btnSaveDeck').addEventListener('click', saveDeckToSupabase);

    document.getElementById('btnCopyLink').addEventListener('click', () => {
        const slug = document.getElementById('inputPitchSlug').value.trim();
        const url = `https://f1swimming.com/event-pitch/${slug}`;
        navigator.clipboard.writeText(url);
        alert(`Link Proposal Slide disalin:\n${url}`);
    });

    document.getElementById('btnSendWaDeck').addEventListener('click', () => {
        const brand = document.getElementById('inputBrandName').value.trim() || 'Partner Brand';
        const pic = document.getElementById('inputPicName').value.trim() || 'Bpk/Ibu';
        const wa = document.getElementById('inputPicWa').value.trim();
        const slug = document.getElementById('inputPitchSlug').value.trim();
        if (!slug) return alert('Isi Custom URL slug terlebih dahulu!');
        const link = `https://f1swimming.com/event-pitch/${slug}`;
        const text = `Halo ${pic},\n\nBerikut kami kirimkan Deck Proposal Sponsorship eksklusif untuk *${brand}* dari F1 Swimming.\n\nSilakan buka slide presentasinya di sini:\n👉 ${link}\n\nTerima kasih!`;
        if (wa) {
            window.open(`https://wa.me/${wa.replace(/^0/, '62')}?text=${encodeURIComponent(text)}`, '_blank');
        } else {
            navigator.clipboard.writeText(text);
            alert('Nomor WA kosong, pesan outreach + link slide sudah disalin ke clipboard!');
        }
    });
}

function updateSlugHeader() {
    const slug = document.getElementById('inputPitchSlug').value.trim() || 'brand';
    document.getElementById('headerSlugPreview').innerText = `f1swimming.com/event-pitch/${slug}`;
}

function showClientLinks(slug) {
    const btnPrev = document.getElementById('btnPreviewClient');
    const btnCopy = document.getElementById('btnCopyLink');
    btnPrev.href = `/event-pitch-client.html?brand=${encodeURIComponent(slug)}`;
    btnPrev.classList.remove('hidden');
    btnCopy.classList.remove('hidden');
}

async function saveDeckToSupabase() {
    const brandName = document.getElementById('inputBrandName').value.trim();
    const slug = document.getElementById('inputPitchSlug').value.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    const picName = document.getElementById('inputPicName').value.trim() || 'Tim Brand';
    const picWa = document.getElementById('inputPicWa').value.trim();

    if (!brandName || !slug) {
        alert('Nama Brand dan Custom URL Slug wajib diisi!');
        return;
    }

    const btn = document.getElementById('btnSaveDeck');
    btn.disabled = true;
    btn.innerText = '⏳ Menyimpan...';

    const deckJSON = {
        __is_event_deck: true,
        brandName,
        brandLogoUrl,
        slides
    };

    const basePayload = {
        target_type: 'event_deck',
        company_name: brandName,
        brand_ids: [],
        cp_name: picName,
        cp_wa: picWa,
        cp_email: '',
        pitch_slug: slug,
        corporate_logo: brandLogoUrl || null,
        approach_message: JSON.stringify(deckJSON),
        created_by: currentUser?.id || null
    };

    try {
        // Coba simpan ke slides_data jika kolom tersedia, fallback otomatis ke approach_message JSON
        let { error } = await supabaseClient
            .from('sponsor_pitches')
            .upsert({ ...basePayload, slides_data: slides }, { onConflict: 'pitch_slug' });

        if (error && String(error.message || '').includes('slides_data')) {
            const retry = await supabaseClient
                .from('sponsor_pitches')
                .upsert(basePayload, { onConflict: 'pitch_slug' });
            error = retry.error;
        }

        if (error) throw error;

        showClientLinks(slug);
        const banner = document.getElementById('saveBanner');
        banner.className = 'max-w-7xl mx-auto mt-3 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex flex-wrap items-center justify-between gap-2';
        banner.innerHTML = `<span>✅ Proposal Slide berhasil dipublikasikan! URL Brand: <strong class="font-mono text-white">https://f1swimming.com/event-pitch/${esc(slug)}</strong></span>
            <a href="/event-pitch-client.html?brand=${encodeURIComponent(slug)}" target="_blank" class="px-3 py-1 bg-emerald-600 text-white rounded-lg font-black">Buka Output Brand &raquo;</a>`;
    } catch (err) {
        alert('Gagal menyimpan deck: ' + err.message);
    } finally {
        btn.disabled = false;
        btn.innerText = '💾 Simpan Deck';
    }
}

function renderAll() {
    renderFilmstrip();
    renderInspector();
    renderStage();
}

function renderFilmstrip() {
    const container = document.getElementById('canvasListContainer');
    container.innerHTML = slides.map((s, idx) => {
        const active = idx === activeSlideIndex;
        return `
            <button type="button" data-idx="${idx}" class="canvas-thumb min-w-[130px] lg:w-full text-left p-2 rounded-xl border transition shrink-0 ${active ? 'bg-slate-800 border-cyan-400 ring-2 ring-cyan-400/30' : 'bg-slate-950 border-slate-800 hover:border-slate-600'}">
                <div class="flex items-center justify-between mb-1">
                    <span class="text-[10px] font-black uppercase ${active ? 'text-cyan-300' : 'text-slate-400'}">Canvas ${idx + 1}</span>
                    <span class="text-[9px] font-mono text-slate-500">${esc(s.theme)}</span>
                </div>
                <div class="aspect-video rounded-lg bg-slate-900 border border-slate-800 p-2 flex flex-col justify-between overflow-hidden">
                    <p class="text-[9px] font-black text-white line-clamp-2 leading-tight">${esc(s.title || 'Untitled Canvas')}</p>
                    <span class="text-[8px] text-slate-400 truncate">${esc(LAYOUT_LABELS[s.layout] || s.layout)}</span>
                </div>
            </button>
        `;
    }).join('');

    container.querySelectorAll('.canvas-thumb').forEach(btn => {
        btn.addEventListener('click', () => {
            activeSlideIndex = Number(btn.dataset.idx);
            renderAll();
        });
    });
}

function renderInspector() {
    const s = slides[activeSlideIndex];
    document.getElementById('activeCanvasLabel').innerText = `Canvas ${activeSlideIndex + 1} / ${slides.length}`;
    document.getElementById('activeLayoutTag').innerText = LAYOUT_LABELS[s.layout] || s.layout;
    document.getElementById('propLayout').value = s.layout || 'cover';
    document.getElementById('propBadge').value = s.badge || '';
    document.getElementById('propTitle').value = s.title || '';
    document.getElementById('propSubtitle').value = s.subtitle || '';
    updateThemeButtonsUI(s.theme || 'navy');

    const clearBtn = document.getElementById('btnClearSlideImage');
    if (s.imageUrl) clearBtn.classList.remove('hidden');
    else clearBtn.classList.add('hidden');

    renderInspectorItems();
}

function renderInspectorItems() {
    const s = slides[activeSlideIndex];
    const box = document.getElementById('propItemsContainer');
    const items = Array.isArray(s.items) ? s.items : [];

    box.innerHTML = items.map((item, i) => `
        <div class="p-2.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
            <div class="flex items-center justify-between gap-1">
                <input type="text" data-i="${i}" data-field="tag" value="${esc(item.tag)}" placeholder="Label / Harga" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] font-black text-cyan-300">
                <button type="button" data-i="${i}" class="btn-del-item px-2 py-1 text-red-400 hover:text-red-300 text-xs font-black">&times;</button>
            </div>
            <input type="text" data-i="${i}" data-field="heading" value="${esc(item.heading)}" placeholder="Judul Kartu" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[11px] font-bold text-white">
            <textarea rows="2" data-i="${i}" data-field="desc" placeholder="Keterangan" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] text-slate-300">${esc(item.desc)}</textarea>
        </div>
    `).join('');

    box.querySelectorAll('.item-input').forEach(el => {
        el.addEventListener('input', (e) => {
            const idx = Number(e.target.dataset.i);
            const field = e.target.dataset.field;
            slides[activeSlideIndex].items[idx][field] = e.target.value;
            renderStage();
        });
    });

    box.querySelectorAll('.btn-del-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.i);
            slides[activeSlideIndex].items.splice(idx, 1);
            renderInspectorItems();
            renderStage();
        });
    });
}

export function renderSlideMarkup(slide, brandName = 'Partner Brand', logoUrl = '', slideNumber = 1, totalSlides = 1) {
    const themes = {
        navy: {
            isBright: false,
            bg: 'bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white',
            accent: 'text-cyan-400',
            pill: 'bg-cyan-500/20 border-cyan-400/40 text-cyan-300',
            card: 'bg-white/5 border-white/15 text-white',
            featuredCard: 'bg-cyan-500/15 border-cyan-400/60 ring-1 ring-cyan-400/40 text-white',
            sub: 'text-slate-300'
        },
        emerald: {
            isBright: false,
            bg: 'bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white',
            accent: 'text-emerald-400',
            pill: 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300',
            card: 'bg-white/5 border-emerald-400/20 text-white',
            featuredCard: 'bg-emerald-500/15 border-emerald-400/60 ring-1 ring-emerald-400/40 text-white',
            sub: 'text-slate-300'
        },
        gold: {
            isBright: false,
            bg: 'bg-gradient-to-br from-slate-950 via-amber-950/85 to-slate-900 text-white',
            accent: 'text-amber-400',
            pill: 'bg-amber-500/20 border-amber-400/40 text-amber-300',
            card: 'bg-white/5 border-amber-400/25 text-white',
            featuredCard: 'bg-amber-500/15 border-amber-400/60 ring-1 ring-amber-400/40 text-white',
            sub: 'text-slate-300'
        },
        light: {
            isBright: true,
            bg: 'bg-gradient-to-br from-white via-slate-50 to-blue-50 text-slate-900',
            accent: 'text-blue-600',
            pill: 'bg-blue-600/10 border-blue-600/30 text-blue-700',
            card: 'bg-white border-slate-200 shadow-sm text-slate-900',
            featuredCard: 'bg-blue-50/90 border-blue-500 ring-1 ring-blue-500/30 shadow-md text-slate-900',
            sub: 'text-slate-600'
        },
        burgundy: {
            isBright: false,
            bg: 'bg-gradient-to-br from-[#2A0813] via-[#5B1228] to-[#230610] text-white',
            accent: 'text-rose-300',
            pill: 'bg-rose-400/20 border-rose-300/40 text-rose-200',
            card: 'bg-white/10 border-rose-300/25 text-white',
            featuredCard: 'bg-rose-400/20 border-rose-300/60 ring-1 ring-rose-300/40 text-white',
            sub: 'text-rose-100/85'
        },
        livin: {
            isBright: true,
            bg: 'bg-gradient-to-br from-[#FFD400] via-[#FFB700] to-[#F59E0B] text-[#002B5B]',
            accent: 'text-[#003D79]',
            pill: 'bg-[#003D79] border-[#002B5B] text-[#FFD400]',
            card: 'bg-white/90 border-[#003D79]/20 shadow-md text-[#002B5B]',
            featuredCard: 'bg-[#002B5B] border-[#002B5B] shadow-xl text-white',
            sub: 'text-[#002B5B]/85'
        }
    };

    const t = themes[slide.theme] || themes.navy;
    const items = Array.isArray(slide.items) ? slide.items : [];
    const layout = slide.layout || 'cover';

    const logoHtml = logoUrl
        ? `<img src="${esc(logoUrl)}" class="h-7 sm:h-9 w-auto object-contain bg-white rounded-lg px-2 py-1 shadow">`
        : `<span class="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase border ${t.pill}">${esc(brandName)}</span>`;

    const headerBar = `
        <div class="flex items-center justify-between gap-2 mb-2 sm:mb-4 shrink-0">
            <span class="px-2.5 py-0.5 rounded-full border text-[9px] sm:text-[10px] font-black uppercase tracking-widest ${t.pill}">${esc(slide.badge || 'F1 SWIMMING')}</span>
            <div class="flex items-center gap-2">
                ${logoHtml}
                <span class="text-[9px] font-mono opacity-65 hidden sm:inline">F1SWIMMING.COM</span>
            </div>
        </div>
    `;

    const footerBar = `
        <div class="flex items-center justify-between text-[9px] opacity-65 pt-2 border-t border-current/15 mt-2 shrink-0">
            <span class="font-bold uppercase tracking-widest">PT Teknologi Prestasi Indonesia • Event Partnership Deck</span>
            <span class="font-mono font-bold">${slideNumber} / ${totalSlides}</span>
        </div>
    `;

    const gridColsClass = items.length === 1 ? 'grid-cols-1' : items.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3';
    let bodyHtml = '';

    if (layout === 'cover') {
        const heroLogoBox = logoUrl
            ? `<img src="${esc(logoUrl)}" class="max-h-20 sm:max-h-28 w-auto object-contain bg-white rounded-2xl p-3 shadow-xl mx-auto">`
            : `<div class="px-5 py-4 rounded-2xl border-2 border-dashed border-current/25 text-center">
                <p class="text-[10px] font-black uppercase tracking-widest opacity-60">OFFICIAL PARTNER</p>
                <p class="text-lg sm:text-2xl font-black mt-1 ${t.accent}">${esc(brandName)}</p>
               </div>`;

        bodyHtml = `
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center my-auto">
                <div class="lg:col-span-7 space-y-2.5 sm:space-y-4">
                    <h2 class="text-xl sm:text-3xl lg:text-4xl font-black leading-tight tracking-tight">${esc(slide.title)}</h2>
                    <p class="text-xs sm:text-sm ${t.sub} leading-relaxed">${esc(slide.subtitle)}</p>
                    ${items.length > 0 ? `
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                            ${items.slice(0, 3).map(it => `
                                <div class="rounded-xl border px-3 py-2 ${t.card}">
                                    <p class="text-[8px] font-black uppercase tracking-wider ${t.accent}">${esc(it.tag)}</p>
                                    <p class="text-[11px] sm:text-xs font-black mt-0.5 leading-tight">${esc(it.heading)}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
                <div class="lg:col-span-5">
                    <div class="rounded-2xl sm:rounded-3xl border p-4 sm:p-6 ${t.card} flex flex-col items-center justify-center text-center gap-3">
                        ${slide.imageUrl
                            ? `<img src="${esc(slide.imageUrl)}" class="w-full h-32 sm:h-40 object-cover rounded-xl shadow">`
                            : heroLogoBox}
                        <div class="pt-1">
                            <p class="text-[9px] font-black uppercase tracking-widest opacity-65">PREPARED EXCLUSIVELY FOR</p>
                            <p class="text-xs sm:text-sm font-black uppercase mt-0.5">${esc(brandName)}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else if (layout === 'problem_solution') {
        bodyHtml = `
            <div class="space-y-3 sm:space-y-4 my-auto">
                <div>
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${esc(slide.title)}</h2>
                    <p class="text-xs sm:text-sm ${t.sub} mt-1 max-w-3xl">${esc(slide.subtitle)}</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                    ${items.map((it, idx) => {
                        const isSol = idx === 1;
                        const boxStyle = isSol ? t.featuredCard : t.card;
                        const icon = isSol ? '✅' : '⚠️';
                        return `
                            <div class="rounded-2xl border p-4 sm:p-5 ${boxStyle} flex flex-col justify-between">
                                <div>
                                    <div class="flex items-center justify-between mb-1.5">
                                        <span class="text-[9px] font-black uppercase tracking-widest ${isSol && slide.theme === 'livin' ? 'text-[#FFD400]' : t.accent}">${icon} ${esc(it.tag)}</span>
                                    </div>
                                    <h4 class="text-sm sm:text-lg font-black leading-snug">${esc(it.heading)}</h4>
                                </div>
                                <p class="text-[11px] sm:text-xs ${isSol && slide.theme === 'livin' ? 'text-slate-200' : t.sub} mt-2 leading-relaxed">${esc(it.desc)}</p>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    } else if (layout === 'audience_stats') {
        bodyHtml = `
            <div class="space-y-3 sm:space-y-5 my-auto">
                <div>
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${esc(slide.title)}</h2>
                    <p class="text-xs sm:text-sm ${t.sub} mt-1 max-w-3xl">${esc(slide.subtitle)}</p>
                </div>
                <div class="grid ${gridColsClass} gap-3 sm:gap-4">
                    ${items.map(it => `
                        <div class="rounded-2xl border p-4 sm:p-5 ${t.card} flex flex-col justify-between">
                            <div>
                                <p class="text-2xl sm:text-4xl font-black tracking-tight ${t.accent}">${esc(it.tag)}</p>
                                <h4 class="text-xs sm:text-base font-black mt-1.5">${esc(it.heading)}</h4>
                            </div>
                            <p class="text-[10px] sm:text-xs ${t.sub} mt-1.5 leading-relaxed">${esc(it.desc)}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else if (layout === 'sponsorship_tiers') {
        bodyHtml = `
            <div class="space-y-3 sm:space-y-4 my-auto">
                <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div>
                        <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${esc(slide.title)}</h2>
                        <p class="text-xs sm:text-sm ${t.sub} mt-1">${esc(slide.subtitle)}</p>
                    </div>
                </div>
                <div class="grid ${gridColsClass} gap-3 sm:gap-4 items-stretch">
                    ${items.map((it, idx) => {
                        const isHighlight = items.length >= 2 && idx === 1;
                        const cardCls = isHighlight ? t.featuredCard : t.card;
                        const isLivinDarkCard = isHighlight && slide.theme === 'livin';
                        return `
                            <div class="rounded-2xl border p-3.5 sm:p-5 ${cardCls} flex flex-col justify-between relative">
                                <div>
                                    <div class="flex items-center justify-between gap-1">
                                        <span class="text-[9px] font-black uppercase tracking-widest ${isLivinDarkCard ? 'text-[#FFD400]' : t.accent}">${esc(it.tag)}</span>
                                        ${isHighlight ? '<span class="px-2 py-0.5 rounded-full text-[8px] font-black uppercase bg-amber-400 text-slate-950">RECOMMENDED</span>' : ''}
                                    </div>
                                    <h4 class="text-base sm:text-xl font-black mt-1 pb-2 border-b border-current/15">${esc(it.heading)}</h4>
                                    <p class="text-[10px] sm:text-xs ${isLivinDarkCard ? 'text-slate-200' : t.sub} mt-2.5 leading-relaxed">${esc(it.desc)}</p>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    } else if (layout === 'ad_placement') {
        const phoneLogo = logoUrl
            ? `<img src="${esc(logoUrl)}" class="h-5 w-auto object-contain">`
            : `<span class="text-[8px] font-black text-amber-700 uppercase">${esc(brandName)}</span>`;

        bodyHtml = `
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center my-auto">
                <div class="lg:col-span-7 space-y-2.5 sm:space-y-3.5">
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${esc(slide.title)}</h2>
                    <p class="text-xs sm:text-sm ${t.sub} leading-relaxed">${esc(slide.subtitle)}</p>
                    <div class="space-y-2 pt-1">
                        ${items.map(it => `
                            <div class="rounded-xl border px-3.5 py-2.5 ${t.card} flex items-start gap-2.5">
                                <span class="text-xs font-black ${t.accent} shrink-0">●</span>
                                <div>
                                    <p class="text-xs font-black">${esc(it.heading)} <span class="text-[9px] font-bold opacity-70">(${esc(it.tag)})</span></p>
                                    <p class="text-[10px] sm:text-xs ${t.sub}">${esc(it.desc)}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="lg:col-span-5 flex justify-center">
                    <div class="w-full max-w-[260px] rounded-[1.75rem] bg-slate-900 border-4 border-slate-700 p-2.5 shadow-2xl text-slate-900">
                        <div class="bg-red-600 text-white text-center py-1.5 rounded-t-xl">
                            <p class="text-[9px] font-black tracking-widest uppercase">🔴 LIVE RESULT SCS</p>
                        </div>
                        <div class="bg-slate-100 p-2 rounded-b-xl space-y-2">
                            <div class="bg-white rounded-lg border border-amber-300 overflow-hidden shadow-sm">
                                <div class="bg-amber-50 border-b border-amber-200 px-2.5 py-1.5 flex items-center justify-between">
                                    <span class="text-[7px] font-black text-amber-700 uppercase">Supported By:</span>
                                    <div class="bg-white px-1.5 py-0.5 rounded border border-slate-200">${phoneLogo}</div>
                                </div>
                                <div class="p-2">
                                    <p class="text-[9px] font-black text-slate-800 uppercase">Event #1: 50m Gaya Bebas Putra</p>
                                    <p class="text-[7px] text-slate-400 font-bold mb-1">SERI/HEAT 1 • FINAL</p>
                                    <div class="text-[8px] space-y-1 border-t border-slate-100 pt-1">
                                        <div class="flex justify-between font-bold"><span>LN 4 • Atlet Juara 1</span><span class="text-emerald-600 font-mono">27.84</span></div>
                                        <div class="flex justify-between text-slate-500"><span>LN 3 • Atlet Finalis 2</span><span class="font-mono">28.19</span></div>
                                    </div>
                                </div>
                            </div>
                            <div class="bg-white rounded-lg border border-amber-300 px-2.5 py-1.5 flex items-center justify-between">
                                <span class="text-[8px] font-black text-slate-700">Event #2: 50m Gaya Dada</span>
                                <span class="text-[7px] font-black px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">${esc(brandName)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else if (layout === 'image_showcase') {
        const visualBox = slide.imageUrl
            ? `<img src="${esc(slide.imageUrl)}" class="w-full h-44 sm:h-60 object-cover rounded-2xl shadow-lg border border-current/15">`
            : `<div class="w-full h-44 sm:h-60 rounded-2xl border-2 border-dashed border-current/25 flex flex-col items-center justify-center text-center p-4">
                <span class="text-3xl mb-1">🏊‍♂️</span>
                <p class="text-xs font-black uppercase">Area Foto / Dokumentasi Venue</p>
                <p class="text-[10px] opacity-70 mt-0.5">Upload gambar di panel editor kanan untuk menampilkan visual event.</p>
               </div>`;

        bodyHtml = `
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center my-auto">
                <div class="lg:col-span-5 space-y-2.5">
                    <h2 class="text-lg sm:text-2xl font-black leading-tight">${esc(slide.title)}</h2>
                    <p class="text-xs sm:text-sm ${t.sub} leading-relaxed">${esc(slide.subtitle)}</p>
                    <div class="space-y-1.5 pt-1">
                        ${items.map(it => `
                            <div class="rounded-xl border px-3 py-2 ${t.card}">
                                <p class="text-[9px] font-black uppercase ${t.accent}">${esc(it.tag)}</p>
                                <p class="text-xs font-bold">${esc(it.heading)}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="lg:col-span-7">
                    ${visualBox}
                </div>
            </div>
        `;
    } else if (layout === 'closing_cta') {
        bodyHtml = `
            <div class="space-y-3 sm:space-y-5 my-auto text-center">
                <div class="max-w-3xl mx-auto">
                    <h2 class="text-xl sm:text-3xl font-black leading-tight">${esc(slide.title)}</h2>
                    <p class="text-xs sm:text-sm ${t.sub} mt-1.5 leading-relaxed">${esc(slide.subtitle)}</p>
                </div>
                <div class="grid ${gridColsClass} gap-3 sm:gap-4 text-left">
                    ${items.map(it => `
                        <div class="rounded-2xl border p-3.5 sm:p-4 ${t.card}">
                            <span class="text-[9px] font-black uppercase tracking-widest ${t.accent}">${esc(it.tag)}</span>
                            <h4 class="text-xs sm:text-sm font-black mt-1">${esc(it.heading)}</h4>
                            <p class="text-[10px] sm:text-xs ${t.sub} mt-1 leading-relaxed">${esc(it.desc)}</p>
                        </div>
                    `).join('')}
                </div>
                <div class="pt-1">
                    <span class="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[10px] sm:text-xs font-black uppercase tracking-wider ${t.pill}">
                        🤝 Eksklusif untuk ${esc(brandName)} • Klik Tombol Diskusi Partnership
                    </span>
                </div>
            </div>
        `;
    } else {
        bodyHtml = `
            <div class="my-auto space-y-2 sm:space-y-3">
                <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight tracking-tight">${esc(slide.title)}</h2>
                <p class="text-xs sm:text-sm ${t.sub} max-w-3xl leading-relaxed">${esc(slide.subtitle)}</p>
            </div>
            ${items.length > 0 ? `
                <div class="grid ${gridColsClass} gap-2.5 sm:gap-4 my-auto">
                    ${items.map(it => `
                        <div class="rounded-xl sm:rounded-2xl border p-3 sm:p-4 ${t.card} flex flex-col justify-between">
                            <div>
                                <span class="text-[9px] font-black uppercase tracking-widest ${t.accent}">${esc(it.tag)}</span>
                                <h4 class="text-xs sm:text-base font-black mt-1 leading-snug">${esc(it.heading)}</h4>
                            </div>
                            <p class="text-[10px] sm:text-xs ${t.sub} mt-1.5 leading-relaxed">${esc(it.desc)}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        `;
    }

    return `
        <div class="w-full h-full p-5 sm:p-8 lg:p-10 flex flex-col justify-between ${t.bg} relative overflow-hidden">
            ${headerBar}
            ${bodyHtml}
            ${footerBar}
        </div>
    `;
}

function renderStage() {
    const stage = document.getElementById('canvasStage');
    const brandName = document.getElementById('inputBrandName').value.trim() || 'Partner Brand';
    stage.innerHTML = renderSlideMarkup(slides[activeSlideIndex], brandName, brandLogoUrl, activeSlideIndex + 1, slides.length);
}
