import { supabaseClient } from './supabase.js';

const DEFAULT_ADMIN_ADS_WA = '6285185223186';
const DEFAULT_EVENT_IG = 'https://instagram.com/f1swimming';

let currentUser = null;
let allEvents = [];
let savedDecks = [];
let allMasterSponsors = [];
let selectedMasterSponsorId = '';
let currentBrandLabel = 'Partner Brand';
let brandLogoUrl = '';
let activeSlideIndex = 0;

const LAYOUT_LABELS = {
    cover: 'Cover Proposal (Hero)',
    problem_solution: 'Problem & Solusi Ad-Tech',
    audience_stats: 'Statistik & Target Audiens',
    brand_placement_view: 'Sponsor Brand Logo Placement View',
    sponsorship_tiers: 'Paket Sponsorship (5 Tier + Diskon 50%)',
    ad_placement: 'Simulasi 12 Titik Placement',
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

function getSlideImages(slide) {
    if (!slide) return ['', '', ''];
    if (Array.isArray(slide.images)) {
        return [
            slide.images[0] || '',
            slide.images[1] || '',
            slide.images[2] || ''
        ];
    }
    return [slide.imageUrl || '', '', ''];
}

function getSlideCaptions(slide) {
    if (!slide) return ['', '', ''];
    if (Array.isArray(slide.imageCaptions)) {
        return [
            slide.imageCaptions[0] || '',
            slide.imageCaptions[1] || '',
            slide.imageCaptions[2] || ''
        ];
    }
    return ['', '', ''];
}

function resolveEventLiveUrl(ev) {
    if (!ev) return '';
    const origin = (typeof window !== 'undefined' && window.location && window.location.origin)
        ? window.location.origin
        : 'https://f1swimming.com';
    if (ev.id) {
        return `${origin}/live-result.html?id=${encodeURIComponent(ev.id)}`;
    }
    if (ev.subdomain && String(ev.subdomain).trim()) {
        return `https://${String(ev.subdomain).trim()}.f1swimming.com`;
    }
    return '';
}

function getLinkedEventUrl() {
    const selEv = document.getElementById('selectRefEvent');
    if (!selEv || !selEv.value) return '';
    const ev = allEvents.find(item => String(item.id) === String(selEv.value));
    return resolveEventLiveUrl(ev);
}

function createBrandPlacementViewSlide(variant = 1, brandName = 'Partner Brand', theme = 'navy', liveUrl = '') {
    if (variant === 2) {
        return {
            id: 'sbv2_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
            layout: 'brand_placement_view',
            theme,
            badge: 'SPONSOR BRAND LOGO PLACEMENT VIEW • 02',
            title: `Simulasi Logo ${brandName} di Venue Kolam & Aktivasi`,
            subtitle: `Visual penempatan logo ${brandName} pada Jembatan Start, Entrance 3D, UPP Podium Juara, Jersey Panitia, dan Booth 3×3m.`,
            imageUrl: '',
            images: ['', '', ''],
            imageCaptions: ['Jembatan Start & Lintasan', 'Entrance 3D & UPP Podium', 'Booth 3×3m & Jersey Panitia'],
            liveEventMode: false,
            liveEventUrl: liveUrl,
            items: [
                { tag: 'UPLOAD 1 • VENUE', heading: 'Jembatan Start / Starting Block', desc: 'Titik fokus kamera & pandangan seluruh penonton saat start lomba.' },
                { tag: 'UPLOAD 2 • PODIUM & FOTO', heading: 'Entrance 3D & UPP Booth', desc: 'Latar belakang wajib foto medali & swafoto Instagram kontingen.' },
                { tag: 'UPLOAD 3 • AKTIVASI', heading: 'Booth 3×3m & Jersey Panitia', desc: 'Area sampling produk & eksposur bergerak sepanjang perlombaan.' }
            ]
        };
    }

    return {
        id: 'sbv1_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        layout: 'brand_placement_view',
        theme,
        badge: 'SPONSOR BRAND LOGO PLACEMENT VIEW • 01',
        title: `Simulasi Logo ${brandName} di Platform Digital & Live Result`,
        subtitle: `Tampilan penempatan logo ${brandName} pada Live Result Real-Time, Live Medal Standing, Buku Acara, dan E-Sertifikat.`,
        imageUrl: '',
        images: ['', '', ''],
        imageCaptions: ['Header Live Result Mobile', 'Live Medal Standing & Handbook', 'E-Sertifikat & Buku Acara'],
        liveEventMode: false,
        liveEventUrl: liveUrl,
        items: [
            { tag: 'UPLOAD 1 • REAL-TIME', heading: 'Banner Live Result HP', desc: 'Tampil di atas hasil lomba yang di-refresh puluhan ribu kali.' },
            { tag: 'UPLOAD 2 • KLASEMEN', heading: 'Live Medal Standing & Handbook', desc: 'Halaman klasemen medali klub & buku panduan resmi kontingen.' },
            { tag: 'UPLOAD 3 • DOKUMEN', heading: 'E-Sertifikat & Buku Acara', desc: 'Tercetak permanen di ribuan sertifikat prestasi resmi atlet.' }
        ]
    };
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
            images: ['', '', ''],
            imageCaptions: ['', '', ''],
            liveEventMode: false,
            liveEventUrl: '',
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
        badge: `SLIDE ${index + 1}`,
        title: 'Mengapa Bermitra di Event Ini?',
        subtitle: 'Paparan brand langsung di momen paling emosional dan krusial bagi orang tua & atlet.',
        imageUrl: '',
        images: ['', '', ''],
        imageCaptions: ['', '', ''],
        liveEventMode: false,
        liveEventUrl: '',
        items: [
            { tag: '500+', heading: 'Atlet Kompetisi', desc: 'Kelompok Umur 6–18 Tahun' },
            { tag: '2.000+', heading: 'Pengunjung & Orang Tua', desc: 'Decision Maker Pembelian Keluarga' },
            { tag: '35.000+', heading: 'Pageview Live Result', desc: 'Di-refresh berkali-kali saat lomba' }
        ]
    };
}

