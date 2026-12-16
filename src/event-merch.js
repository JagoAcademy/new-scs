import { supabaseClient } from './supabase.js';

const LOCAL_GALLERY_KEY = 'f1s_saved_merch_designs_v1';
const CANDIDATE_BUCKETS = ['sponsor-assets', 'event-assets', 'pitch-assets', 'public', 'images'];

let activeBucketName = '';
let loadedLogoImg = null;
let loadedLogoSourceUrl = '';

const state = {
    merchType: 'committee',
    brandName: 'Azarine',
    eventName: 'Narita 3 Lanes Swimming Cup 2027',
    logoBoxBg: 'white',
    logoPaddingPct: 18,
    colorPrimary: '#0f172a',
    colorSecondary: '#1e3a8a',
    colorAccent: '#38bdf8',
    colorTrim: '#fbbf24',
    badgeLeft: 'F1S',
    badgeRight: 'CREW',
    footerSpec: '100% TIM PANITIA & WASIT'
};

function esc(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function slugify(text) {
    return String(text || 'brand')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'brand';
}

document.addEventListener('DOMContentLoaded', async () => {
    bindFormEvents();
    renderJerseyCanvas();
    await detectStorageBucket();
    await renderSavedGallery();
});

async function detectStorageBucket() {
    const badge = document.getElementById('storageStatusBadge');
    try {
        const { data: buckets, error } = await supabaseClient.storage.listBuckets();
        if (error) throw error;

        if (Array.isArray(buckets) && buckets.length > 0) {
            const preferred = buckets.find(b => CANDIDATE_BUCKETS.includes(b.name) && b.public)
                || buckets.find(b => b.public)
                || buckets[0];
            activeBucketName = preferred.name;
            if (badge) {
                badge.className = 'px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-[11px] font-black text-emerald-300';
                badge.textContent = `☁️ Storage: ${activeBucketName}`;
            }
            return;
        }
    } catch (_) {
        // Fallback: coba probing upload/list langsung jika listBuckets dibatasi RLS
    }

    for (const bName of CANDIDATE_BUCKETS) {
        try {
            const { error } = await supabaseClient.storage.from(bName).list('merch-mockups', { limit: 1 });
            if (!error) {
                activeBucketName = bName;
                if (badge) {
                    badge.className = 'px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-[11px] font-black text-emerald-300';
                    badge.textContent = `☁️ Storage: ${activeBucketName}`;
                }
                return;
            }
        } catch (_) {}
    }

    if (badge) {
        badge.className = 'px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-[11px] font-black text-amber-300';
        badge.textContent = '💾 Mode Lokal + Auto-Attempt Storage';
    }
}

function bindFormEvents() {
    const bindInput = (id, key, transform = v => v) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('input', () => {
            state[key] = transform(el.value);
            if (key === 'logoPaddingPct') {
                const lbl = document.getElementById('paddingValLabel');
                if (lbl) lbl.textContent = `${state[key]}%`;
            }
            renderJerseyCanvas();
        });
        el.addEventListener('change', () => {
            state[key] = transform(el.value);
            renderJerseyCanvas();
        });
    };

    bindInput('merchTypeSelect', 'merchType');
    bindInput('inputBrandName', 'brandName');
    bindInput('inputEventName', 'eventName');
    bindInput('logoBoxBgSelect', 'logoBoxBg');
    bindInput('inputLogoPadding', 'logoPaddingPct', Number);
    bindInput('colorPrimary', 'colorPrimary');
    bindInput('colorSecondary', 'colorSecondary');
    bindInput('colorAccent', 'colorAccent');
    bindInput('colorTrim', 'colorTrim');
    bindInput('inputBadgeLeft', 'badgeLeft', v => v.toUpperCase());
    bindInput('inputBadgeRight', 'badgeRight', v => v.toUpperCase());
    bindInput('inputFooterSpec', 'footerSpec', v => v.toUpperCase());

    // Preset warna cepat
    document.querySelectorAll('.preset-swatch').forEach(btn => {
        btn.addEventListener('click', () => {
            state.colorPrimary = btn.dataset.primary;
            state.colorSecondary = btn.dataset.secondary;
            state.colorAccent = btn.dataset.accent;
            state.colorTrim = btn.dataset.trim;

            document.getElementById('colorPrimary').value = state.colorPrimary;
            document.getElementById('colorSecondary').value = state.colorSecondary;
            document.getElementById('colorAccent').value = state.colorAccent;
            document.getElementById('colorTrim').value = state.colorTrim;

            document.querySelectorAll('.preset-swatch').forEach(b => {
                b.classList.remove('border-cyan-400', 'font-black');
                b.classList.add('border-slate-700', 'font-bold');
            });
            btn.classList.remove('border-slate-700', 'font-bold');
            btn.classList.add('border-cyan-400', 'font-black');

            renderJerseyCanvas();
        });
    });

    // Upload file logo lokal
    const fileInput = document.getElementById('inputLogoFile');
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            loadImageFromSource(reader.result);
        };
        reader.readAsDataURL(file);
    });

    // Muat logo dari URL
    document.getElementById('btnLoadLogoUrl').addEventListener('click', () => {
        const url = document.getElementById('inputLogoUrl').value.trim();
        if (!url) return;
        loadImageFromSource(url);
    });

    // Hapus logo
    document.getElementById('btnClearLogo').addEventListener('click', () => {
        loadedLogoImg = null;
        loadedLogoSourceUrl = '';
        document.getElementById('inputLogoFile').value = '';
        document.getElementById('inputLogoUrl').value = '';
        document.getElementById('btnClearLogo').classList.add('hidden');
        renderJerseyCanvas();
    });

    // Reset default
    document.getElementById('btnResetPreset').addEventListener('click', () => {
        Object.assign(state, {
            merchType: 'committee',
            brandName: 'Azarine',
            eventName: 'Narita 3 Lanes Swimming Cup 2027',
            logoBoxBg: 'white',
            logoPaddingPct: 18,
            colorPrimary: '#0f172a',
            colorSecondary: '#1e3a8a',
            colorAccent: '#38bdf8',
            colorTrim: '#fbbf24',
            badgeLeft: 'F1S',
            badgeRight: 'CREW',
            footerSpec: '100% TIM PANITIA & WASIT'
        });
        syncStateToInputs();
        renderJerseyCanvas();
    });

    // Export & Save Buttons
    document.getElementById('btnDownloadPng').addEventListener('click', () => downloadCanvasAs('png'));
    document.getElementById('btnDownloadJpg').addEventListener('click', () => downloadCanvasAs('jpg'));
    document.getElementById('btnSaveStorage').addEventListener('click', handleSaveToStorage);
    document.getElementById('btnRefreshGallery').addEventListener('click', renderSavedGallery);

    document.getElementById('btnCopyLatestUrl').addEventListener('click', () => {
        const val = document.getElementById('inputLatestUrl').value;
        if (val) copyToClipboard(val, 'Link gambar berhasil disalin!');
    });
}

