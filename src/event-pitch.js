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

const TWELVE_PLACEMENTS = [
    {
        layout: 'placement_01',
        num: '01',
        name: 'Buku Acara Resmi',
        category: 'DIGITAL & CETAK',
        shortDesc: 'Dicetak & diakses di ribuan device atlet, pelatih, dan orang tua.',
        exampleTitle: 'Contoh 01 — Buku Acara Resmi ({brand})',
        exampleSubtitle: 'Tampilan penempatan logo {brand} pada halaman Buku Acara Resmi (cetak & digital PDF).',
        defaultCaption: 'Contoh Buku Acara Resmi'
    },
    {
        layout: 'placement_02',
        num: '02',
        name: 'Team Handbook Klub',
        category: 'DIGITAL & CETAK',
        shortDesc: 'Dokumen panduan resmi tiap kontingen, dicetak & dibuka di ribuan device.',
        exampleTitle: 'Contoh 02 — Team Handbook Klub ({brand})',
        exampleSubtitle: 'Tampilan logo {brand} pada buku pegangan resmi pelatih dan manajer kontingen.',
        defaultCaption: 'Contoh Team Handbook Klub'
    },
    {
        layout: 'placement_03',
        num: '03',
        name: 'Sertifikat & E-Sertifikat',
        category: 'DOKUMEN PRESTASI',
        shortDesc: 'Dicetak ribuan lembar sebagai dokumen prestasi resmi yang disimpan atlet.',
        exampleTitle: 'Contoh 03 — Sertifikat & E-Sertifikat ({brand})',
        exampleSubtitle: 'Tampilan logo {brand} pada sertifikat prestasi resmi yang disimpan jangka panjang oleh atlet & orang tua.',
        defaultCaption: 'Contoh Sertifikat & E-Sertifikat'
    },
    {
        layout: 'placement_04',
        num: '04',
        name: 'Live Result Real-Time',
        category: 'HIGH TRAFFIC DIGITAL',
        shortDesc: 'Di-refresh puluhan ribu kali sepanjang lomba oleh orang tua & pelatih.',
        exampleTitle: 'Contoh 04 — Live Result Real-Time ({brand})',
        exampleSubtitle: 'Tampilan banner logo {brand} di halaman hasil lomba real-time f1swimming.com.',
        defaultCaption: 'Contoh Banner Live Result'
    },
    {
        layout: 'placement_05',
        num: '05',
        name: 'Live Medal Standing',
        category: 'HIGH TRAFFIC DIGITAL',
        shortDesc: 'Klasemen medali klub yang di-refresh puluhan ribu kali hingga penutupan.',
        exampleTitle: 'Contoh 05 — Live Medal Standing ({brand})',
        exampleSubtitle: 'Tampilan banner logo {brand} pada halaman klasemen perolehan medali antar klub.',
        defaultCaption: 'Contoh Live Medal Standing'
    },
    {
        layout: 'placement_06',
        num: '06',
        name: 'Jembatan Start / Starting Block',
        category: 'VENUE KOLAM UTAMA',
        shortDesc: 'Titik fokus utama kamera & pandangan penonton di setiap start lomba.',
        exampleTitle: 'Contoh 06 — Jembatan Start / Starting Block ({brand})',
        exampleSubtitle: 'Tampilan branding logo {brand} pada area Jembatan Start & Starting Block lintasan kolam.',
        defaultCaption: 'Contoh Jembatan Start'
    },
    {
        layout: 'placement_07',
        num: '07',
        name: 'Jersey Resmi Panitia',
        category: 'VENUE KOLAM',
        shortDesc: 'Eksposur bergerak sepanjang hari di seluruh area kolam & lintasan.',
        exampleTitle: 'Contoh 07 — Jersey Resmi Panitia ({brand})',
        exampleSubtitle: 'Tampilan penempatan logo {brand} pada seragam/jersey resmi seluruh panitia pelaksana.',
        defaultCaption: 'Contoh Jersey Resmi Panitia'
    },
    {
        layout: 'placement_08',
        num: '08',
        name: 'Official Event Merchandise',
        category: 'MERCHANDISE EKSKLUSIF',
        shortDesc: 'Payung, Topi Kering, Swim Cap, Sticker, dan Tumbler Anak.',
        exampleTitle: 'Contoh 08 — Official Event Merchandise ({brand})',
        exampleSubtitle: 'Tampilan co-branding {brand} pada Payung, Topi Kering, Swim Cap, Sticker, dan Tumbler Anak.',
        defaultCaption: 'Contoh Official Merchandise'
    },
    {
        layout: 'placement_09',
        num: '09',
        name: 'Entrance 3D & Lomba Foto',
        category: 'VIRAL UGC & INSTAGRAM',
        shortDesc: 'Area cek gelang & swafoto Instagram dengan ribuan tagging brand.',
        exampleTitle: 'Contoh 09 — Entrance 3D & Lomba Foto ({brand})',
        exampleSubtitle: 'Tampilan logo {brand} pada Gate Entrance 3D & Wall of Fame spot swafoto peserta.',
        defaultCaption: 'Contoh Entrance 3D & Wall of Fame'
    },
    {
        layout: 'placement_10',
        num: '10',
        name: 'UPP Booth (Podium)',
        category: 'PODIUM JUARA',
        shortDesc: 'Latar belakang wajib foto penyerahan medali seluruh juara.',
        exampleTitle: 'Contoh 10 — UPP Booth Podium Juara ({brand})',
        exampleSubtitle: 'Tampilan backdrop logo {brand} pada podium Upacara Penghormatan Pemenang (UPP).',
        defaultCaption: 'Contoh UPP Booth Podium'
    },
    {
        layout: 'placement_11',
        num: '11',
        name: 'Umbul-Umbul (Parking–Entrance)',
        category: 'JALUR KEDATANGAN',
        shortDesc: 'Penyambutan visual beruntun dari area parkir hingga pintu masuk.',
        exampleTitle: 'Contoh 11 — Umbul-Umbul Area Masuk ({brand})',
        exampleSubtitle: 'Tampilan umbul-umbul beruntun logo {brand} dari area parkir menuju pintu masuk venue.',
        defaultCaption: 'Contoh Umbul-Umbul Venue'
    },
    {
        layout: 'placement_12',
        num: '12',
        name: 'Free Booth 3×3m (Gold ke Atas)',
        category: 'AKTIVASI LANGSUNG',
        shortDesc: 'Ruang sampling & penjualan gratis khusus Gold, Platinum, & Main.',
        exampleTitle: 'Contoh 12 — Free Booth 3×3m ({brand})',
        exampleSubtitle: 'Tampilan area booth pameran & penjualan 3×3m untuk {brand} di lokasi strategis venue.',
        defaultCaption: 'Contoh Booth 3×3m Venue'
    }
];