function createFiveStarterSlides(brandName = 'Partner Brand', eventName = 'F1 Swimming Championship') {
    const activeTheme = (slides[activeSlideIndex] && slides[activeSlideIndex].theme) || 'navy';
    const liveUrl = getLinkedEventUrl();
    return [
        { ...createDefaultSlide(0, brandName, eventName), theme: activeTheme, liveEventUrl: liveUrl },
        {
            id: 's2_' + Date.now(),
            layout: 'ad_placement',
            theme: activeTheme,
            badge: '12 TITIK BRAND PLACEMENT',
            title: 'Dari Ribuan Perangkat Digital ke Mockup Venue Kolam',
            subtitle: 'Integrasi menyeluruh mulai dari dokumen wajib peserta hingga titik interaksi foto & podium juara.',
            imageUrl: '',
            images: ['', '', ''],
            imageCaptions: ['', '', ''],
            liveEventMode: false,
            liveEventUrl: liveUrl,
            items: [
                { tag: '01 • DIGITAL & CETAK', heading: 'Buku Acara Resmi', desc: 'Dicetak & diakses di ribuan device atlet, pelatih, dan orang tua.' },
                { tag: '02 • DIGITAL & CETAK', heading: 'Team Handbook Klub', desc: 'Dokumen resmi tiap kontingen, dicetak & dibuka di ribuan device.' },
                { tag: '03 • DIGITAL & CETAK', heading: 'Sertifikat & E-Sertifikat', desc: 'Dicetak ribuan lembar sebagai dokumen prestasi resmi atlet.' },
                { tag: '04 • HIGH TRAFFIC', heading: 'Live Result Real-Time', desc: 'Di-refresh puluhan ribu kali sepanjang lomba oleh orang tua & pelatih.' },
                { tag: '05 • HIGH TRAFFIC', heading: 'Live Medal Standing', desc: 'Klasemen medali klub yang di-refresh puluhan ribu kali hingga penutupan.' },
                { tag: '06 • VENUE KOLAM', heading: 'Jembatan Start / Starting Block', desc: 'Titik fokus utama kamera & pandangan penonton di setiap start.' },
                { tag: '07 • VENUE KOLAM', heading: 'Jersey Resmi Panitia', desc: 'Eksposur bergerak sepanjang hari di seluruh area kolam & lintasan.' },
                { tag: '08 • MERCHANDISE', heading: 'Official Event Merchandise', desc: 'Payung, Topi Kering, Swim Cap, Sticker, dan Tumbler Anak.' },
                { tag: '09 • VIRAL UGC', heading: 'Entrance 3D & Lomba Foto', desc: 'Area cek gelang & swafoto Instagram dengan ribuan tagging brand.' },
                { tag: '10 • PODIUM JUARA', heading: 'UPP Booth (Podium)', desc: 'Latar belakang wajib foto penyerahan medali seluruh juara.' },
                { tag: '11 • JALUR MASUK', heading: 'Umbul-Umbul (Parking–Entrance)', desc: 'Penyambutan visual beruntun dari area parkir hingga pintu masuk.' },
                { tag: '12 • AKTIVASI LANGSUNG', heading: 'Free Booth 3×3m (Gold ke Atas)', desc: 'Ruang sampling & penjualan gratis khusus Gold, Platinum, & Main.' }
            ]
        },
        {
            id: 's3_' + Date.now(),
            layout: 'audience_stats',
            theme: activeTheme,
            badge: 'AUDIENCE & VIRAL REACH',
            title: 'Eksposur Terukur di Setiap Momen Perlombaan',
            subtitle: 'Kombinasi trafik digital berulang dan aktivasi foto keluarga di area kolam.',
            imageUrl: '',
            images: ['', '', ''],
            imageCaptions: ['', '', ''],
            liveEventMode: false,
            liveEventUrl: liveUrl,
            items: [
                { tag: '50.000+', heading: 'Refresh Live Result & Medal Standing', desc: 'Dipantau terus-menerus oleh orang tua & pelatih dari HP masing-masing' },
                { tag: 'Ribuan', heading: 'Buku Acara, Handbook & Sertifikat', desc: 'Dokumen resmi yang dicetak, disimpan, dan dibagikan kontingen' },
                { tag: '100% Tag', heading: 'Lomba Foto Entrance 3D & UPP Booth', desc: 'Pengecekan gelang & spot swafoto mendorong tag brand di Instagram' }
            ]
        },
        // 2 CANVAS SPONSOR BRAND LOGO PLACEMENT VIEW (SEBELUM KUOTA PEMBELIAN SLOT)
        createBrandPlacementViewSlide(1, brandName, activeTheme, liveUrl),
        createBrandPlacementViewSlide(2, brandName, activeTheme, liveUrl),
        // SLIDE KUOTA PEMBELIAN SLOT / PAKET SPONSORSHIP
        {
            id: 's4_' + Date.now(),
            layout: 'sponsorship_tiers',
            theme: activeTheme,
            badge: 'EARLY BIRD PROMO • DISKON 50%',
            title: `Kuota Slot & Paket Kemitraan ${brandName}`,
            subtitle: 'Penawaran terbatas per kategori dengan potongan investasi 50% untuk mitra awal.',
            imageUrl: '',
            images: ['', '', ''],
            imageCaptions: ['', '', ''],
            liveEventMode: false,
            liveEventUrl: liveUrl,
            items: [
                { tag: 'MAIN SPONSOR • 2 SLOT', heading: 'Rp 50 Jt (Normal 100 Jt • Diskon 50%)', desc: 'Naming rights, semua 12 titik placement XL (Jembatan Start, Jersey Panitia, Merch, Entrance 3D, UPP Booth, Umbul-umbul), Free Booth 3×3m VIP.' },
                { tag: 'PLATINUM • 4 SLOT', heading: 'Rp 25 Jt (Normal 50 Jt • Diskon 50%)', desc: '11 titik placement L: Buku Acara, Handbook, Sertifikat, Live Result & Medal Standing, Jembatan Start, Jersey, Entrance 3D, UPP Booth, Free Booth 3×3m.' },
                { tag: 'GOLD • 8 SLOT', heading: 'Rp 10 Jt (Normal 20 Jt • Diskon 50%)', desc: '9 titik placement M: Buku Acara, Handbook, Live Result & Medal Standing, Jersey Panitia, Entrance 3D, UPP Booth, Umbul-umbul, + Free Booth 3×3m.' },
                { tag: 'SILVER • 16 SLOT', heading: 'Rp 5 Jt (Normal 10 Jt • Diskon 50%)', desc: '6 titik placement S: Buku Acara, Handbook Klub, Live Result, Wall of Fame Entrance 3D, UPP Booth, Umbul-umbul Venue, & Adlibs MC 4x.' },
                { tag: 'BRONZE IN-KIND • 32 SLOT', heading: 'Bebas (Produk / Konsumsi / Voucher)', desc: 'Makan siang/snack panitia, voucher diskon, atau produk atlet. Dapat logo Buku Acara, Live Result, Entrance 3D, UPP Booth, & Adlibs MC 2x.' }
            ]
        },
        {
            id: 's5_' + Date.now(),
            layout: 'closing_cta',
            theme: activeTheme,
            badge: 'LIMITED SLOTS • SECURE NOW',
            title: `Amankan Slot Promo 50% untuk ${brandName}`,
            subtitle: 'Kuota dibatasi ketat (2 Main • 4 Platinum • 8 Gold • 16 Silver • 32 Bronze) demi menjaga eksklusivitas tiap mitra.',
            imageUrl: '',
            images: ['', '', ''],
            imageCaptions: ['', '', ''],
            liveEventMode: false,
            liveEventUrl: liveUrl,
            items: [
                { tag: 'STEP 1', heading: 'Kunci Slot & Promo Diskon 50%', desc: 'Pilih paket tunai (Main–Silver) atau kontribusi produk (Bronze)' },
                { tag: 'STEP 2', heading: 'Kirim Logo & Materi Aktivasi', desc: 'Tim kami siapkan layout digital, produksi venue, & setup Booth 3×3m' },
                { tag: 'STEP 3', heading: 'Laporan Performa Pasca-Event', desc: 'Rekap impresi Live Result, dokumentasi UPP Booth, & rekap foto Instagram' }
            ]
        }
    ];
}

let slides = [createDefaultSlide(0)];

function setLogoSourceInfo(text = '') {
    const infoEl = document.getElementById('brandLogoSourceInfo');
    if (!infoEl) return;
    if (text) {
        infoEl.innerText = text;
        infoEl.classList.remove('hidden');
    } else {
        infoEl.innerText = '';
        infoEl.classList.add('hidden');
    }
}