function syncStateToInputs() {
    document.getElementById('merchTypeSelect').value = state.merchType;
    document.getElementById('inputBrandName').value = state.brandName;
    document.getElementById('inputEventName').value = state.eventName;
    document.getElementById('logoBoxBgSelect').value = state.logoBoxBg;
    document.getElementById('inputLogoPadding').value = state.logoPaddingPct;
    document.getElementById('paddingValLabel').textContent = `${state.logoPaddingPct}%`;
    document.getElementById('colorPrimary').value = state.colorPrimary;
    document.getElementById('colorSecondary').value = state.colorSecondary;
    document.getElementById('colorAccent').value = state.colorAccent;
    document.getElementById('colorTrim').value = state.colorTrim;
    document.getElementById('inputBadgeLeft').value = state.badgeLeft;
    document.getElementById('inputBadgeRight').value = state.badgeRight;
    document.getElementById('inputFooterSpec').value = state.footerSpec;
}

function loadImageFromSource(src) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
        loadedLogoImg = img;
        loadedLogoSourceUrl = src;
        document.getElementById('btnClearLogo').classList.remove('hidden');
        renderJerseyCanvas();
    };
    img.onerror = () => {
        alert('Gagal memuat gambar logo. Jika dari link eksternal, coba download file PNG/SVG-nya lalu upload lewat tombol Choose File.');
    };
    img.src = src;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
}

