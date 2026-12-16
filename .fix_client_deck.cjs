const fs = require('fs');

let src = fs.readFileSync('src/event-pitch-client.js', 'utf8');

// 1. Cari posisi kartu DIRECT PARTNERSHIP DESK
const markerPos = src.indexOf('DIRECT PARTNERSHIP DESK');
if (markerPos === -1) {
    console.log('--- DEBUG src/event-pitch-client.js ---');
    console.log(src.slice(0, 1500));
    throw new Error('Teks DIRECT PARTNERSHIP DESK tidak ditemukan di src/event-pitch-client.js');
}

// Kumpulkan semua pasangan <div ...> dan </div>
const tagRegex = /<\/?div\b[^>]*>/gi;
const tags = [];
let m;
while ((m = tagRegex.exec(src)) !== null) {
    tags.push({
        index: m.index,
        end: m.index + m[0].length,
        raw: m[0],
        isClose: m[0].startsWith('</')
    });
}

// Cari pasangan <div>...</div> terdalam yang membungkus DIRECT PARTNERSHIP DESK + tombol CTA, tanpa membungkus .title
let bestCard = null;
for (let i = 0; i < tags.length; i++) {
    if (tags[i].isClose || tags[i].index > markerPos) continue;
    let depth = 0;
    for (let j = i; j < tags.length; j++) {
        if (!tags[j].isClose) depth++;
        else depth--;
        if (depth === 0) {
            if (tags[j].end > markerPos) {
                const snippet = src.slice(tags[i].index, tags[j].end);
                const hasCta = /Hubungi|wa\.me|instagram|Admin Ads/i.test(snippet);
                const hasTitle = /\.title\b/.test(snippet);
                if (hasCta && !hasTitle) {
                    if (!bestCard || (tags[j].end - tags[i].index) < (bestCard.end - bestCard.start)) {
                        bestCard = { start: tags[i].index, end: tags[j].end };
                    }
                }
            }
            break;
        }
    }
}

if (!bestCard) {
    throw new Error('Gagal menemukan pembungkus card DIRECT PARTNERSHIP DESK');
}

// 2. Deteksi nama variabel slide aktif (misal: slide / s / cur) sebelum cardStart
const beforeCard = src.slice(0, bestCard.start);
const titleMatches = [...beforeCard.matchAll(/([a-zA-Z0-9_$]+)\.title\b/g)];
if (titleMatches.length === 0) {
    throw new Error('Gagal mendeteksi variabel slide (.title) sebelum card CTA');
}
const slideVar = titleMatches[titleMatches.length - 1][1];

// 3. Deteksi array slides dari ekspresi .length (selain .items / .images / .imageCaptions)
const lenMatches = [...src.matchAll(/([a-zA-Z0-9_$.]+)\.length\b/g)]
    .map(x => x[1])
    .filter(name => !/\.(items|images|imageCaptions|classList|options|files)$/.test(name));

if (lenMatches.length === 0) {
    throw new Error('Gagal mendeteksi array slides (.length)');
}
const slidesArrExpr = lenMatches[0];

// 4. Helper modal zoom + renderer gambar mockup (1-3 foto)
const helperCode = `/* __clientSlideVisualsInjected */
function __openClientZoomModal(url, caption) {
    let modal = document.getElementById('__clientZoomModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = '__clientZoomModal';
        modal.className = 'fixed inset-0 z-[9999] bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 cursor-zoom-out';
        modal.innerHTML = \`
            <button type="button" class="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-black">✕ Tutup</button>
            <img id="__clientZoomImg" src="" class="max-w-[95vw] max-h-[82vh] object-contain rounded-2xl shadow-2xl border border-white/20">
            <p id="__clientZoomCap" class="mt-3 text-xs font-black uppercase tracking-wider text-cyan-300 text-center"></p>
        \`;
        modal.addEventListener('click', () => modal.classList.add('hidden'));
        document.body.appendChild(modal);
    }
    const imgEl = document.getElementById('__clientZoomImg');
    const capEl = document.getElementById('__clientZoomCap');
    if (imgEl) imgEl.src = url || '';
    if (capEl) {
        capEl.textContent = caption || '';
        capEl.style.display = caption ? 'block' : 'none';
    }
    modal.classList.remove('hidden');
}
window.__openClientZoomModal = __openClientZoomModal;

function __renderClientSlideVisuals(slide) {
    if (!slide) return '';
    const rawImgs = Array.isArray(slide.images)
        ? slide.images.filter(Boolean)
        : (slide.imageUrl ? [slide.imageUrl] : []);
    const caps = Array.isArray(slide.imageCaptions) ? slide.imageCaptions : [];
    const layout = String(slide.layout || '');
    const isExampleSlide = (layout.startsWith('placement_') && layout !== 'placement_overview_12') || layout === 'brand_placement_view';

    if (rawImgs.length === 0) {
        if (!isExampleSlide) return '';
        return \`
            <div class="w-full max-w-3xl mx-auto mt-4 p-6 rounded-2xl border-2 border-dashed border-white/20 bg-white/5 text-center">
                <p class="text-xs sm:text-sm font-black uppercase tracking-wider text-cyan-300">Contoh Visual Placement</p>
                <p class="text-[11px] sm:text-xs opacity-75 mt-1">Mockup visual untuk titik placement ini sedang disiapkan.</p>
            </div>
        \`;
    }

    const escAttr = (v) => String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const gridCls = rawImgs.length === 1
        ? 'grid-cols-1 max-w-4xl'
        : rawImgs.length === 2
            ? 'grid-cols-1 sm:grid-cols-2 max-w-5xl'
            : 'grid-cols-1 sm:grid-cols-3 max-w-6xl';

    return \`
        <div class="grid \${gridCls} gap-3 mx-auto mt-4 w-full">
            \${rawImgs.map((url, i) => {
                const cap = caps[i] || '';
                return \`
                    <div onclick="window.__openClientZoomModal('\${escAttr(url)}', '\${escAttr(cap)}')" title="Klik untuk perbesar gambar" class="cursor-zoom-in relative rounded-2xl overflow-hidden border border-white/20 bg-slate-950/60 shadow-2xl p-2 flex items-center justify-center group">
                        <img src="\${escAttr(url)}" class="w-full max-h-[48vh] sm:max-h-[56vh] object-contain rounded-xl transition-transform duration-200 group-hover:scale-[1.01]">
                        \${cap ? \`<span class="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-slate-950/85 text-cyan-300 border border-cyan-400/40 text-[10px] font-black uppercase">\${escAttr(cap)}</span>\` : ''}
                        <span class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-slate-950/75 text-white/80 text-[9px] font-bold">🔍 Perbesar</span>
                    </div>
                \`;
            }).join('')}
        </div>
    \`;
}
`;

// 5. Batasi DIRECT PARTNERSHIP DESK hanya di slide terakhir & sisipkan visual mockup di atasnya
const directCardHtml = src.slice(bestCard.start, bestCard.end);
const isLastExpr = `(${slidesArrExpr}[${slidesArrExpr}.length - 1] === ${slideVar})`;
const cardReplacement = `\${__renderClientSlideVisuals(${slideVar})}\n\${${isLastExpr} ? \`${directCardHtml}\` : ''}`;

src = helperCode + '\n' + src.slice(0, bestCard.start) + cardReplacement + src.slice(bestCard.end);

fs.writeFileSync('src/event-pitch-client.js', src, 'utf8');
console.log(\`Sukses! slideVar=\${slideVar}, slidesArr=\${slidesArrExpr}\`);