function syncBrandNameIntoSlides(newBrandName) {
    const cleanNew = String(newBrandName || '').trim() || 'Partner Brand';
    const prevCandidates = Array.from(new Set([currentBrandLabel, 'Partner Brand'].filter(Boolean)));

    slides.forEach((s) => {
        if (!s) return;
        for (const prev of prevCandidates) {
            if (prev !== cleanNew) {
                if (typeof s.title === 'string' && s.title.includes(prev)) {
                    s.title = s.title.split(prev).join(cleanNew);
                }
                if (typeof s.subtitle === 'string' && s.subtitle.includes(prev)) {
                    s.subtitle = s.subtitle.split(prev).join(cleanNew);
                }
            }
        }
    });

    currentBrandLabel = cleanNew;
}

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
        let evRes = await supabaseClient
            .from('events')
            .select('id, event_name, event_date, kota, provinsi, subdomain')
            .order('id', { ascending: false })
            .limit(50);

        if (evRes.error) {
            evRes = await supabaseClient
                .from('events')
                .select('id, event_name, event_date, kota, provinsi')
                .order('id', { ascending: false })
                .limit(50);
        }

        const [pitchRes, sponsorRes] = await Promise.all([
            supabaseClient.from('sponsor_pitches').select('*').order('created_at', { ascending: false }).limit(100),
            supabaseClient.from('master_sponsors').select('*').order('sponsor_name', { ascending: true })
        ]);

        const events = evRes.data || [];
        const pitches = pitchRes.data || [];
        const sponsors = sponsorRes.data || [];

        allEvents = events || [];
        const selEv = document.getElementById('selectRefEvent');
        allEvents.forEach(ev => {
            selEv.innerHTML += `<option value="${ev.id}">${esc(ev.event_name)} (${esc(ev.kota || 'Indonesia')})</option>`;
        });

        allMasterSponsors = sponsors || [];
        const selSponsor = document.getElementById('selectMasterSponsor');
        if (selSponsor) {
            allMasterSponsors.forEach(sp => {
                const cat = sp.kategori ? ` (${esc(sp.kategori)})` : '';
                selSponsor.innerHTML += `<option value="${esc(sp.id)}">${esc(sp.sponsor_name)}${cat}</option>`;
            });
        }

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
    const selectMasterSponsor = document.getElementById('selectMasterSponsor');

    document.getElementById('btnToggleMeta').addEventListener('click', () => {
        document.getElementById('metaDrawer').classList.toggle('hidden');
    });

    if (selectMasterSponsor) {
        selectMasterSponsor.addEventListener('change', (e) => {
            const spId = e.target.value;
            if (!spId) {
                selectedMasterSponsorId = '';
                setLogoSourceInfo('');
                return;
            }
            const sp = allMasterSponsors.find(item => String(item.id) === String(spId));
            if (!sp) return;

            selectedMasterSponsorId = String(sp.id);
            const brandName = sp.sponsor_name || '';
            inputBrandName.value = brandName;

            const slug = brandName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
            inputPitchSlug.value = slug;
            updateSlugHeader();

            brandLogoUrl = sp.logo_url || '';
            document.getElementById('inputBrandLogo').value = '';
            if (brandLogoUrl) {
                setLogoSourceInfo(`✓ Logo aktif dari Bank Sponsor: ${brandName}`);
            } else {
                setLogoSourceInfo('');
            }

            syncBrandNameIntoSlides(brandName || 'Partner Brand');
            renderAll();
        });
    }

    inputBrandName.addEventListener('input', () => {
        const rawName = inputBrandName.value.trim();
        const slug = rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        inputPitchSlug.value = slug;
        updateSlugHeader();
        syncBrandNameIntoSlides(rawName || 'Partner Brand');
        renderAll();
    });

    inputPitchSlug.addEventListener('input', updateSlugHeader);

    document.getElementById('selectRefEvent').addEventListener('change', (e) => {
        const ev = allEvents.find(item => String(item.id) === String(e.target.value));
        if (!ev) return;
        const brandName = inputBrandName.value.trim() || 'Partner Brand';
        slides[0].title = `${ev.event_name} x ${brandName}`;
        if (slides[0].items && slides[0].items[0]) {
            slides[0].items[0].heading = [ev.kota, ev.provinsi].filter(Boolean).join(', ') || 'Indonesia';
            if (ev.event_date || ev.start_date) {
                slides[0].items[0].desc = `Tanggal Pelaksanaan: ${ev.start_date || ev.event_date}`;
            }
        }
        const liveUrl = resolveEventLiveUrl(ev);
        if (liveUrl) {
            slides.forEach(s => {
                if (!s.liveEventUrl) s.liveEventUrl = liveUrl;
            });
        }
        renderAll();
    });

    document.getElementById('selectPitchHistory').addEventListener('change', (e) => {
        const deck = savedDecks.find(d => String(d.id) === String(e.target.value));
        if (!deck) return;
        inputBrandName.value = deck.company_name || '';
        currentBrandLabel = deck.company_name || 'Partner Brand';
        inputPitchSlug.value = deck.pitch_slug || '';
        document.getElementById('inputPicName').value = deck.cp_name || '';
        document.getElementById('inputPicWa').value = deck.cp_wa || '';

        const matchedSponsor = allMasterSponsors.find(sp =>
            (Array.isArray(deck.brand_ids) && deck.brand_ids.some(bid => String(bid) === String(sp.id))) ||
            String(sp.sponsor_name || '').trim().toLowerCase() === String(deck.company_name || '').trim().toLowerCase()
        );

        if (selectMasterSponsor) {
            selectMasterSponsor.value = matchedSponsor ? String(matchedSponsor.id) : '';
        }
        selectedMasterSponsorId = matchedSponsor ? String(matchedSponsor.id) : '';
        brandLogoUrl = deck.corporate_logo || (matchedSponsor ? matchedSponsor.logo_url || '' : '');

        if (brandLogoUrl && matchedSponsor && !deck.corporate_logo) {
            setLogoSourceInfo(`✓ Logo aktif dari Bank Sponsor: ${matchedSponsor.sponsor_name}`);
        } else if (brandLogoUrl) {
            setLogoSourceInfo('✓ Logo brand tersimpan aktif');
        } else {
            setLogoSourceInfo('');
        }

        let parsedSlides = null;
        let savedEventIg = '';
        let savedEventCpWa = DEFAULT_ADMIN_ADS_WA;

        if (typeof deck.approach_message === 'string') {
            try {
                const parsed = JSON.parse(deck.approach_message);
                if (parsed) {
                    if (Array.isArray(parsed.slides)) parsedSlides = parsed.slides;
                    if (!brandLogoUrl && parsed.brandLogoUrl) brandLogoUrl = parsed.brandLogoUrl;
                    if (parsed.eventIg) savedEventIg = parsed.eventIg;
                    if (parsed.eventCpWa) savedEventCpWa = parsed.eventCpWa;
                }
            } catch (_) {}
        }

        if (Array.isArray(deck.slides_data) && deck.slides_data.length > 0) {
            parsedSlides = deck.slides_data;
        }

        document.getElementById('inputEventIg').value = savedEventIg;
        document.getElementById('inputEventCpWa').value = savedEventCpWa || DEFAULT_ADMIN_ADS_WA;

        if (parsedSlides && parsedSlides.length > 0) {
            slides = parsedSlides.map(s => {
                const imgs = getSlideImages(s);
                const caps = getSlideCaptions(s);
                return {
                    ...s,
                    images: imgs,
                    imageCaptions: caps,
                    imageUrl: imgs.find(Boolean) || s.imageUrl || ''
                };
            });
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
            setLogoSourceInfo('✓ Menggunakan logo custom yang diupload');
            renderStage();
        } catch (err) {
            alert('Gagal upload logo: ' + err.message);
        }
    });

    document.getElementById('btnAddBrandViewSlide').addEventListener('click', () => {
        const brandName = inputBrandName.value.trim() || 'Partner Brand';
        const activeTheme = (slides[activeSlideIndex] && slides[activeSlideIndex].theme) || 'navy';
        const liveUrl = getLinkedEventUrl();
        const existingBvCount = slides.filter(s => s.layout === 'brand_placement_view').length;
        const newBv = createBrandPlacementViewSlide(existingBvCount % 2 === 0 ? 1 : 2, brandName, activeTheme, liveUrl);
        newBv.badge = `SPONSOR BRAND LOGO PLACEMENT VIEW • 0${existingBvCount + 1}`;

        // Sisipkan sebelum slide Kuota Slot (sponsorship_tiers) jika ada, atau tepat setelah slide aktif
        const tierIdx = slides.findIndex(s => s.layout === 'sponsorship_tiers');
        if (tierIdx !== -1 && activeSlideIndex >= tierIdx) {
            slides.splice(tierIdx, 0, newBv);
            activeSlideIndex = tierIdx;
        } else {
            slides.splice(activeSlideIndex + 1, 0, newBv);
            activeSlideIndex = activeSlideIndex + 1;
        }
        renderAll();
    });

    document.getElementById('btnAddCanvas').addEventListener('click', () => {
        const brandName = inputBrandName.value.trim() || 'Partner Brand';
        slides.push(createDefaultSlide(slides.length, brandName));
        activeSlideIndex = slides.length - 1;
        renderAll();
    });

    document.getElementById('btnAutoTemplate5').addEventListener('click', () => {
        if (!confirm('Isi workspace dengan 7 Slide Template Proposal lengkap (termasuk 2 Canvas Brand View sebelum Kuota Slot)?')) return;
        const brandName = inputBrandName.value.trim() || 'Partner Brand';
        currentBrandLabel = brandName;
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
        if (slides.length <= 1) return alert('Minimal harus ada 1 Slide!');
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

    document.getElementById('propLayout').addEventListener('change', (e) => {
        slides[activeSlideIndex].layout = e.target.value;
        renderFilmstrip();
        renderInspector();
        renderStage();
    });

    const themeGrid = document.getElementById('themeSelectorGrid');
    if (themeGrid) {
        themeGrid.addEventListener('click', (e) => {
            const btn = e.target.closest('.theme-btn');
            if (!btn) return;
            const chosenTheme = btn.dataset.theme;
            slides[activeSlideIndex].theme = chosenTheme;
            updateThemeButtonsUI(chosenTheme);
            renderFilmstrip();
            renderStage();
        });
    }

    const btnApplyAll = document.getElementById('btnApplyThemeAll');
    if (btnApplyAll) {
        btnApplyAll.addEventListener('click', () => {
            const chosenTheme = slides[activeSlideIndex].theme || 'navy';
            slides.forEach(s => { s.theme = chosenTheme; });
            renderFilmstrip();
            renderStage();
        });
    }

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

    // Mode Toggle: Upload Mockup 1-3 vs Load Live Event Berjalan
    document.getElementById('btnModeUploadMockup').addEventListener('click', () => {
        slides[activeSlideIndex].liveEventMode = false;
        renderVisualModeUI();
        renderStage();
    });

    document.getElementById('btnModeLiveEvent').addEventListener('click', () => {
        const s = slides[activeSlideIndex];
        s.liveEventMode = true;
        if (!s.liveEventUrl) {
            s.liveEventUrl = getLinkedEventUrl() || 'https://f1swimming.com';
        }
        renderVisualModeUI();
        renderStage();
    });

    document.getElementById('propLiveEventUrl').addEventListener('input', (e) => {
        slides[activeSlideIndex].liveEventUrl = e.target.value.trim();
        renderStage();
    });

    document.getElementById('btnSyncLinkedEventUrl').addEventListener('click', () => {
        const linked = getLinkedEventUrl();
        if (!linked) {
            alert('Pilih event terlebih dahulu di menu "🏢 Info Brand & Kontak -> Tautkan Event".');
            return;
        }
        slides[activeSlideIndex].liveEventUrl = linked;
        document.getElementById('propLiveEventUrl').value = linked;
        renderStage();
    });

    document.getElementById('btnAddSlideItem').addEventListener('click', () => {
        const s = slides[activeSlideIndex];
        if (!Array.isArray(s.items)) s.items = [];
        s.items.push({ tag: 'HIGHLIGHT', heading: 'Poin Keunggulan Baru', desc: 'Deskripsi singkat benefit untuk brand.' });
        renderInspectorItems();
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
            alert('Nomor WA PIC kosong, pesan outreach + link slide sudah disalin ke clipboard!');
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
    const eventIg = document.getElementById('inputEventIg').value.trim();
    const eventCpWa = document.getElementById('inputEventCpWa').value.trim() || DEFAULT_ADMIN_ADS_WA;

    const evId = document.getElementById('selectRefEvent').value;
    const evObj = allEvents.find(item => String(item.id) === String(evId));
    const eventName = evObj ? evObj.event_name : (slides[0]?.title?.split(' x ')[0] || 'F1 Swimming Event');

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
        eventName,
        eventIg: eventIg || DEFAULT_EVENT_IG,
        eventCpWa,
        slides
    };

    const basePayload = {
        target_type: 'event_deck',
        company_name: brandName,
        brand_ids: selectedMasterSponsorId ? [selectedMasterSponsorId] : [],
        cp_name: picName,
        cp_wa: picWa,
        cp_email: '',
        pitch_slug: slug,
        corporate_logo: brandLogoUrl || null,
        approach_message: JSON.stringify(deckJSON),
        created_by: currentUser?.id || null
    };

    try {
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
            <a href="/event-pitch-client.html?brand=${encodeURIComponent(slug)}" target="_blank" class="px-3 py-1 bg-emerald-600 text-white rounded-lg font-black">Buka Deck Fullscreen &raquo;</a>`;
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
        const imgs = getSlideImages(s).filter(Boolean);
        const badgeTag = s.layout === 'brand_placement_view'
            ? `🖼️ ${imgs.length}/3`
            : esc(s.theme);
        return `
            <button type="button" data-idx="${idx}" class="canvas-thumb min-w-[130px] md:min-w-0 md:w-full text-left p-2 rounded-xl border transition shrink-0 ${active ? 'bg-slate-800 border-cyan-400 ring-2 ring-cyan-400/30' : 'bg-slate-950 border-slate-800 hover:border-slate-600'}">
                <div class="flex items-center justify-between mb-1">
                    <span class="text-[10px] font-black uppercase ${active ? 'text-cyan-300' : 'text-slate-400'}">Slide ${idx + 1}</span>
                    <span class="text-[9px] font-mono text-slate-400">${badgeTag}</span>
                </div>
                <div class="aspect-video rounded-lg bg-slate-900 border border-slate-800 p-2 flex flex-col justify-between overflow-hidden">
                    <p class="text-[9px] font-black text-white line-clamp-2 leading-tight">${esc(s.title || 'Untitled Slide')}</p>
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

function renderVisualModeUI() {
    const s = slides[activeSlideIndex];
    const isLive = Boolean(s.liveEventMode);

    const btnUpload = document.getElementById('btnModeUploadMockup');
    const btnLive = document.getElementById('btnModeLiveEvent');
    const liveBox = document.getElementById('liveEventConfigBox');
    const slotsBox = document.getElementById('uploadSlotsContainer');

    if (isLive) {
        btnLive.className = 'py-1.5 px-2 rounded-lg text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 transition';
        btnUpload.className = 'py-1.5 px-2 rounded-lg text-[10px] font-bold text-slate-400 hover:text-white transition';
        liveBox.classList.remove('hidden');
        document.getElementById('propLiveEventUrl').value = s.liveEventUrl || '';
    } else {
        btnUpload.className = 'py-1.5 px-2 rounded-lg text-[10px] font-black bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 transition';
        btnLive.className = 'py-1.5 px-2 rounded-lg text-[10px] font-bold text-slate-400 hover:text-white transition';
        liveBox.classList.add('hidden');
    }

    slotsBox.classList.remove('hidden');
}

function renderUploadSlots() {
    const s = slides[activeSlideIndex];
    const imgs = getSlideImages(s);
    const caps = getSlideCaptions(s);
    const container = document.getElementById('uploadSlotsContainer');

    container.innerHTML = [0, 1, 2].map(idx => {
        const url = imgs[idx];
        const cap = caps[idx];
        return `
            <div class="p-2.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
                <div class="flex items-center justify-between gap-1">
                    <span class="text-[10px] font-black uppercase tracking-wider text-cyan-300">📤 Upload ${idx + 1}</span>
                    ${url ? `<button type="button" data-slot-clear="${idx}" class="btn-slot-clear text-[10px] font-bold text-red-400 hover:underline">🗑️ Hapus</button>` : `<span class="text-[9px] text-slate-500">Opsional</span>`}
                </div>
                <input type="text" data-slot-caption="${idx}" value="${esc(cap)}" placeholder="Label View ${idx + 1} (misal: Live Result / Venue)" class="inp-slot-caption w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] font-bold text-slate-200">
                <input type="file" data-slot-file="${idx}" accept="image/*" class="inp-slot-file w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded-lg text-[10px] text-slate-300 file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:bg-indigo-500/20 file:text-indigo-300 file:font-bold">
                ${url ? `
                    <div class="relative rounded-lg overflow-hidden border border-slate-700 bg-slate-900 h-16">
                        <img src="${esc(url)}" class="w-full h-full object-cover">
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');

    container.querySelectorAll('.inp-slot-caption').forEach(inp => {
        inp.addEventListener('input', (e) => {
            const idx = Number(e.target.dataset.slotCaption);
            if (!Array.isArray(slides[activeSlideIndex].imageCaptions)) {
                slides[activeSlideIndex].imageCaptions = ['', '', ''];
            }
            slides[activeSlideIndex].imageCaptions[idx] = e.target.value;
            renderStage();
        });
    });

    container.querySelectorAll('.inp-slot-file').forEach(inp => {
        inp.addEventListener('change', async (e) => {
            const idx = Number(e.target.dataset.slotFile);
            const file = e.target.files?.[0];
            if (!file) return;
            try {
                const url = await uploadToSponsorBucket(file, `brand_view_${idx + 1}`);
                const currentImgs = getSlideImages(slides[activeSlideIndex]);
                currentImgs[idx] = url;
                slides[activeSlideIndex].images = currentImgs;
                slides[activeSlideIndex].imageUrl = currentImgs.find(Boolean) || '';
                slides[activeSlideIndex].liveEventMode = false;
                renderVisualModeUI();
                renderUploadSlots();
                renderFilmstrip();
                renderStage();
            } catch (err) {
                alert(`Gagal upload gambar slot ${idx + 1}: ` + err.message);
            }
        });
    });

    container.querySelectorAll('.btn-slot-clear').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.slotClear);
            const currentImgs = getSlideImages(slides[activeSlideIndex]);
            currentImgs[idx] = '';
            slides[activeSlideIndex].images = currentImgs;
            slides[activeSlideIndex].imageUrl = currentImgs.find(Boolean) || '';
            renderUploadSlots();
            renderFilmstrip();
            renderStage();
        });
    });
}

function renderInspector() {
    const s = slides[activeSlideIndex];
    document.getElementById('activeCanvasLabel').innerText = `Slide ${activeSlideIndex + 1} / ${slides.length}`;
    document.getElementById('activeLayoutTag').innerText = LAYOUT_LABELS[s.layout] || s.layout;
    document.getElementById('propLayout').value = s.layout || 'cover';
    document.getElementById('propBadge').value = s.badge || '';
    document.getElementById('propTitle').value = s.title || '';
    document.getElementById('propSubtitle').value = s.subtitle || '';
    updateThemeButtonsUI(s.theme || 'navy');

    renderVisualModeUI();
    renderUploadSlots();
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
            bgStyle: 'background: linear-gradient(135deg, #0f172a 0%, #172554 55%, #0f172a 100%); color: #ffffff;',
            accentStyle: 'color: #22d3ee;',
            pillStyle: 'background: rgba(6, 182, 212, 0.18); border-color: rgba(34, 211, 238, 0.45); color: #67e8f9;',
            cardStyle: 'background: rgba(255, 255, 255, 0.06); border-color: rgba(255, 255, 255, 0.16); color: #ffffff;',
            featuredCardStyle: 'background: rgba(6, 182, 212, 0.18); border-color: rgba(34, 211, 238, 0.65); color: #ffffff;',
            featuredAccentStyle: 'color: #67e8f9;',
            subStyle: 'color: #cbd5e1;',
            featuredSubStyle: 'color: #e2e8f0;'
        },
        emerald: {
            bgStyle: 'background: linear-gradient(135deg, #022c22 0%, #064e3b 55%, #021f18 100%); color: #ffffff;',
            accentStyle: 'color: #34d399;',
            pillStyle: 'background: rgba(16, 185, 129, 0.2); border-color: rgba(52, 211, 153, 0.45); color: #6ee7b7;',
            cardStyle: 'background: rgba(255, 255, 255, 0.06); border-color: rgba(52, 211, 153, 0.25); color: #ffffff;',
            featuredCardStyle: 'background: rgba(16, 185, 129, 0.2); border-color: rgba(52, 211, 153, 0.65); color: #ffffff;',
            featuredAccentStyle: 'color: #6ee7b7;',
            subStyle: 'color: #d1fae5;',
            featuredSubStyle: 'color: #ecfdf5;'
        },
        gold: {
            bgStyle: 'background: linear-gradient(135deg, #18120b 0%, #5c330a 55%, #1c1308 100%); color: #ffffff;',
            accentStyle: 'color: #fbbf24;',
            pillStyle: 'background: rgba(245, 158, 11, 0.22); border-color: rgba(251, 191, 36, 0.5); color: #fde68a;',
            cardStyle: 'background: rgba(255, 255, 255, 0.06); border-color: rgba(251, 191, 36, 0.28); color: #ffffff;',
            featuredCardStyle: 'background: rgba(245, 158, 11, 0.22); border-color: rgba(251, 191, 36, 0.7); color: #ffffff;',
            featuredAccentStyle: 'color: #fde68a;',
            subStyle: 'color: #fef3c7;',
            featuredSubStyle: 'color: #fffbeb;'
        },
        light: {
            bgStyle: 'background: linear-gradient(135deg, #ffffff 0%, #f8fafc 55%, #dbeafe 100%); color: #0f172a;',
            accentStyle: 'color: #1d4ed8;',
            pillStyle: 'background: rgba(37, 99, 235, 0.1); border-color: rgba(37, 99, 235, 0.35); color: #1d4ed8;',
            cardStyle: 'background: #ffffff; border-color: #cbd5e1; color: #0f172a; box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);',
            featuredCardStyle: 'background: #eff6ff; border-color: #2563eb; color: #0f172a; box-shadow: 0 8px 20px rgba(37, 99, 235, 0.14);',
            featuredAccentStyle: 'color: #1d4ed8;',
            subStyle: 'color: #475569;',
            featuredSubStyle: 'color: #334155;'
        },
        burgundy: {
            bgStyle: 'background: linear-gradient(135deg, #2a0813 0%, #6b1530 55%, #230610 100%); color: #ffffff;',
            accentStyle: 'color: #fda4af;',
            pillStyle: 'background: rgba(251, 113, 133, 0.2); border-color: rgba(253, 164, 175, 0.45); color: #fecdd3;',
            cardStyle: 'background: rgba(255, 255, 255, 0.08); border-color: rgba(253, 164, 175, 0.28); color: #ffffff;',
            featuredCardStyle: 'background: rgba(251, 113, 133, 0.22); border-color: rgba(253, 164, 175, 0.7); color: #ffffff;',
            featuredAccentStyle: 'color: #fecdd3;',
            subStyle: 'color: #ffe4e6;',
            featuredSubStyle: 'color: #fff1f2;'
        },
        livin: {
            bgStyle: 'background: linear-gradient(135deg, #ffd400 0%, #ffb700 55%, #f59e0b 100%); color: #002b5b;',
            accentStyle: 'color: #003d79;',
            pillStyle: 'background: #002b5b; border-color: #001f42; color: #ffd400;',
            cardStyle: 'background: rgba(255, 255, 255, 0.92); border-color: rgba(0, 43, 91, 0.22); color: #002b5b; box-shadow: 0 6px 18px rgba(0, 43, 91, 0.1);',
            featuredCardStyle: 'background: #002b5b; border-color: #001f42; color: #ffffff; box-shadow: 0 10px 24px rgba(0, 43, 91, 0.25);',
            featuredAccentStyle: 'color: #ffd400;',
            subStyle: 'color: rgba(0, 43, 91, 0.85);',
            featuredSubStyle: 'color: #e2e8f0;'
        }
    };

    const t = themes[slide.theme] || themes.navy;
    const items = Array.isArray(slide.items) ? slide.items : [];
    const layout = slide.layout || 'cover';
    const rawImgs = getSlideImages(slide);
    const rawCaps = getSlideCaptions(slide);
    const uploadedSlots = [0, 1, 2]
        .map(i => ({ idx: i, url: rawImgs[i], caption: rawCaps[i] || `View ${i + 1}` }))
        .filter(x => Boolean(x.url));
    const primaryImg = uploadedSlots[0]?.url || slide.imageUrl || '';

    const logoHtml = logoUrl
        ? `<img src="${esc(logoUrl)}" class="h-7 sm:h-9 w-auto object-contain bg-white rounded-lg px-2 py-1 shadow">`
        : `<span style="${t.pillStyle}" class="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase border">${esc(brandName)}</span>`;

    const headerBar = `
        <div class="flex items-center justify-between gap-2 mb-2 sm:mb-3 shrink-0">
            <span style="${t.pillStyle}" class="px-2.5 py-0.5 rounded-full border text-[9px] sm:text-[10px] font-black uppercase tracking-widest">${esc(slide.badge || 'F1 SWIMMING')}</span>
            <div class="flex items-center gap-2">
                ${logoHtml}
                <span class="text-[9px] font-mono opacity-70 hidden sm:inline">F1SWIMMING.COM</span>
            </div>
        </div>
    `;

    const footerBar = `
        <div class="flex items-center justify-between text-[9px] opacity-70 pt-2 border-t border-current/15 mt-2 shrink-0">
            <span class="font-bold uppercase tracking-widest">PT Teknologi Prestasi Indonesia • Event Partnership Deck</span>
            <span class="font-mono font-bold">${slideNumber} / ${totalSlides}</span>
        </div>
    `;

    const gridColsClass = items.length === 1 ? 'grid-cols-1' : items.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3';
    let bodyHtml = '';

    if (layout === 'cover') {
        const heroLogoBox = logoUrl
            ? `<img src="${esc(logoUrl)}" class="max-h-14 md:max-h-20 xl:max-h-24 w-auto object-contain bg-white rounded-xl p-2.5 shadow-lg mx-auto">`
            : `<div class="px-4 py-3 rounded-2xl border-2 border-dashed border-current/25 text-center">
                <p class="text-[9px] font-black uppercase tracking-widest opacity-65">OFFICIAL PARTNER</p>
                <p style="${t.accentStyle}" class="text-base md:text-xl xl:text-2xl font-black mt-0.5">${esc(brandName)}</p>
               </div>`;

        bodyHtml = `
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 xl:gap-6 items-center my-auto min-h-0">
                <div class="md:col-span-7 space-y-2 md:space-y-2.5 xl:space-y-3.5">
                    <h2 class="text-lg md:text-2xl xl:text-4xl font-black leading-tight tracking-tight">${esc(slide.title)}</h2>
                    <p style="${t.subStyle}" class="text-[11px] md:text-xs xl:text-sm leading-relaxed line-clamp-3">${esc(slide.subtitle)}</p>
                    ${items.length > 0 ? `
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 md:gap-2 pt-0.5">
                            ${items.slice(0, 3).map(it => `
                                <div style="${t.cardStyle}" class="rounded-xl border px-2.5 py-1.5 md:py-2">
                                    <p style="${t.accentStyle}" class="text-[7px] md:text-[8px] font-black uppercase tracking-wider truncate">${esc(it.tag)}</p>
                                    <p class="text-[10px] md:text-[11px] xl:text-xs font-black mt-0.5 leading-tight line-clamp-2">${esc(it.heading)}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
                <div class="md:col-span-5">
                    <div style="${t.cardStyle}" class="rounded-2xl border p-3 md:p-4 xl:p-5 flex flex-col items-center justify-center text-center gap-2">
                        ${primaryImg
                            ? `<img src="${esc(primaryImg)}" class="w-full h-24 md:h-28 xl:h-36 object-cover rounded-xl shadow">`
                            : heroLogoBox}
                        <div>
                            <p class="text-[8px] font-black uppercase tracking-widest opacity-70">PREPARED EXCLUSIVELY FOR</p>
                            <p class="text-[11px] md:text-xs xl:text-sm font-black uppercase mt-0.5">${esc(brandName)}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else if (layout === 'brand_placement_view') {
        let visualShowcaseHtml = '';

        if (slide.liveEventMode && slide.liveEventUrl) {
            const inlineBrandBadge = logoUrl
                ? `<img src="${esc(logoUrl)}" class="h-5 w-auto object-contain bg-white rounded px-1.5 py-0.5">`
                : `<span class="text-[10px] font-black text-amber-300 uppercase">${esc(brandName)}</span>`;

            visualShowcaseHtml = `
                <div class="w-full rounded-2xl border-2 border-emerald-400/50 overflow-hidden bg-slate-900 shadow-xl flex flex-col">
                    <div class="bg-slate-950 px-3 py-1.5 flex items-center justify-between gap-2 border-b border-slate-800">
                        <div class="flex items-center gap-2 min-w-0">
                            <span class="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
                            <span class="text-[9px] font-black uppercase tracking-wider text-emerald-300 shrink-0">LIVE EVENT VIEW</span>
                            <span class="text-[9px] font-mono text-slate-400 truncate">${esc(slide.liveEventUrl)}</span>
                        </div>
                        <div class="flex items-center gap-2 shrink-0">
                            <span class="text-[8px] font-bold text-slate-400 hidden sm:inline">Sponsor Spot:</span>
                            ${inlineBrandBadge}
                            <a href="${esc(slide.liveEventUrl)}" target="_blank" class="px-2 py-0.5 rounded bg-white/10 text-white text-[9px] font-bold hover:bg-white/20">Buka ↗</a>
                        </div>
                    </div>
                    <div class="w-full h-44 sm:h-56 bg-white relative">
                        <iframe src="${esc(slide.liveEventUrl)}" class="w-full h-full border-0" loading="lazy"></iframe>
                    </div>
                </div>
            `;
        } else if (uploadedSlots.length > 0) {
            const galleryCols = uploadedSlots.length === 1
                ? 'grid-cols-1 max-w-2xl mx-auto w-full'
                : uploadedSlots.length === 2
                ? 'grid-cols-1 sm:grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-3';
            const imgHeightCls = uploadedSlots.length === 1 ? 'h-44 sm:h-60' : 'h-36 sm:h-48';

            visualShowcaseHtml = `
                <div class="grid ${galleryCols} gap-2.5 sm:gap-3">
                    ${uploadedSlots.map((slot, i) => `
                        <div style="${t.cardStyle}" class="rounded-2xl border overflow-hidden flex flex-col justify-between">
                            <div class="relative ${imgHeightCls} bg-slate-950/40 overflow-hidden">
                                <img src="${esc(slot.url)}" class="w-full h-full object-cover">
                                <span style="${t.pillStyle}" class="absolute top-2 left-2 px-2 py-0.5 rounded-md border text-[9px] font-black uppercase">
                                    0${slot.idx + 1} • ${esc(slot.caption)}
                                </span>
                                ${logoUrl ? `
                                    <div class="absolute bottom-2 right-2 bg-white/95 rounded-lg px-1.5 py-0.5 shadow border border-slate-200">
                                        <img src="${esc(logoUrl)}" class="h-4 w-auto object-contain">
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            // Wireframe preview 3 slot sebelum gambar diupload
            const defaultSlots = [0, 1, 2].map(i => ({
                slotNum: i + 1,
                caption: rawCaps[i] || (items[i]?.heading) || `Slot View ${i + 1}`,
                desc: items[i]?.desc || `Upload mockup penempatan logo ${brandName} pada Upload ${i + 1}.`
            }));

            visualShowcaseHtml = `
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                    ${defaultSlots.map(sl => `
                        <div style="${t.cardStyle}" class="rounded-2xl border-2 border-dashed p-3 sm:p-4 flex flex-col justify-between min-h-[135px] sm:min-h-[165px]">
                            <div class="flex items-center justify-between gap-1">
                                <span style="${t.accentStyle}" class="text-[9px] font-black uppercase tracking-wider">UPLOAD 0${sl.slotNum}</span>
                                ${logoUrl
                                    ? `<img src="${esc(logoUrl)}" class="h-5 w-auto object-contain bg-white rounded px-1.5 py-0.5">`
                                    : `<span style="${t.pillStyle}" class="px-1.5 py-0.5 rounded border text-[8px] font-black uppercase">${esc(brandName)}</span>`}
                            </div>
                            <div class="my-auto py-2">
                                <p class="text-xs sm:text-sm font-black leading-snug">${esc(sl.caption)}</p>
                                <p style="${t.subStyle}" class="text-[10px] mt-1 leading-relaxed line-clamp-2">${esc(sl.desc)}</p>
                            </div>
                            <span class="text-[8px] font-mono opacity-65 uppercase">Mockup Logo Placement View</span>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        bodyHtml = `
            <div class="space-y-2.5 sm:space-y-3 my-auto">
                <div>
                    <h2 class="text-base sm:text-xl lg:text-2xl font-black leading-tight">${esc(slide.title)}</h2>
                    <p style="${t.subStyle}" class="text-[11px] sm:text-xs mt-0.5 max-w-3xl leading-snug">${esc(slide.subtitle)}</p>
                </div>
                ${visualShowcaseHtml}
            </div>
        `;
    } else if (layout === 'problem_solution') {
        bodyHtml = `
            <div class="space-y-3 sm:space-y-4 my-auto">
                <div>
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${esc(slide.title)}</h2>
                    <p style="${t.subStyle}" class="text-xs sm:text-sm mt-1 max-w-3xl">${esc(slide.subtitle)}</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                    ${items.map((it, idx) => {
                        const isSol = idx === 1;
                        const boxStyle = isSol ? t.featuredCardStyle : t.cardStyle;
                        const tagStyle = isSol ? t.featuredAccentStyle : t.accentStyle;
                        const descStyle = isSol ? t.featuredSubStyle : t.subStyle;
                        const icon = isSol ? '✅' : '⚠️';
                        return `
                            <div style="${boxStyle}" class="rounded-2xl border p-4 sm:p-5 flex flex-col justify-between">
                                <div>
                                    <span style="${tagStyle}" class="text-[9px] font-black uppercase tracking-widest">${icon} ${esc(it.tag)}</span>
                                    <h4 class="text-sm sm:text-lg font-black leading-snug mt-1.5">${esc(it.heading)}</h4>
                                </div>
                                <p style="${descStyle}" class="text-[11px] sm:text-xs mt-2 leading-relaxed">${esc(it.desc)}</p>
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
                    <p style="${t.subStyle}" class="text-xs sm:text-sm mt-1 max-w-3xl">${esc(slide.subtitle)}</p>
                </div>
                <div class="grid ${gridColsClass} gap-3 sm:gap-4">
                    ${items.map(it => `
                        <div style="${t.cardStyle}" class="rounded-2xl border p-4 sm:p-5 flex flex-col justify-between">
                            <div>
                                <p style="${t.accentStyle}" class="text-2xl sm:text-4xl font-black tracking-tight">${esc(it.tag)}</p>
                                <h4 class="text-xs sm:text-base font-black mt-1.5">${esc(it.heading)}</h4>
                            </div>
                            <p style="${t.subStyle}" class="text-[10px] sm:text-xs mt-1.5 leading-relaxed">${esc(it.desc)}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else if (layout === 'sponsorship_tiers') {
        const renderTierCard = (it, isHighlight, badgeText = 'LIMITED', compact = false) => {
            const cardStyle = isHighlight ? t.featuredCardStyle : t.cardStyle;
            const tagStyle = isHighlight ? t.featuredAccentStyle : t.accentStyle;
            const descStyle = isHighlight ? t.featuredSubStyle : t.subStyle;
            const padCls = compact ? 'p-2 sm:p-2.5 xl:p-3 rounded-xl' : 'p-3.5 sm:p-5 rounded-2xl';
            const headCls = compact ? 'text-[11px] sm:text-xs xl:text-sm mt-0.5 pb-1' : 'text-base sm:text-xl mt-1 pb-2';
            const descCls = compact ? 'text-[9px] sm:text-[10px] xl:text-[11px] mt-1 leading-snug' : 'text-[10px] sm:text-xs mt-2.5 leading-relaxed';
            return `
                <div style="${cardStyle}" class="${padCls} border flex flex-col justify-between relative">
                    <div>
                        <div class="flex items-center justify-between gap-1">
                            <span style="${tagStyle}" class="text-[8px] sm:text-[9px] font-black uppercase tracking-wider truncate">${esc(it.tag)}</span>
                            ${isHighlight ? `<span style="background:#fbbf24;color:#0f172a;" class="px-1.5 py-0.5 rounded-full text-[7px] font-black uppercase shrink-0">${badgeText}</span>` : ''}
                        </div>
                        <h4 class="${headCls} font-black border-b border-current/15">${esc(it.heading)}</h4>
                        <p style="${descStyle}" class="${descCls}">${esc(it.desc)}</p>
                    </div>
                </div>
            `;
        };

        const tiersGridHtml = items.length >= 4
            ? `<div class="space-y-1.5 xl:space-y-2">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 xl:gap-2 items-stretch">
                    ${items.slice(0, 2).map((it, idx) => renderTierCard(it, idx === 0, 'DISKON 50%', true)).join('')}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 xl:gap-2 items-stretch">
                    ${items.slice(2).map((it, idx) => renderTierCard(it, idx === 0, 'FREE BOOTH 3×3', true)).join('')}
                </div>
               </div>`
            : `<div class="grid ${gridColsClass} gap-3 sm:gap-4 items-stretch">
                ${items.map((it, idx) => renderTierCard(it, items.length >= 2 && idx === 1, 'RECOMMENDED', false)).join('')}
               </div>`;

        bodyHtml = `
            <div class="space-y-1.5 sm:space-y-2.5 my-auto">
                <div>
                    <h2 class="text-base sm:text-xl lg:text-2xl font-black leading-tight">${esc(slide.title)}</h2>
                    <p style="${t.subStyle}" class="text-[10px] sm:text-xs mt-0.5">${esc(slide.subtitle)}</p>
                </div>
                ${tiersGridHtml}
            </div>
        `;
    } else if (layout === 'ad_placement') {
        const phoneLogo = logoUrl
            ? `<img src="${esc(logoUrl)}" class="h-4 w-auto object-contain">`
            : `<span class="text-[8px] font-black text-amber-700 uppercase">${esc(brandName)}</span>`;

        const isManyItems = items.length > 4;
        const itemsHtml = isManyItems
            ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                ${items.map(it => `
                    <div style="${t.cardStyle}" class="rounded-lg border px-2 py-1 flex items-start gap-1.5">
                        <span style="${t.accentStyle}" class="text-[8px] font-black shrink-0 mt-0.5">●</span>
                        <div class="min-w-0">
                            <p class="text-[10px] xl:text-[11px] font-black leading-tight truncate">${esc(it.heading)}</p>
                            <p style="${t.subStyle}" class="text-[8px] xl:text-[9px] leading-tight line-clamp-1">${esc(it.desc)}</p>
                        </div>
                    </div>
                `).join('')}
               </div>`
            : `<div class="space-y-2 pt-1">
                ${items.map(it => `
                    <div style="${t.cardStyle}" class="rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5">
                        <span style="${t.accentStyle}" class="text-xs font-black shrink-0">●</span>
                        <div>
                            <p class="text-xs font-black">${esc(it.heading)} <span class="text-[9px] font-bold opacity-70">(${esc(it.tag)})</span></p>
                            <p style="${t.subStyle}" class="text-[10px] sm:text-xs">${esc(it.desc)}</p>
                        </div>
                    </div>
                `).join('')}
               </div>`;

        bodyHtml = `
            <div class="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-3 xl:gap-5 items-center my-auto">
                <div class="md:col-span-8 space-y-1 xl:space-y-1.5">
                    <h2 class="text-base sm:text-xl lg:text-2xl font-black leading-tight">${esc(slide.title)}</h2>
                    <p style="${t.subStyle}" class="text-[10px] sm:text-xs leading-snug">${esc(slide.subtitle)}</p>
                    ${itemsHtml}
                </div>
                <div class="md:col-span-4 flex justify-center">
                    <div class="w-full max-w-[235px] rounded-2xl bg-slate-900 border-2 border-slate-700 p-2 shadow-2xl text-slate-900 space-y-1.5">
                        <div class="bg-red-600 text-white text-center py-1 rounded-t-xl">
                            <p class="text-[8px] font-black tracking-widest uppercase">📱 DIGITAL LIVE RESULT &amp; HANDBOOK</p>
                        </div>
                        <div class="bg-white rounded-lg border border-amber-300 px-2 py-1.5 flex items-center justify-between">
                            <div>
                                <p class="text-[8px] font-black text-slate-800">Live Result &amp; Medal Standing</p>
                                <p class="text-[7px] text-slate-500">Refresh puluhan ribu kali</p>
                            </div>
                            <div class="bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200">${phoneLogo}</div>
                        </div>
                        <div class="bg-emerald-950 text-white rounded-lg border border-emerald-500/40 p-2 space-y-1">
                            <p class="text-[8px] font-black text-emerald-300 uppercase">🏊‍♂️ MOCKUP VENUE KOLAM</p>
                            <div class="grid grid-cols-2 gap-1 text-[7px] font-bold">
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">🏁 Jembatan Start</span>
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">👕 Jersey Panitia</span>
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">📸 Entrance 3D</span>
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">🏆 UPP Podium</span>
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">🚩 Umbul-Umbul</span>
                                <span class="bg-amber-400 text-slate-950 font-black px-1.5 py-0.5 rounded">⛺ Booth 3×3m</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else if (layout === 'image_showcase') {
        let visualBox = '';
        if (uploadedSlots.length > 1) {
            const cols = uploadedSlots.length === 2 ? 'grid-cols-2' : 'grid-cols-3';
            visualBox = `
                <div class="grid ${cols} gap-2">
                    ${uploadedSlots.map(sl => `
                        <div class="relative h-44 sm:h-56 rounded-2xl overflow-hidden shadow-lg border border-current/15">
                            <img src="${esc(sl.url)}" class="w-full h-full object-cover">
                            <span style="${t.pillStyle}" class="absolute bottom-2 left-2 px-2 py-0.5 rounded border text-[9px] font-black">${esc(sl.caption)}</span>
                        </div>
                    `).join('')}
                </div>
            `;
        } else if (primaryImg) {
            visualBox = `<img src="${esc(primaryImg)}" class="w-full h-44 sm:h-60 object-cover rounded-2xl shadow-lg border border-current/15">`;
        } else {
            visualBox = `<div class="w-full h-44 sm:h-60 rounded-2xl border-2 border-dashed border-current/25 flex flex-col items-center justify-center text-center p-4">
                <span class="text-3xl mb-1">🏊‍♂️</span>
                <p class="text-xs font-black uppercase">Area Foto / Dokumentasi Venue</p>
                <p class="text-[10px] opacity-75 mt-0.5">Upload gambar (hingga 3 foto) di panel editor kanan untuk menampilkan visual event.</p>
               </div>`;
        }

        bodyHtml = `
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 xl:gap-6 items-center my-auto">
                <div class="md:col-span-5 space-y-2">
                    <h2 class="text-lg sm:text-2xl font-black leading-tight">${esc(slide.title)}</h2>
                    <p style="${t.subStyle}" class="text-xs sm:text-sm leading-relaxed">${esc(slide.subtitle)}</p>
                    <div class="space-y-1.5 pt-1">
                        ${items.map(it => `
                            <div style="${t.cardStyle}" class="rounded-xl border px-3 py-2">
                                <p style="${t.accentStyle}" class="text-[9px] font-black uppercase">${esc(it.tag)}</p>
                                <p class="text-xs font-bold">${esc(it.heading)}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="md:col-span-7">
                    ${visualBox}
                </div>
            </div>
        `;
    } else if (layout === 'closing_cta') {
        bodyHtml = `
            <div class="space-y-3 sm:space-y-5 my-auto text-center">
                <div class="max-w-3xl mx-auto">
                    <h2 class="text-xl sm:text-3xl font-black leading-tight">${esc(slide.title)}</h2>
                    <p style="${t.subStyle}" class="text-xs sm:text-sm mt-1.5 leading-relaxed">${esc(slide.subtitle)}</p>
                </div>
                <div class="grid ${gridColsClass} gap-3 sm:gap-4 text-left">
                    ${items.map(it => `
                        <div style="${t.cardStyle}" class="rounded-2xl border p-3.5 sm:p-4">
                            <span style="${t.accentStyle}" class="text-[9px] font-black uppercase tracking-widest">${esc(it.tag)}</span>
                            <h4 class="text-xs sm:text-sm font-black mt-1">${esc(it.heading)}</h4>
                            <p style="${t.subStyle}" class="text-[10px] sm:text-xs mt-1 leading-relaxed">${esc(it.desc)}</p>
                        </div>
                    `).join('')}
                </div>
                <div class="pt-1">
                    <span style="${t.pillStyle}" class="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[10px] sm:text-xs font-black uppercase tracking-wider">
                        🤝 Eksklusif untuk ${esc(brandName)} • Klik Tombol Diskusi Partnership
                    </span>
                </div>
            </div>
        `;
    } else {
        bodyHtml = `
            <div class="my-auto space-y-2 sm:space-y-3">
                <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight tracking-tight">${esc(slide.title)}</h2>
                <p style="${t.subStyle}" class="text-xs sm:text-sm max-w-3xl leading-relaxed">${esc(slide.subtitle)}</p>
            </div>
            ${items.length > 0 ? `
                <div class="grid ${gridColsClass} gap-2.5 sm:gap-4 my-auto">
                    ${items.map(it => `
                        <div style="${t.cardStyle}" class="rounded-xl sm:rounded-2xl border p-3 sm:p-4 flex flex-col justify-between">
                            <div>
                                <span style="${t.accentStyle}" class="text-[9px] font-black uppercase tracking-widest">${esc(it.tag)}</span>
                                <h4 class="text-xs sm:text-base font-black mt-1 leading-snug">${esc(it.heading)}</h4>
                            </div>
                            <p style="${t.subStyle}" class="text-[10px] sm:text-xs mt-1.5 leading-relaxed">${esc(it.desc)}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        `;
    }

    return `
        <div style="${t.bgStyle}" class="w-full h-full p-4 md:p-5 xl:p-9 flex flex-col justify-between relative overflow-hidden">
            ${headerBar}
            ${bodyHtml}
            ${footerBar}
        </div>
    `;
}

function updateThemeButtonsUI(activeTheme) {
    document.querySelectorAll('.theme-btn').forEach(btn => {
        const isActive = btn.dataset.theme === activeTheme;
        btn.style.outline = isActive ? '2px solid #ffffff' : 'none';
        btn.style.outlineOffset = isActive ? '1px' : '0px';
        btn.style.transform = isActive ? 'scale(1.04)' : 'scale(1)';
    });
}

function renderStage() {
    const stage = document.getElementById('canvasStage');
    const brandName = document.getElementById('inputBrandName').value.trim() || 'Partner Brand';
    stage.innerHTML = renderSlideMarkup(slides[activeSlideIndex], brandName, brandLogoUrl, activeSlideIndex + 1, slides.length);
}