function drawDashedLine(ctx, x1, y1, x2, y2, color = '#cbd5e1') {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
}

function drawJerseyVector(ctx, centerX, topY, scale, isBack) {
    ctx.save();
    ctx.translate(centerX - 100 * scale, topY);
    ctx.scale(scale, scale);

    // Drop shadow jersey
    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.28)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 12;

    const grad = ctx.createLinearGradient(14, 16, 186, 172);
    grad.addColorStop(0, state.colorPrimary);
    grad.addColorStop(0.55, state.colorSecondary);
    grad.addColorStop(1, state.colorPrimary);

    ctx.beginPath();
    ctx.moveTo(66, 16);
    ctx.lineTo(36, 30);
    ctx.lineTo(14, 66);
    ctx.lineTo(38, 80);
    ctx.lineTo(52, 58);
    ctx.lineTo(52, 172);
    ctx.lineTo(148, 172);
    ctx.lineTo(148, 58);
    ctx.lineTo(162, 80);
    ctx.lineTo(186, 66);
    ctx.lineTo(164, 30);
    ctx.lineTo(134, 16);
    ctx.quadraticCurveTo(100, 30, 66, 16);
    ctx.closePath();

    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();

    // Outline jersey
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = state.colorAccent;
    ctx.stroke();

    // Strip lengan kiri & kanan
    ctx.fillStyle = state.colorAccent;
    ctx.beginPath();
    ctx.moveTo(36, 30);
    ctx.lineTo(52, 58);
    ctx.lineTo(46, 62);
    ctx.lineTo(30, 34);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = state.colorTrim;
    ctx.beginPath();
    ctx.moveTo(164, 30);
    ctx.lineTo(148, 58);
    ctx.lineTo(154, 62);
    ctx.lineTo(170, 34);
    ctx.closePath();
    ctx.fill();

    // Strip samping badan
    ctx.save();
    ctx.globalAlpha = 0.78;
    ctx.fillStyle = state.colorAccent;
    ctx.fillRect(52, 72, 4.5, 96);
    ctx.fillStyle = state.colorTrim;
    ctx.fillRect(143.5, 72, 4.5, 96);
    ctx.restore();

    // Kerah depan vs belakang
    if (isBack) {
        ctx.fillStyle = state.colorAccent;
        ctx.beginPath();
        ctx.moveTo(68, 16);
        ctx.quadraticCurveTo(100, 25, 132, 16);
        ctx.quadraticCurveTo(100, 32, 68, 16);
        ctx.closePath();
        ctx.fill();
    } else {
        ctx.fillStyle = state.colorTrim;
        ctx.beginPath();
        ctx.moveTo(68, 16);
        ctx.quadraticCurveTo(100, 38, 132, 16);
        ctx.lineTo(124, 23);
        ctx.quadraticCurveTo(100, 44, 76, 23);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = state.colorAccent;
        drawRoundedRect(ctx, 97, 29, 6, 22, 2);
        ctx.fill();
    }

    ctx.restore();
}