const PLACEMENT_MAP = Object.fromEntries(TWELVE_PLACEMENTS.map(p => [p.layout, p]));

const LAYOUT_LABELS = {
    cover: 'Cover Proposal (Hero)',
    problem_solution: 'Problem & Solusi Ad-Tech',
    audience_stats: 'Statistik & Target Audiens',
    placement_overview_12: 'Ringkasan 12 Titik Placement (Deskripsi)',
    sponsorship_tiers: 'Paket Sponsorship (5 Tier + Diskon 50%)',
    image_showcase: 'Visual / Foto Event',
    closing_cta: 'Closing & CTA WhatsApp',
    brand_placement_view: 'Contoh Visual Placement',
    ad_placement: 'Ringkasan 12 Titik Placement',
    ...Object.fromEntries(TWELVE_PLACEMENTS.map(p => [p.layout, `Contoh ${p.num}. ${p.name}`]))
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

function createOverview12Slide(brandName = 'Partner Brand', theme = 'navy') {
    return {
        id: 'ov12_' + Date.now(),
        layout: 'placement_overview_12',
        theme,
        badge: '12 TITIK BRAND PLACEMENT',
        title: `12 Titik Eksposur Brand ${brandName} (Digital & Venue)`,
        subtitle: 'Integrasi menyeluruh dari ribuan perangkat digital hingga titik fokus venue kolam sebelum contoh visual di slide berikutnya.',
        imageUrl: '',
        images: ['', '', ''],
        imageCaptions: ['', '', ''],
        items: TWELVE_PLACEMENTS.map(p => ({
            tag: `${p.num} • ${p.category}`,
            heading: p.name,
            desc: p.shortDesc
        }))
    };
}

function createPlacementExampleSlide(placementDef, brandName = 'Partner Brand', theme = 'navy') {
    return {
        id: `ex_${placementDef.num}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        layout: placementDef.layout,
        theme,
        badge: `CONTOH PLACEMENT ${placementDef.num} / 12 • ${placementDef.category}`,
        title: placementDef.exampleTitle.replace('{brand}', brandName),
        subtitle: placementDef.exampleSubtitle.replace('{brand}', brandName),
        imageUrl: '',
        images: ['', '', ''],
        imageCaptions: [placementDef.defaultCaption, '', ''],
        items: []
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
        items: [
            { tag: '500+', heading: 'Atlet Kompetisi', desc: 'Kelompok Umur 6–18 Tahun' },
            { tag: '2.000+', heading: 'Pengunjung & Orang Tua', desc: 'Decision Maker Pembelian Keluarga' },
            { tag: '35.000+', heading: 'Pageview Live Result', desc: 'Di-refresh berkali-kali saat lomba' }
        ]
    };
}

function createFullPlacementTemplateSlides(brandName = 'Partner Brand', eventName = 'F1 Swimming Championship') {
    const activeTheme = (slides[activeSlideIndex] && slides[activeSlideIndex].theme) || 'navy';
    const exampleSlides = TWELVE_PLACEMENTS.map(p => createPlacementExampleSlide(p, brandName, activeTheme));

    return [
        { ...createDefaultSlide(0, brandName, eventName), theme: activeTheme },
        {
            id: 's_aud_' + Date.now(),
            layout: 'audience_stats',
            theme: activeTheme,
            badge: 'AUDIENCE & VIRAL REACH',
            title: 'Eksposur Terukur di Setiap Momen Perlombaan',
            subtitle: 'Kombinasi trafik digital berulang dan aktivasi foto keluarga di area kolam.',
            imageUrl: '',
            images: ['', '', ''],
            imageCaptions: ['', '', ''],
            items: [
                { tag: '50.000+', heading: 'Refresh Live Result & Medal Standing', desc: 'Dipantau terus-menerus oleh orang tua & pelatih dari HP masing-masing' },
                { tag: 'Ribuan', heading: 'Buku Acara, Handbook & Sertifikat', desc: 'Dokumen resmi yang dicetak, disimpan, dan dibagikan kontingen' },
                { tag: '100% Tag', heading: 'Lomba Foto Entrance 3D & UPP Booth', desc: 'Pengecekan gelang & spot swafoto mendorong tag brand di Instagram' }
            ]
        },
        createOverview12Slide(brandName, activeTheme),
        ...exampleSlides,
        {
            id: 's_tier_' + Date.now(),
            layout: 'sponsorship_tiers',
            theme: activeTheme,
            badge: 'EARLY BIRD PROMO • DISKON 50%',
            title: `Kuota Slot & Paket Kemitraan ${brandName}`,
            subtitle: 'Penawaran terbatas per kategori dengan potongan investasi 50% untuk mitra awal.',
            imageUrl: '',
            images: ['', '', ''],
            imageCaptions: ['', '', ''],
            items: [
                { tag: 'MAIN SPONSOR • 2 SLOT', heading: 'Rp 50 Jt (Normal 100 Jt • Diskon 50%)', desc: 'Naming rights, semua 12 titik placement XL (Jembatan Start, Jersey Panitia, Merch, Entrance 3D, UPP Booth, Umbul-umbul), Free Booth 3×3m VIP.' },
                { tag: 'PLATINUM • 4 SLOT', heading: 'Rp 25 Jt (Normal 50 Jt • Diskon 50%)', desc: '11 titik placement L: Buku Acara, Handbook, Sertifikat, Live Result & Medal Standing, Jembatan Start, Jersey, Entrance 3D, UPP Booth, Free Booth 3×3m.' },
                { tag: 'GOLD • 8 SLOT', heading: 'Rp 10 Jt (Normal 20 Jt • Diskon 50%)', desc: '9 titik placement M: Buku Acara, Handbook, Live Result & Medal Standing, Jersey Panitia, Entrance 3D, UPP Booth, Umbul-umbul, + Free Booth 3×3m.' },
                { tag: 'SILVER • 16 SLOT', heading: 'Rp 5 Jt (Normal 10 Jt • Diskon 50%)', desc: '6 titik placement S: Buku Acara, Handbook Klub, Live Result, Wall of Fame Entrance 3D, UPP Booth, Umbul-umbul Venue, & Adlibs MC 4x.' },
                { tag: 'BRONZE IN-KIND • 32 SLOT', heading: 'Bebas (Produk / Konsumsi / Voucher)', desc: 'Makan siang/snack panitia, voucher diskon, atau produk atlet. Dapat logo Buku Acara, Live Result, Entrance 3D, UPP Booth, & Adlibs MC 2x.' }
            ]
        },
        {
            id: 's_cta_' + Date.now(),
            layout: 'closing_cta',
            theme: activeTheme,
            badge: 'LIMITED SLOTS • SECURE NOW',
            title: `Amankan Slot Promo 50% untuk ${brandName}`,
            subtitle: 'Kuota dibatasi ketat (2 Main • 4 Platinum • 8 Gold • 16 Silver • 32 Bronze) demi menjaga eksklusivitas tiap mitra.',
            imageUrl: '',
            images: ['', '', ''],
            imageCaptions: ['', '', ''],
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

async function compressImage(file, maxWidth = 1280, quality = 0.82) {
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

        allEvents = evRes.data || [];
        const selEv = document.getElementById('selectRefEvent');
        allEvents.forEach(ev => {
            selEv.innerHTML += `<option value="${ev.id}">${esc(ev.event_name)} (${esc(ev.kota || 'Indonesia')})</option>`;
        });

        allMasterSponsors = sponsorRes.data || [];
        const selSponsor = document.getElementById('selectMasterSponsor');
        if (selSponsor) {
            allMasterSponsors.forEach(sp => {
                const cat = sp.kategori ? ` (${esc(sp.kategori)})` : '';
                selSponsor.innerHTML += `<option value="${esc(sp.id)}">${esc(sp.sponsor_name)}${cat}</option>`;
            });
        }

        const pitches = pitchRes.data || [];
        savedDecks = pitches.filter(p => {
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
            if (ev.event_date) {
                slides[0].items[0].desc = `Tanggal Pelaksanaan: ${ev.event_date}`;
            }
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

    document.getElementById('btnAddCanvas').addEventListener('click', () => {
        const brandName = inputBrandName.value.trim() || 'Partner Brand';
        slides.push(createDefaultSlide(slides.length, brandName));
        activeSlideIndex = slides.length - 1;
        renderAll();
    });

    document.getElementById('btnAutoTemplate5').addEventListener('click', () => {
        if (!confirm('Isi workspace dengan Template Proposal lengkap (Slide Ringkasan 12 Placement + 12 Slide Contoh Visual + Kuota Slot)?')) return;
        const brandName = inputBrandName.value.trim() || 'Partner Brand';
        currentBrandLabel = brandName;
        const evId = document.getElementById('selectRefEvent').value;
        const ev = allEvents.find(item => String(item.id) === String(evId));
        slides = createFullPlacementTemplateSlides(brandName, ev ? ev.event_name : 'F1 Swimming Championship');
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
        const chosenLayout = e.target.value;
        const s = slides[activeSlideIndex];
        const brandName = inputBrandName.value.trim() || 'Partner Brand';
        s.layout = chosenLayout;

        if (chosenLayout === 'placement_overview_12') {
            const ov = createOverview12Slide(brandName, s.theme || 'navy');
            s.badge = ov.badge;
            s.title = ov.title;
            s.subtitle = ov.subtitle;
            s.items = ov.items;
        } else if (PLACEMENT_MAP[chosenLayout]) {
            const p = PLACEMENT_MAP[chosenLayout];
            s.badge = `CONTOH PLACEMENT ${p.num} / 12 • ${p.category}`;
            s.title = p.exampleTitle.replace('{brand}', brandName);
            s.subtitle = p.exampleSubtitle.replace('{brand}', brandName);
            s.items = [];
            const caps = getSlideCaptions(s);
            if (!caps[0]) caps[0] = p.defaultCaption;
            s.imageCaptions = caps;
        }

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

    document.getElementById('btnAddSlideItem').addEventListener('click', () => {
        const s = slides[activeSlideIndex];
        if (!Array.isArray(s.items)) s.items = [];
        s.items.push({ tag: 'CATATAN', heading: 'Keterangan Contoh', desc: 'Penjelasan singkat contoh visual.' });
        renderInspectorItems();
        renderStage();
    });

    document.getElementById('btnSaveDeck').addEventListener('click', saveDeckToSupabase);

    const btnCopyAdmin = document.getElementById("btnCopyLink");
    if (btnCopyAdmin && !document.getElementById("btnPrintPdfAdmin")) {
        const btnPdf = document.createElement("button");
        btnPdf.id = "btnPrintPdfAdmin";
        btnPdf.type = "button";
        btnPdf.className = "px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-300 text-xs font-black transition";
        btnPdf.innerHTML = "📄 Print / PDF";
        btnPdf.addEventListener("click", () => {
            const slug = document.getElementById("inputPitchSlug").value.trim().toLowerCase();
            if (!slug) return alert("Pilih atau simpan deck brand terlebih dahulu!");
            window.open("/event-pitch-client.html?brand=" + encodeURIComponent(slug) + "&print=1", "_blank");
        });
        btnCopyAdmin.parentElement.insertBefore(btnPdf, btnCopyAdmin.nextSibling);
    }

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
        const isExampleSlide = Boolean(PLACEMENT_MAP[s.layout]) || s.layout === 'brand_placement_view';
        const isAutoTemplate = ['placement_03', 'placement_06', 'placement_07', 'placement_10'].includes(s.layout) && imgs.length === 0;
        const statusTag = isExampleSlide
            ? (imgs.length > 0 ? `✅ ${imgs.length} Foto` : (isAutoTemplate ? '✨ Auto' : '📤 Contoh'))
            : esc(s.theme);
        return `
            <button type="button" data-idx="${idx}" class="canvas-thumb min-w-[130px] md:min-w-0 md:w-full text-left p-2 rounded-xl border transition shrink-0 ${active ? 'bg-slate-800 border-cyan-400 ring-2 ring-cyan-400/30' : 'bg-slate-950 border-slate-800 hover:border-slate-600'}">
                <div class="flex items-center justify-between mb-1">
                    <span class="text-[10px] font-black uppercase ${active ? 'text-cyan-300' : 'text-slate-400'}">Slide ${idx + 1}</span>
                    <span class="text-[9px] font-mono ${(imgs.length > 0 || isAutoTemplate) && isExampleSlide ? 'text-emerald-400 font-bold' : 'text-slate-400'}">${statusTag}</span>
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

function renderUploadSlots() {
    const s = slides[activeSlideIndex];
    const imgs = getSlideImages(s);
    const caps = getSlideCaptions(s);
    const container = document.getElementById('uploadSlotsContainer');

    const hasExtra = Boolean(imgs[1] || imgs[2] || s._showExtraUploads);

    const renderSingleSlot = (idx, isPrimary) => {
        const url = imgs[idx];
        const cap = caps[idx];
        return `
            <div class="p-2.5 bg-slate-950 border ${isPrimary ? 'border-cyan-500/40' : 'border-slate-800'} rounded-xl space-y-1.5">
                <div class="flex items-center justify-between gap-1">
                    <span class="text-[10px] font-black uppercase tracking-wider ${isPrimary ? 'text-cyan-300' : 'text-slate-300'}">
                        ${isPrimary ? '🖼️ Upload 1 (Utama)' : `🖼️ Upload ${idx + 1} (Tambahan)`}
                    </span>
                    ${url ? `<button type="button" data-slot-clear="${idx}" class="btn-slot-clear text-[10px] font-bold text-red-400 hover:underline">🗑️ Hapus</button>` : ''}
                </div>
                <input type="text" data-slot-caption="${idx}" value="${esc(cap)}" placeholder="Keterangan Contoh ${idx + 1}" class="inp-slot-caption w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] font-bold text-slate-200">
                <input type="file" data-slot-file="${idx}" accept="image/*" class="inp-slot-file w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded-lg text-[10px] text-slate-300 file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:bg-cyan-500/20 file:text-cyan-300 file:font-bold">
                ${url ? `
                    <div class="relative rounded-lg overflow-hidden border border-slate-700 bg-slate-900 h-20">
                        <img src="${esc(url)}" class="w-full h-full object-contain">
                    </div>
                ` : ''}
            </div>
        `;
    };

    let html = renderSingleSlot(0, true);
    if (hasExtra) {
        html += renderSingleSlot(1, false) + renderSingleSlot(2, false);
    } else {
        html += `
            <button type="button" id="btnShowMoreUploads" class="w-full py-1.5 px-2 bg-slate-950 hover:bg-slate-800 border border-dashed border-slate-700 rounded-lg text-[10px] font-bold text-slate-400 hover:text-cyan-300 transition">
                + Tambah Upload 2 &amp; 3 (Opsional)
            </button>
        `;
    }

    container.innerHTML = html;

    const btnMore = document.getElementById('btnShowMoreUploads');
    if (btnMore) {
        btnMore.addEventListener('click', () => {
            slides[activeSlideIndex]._showExtraUploads = true;
            renderUploadSlots();
        });
    }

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
                const url = await uploadToSponsorBucket(file, `placement_${idx + 1}`);
                const currentImgs = getSlideImages(slides[activeSlideIndex]);
                currentImgs[idx] = url;
                slides[activeSlideIndex].images = currentImgs;
                slides[activeSlideIndex].imageUrl = currentImgs.find(Boolean) || '';
                renderUploadSlots();
                renderFilmstrip();
                renderStage();
            } catch (err) {
                alert(`Gagal upload gambar ${idx + 1}: ` + err.message);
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

    const propLayoutEl = document.getElementById('propLayout');
    if ([...propLayoutEl.options].some(o => o.value === s.layout)) {
        propLayoutEl.value = s.layout;
    } else if (s.layout === 'ad_placement') {
        propLayoutEl.value = 'placement_overview_12';
    } else {
        propLayoutEl.value = 'placement_01';
    }

    document.getElementById('propBadge').value = s.badge || '';
    document.getElementById('propTitle').value = s.title || '';
    document.getElementById('propSubtitle').value = s.subtitle || '';
    updateThemeButtonsUI(s.theme || 'navy');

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
                <!-- Tiang Penyangga Jembatan Kiri & Kanan -->
                <div style="display:flex;justify-content:space-between;padding:0 12px;">
                    <div style="width:6px;height:14px;background:repeating-linear-gradient(45deg,#475569,#475569 3px,#94a3b8 3px,#94a3b8 6px);"></div>
                    <div style="width:6px;height:14px;background:repeating-linear-gradient(45deg,#475569,#475569 3px,#94a3b8 3px,#94a3b8 6px);"></div>
                </div>
            </div>

            <!-- 2. POOL DECK & 3 STARTING BLOCKS -->
            <div style="position:relative;z-index:2;margin-top:auto;">
                <!-- Lantai Pinggir Kolam (Pool Deck) -->
                <div style="background:linear-gradient(180deg,#cbd5e1 0%,#94a3b8 100%);border-top:2px solid #f8fafc;border-bottom:3px solid #0f172a;padding:4px 14px 6px 14px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;align-items:end;">
                    ${lanes.map(ln => `
                        <div style="display:flex;flex-direction:column;align-items:center;">
                            <!-- Papan Pijakan Atas Blok Start -->
                            <div style="width:78%;height:7px;background:linear-gradient(90deg,#1e293b,#334155);border-top:2px solid #38bdf8;border-radius:4px 4px 0 0;display:flex;align-items:center;justify-content:space-between;padding:0 4px;">
                                <span style="font-size:5.5px;font-weight:900;color:#38bdf8;">LN ${ln}</span>
                                <span style="width:12px;height:2px;background:#fbbf24;border-radius:2px;"></span>
                            </div>
                            <!-- Badan Blok Start dengan Branding Sponsor -->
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

                <!-- 3. LINTASAN KOLAM RENANG & TALI PEMBATAS -->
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
            <!-- Siluet Baju Jersey & Lengan -->
            <path d="M66 16 L36 30 L14 66 L38 80 L52 58 L52 172 L148 172 L148 58 L162 80 L186 66 L164 30 L134 16 Q100 30 66 16 Z"
                  fill="url(#jerseyBody_${isBack ? 'b' : 'f'})" stroke="#38bdf8" stroke-width="2"/>
            <!-- Aksen Garis Racing Lengan & Samping -->
            <path d="M36 30 L52 58 L46 62 L30 34 Z" fill="#38bdf8"/>
            <path d="M164 30 L148 58 L154 62 L170 34 Z" fill="#fbbf24"/>
            <rect x="52" y="72" width="4" height="96" fill="#38bdf8" opacity="0.7"/>
            <rect x="144" y="72" width="4" height="96" fill="#fbbf24" opacity="0.7"/>
            <!-- Kerah -->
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
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center;my-auto;padding:2px 0;">

                <!-- SISI KIRI: TAMPAK DEPAN -->
                <div style="display:flex;flex-direction:column;align-items:center;">
                    <div style="position:relative;width:142px;height:132px;">
                        ${jerseySvg(false)}
                        <!-- Badge Dada Kanan & Kiri -->
                        <div style="position:absolute;top:38px;left:43px;right:43px;display:flex;align-items:center;justify-content:space-between;">
                            <span style="background:#0284c7;color:#ffffff;font-size:5px;font-weight:900;padding:1px 3px;border-radius:2px;">F1S</span>
                            <span style="background:#fbbf24;color:#0f172a;font-size:5px;font-weight:900;padding:1px 3px;border-radius:2px;">CREW</span>
                        </div>
                        <!-- Logo Sponsor Utama Dada Tengah -->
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
                        <!-- Tulisan PANITIA Punggung Atas -->
                        <div style="position:absolute;top:32px;left:38px;right:38px;text-align:center;">
                            <span style="display:block;font-size:8.5px;font-weight:900;color:#fbbf24;letter-spacing:0.14em;line-height:1;">PANITIA</span>
                            <span style="display:block;font-size:4.8px;font-weight:800;color:#bae6fd;letter-spacing:0.06em;margin-top:1px;">OFFICIAL COMMITTEE</span>
                        </div>
                        <!-- Logo Sponsor Utama Punggung Tengah -->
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
                <span style="background:#fef3c7;border:1px solid #fde68a;color:#92400e;font-size:6px;font-weight:800;padding:1.5px 6px;border-radius:4px;">100% TIM PANITIA & WASIT</span>
            </div>
        </div>
    `;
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
        .map(i => ({ idx: i, url: rawImgs[i], caption: rawCaps[i] || '' }))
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

    const isExamplePlacement = Boolean(PLACEMENT_MAP[layout]) || layout === 'brand_placement_view';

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
    } else if (layout === 'placement_overview_12' || layout === 'ad_placement') {
        const listItems = items.length > 0
            ? items
            : TWELVE_PLACEMENTS.map(p => ({ tag: `${p.num} • ${p.category}`, heading: p.name, desc: p.shortDesc }));

        bodyHtml = `
            <div class="space-y-1.5 sm:space-y-2 my-auto min-h-0">
                <div>
                    <h2 class="text-sm sm:text-xl lg:text-2xl font-black leading-tight">${esc(slide.title)}</h2>
                    <p style="${t.subStyle}" class="text-[10px] sm:text-xs mt-0.5 leading-snug line-clamp-1">${esc(slide.subtitle)}</p>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5 xl:gap-2">
                    ${listItems.map(it => `
                        <div style="${t.cardStyle}" class="rounded-xl border px-2.5 py-1.5 xl:py-2 flex flex-col justify-between">
                            <p style="${t.accentStyle}" class="text-[7px] xl:text-[8px] font-black uppercase tracking-wider truncate">${esc(it.tag)}</p>
                            <p class="text-[10px] xl:text-[11px] font-black leading-tight mt-0.5 truncate">${esc(it.heading)}</p>
                            <p style="${t.subStyle}" class="text-[8px] xl:text-[9px] leading-tight mt-0.5 line-clamp-2">${esc(it.desc)}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else if (isExamplePlacement) {
        let visualShowcaseHtml = '';

        if (uploadedSlots.length === 1) {
            const single = uploadedSlots[0];
            visualShowcaseHtml = `
                <div style="${t.cardStyle}" class="w-full h-52 sm:h-72 xl:h-80 rounded-2xl border overflow-hidden relative flex items-center justify-center bg-slate-950/40 p-2">
                    <img src="${esc(single.url)}" class="w-full h-full object-contain rounded-xl">
                    ${single.caption ? `
                        <span style="${t.pillStyle}" class="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-lg border text-[9px] font-black uppercase">
                            ${esc(single.caption)}
                        </span>
                    ` : ''}
                </div>
            `;
        } else if (uploadedSlots.length > 1) {
            const cols = uploadedSlots.length === 2 ? 'grid-cols-2' : 'grid-cols-3';
            visualShowcaseHtml = `
                <div class="grid ${cols} gap-2.5 w-full">
                    ${uploadedSlots.map((slot, i) => `
                        <div style="${t.cardStyle}" class="h-52 sm:h-72 xl:h-80 rounded-2xl border overflow-hidden relative flex items-center justify-center bg-slate-950/40 p-1.5">
                            <img src="${esc(slot.url)}" class="w-full h-full object-contain rounded-lg">
                            <span style="${t.pillStyle}" class="absolute bottom-2 left-2 px-2 py-0.5 rounded-md border text-[8px] font-black uppercase">
                                ${esc(slot.caption || `Contoh ${i + 1}`)}
                            </span>
                        </div>
                    `).join('')}
                </div>
            `;
        } else if (layout === 'placement_03') {
            const evNameForCert = (slides[0]?.title?.split(' x ')[0]) || 'F1 SWIMMING CHAMPIONSHIP';
            visualShowcaseHtml = `
                <div class="w-full max-w-md mx-auto">
                    ${buildAutoCertificateMockupHtml({ brandName, brandLogoUrl: logoUrl, eventName: evNameForCert, isPrint: false })}
                </div>
            `;
        } else if (layout === 'placement_06') {
            const evNameForMock = (slides[0]?.title?.split(' x ')[0]) || 'F1 SWIMMING CHAMPIONSHIP';
            visualShowcaseHtml = `
                <div class="w-full max-w-lg mx-auto">
                    ${buildAutoStartingBlockMockupHtml({ brandName, brandLogoUrl: logoUrl, eventName: evNameForMock })}
                </div>
            `;
        } else if (layout === 'placement_07') {
            const evNameForMock = (slides[0]?.title?.split(' x ')[0]) || 'F1 SWIMMING CHAMPIONSHIP';
            visualShowcaseHtml = `
                <div class="w-full max-w-lg mx-auto">
                    ${buildAutoJerseyMockupHtml({ brandName, brandLogoUrl: logoUrl, eventName: evNameForMock })}
                </div>
            `;
        } else if (layout === 'placement_10') {
            const evNameForMock = (slides[0]?.title?.split(' x ')[0]) || 'F1 SWIMMING CHAMPIONSHIP';
            visualShowcaseHtml = `
                <div class="w-full max-w-lg mx-auto">
                    ${buildAutoUppPodiumMockupHtml({ brandName, brandLogoUrl: logoUrl, eventName: evNameForMock })}
                </div>
            `;
        } else {
            const pInfo = PLACEMENT_MAP[layout];
            const placeholderTitle = pInfo ? pInfo.name : (slide.title || 'Contoh Placement');
            visualShowcaseHtml = `
                <div style="${t.cardStyle}" class="w-full h-52 sm:h-72 xl:h-80 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center text-center p-5 gap-2">
                    ${logoUrl
                        ? `<img src="${esc(logoUrl)}" class="h-10 sm:h-12 w-auto object-contain bg-white rounded-xl px-3 py-1.5 shadow">`
                        : `<span style="${t.pillStyle}" class="px-3 py-1 rounded-lg border text-xs font-black uppercase">${esc(brandName)}</span>`}
                    <p class="text-sm sm:text-base font-black mt-1">Contoh Visual: ${esc(placeholderTitle)}</p>
                    <p style="${t.subStyle}" class="text-[10px] sm:text-xs max-w-md">
                        Silakan upload gambar contoh penempatan logo <strong>${esc(brandName)}</strong> melalui panel kanan (<strong>Upload 1</strong>).
                    </p>
                </div>
            `;
        }

        bodyHtml = `
            <div class="space-y-2 my-auto min-h-0 flex flex-col justify-center">
                <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-1">
                    <div>
                        <h2 class="text-base sm:text-xl xl:text-2xl font-black leading-tight">${esc(slide.title)}</h2>
                        ${slide.subtitle ? `<p style="${t.subStyle}" class="text-[10px] sm:text-xs mt-0.5 line-clamp-1">${esc(slide.subtitle)}</p>` : ''}
                    </div>
                </div>
                ${visualShowcaseHtml}
                ${items.length > 0 ? `
                    <div class="grid ${gridColsClass} gap-2 pt-1">
                        ${items.map(it => `
                            <div style="${t.cardStyle}" class="rounded-xl border px-2.5 py-1.5">
                                <p style="${t.accentStyle}" class="text-[8px] font-black uppercase">${esc(it.tag)}</p>
                                <p class="text-[10px] font-bold truncate">${esc(it.heading)}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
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
    } else if (layout === 'image_showcase') {
        let visualBox = '';
        if (uploadedSlots.length > 1) {
            const cols = uploadedSlots.length === 2 ? 'grid-cols-2' : 'grid-cols-3';
            visualBox = `
                <div class="grid ${cols} gap-2">
                    ${uploadedSlots.map((sl, i) => `
                        <div class="relative h-44 sm:h-56 rounded-2xl overflow-hidden shadow-lg border border-current/15 bg-slate-950/30">
                            <img src="${esc(sl.url)}" class="w-full h-full object-contain">
                            <span style="${t.pillStyle}" class="absolute bottom-2 left-2 px-2 py-0.5 rounded border text-[9px] font-black">${esc(sl.caption || `Foto ${i + 1}`)}</span>
                        </div>
                    `).join('')}
                </div>
            `;
        } else if (primaryImg) {
            visualBox = `<img src="${esc(primaryImg)}" class="w-full h-44 sm:h-60 object-contain bg-slate-950/30 rounded-2xl shadow-lg border border-current/15">`;
        } else {
            visualBox = `<div class="w-full h-44 sm:h-60 rounded-2xl border-2 border-dashed border-current/25 flex flex-col items-center justify-center text-center p-4">
                <span class="text-3xl mb-1">🏊‍♂️</span>
                <p class="text-xs font-black uppercase">Area Foto / Dokumentasi Venue</p>
                <p class="text-[10px] opacity-75 mt-0.5">Upload gambar di panel editor kanan untuk menampilkan visual event.</p>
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