function drawLogoBox(ctx, boxX, boxY, boxW, boxH, headerLabel) {
    // Background box sesuai pilihan
    if (state.logoBoxBg === 'white') {
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 5;
        drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 16);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.restore();

        drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 16);
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2;
        ctx.stroke();
    } else if (state.logoBoxBg === 'dark') {
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 5;
        drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 16);
        ctx.fillStyle = '#0f172a';
        ctx.fill();
        ctx.restore();

        drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 16);
        ctx.strokeStyle = state.colorAccent;
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    // Header label kecil di atas logo
    const labelColor = state.logoBoxBg === 'white'
        ? (headerLabel === 'SUPPORTED BY' ? '#1e40af' : '#64748b')
        : state.colorTrim;

    ctx.fillStyle = labelColor;
    ctx.font = '900 14px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(headerLabel, boxX + boxW / 2, boxY + 10);

    // Area aman logo dengan Clear Space Padding
    const padRatio = (state.logoPaddingPct || 18) / 100;
    const innerTop = boxY + 28;
    const innerH = boxH - 34;
    const availW = boxW * (1 - padRatio);
    const availH = innerH * (1 - padRatio * 0.6);
    const centerX = boxX + boxW / 2;
    const centerY = innerTop + innerH / 2;

    if (loadedLogoImg && loadedLogoImg.width > 0 && loadedLogoImg.height > 0) {
        const scale = Math.min(availW / loadedLogoImg.width, availH / loadedLogoImg.height);
        const drawW = loadedLogoImg.width * scale;
        const drawH = loadedLogoImg.height * scale;
        ctx.drawImage(loadedLogoImg, centerX - drawW / 2, centerY - drawH / 2, drawW, drawH);
    } else {
        const cleanBrand = (state.brandName || 'PARTNER BRAND').toUpperCase();
        ctx.fillStyle = state.logoBoxBg === 'white' ? '#0f172a' : '#ffffff';
        ctx.font = '900 24px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cleanBrand, centerX, centerY, availW);
    }
}

function getMerchTitles() {
    const map = {
        committee: {
            topTitle: 'OFFICIAL COMMITTEE JERSEY MOCKUP',
            subPrefix: 'SERAGAM RESMI PANITIA',
            backBig: 'PANITIA',
            backSub: 'OFFICIAL COMMITTEE'
        },
        crew: {
            topTitle: 'OFFICIAL EVENT CREW JERSEY MOCKUP',
            subPrefix: 'SERAGAM RESMI CREW LAPANGAN',
            backBig: 'CREW',
            backSub: 'OFFICIAL EVENT CREW'
        },
        athlete: {
            topTitle: 'OFFICIAL CHAMPIONSHIP JERSEY MOCKUP',
            subPrefix: 'JERSEY RESMI ATLET & FINISHER',
            backBig: 'FINISHER',
            backSub: 'OFFICIAL ATHLETE'
        }
    };
    return map[state.merchType] || map.committee;
}

function renderJerseyCanvas() {
    const canvas = document.getElementById('jerseyPreviewCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    ctx.clearRect(0, 0, W, H);

    // 1. Background Card Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#ffffff');
    bgGrad.addColorStop(0.6, '#f8fafc');
    bgGrad.addColorStop(1, '#e0f2fe');

    drawRoundedRect(ctx, 8, 8, W - 16, H - 16, 36);
    ctx.fillStyle = bgGrad;
    ctx.fill();

    ctx.lineWidth = 8;
    ctx.strokeStyle = '#1e3a8a';
    ctx.stroke();

    // 2. Header Mockup
    const titles = getMerchTitles();
    const cleanBrand = (state.brandName || 'Partner Brand').trim();
    const cleanEvent = (state.eventName || 'F1 Swimming Championship').trim().toUpperCase();

    ctx.fillStyle = '#0f172a';
    ctx.font = '900 32px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(titles.topTitle, W / 2, 34);

    ctx.fillStyle = '#475569';
    ctx.font = '800 21px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(`${titles.subPrefix} — ${cleanEvent} × ${cleanBrand.toUpperCase()}`, W / 2, 78);

    drawDashedLine(ctx, 56, 120, W - 56, 120, '#cbd5e1');

    // 3. Dua Kolom Jersey: Kiri (Depan) & Kanan (Belakang)
    const leftCenterX = W * 0.27;
    const rightCenterX = W * 0.73;
    const jerseyTopY = 148;
    const jerseyScale = 3.25;

    // --- KIRI: TAMPAK DEPAN ---
    drawJerseyVector(ctx, leftCenterX, jerseyTopY, jerseyScale, false);

    // Badge F1S & CREW di dada atas
    const badgeY = jerseyTopY + 148;
    drawRoundedRect(ctx, leftCenterX - 135, badgeY, 68, 30, 7);
    ctx.fillStyle = '#0284c7';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 16px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(state.badgeLeft || 'F1S', leftCenterX - 101, badgeY + 15);

    drawRoundedRect(ctx, leftCenterX + 67, badgeY, 74, 30, 7);
    ctx.fillStyle = '#fbbf24';
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.fillText(state.badgeRight || 'CREW', leftCenterX + 104, badgeY + 15);

    // Box Logo Dada Depan
    drawLogoBox(ctx, leftCenterX - 142, jerseyTopY + 215, 284, 134, 'OFFICIAL PARTNER');

    // Label Bawah Depan
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 25px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('TAMPAK DEPAN', leftCenterX, 742);

    ctx.fillStyle = '#64748b';
    ctx.font = '700 18px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('(FRONT SIDE)', leftCenterX, 774);

    // --- KANAN: TAMPAK BELAKANG ---
    drawJerseyVector(ctx, rightCenterX, jerseyTopY, jerseyScale, true);

    // Tulisan Punggung Atas (PANITIA)
    ctx.fillStyle = state.colorTrim;
    ctx.font = '900 32px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(titles.backBig, rightCenterX, jerseyTopY + 114);

    ctx.fillStyle = '#bae6fd';
    ctx.font = '800 15px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(titles.backSub, rightCenterX, jerseyTopY + 152);

    // Box Logo Punggung Belakang
    drawLogoBox(ctx, rightCenterX - 154, jerseyTopY + 205, 308, 152, 'SUPPORTED BY');

    // Label Bawah Belakang
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 25px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('TAMPAK BELAKANG', rightCenterX, 742);

    ctx.fillStyle = '#64748b';
    ctx.font = '700 18px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('(BACK SIDE)', rightCenterX, 774);

    // 4. Footer Spec Pills
    drawDashedLine(ctx, 56, 824, W - 56, 824, '#cbd5e1');

    const pills = [
        { text: 'DRY-FIT UV PRO', bg: '#0f172a', fg: '#38bdf8', border: '#0f172a' },
        { text: 'FULL SUBLIMATION PRINT', bg: '#eff6ff', fg: '#1e3a8a', border: '#bfdbfe' },
        { text: state.footerSpec || '100% TIM PANITIA & WASIT', bg: '#fef3c7', fg: '#92400e', border: '#fde68a' }
    ];

    ctx.font = '900 19px ui-sans-serif, system-ui, sans-serif';
    const pillWidths = pills.map(p => ctx.measureText(p.text).width + 44);
    const gap = 22;
    const totalPillsW = pillWidths.reduce((a, b) => a + b, 0) + gap * (pills.length - 1);
    let curX = (W - totalPillsW) / 2;
    const pillY = 852;
    const pillH = 46;

    pills.forEach((p, idx) => {
        const pw = pillWidths[idx];
        drawRoundedRect(ctx, curX, pillY, pw, pillH, 12);
        ctx.fillStyle = p.bg;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = p.border;
        ctx.stroke();

        ctx.fillStyle = p.fg;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.text, curX + pw / 2, pillY + pillH / 2);

        curX += pw + gap;
    });
}

function downloadCanvasAs(format = 'png') {
    const canvas = document.getElementById('jerseyPreviewCanvas');
    if (!canvas) return;
    const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';
    const ext = format === 'jpg' ? 'jpg' : 'png';
    const brandSlug = slugify(state.brandName);
    const fileName = `jersey-mockup-${brandSlug}-${Date.now()}.${ext}`;

    canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
    }, mime, 0.95);
}

async function handleSaveToStorage() {
    const btn = document.getElementById('btnSaveStorage');
    const canvas = document.getElementById('jerseyPreviewCanvas');
    if (!btn || !canvas) return;

    const oldHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span>⏳ Menyimpan...</span>';

    try {
        const pngBlob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
        const brandSlug = slugify(state.brandName);
        const fileName = `merch-mockups/${brandSlug}-${Date.now()}.png`;

        let publicUrl = '';
        let uploadedBucket = '';

        const bucketsToTry = activeBucketName
            ? [activeBucketName, ...CANDIDATE_BUCKETS.filter(b => b !== activeBucketName)]
            : CANDIDATE_BUCKETS;

        for (const bucket of bucketsToTry) {
            const { error: upErr } = await supabaseClient.storage
                .from(bucket)
                .upload(fileName, pngBlob, {
                    contentType: 'image/png',
                    upsert: true
                });

            if (!upErr) {
                const { data: pubData } = supabaseClient.storage.from(bucket).getPublicUrl(fileName);
                if (pubData?.publicUrl) {
                    publicUrl = pubData.publicUrl;
                    uploadedBucket = bucket;
                    activeBucketName = bucket;
                    break;
                }
            }
        }

        const dataUrlFallback = canvas.toDataURL('image/png');
        const finalUrl = publicUrl || dataUrlFallback;

        // Simpan ke riwayat galeri
        const entry = {
            id: `merch_${Date.now()}`,
            brandName: state.brandName,
            eventName: state.eventName,
            merchType: state.merchType,
            publicUrl: publicUrl,
            previewDataUrl: publicUrl ? '' : dataUrlFallback,
            storagePath: publicUrl ? `${uploadedBucket}/${fileName}` : 'local-browser',
            createdAt: new Date().toISOString(),
            presetState: { ...state }
        };

        const existing = getLocalGallery();
        existing.unshift(entry);
        localStorage.setItem(LOCAL_GALLERY_KEY, JSON.stringify(existing.slice(0, 30)));

        // Tampilkan box hasil link
        const outBox = document.getElementById('latestOutputBox');
        const outStatus = document.getElementById('latestOutputStatus');
        const outInput = document.getElementById('inputLatestUrl');
        const outLink = document.getElementById('linkOpenLatestUrl');

        outBox.classList.remove('hidden');
        outInput.value = finalUrl;
        outLink.href = finalUrl;

        if (publicUrl) {
            outStatus.textContent = `✅ Tersimpan di Supabase Storage (${uploadedBucket})!`;
            outStatus.className = 'text-xs font-black text-emerald-300';
        } else {
            outStatus.textContent = '⚠️ Bucket Storage belum publik — tersimpan di Galeri Lokal (siap Download PNG/JPG)';
            outStatus.className = 'text-xs font-black text-amber-300';
        }

        await renderSavedGallery();
    } catch (err) {
        console.error(err);
        alert(`Gagal menyimpan desain: ${err.message}`);
    } finally {
        btn.disabled = false;
        btn.innerHTML = oldHtml;
    }
}

function getLocalGallery() {
    try {
        const raw = localStorage.getItem(LOCAL_GALLERY_KEY);
        const parsed = JSON.parse(raw || '[]');
        return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
        return [];
    }
}

async function renderSavedGallery() {
    const grid = document.getElementById('savedGalleryGrid');
    if (!grid) return;

    const items = getLocalGallery();

    if (items.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full text-center py-10 px-4 rounded-2xl border-2 border-dashed border-slate-800 bg-slate-950/50">
                <p class="text-2xl mb-1.5">👕</p>
                <p class="text-sm font-black text-slate-300">Belum Ada Desain Tersimpan</p>
                <p class="text-xs text-slate-500 mt-1">Klik tombol <strong>☁️ Simpan &amp; Buat Link</strong> di atas untuk menyimpan mockup dan mendapatkan link gambar.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = items.map(item => {
        const imgSrc = item.publicUrl || item.previewDataUrl;
        const hasCloudUrl = Boolean(item.publicUrl);
        const dateStr = new Date(item.createdAt).toLocaleString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        return `
            <div class="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg">
                <div>
                    <div class="relative bg-slate-900 p-2 border-b border-slate-800">
                        <img src="${esc(imgSrc)}" alt="${esc(item.brandName)}" class="w-full h-40 object-contain rounded-xl">
                        <span class="absolute top-3 right-3 px-2 py-0.5 rounded-md text-[10px] font-black ${hasCloudUrl ? 'bg-emerald-500/90 text-slate-950' : 'bg-amber-400/90 text-slate-950'}">
                            ${hasCloudUrl ? '☁️ CLOUD LINK' : '💾 LOKAL'}
                        </span>
                    </div>

                    <div class="p-3.5 space-y-1.5">
                        <div class="flex items-center justify-between gap-2">
                            <h3 class="text-sm font-black text-white truncate">${esc(item.brandName)}</h3>
                            <span class="text-[10px] font-mono text-slate-400 shrink-0">${esc(dateStr)}</span>
                        </div>
                        <p class="text-[11px] text-slate-400 truncate">${esc(item.eventName)}</p>

                        ${hasCloudUrl ? `
                            <div class="pt-1">
                                <input type="text" readonly value="${esc(item.publicUrl)}"
                                       class="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-[10px] font-mono text-cyan-300 select-all">
                            </div>
                        ` : ''}
                    </div>
                </div>

                <div class="px-3.5 pb-3.5 pt-1 grid grid-cols-2 gap-1.5">
                    ${hasCloudUrl ? `
                        <button type="button" data-copy-url="${esc(item.publicUrl)}"
                                class="btn-gal-copy col-span-2 px-3 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-300 font-black text-[11px] cursor-pointer">
                            📋 Copy Link Storage
                        </button>
                    ` : ''}

                    <button type="button" data-dl-id="${esc(item.id)}" data-dl-fmt="png"
                            class="btn-gal-dl px-2.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-300 font-black text-[11px] cursor-pointer">
                        ⬇️ PNG
                    </button>

                    <button type="button" data-dl-id="${esc(item.id)}" data-dl-fmt="jpg"
                            class="btn-gal-dl px-2.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-300 font-black text-[11px] cursor-pointer">
                        🖼️ JPG
                    </button>

                    <button type="button" data-load-id="${esc(item.id)}"
                            class="btn-gal-load px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-[11px] cursor-pointer">
                        ✏️ Muat ke Editor
                    </button>

                    <button type="button" data-del-id="${esc(item.id)}"
                            class="btn-gal-del px-2.5 py-1.5 rounded-xl bg-rose-950/60 hover:bg-rose-900/70 border border-rose-800/50 text-rose-300 font-bold text-[11px] cursor-pointer">
                        🗑️ Hapus
                    </button>
                </div>
            </div>
        `;
    }).join('');

    // Bind tombol kartu galeri
    grid.querySelectorAll('.btn-gal-copy').forEach(btn => {
        btn.addEventListener('click', () => copyToClipboard(btn.dataset.copyUrl, 'Link storage disalin!'));
    });

    grid.querySelectorAll('.btn-gal-dl').forEach(btn => {
        btn.addEventListener('click', () => downloadSavedItem(btn.dataset.dlId, btn.dataset.dlFmt));
    });

    grid.querySelectorAll('.btn-gal-load').forEach(btn => {
        btn.addEventListener('click', () => {
            const found = getLocalGallery().find(x => x.id === btn.dataset.loadId);
            if (!found?.presetState) return;
            Object.assign(state, found.presetState);
            syncStateToInputs();
            renderJerseyCanvas();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    grid.querySelectorAll('.btn-gal-del').forEach(btn => {
        btn.addEventListener('click', () => {
            const next = getLocalGallery().filter(x => x.id !== btn.dataset.delId);
            localStorage.setItem(LOCAL_GALLERY_KEY, JSON.stringify(next));
            renderSavedGallery();
        });
    });
}

function downloadSavedItem(id, format = 'png') {
    const item = getLocalGallery().find(x => x.id === id);
    if (!item) return;
    const src = item.publicUrl || item.previewDataUrl;
    const ext = format === 'jpg' ? 'jpg' : 'png';
    const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';
    const fileName = `jersey-${slugify(item.brandName)}-${ext}.${ext}`;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
        const tmpCanvas = document.createElement('canvas');
        tmpCanvas.width = img.width || 1600;
        tmpCanvas.height = img.height || 960;
        const ctx = tmpCanvas.getContext('2d');
        if (format === 'jpg') {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, tmpCanvas.width, tmpCanvas.height);
        }
        ctx.drawImage(img, 0, 0);
        tmpCanvas.toBlob(blob => {
            if (!blob) return;
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 4000);
        }, mime, 0.95);
    };
    img.onerror = () => {
        window.open(src, '_blank', 'noopener,noreferrer');
    };
    img.src = src;
}

function copyToClipboard(text, message) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => alert(message)).catch(() => prompt('Salin link berikut:', text));
    } else {
        prompt('Salin link berikut:', text);
    }
}
