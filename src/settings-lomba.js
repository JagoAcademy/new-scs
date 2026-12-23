import { supabaseClient } from './supabase.js';

async function compressImageTo150KB(file, maxKB = 150) {
    if (!file || !file.type.startsWith("image/")) return file;
    const maxBytes = maxKB * 1024;
    if (file.size <= maxBytes) return file;

    const objectUrl = URL.createObjectURL(file);
    try {
        const img = await new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = reject;
            image.src = objectUrl;
        });

        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;
        const maxDim = 1600;
        if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
        }

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        let blob = null;

        while (width >= 400) {
            canvas.width = width;
            canvas.height = height;
            ctx.fillStyle = "#FFFFFF";
            ctx.fillRect(0, 0, width, height);
            ctx.drawImage(img, 0, 0, width, height);

            for (let q = 0.85; q >= 0.45; q -= 0.1) {
                blob = await new Promise(res => canvas.toBlob(res, "image/jpeg", Number(q.toFixed(2))));
                if (blob && blob.size <= maxBytes) break;
            }
            if (blob && blob.size <= maxBytes) break;

            width = Math.round(width * 0.75);
            height = Math.round(height * 0.75);
        }

        if (!blob || blob.size >= file.size) return file;
        const baseName = file.name.replace(/\.[^/.]+$/, "");
        return new File([blob], baseName + ".jpg", { type: "image/jpeg", lastModified: Date.now() });
    } finally {
        URL.revokeObjectURL(objectUrl);
    }
}

let currentEventId = null;
let currentEventData = null;

// State Variabel untuk nampung data
window.configKU = [];
window.configGaya = [];
window.configEstafet = [];
window.tarifIndividu = [];
window.tautanEkstra = [];

document.addEventListener('DOMContentLoaded', async () => {
    const backLinkEl = document.getElementById('linkBackEventDashboard');
    const preEventId = new URLSearchParams(window.location.search).get('id');
    if (backLinkEl && preEventId) {
        backLinkEl.href = `/event-dashboard.html?id=${encodeURIComponent(preEventId)}`;
    }
    // 1. Validasi Sesi & Ambil ID Event
    const { data: sessionData } = await supabaseClient.auth.getSession();
    if (!sessionData.session) {
        alert("Akses ditolak. Silakan login terlebih dahulu.");
        window.location.href = '/auth.html';
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    currentEventId = urlParams.get('id');

    if (!currentEventId) {
        alert("Event tidak ditemukan!");
        window.location.href = '/dashboard.html';
        return;
    }

    // 2. Tarik Data Event
    try {
        const { data: eventData, error } = await supabaseClient
            .from('events')
            .select('*')
            .eq('id', currentEventId)
            .single();

        if (error) throw error;
        currentEventData = eventData;

        // 3. PROTEKSI BRANKAS EO (LOGIKA CO-ADMIN)
        const userId = sessionData.session.user.id;
        const { data: collabData } = await supabaseClient
            .from('event_collaborators')
            .select('*')
            .eq('event_id', currentEventId)
            .eq('user_id', userId)
            .single();

        if (collabData && collabData.role === 'Co-Admin') {
            document.getElementById('inputInfoPembayaran').parentElement.classList.add('hidden');
            document.getElementById('inputQris').parentElement.classList.add('hidden');
            
            document.getElementById('inputTarifTambahan').disabled = true;
            document.getElementById('inputBiayaEstafet').disabled = true;
            const btnTambahTarif = document.querySelector('button[onclick="window.tambahTarifIndividu()"]');
            if(btnTambahTarif) btnTambahTarif.classList.add('hidden');
        }

        // 4. Injeksi Data ke State
        window.configKU = eventData.config_ku || [];
        window.configGaya = eventData.config_gaya || [];
        window.configEstafet = eventData.config_estafet || [];
        
        const config = eventData.config || {};
        window.tarifIndividu = config.tarif_individu || [];
        window.tautanEkstra = config.tautan_ekstra || [];

        // 5. Injeksi Input HTML
        const toggleStatus = document.getElementById('toggleStatusEvent');
        const labelStatus = document.getElementById('labelStatusEvent');
        
        toggleStatus.checked = !eventData.is_closed; 
        
        labelStatus.innerText = toggleStatus.checked ? 'DIBUKA' : 'DITUTUP';
        labelStatus.className = toggleStatus.checked 
            ? 'text-xs font-black text-emerald-600 bg-emerald-100 px-2.5 py-1 rounded-md uppercase tracking-widest'
            : 'text-xs font-black text-red-600 bg-red-100 px-2.5 py-1 rounded-md uppercase tracking-widest';

        toggleStatus.addEventListener('change', (e) => {
            labelStatus.innerText = e.target.checked ? 'DIBUKA' : 'DITUTUP';
            labelStatus.className = e.target.checked 
                ? 'text-xs font-black text-emerald-600 bg-emerald-100 px-2.5 py-1 rounded-md uppercase tracking-widest'
                : 'text-xs font-black text-red-600 bg-red-100 px-2.5 py-1 rounded-md uppercase tracking-widest';
        });

        const toggleMaintenance = document.getElementById('toggleMaintenanceEvent');
        const labelMaintenance = document.getElementById('labelMaintenanceEvent');
        if (toggleMaintenance && labelMaintenance) {
            toggleMaintenance.checked = Boolean(config.is_maintenance);
            const syncMaintenanceLabel = (aktif) => {
                labelMaintenance.innerText = aktif ? 'UNDER MAINTENANCE' : 'NONAKTIF';
                labelMaintenance.className = aktif
                    ? 'text-xs font-black text-amber-700 bg-amber-100 px-2.5 py-1 rounded-md uppercase tracking-widest'
                    : 'text-xs font-black text-slate-500 bg-slate-200 px-2.5 py-1 rounded-md uppercase tracking-widest';
            };
            syncMaintenanceLabel(toggleMaintenance.checked);
            toggleMaintenance.addEventListener('change', (e) => {
                syncMaintenanceLabel(e.target.checked);
            });
        }

        // Basic Config (Baca tarif_tambahan dengan fallback biaya_normal)
        document.getElementById('inputTarifTambahan').value = config.tarif_tambahan ?? config.biaya_normal ?? '';
        document.getElementById('inputBiayaEstafet').value = config.biaya_estafet !== undefined ? config.biaya_estafet : '';
        document.getElementById('inputNamaKolam').value = config.nama_kolam || '';
        document.getElementById('inputAdminWA1').value = config.admin_wa_1 || '';
        document.getElementById('inputAdminWA2').value = config.admin_wa_2 || '';
        document.getElementById('inputInfoPembayaran').value = config.info_pembayaran || '';

        // Previews
        if (config.header_url) {
            document.getElementById('previewHeader').src = config.header_url;
            document.getElementById('previewHeader').classList.remove('hidden');
        }
        if (config.bg_url) {
            document.getElementById('previewBg').src = config.bg_url;
            document.getElementById('previewBg').classList.remove('hidden');
        }
        if (config.qris_url) {
            document.getElementById('previewQris').src = config.qris_url;
            document.getElementById('previewQris').classList.remove('hidden');
        }

        // Render UIs
        window.renderKU();
        window.renderGaya();
        window.renderEstafet();
        window.renderTarifIndividu();
        window.renderTautanEkstra();

    } catch (err) {
        alert("Gagal memuat pengaturan: " + err.message);
    }
});

// ========================================================
// RENDER & MANAJEMEN TARIF BERJENJANG
// ========================================================
window.renderTarifIndividu = () => {
    const container = document.getElementById('containerTarifIndividu');
    container.innerHTML = '';
    window.tarifIndividu.forEach((t, i) => {
        container.innerHTML += `
            <div class="flex items-center gap-2 mb-2">
                <input type="number" id="tarif_qty_${i}" value="${t.qty}" class="w-16 p-2 border border-slate-300 rounded-lg text-sm text-center font-bold text-blue-900 outline-none focus:ring-2 ring-blue-500" placeholder="Jml">
                <span class="text-[10px] text-blue-800 font-bold uppercase shrink-0">Nomor = Rp</span>
                <input type="number" id="tarif_price_${i}" value="${t.price}" class="w-full p-2 border border-slate-300 rounded-lg text-sm font-bold text-slate-800 outline-none focus:ring-2 ring-blue-500" placeholder="Harga Total">
                <button onclick="window.hapusTarifIndividu(${i})" class="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 font-bold shadow-sm shrink-0">X</button>
            </div>
        `;
    });
};

window.tambahTarifIndividu = () => {
    window.tarifIndividu.forEach((t, i) => {
        if(document.getElementById(`tarif_qty_${i}`)) {
            t.qty = document.getElementById(`tarif_qty_${i}`).value;
            t.price = document.getElementById(`tarif_price_${i}`).value;
        }
    });
    window.tarifIndividu.push({qty: '', price: ''});
    window.renderTarifIndividu();
};

window.hapusTarifIndividu = (index) => {
    window.tarifIndividu.forEach((t, i) => {
        if(document.getElementById(`tarif_qty_${i}`)) {
            t.qty = document.getElementById(`tarif_qty_${i}`).value;
            t.price = document.getElementById(`tarif_price_${i}`).value;
        }
    });
    window.tarifIndividu.splice(index, 1);
    window.renderTarifIndividu();
};

// ========================================================
// RENDER & MANAJEMEN TAUTAN EKSTRA (JUKNIS/WA)
// ========================================================
window.renderTautanEkstra = () => {
    const container = document.getElementById('containerTautanEkstra');
    container.innerHTML = '';
    window.tautanEkstra.forEach((t, i) => {
        container.innerHTML += `
            <div class="flex items-center gap-2">
                <input type="text" id="tautan_title_${i}" value="${t.title}" class="w-1/3 p-2 border border-slate-300 rounded-lg text-xs font-bold text-indigo-900 outline-none focus:ring-2 ring-indigo-500" placeholder="Judul (Juknis)">
                <input type="text" id="tautan_url_${i}" value="${t.url}" class="w-full p-2 border border-slate-300 rounded-lg text-xs text-slate-600 outline-none focus:ring-2 ring-indigo-500" placeholder="URL (https://...)">
                <button onclick="window.hapusTautan(${i})" class="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 font-bold shadow-sm shrink-0">X</button>
            </div>
        `;
    });
};

window.tambahTautan = () => {
    window.tautanEkstra.forEach((t, i) => {
        if(document.getElementById(`tautan_title_${i}`)) {
            t.title = document.getElementById(`tautan_title_${i}`).value;
            t.url = document.getElementById(`tautan_url_${i}`).value;
        }
    });
    window.tautanEkstra.push({title: '', url: ''});
    window.renderTautanEkstra();
};

window.hapusTautan = (index) => {
    window.tautanEkstra.forEach((t, i) => {
        if(document.getElementById(`tautan_title_${i}`)) {
            t.title = document.getElementById(`tautan_title_${i}`).value;
            t.url = document.getElementById(`tautan_url_${i}`).value;
        }
    });
    window.tautanEkstra.splice(index, 1);
    window.renderTautanEkstra();
};

// ========================================================
// IMAGE UPLOAD PREVIEW LOGIC
// ========================================================
['inputHeader', 'inputBg', 'inputQris'].forEach(id => {
    const el = document.getElementById(id);
    if(el) {
        el.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const previewId = 'preview' + id.replace('input', '');
                    const img = document.getElementById(previewId);
                    img.src = e.target.result;
                    img.classList.remove('hidden');
                }
                reader.readAsDataURL(file);
            }
        });
    }
});

// ========================================================
// KELOMPOK UMUR (KU) LOGIC 
// ========================================================
window.renderKU = () => {
    const container = document.getElementById('kuContainer');
    container.className = "flex flex-col gap-2";
    container.innerHTML = '';
    
    window.configKU.sort((a,b) => b.tahunAkhir - a.tahunAkhir).forEach(ku => {
        container.innerHTML += `
            <div class="p-3 md:px-4 border border-slate-200 rounded-lg flex flex-col md:flex-row md:items-center justify-between bg-slate-5 hover:bg-white hover:border-blue-300 transition-colors gap-3">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">KU</div>
                    <div>
                        <h3 class="text-sm font-extrabold text-blue-900 leading-tight">${ku.nama}</h3>
                        <p class="text-[11px] text-slate-500 font-medium">Tahun Kelahiran: <span class="font-bold text-slate-700">${ku.tahunMulai} - ${ku.tahunAkhir}</span></p>
                    </div>
                </div>
                <div class="flex gap-2 shrink-0">
                    <button onclick="window.openModalKU('${ku.id}')" class="text-blue-600 hover:text-white bg-blue-50 hover:bg-blue-600 border border-blue-200 px-3 py-1.5 rounded text-xs font-bold transition-colors">Edit</button>
                    <button onclick="window.deleteKU('${ku.id}')" class="text-red-500 hover:text-white bg-red-50 hover:bg-red-500 border border-red-200 px-3 py-1.5 rounded text-xs font-bold transition-colors">Hapus</button>
                </div>
            </div>
        `;
    });
};

window.openModalKU = (id = null) => {
    if (id) {
        const ku = window.configKU.find(k => String(k.id) === String(id));
        if (!ku) return alert("Data KU tidak ditemukan!");
        
        document.getElementById('kuId').value = ku.id;
        document.getElementById('kuNama').value = ku.nama;
        document.getElementById('kuTahunMulai').value = ku.tahunMulai;
        document.getElementById('kuTahunAkhir').value = ku.tahunAkhir;
        document.getElementById('modalKUTitle').innerText = "Edit KU";
    } else {
        document.getElementById('kuId').value = '';
        document.getElementById('kuNama').value = '';
        document.getElementById('kuTahunMulai').value = '';
        document.getElementById('kuTahunAkhir').value = '';
        document.getElementById('modalKUTitle').innerText = "Buat KU Baru";
    }
    document.getElementById('modalKU').classList.remove('hidden');
    document.getElementById('modalKU').classList.add('flex');
};

window.saveKU = () => {
    const id = document.getElementById('kuId').value || Date.now().toString();
    const nama = document.getElementById('kuNama').value.trim();
    const tahunMulai = document.getElementById('kuTahunMulai').value;
    const tahunAkhir = document.getElementById('kuTahunAkhir').value;

    if(!nama || !tahunMulai || !tahunAkhir) return alert("Semua kolom KU wajib diisi!");

    const existingIndex = window.configKU.findIndex(k => String(k.id) === String(id));
    const newData = { id, nama, tahunMulai: Number(tahunMulai), tahunAkhir: Number(tahunAkhir) };

    if (existingIndex > -1) window.configKU[existingIndex] = newData;
    else window.configKU.push(newData);

    window.closeModal('modalKU');
    window.renderKU();
};

window.deleteKU = (id) => {
    if(!confirm("Yakin hapus KU ini?")) return;
    window.configKU = window.configKU.filter(k => String(k.id) !== String(id));
    window.renderKU();
};

// ========================================================
// GAYA & JARAK (INDIVIDU) LOGIC 
// ========================================================
window.renderGaya = () => {
    const container = document.getElementById('gayaContainer');
    container.className = "flex flex-col gap-3"; 
    container.innerHTML = '';
    
    window.configGaya.forEach(gaya => {
        let jarakHtml = '';
        (gaya.jarak || []).forEach(jrk => {
            const bgBadge = jrk.aktif ? 'bg-indigo-100 border-indigo-200' : 'bg-slate-100 border-slate-200 line-through opacity-70';
            const blockedCount = Array.isArray(jrk.blacklist_ku) ? jrk.blacklist_ku.length : 0;
            const blockedBadge = blockedCount > 0 
                ? `<span class="text-[8px] font-black text-red-700 bg-red-100 border border-red-200 px-1.5 py-0.5 rounded text-center">🚫 Tolak ${blockedCount} KU</span>` 
                : '';
            
            const kuotaVal = Number(jrk.kuota || 0);
            const tipeKuota = jrk.tipe_kuota || 'per_ku_gender';
            const kuotaKhususCount = (tipeKuota === 'per_ku_gender' && jrk.kuota_khusus && typeof jrk.kuota_khusus === 'object')
                ? Object.values(jrk.kuota_khusus).filter(v => Number(v) > 0).length
                : 0;
            const kuotaLabel = tipeKuota === 'total_nomor' ? `${kuotaVal} Total` : `${kuotaVal}/KU & Pa/Pi`;
            const kuotaBadge = kuotaVal > 0
                ? `<span class="text-[8px] font-black text-emerald-700 bg-emerald-100 border border-emerald-200 px-1.5 py-0.5 rounded text-center">👥 Maks ${kuotaLabel}</span>`
                : '';
            const khususBadge = kuotaKhususCount > 0
                ? `<span class="text-[8px] font-black text-amber-800 bg-amber-100 border border-amber-200 px-1.5 py-0.5 rounded text-center">⚙️ ${kuotaKhususCount} Khusus</span>`
                : '';
            
            jarakHtml += `
                <div class="flex flex-col gap-1.5 ${bgBadge} p-2 rounded-lg border shadow-sm w-[125px] shrink-0 cursor-pointer" onclick="window.toggleJarak('${gaya.id}', '${jrk.id}')">
                    <span class="text-xs font-bold text-center text-indigo-900 pointer-events-none">${jrk.nama}</span>
                    ${kuotaBadge}
                    ${khususBadge}
                    ${blockedBadge}
                    <div class="flex items-center gap-1 justify-center mt-1">
                        <button onclick="event.stopPropagation(); window.openModalAturanLomba('${gaya.id}', '${jrk.id}')" class="bg-indigo-50 text-indigo-700 border border-indigo-100 px-1.5 py-1 rounded text-[9px] font-bold active:scale-95 transition-transform flex-1">Aturan</button>
                        <button onclick="event.stopPropagation(); window.deleteJarak('${gaya.id}', '${jrk.id}')" class="bg-red-50 text-red-600 border border-red-100 px-1.5 py-1 rounded text-[9px] font-bold active:scale-95 transition-transform">X</button>
                    </div>
                </div>
            `;
        });

        container.innerHTML += `
            <div class="p-4 border border-slate-200 rounded-xl bg-white shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)]">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-4 border-b border-slate-100 pb-3 gap-3">
                    <div class="flex items-center gap-2">
                        <span class="text-xl">🏊‍♂️</span>
                        <h3 class="text-base font-black text-slate-800">${gaya.nama}</h3>
                    </div>
                    <div class="flex gap-2 shrink-0">
                        <button onclick="window.openModalJarak('${gaya.id}')" class="text-xs bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white border border-indigo-200 px-3 py-1.5 rounded font-bold shadow-sm transition-colors">+ Tambah Jarak</button>
                        <button onclick="window.openModalGaya('${gaya.id}')" class="text-xs bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 px-3 py-1.5 rounded font-bold shadow-sm transition-colors">Edit</button>
                        <button onclick="window.deleteGaya('${gaya.id}')" class="text-xs bg-white border border-slate-200 hover:bg-red-50 hover:text-red-600 text-slate-400 px-3 py-1.5 rounded font-bold shadow-sm transition-colors">Hapus</button>
                    </div>
                </div>
                <div class="flex flex-wrap gap-2">
                    ${jarakHtml || '<span class="text-[11px] text-slate-400 italic bg-slate-50 px-3 py-1.5 rounded border border-slate-100">Belum ada jarak ditambahkan. Klik tombol "+ Tambah Jarak" di atas.</span>'}
                </div>
            </div>
        `;
    });
};

window.openModalGaya = (id = null) => {
    if (id) {
        const gaya = window.configGaya.find(g => String(g.id) === String(id));
        if (!gaya) return alert("Data Gaya tidak ditemukan!");
        
        document.getElementById('gayaId').value = gaya.id;
        document.getElementById('gayaNama').value = gaya.nama;
        document.getElementById('modalGayaTitle').innerText = "Edit Kategori Gaya";
    } else {
        document.getElementById('gayaId').value = '';
        document.getElementById('gayaNama').value = '';
        document.getElementById('modalGayaTitle').innerText = "Kategori Gaya Baru";
    }
    document.getElementById('modalGaya').classList.remove('hidden');
    document.getElementById('modalGaya').classList.add('flex');
};

window.saveGaya = () => {
    const id = document.getElementById('gayaId').value || Date.now().toString();
    const nama = document.getElementById('gayaNama').value.trim();
    if(!nama) return alert("Nama gaya wajib diisi!");

    const existingIndex = window.configGaya.findIndex(g => String(g.id) === String(id));
    if (existingIndex > -1) {
        window.configGaya[existingIndex].nama = nama;
    } else {
        window.configGaya.push({ id, nama, jarak: [] });
    }

    window.closeModal('modalGaya');
    window.renderGaya();
};

window.deleteGaya = (id) => {
    if(!confirm("Yakin hapus kategori gaya ini beserta semua jaraknya?")) return;
    window.configGaya = window.configGaya.filter(g => String(g.id) !== String(id));
    window.renderGaya();
};

window.openModalJarak = (gayaId) => {
    document.getElementById('jarakParentId').value = gayaId;
    document.getElementById('jarakId').value = '';
    document.getElementById('jarakNama').value = '';
    document.getElementById('modalJarak').classList.remove('hidden');
    document.getElementById('modalJarak').classList.add('flex');
};

window.saveJarak = () => {
    const gayaId = document.getElementById('jarakParentId').value;
    const jarakId = Date.now().toString();
    const nama = document.getElementById('jarakNama').value.trim();
    
    if(!nama) return alert("Jarak wajib diisi!");

    const gaya = window.configGaya.find(g => String(g.id) === String(gayaId));
    if(gaya) {
        gaya.jarak.push({ id: jarakId, nama: nama, aktif: true });
        window.renderGaya();
    }
    window.closeModal('modalJarak');
};

window.deleteJarak = (gayaId, jarakId) => {
    if(!confirm("Hapus jarak ini?")) return;
    const gaya = window.configGaya.find(g => String(g.id) === String(gayaId));
    if(gaya) {
        gaya.jarak = gaya.jarak.filter(j => String(j.id) !== String(jarakId));
        window.renderGaya();
    }
};

window.toggleJarak = (gayaId, jarakId) => {
    const gaya = window.configGaya.find(g => String(g.id) === String(gayaId));
    if(gaya) {
        const jrk = gaya.jarak.find(j => String(j.id) === String(jarakId));
        if(jrk) {
            jrk.aktif = !jrk.aktif;
            window.renderGaya();
        }
    }
};

// ========================================================
// ESTAFET LOGIC
// ========================================================
window.renderEstafet = () => {
    const container = document.getElementById('estafetContainer');
    container.className = "flex flex-col gap-3"; 
    container.innerHTML = '';
    
    window.configEstafet.forEach(estafet => {
        let itemsHtml = '';
        (estafet.items || []).forEach(item => {
            let bgBadge = 'bg-purple-100 text-purple-700 border-purple-200';
            if(item.jenis === 'Putra') bgBadge = 'bg-blue-100 text-blue-700 border-blue-200';
            if(item.jenis === 'Putri') bgBadge = 'bg-pink-100 text-pink-700 border-pink-200';

            itemsHtml += `
                <div class="flex items-center gap-1.5 ${bgBadge} px-2.5 py-1 rounded border text-[11px] font-bold group shadow-sm">
                    <span>${item.jarak} (${item.jenis})</span>
                    <button onclick="window.deleteItemEstafet('${estafet.id}', '${item.id}')" class="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 ml-1 bg-white/50 rounded-full w-4 h-4 flex items-center justify-center transition-all">×</button>
                </div>
            `;
        });

        container.innerHTML += `
            <div class="p-4 border border-purple-200 rounded-xl bg-purple-50/30 shadow-sm">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-4 border-b border-purple-100 pb-3 gap-3">
                    <div class="flex items-center gap-2">
                        <span class="text-xl">⚡</span>
                        <h3 class="text-base font-black text-purple-900">${estafet.nama}</h3>
                    </div>
                    <div class="flex gap-2 shrink-0">
                        <button onclick="window.openModalItemEstafet('${estafet.id}')" class="text-xs bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded font-bold shadow-sm transition-colors">+ Tambah Regu</button>
                        <button onclick="window.openModalEstafet('${estafet.id}')" class="text-xs bg-white border border-purple-200 hover:bg-purple-50 text-purple-700 px-3 py-1.5 rounded font-bold shadow-sm transition-colors">Edit</button>
                        <button onclick="window.deleteEstafet('${estafet.id}')" class="text-xs bg-white border border-slate-200 hover:bg-red-50 hover:text-red-600 text-slate-400 px-3 py-1.5 rounded font-bold shadow-sm transition-colors">Hapus</button>
                    </div>
                </div>
                <div class="flex flex-wrap gap-2">
                    ${itemsHtml || '<span class="text-[11px] text-purple-400 italic bg-white px-3 py-1.5 rounded border border-purple-100">Belum ada regu estafet ditambahkan. Klik tombol "+ Tambah Regu" di atas.</span>'}
                </div>
            </div>
        `;
    });
};

window.openModalEstafet = (id = null) => {
    if (id) {
        const estafet = window.configEstafet.find(e => String(e.id) === String(id));
        if (!estafet) return alert("Data Estafet tidak ditemukan!");
        
        document.getElementById('estafetId').value = estafet.id;
        document.getElementById('estafetNama').value = estafet.nama;
    } else {
        document.getElementById('estafetId').value = '';
        document.getElementById('estafetNama').value = '';
    }
    document.getElementById('modalEstafet').classList.remove('hidden');
    document.getElementById('modalEstafet').classList.add('flex');
};

window.saveEstafet = () => {
    const id = document.getElementById('estafetId').value || Date.now().toString();
    const nama = document.getElementById('estafetNama').value.trim();
    if(!nama) return alert("Nama kategori estafet wajib diisi!");

    const existingIndex = window.configEstafet.findIndex(e => String(e.id) === String(id));
    if (existingIndex > -1) {
        window.configEstafet[existingIndex].nama = nama;
    } else {
        window.configEstafet.push({ id, nama, items: [] });
    }

    window.closeModal('modalEstafet');
    window.renderEstafet();
};

window.deleteEstafet = (id) => {
    if(!confirm("Yakin hapus kategori estafet ini?")) return;
    window.configEstafet = window.configEstafet.filter(e => String(e.id) !== String(id));
    window.renderEstafet();
};

window.openModalItemEstafet = (estafetId) => {
    document.getElementById('itemEstafetParentId').value = estafetId;
    document.getElementById('itemEstafetJarak').value = '';
    document.getElementById('modalItemEstafet').classList.remove('hidden');
    document.getElementById('modalItemEstafet').classList.add('flex');
};

window.saveItemEstafet = () => {
    const estafetId = document.getElementById('itemEstafetParentId').value;
    const itemId = Date.now().toString();
    const jarak = document.getElementById('itemEstafetJarak').value.trim();
    const jenis = document.getElementById('itemEstafetJenis').value;
    
    if(!jarak) return alert("Jarak estafet wajib diisi!");

    const estafet = window.configEstafet.find(e => String(e.id) === String(estafetId));
    if(estafet) {
        estafet.items.push({ id: itemId, jarak: jarak, jenis: jenis });
        window.renderEstafet();
    }
    window.closeModal('modalItemEstafet');
};

window.deleteItemEstafet = (estafetId, itemId) => {
    if(!confirm("Hapus regu estafet ini?")) return;
    const estafet = window.configEstafet.find(e => String(e.id) === String(estafetId));
    if(estafet) {
        estafet.items = estafet.items.filter(i => String(i.id) !== String(itemId));
        window.renderEstafet();
    }
};

// ========================================================
// MODAL ATURAN & KUOTA LOMBA (AUTO-SAVE LANGSUNG KE SUPABASE)
// ========================================================
function escapeAttrVal(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function syncKuotaKhususUI() {
    const tipeEl = document.getElementById('aturanTipeKuota');
    const wrapperEl = document.getElementById('wrapperKuotaKhusus');
    if (wrapperEl && tipeEl) {
        if (tipeEl.value === 'total_nomor') wrapperEl.classList.add('hidden');
        else wrapperEl.classList.remove('hidden');
    }
}

function syncKuotaKhususPlaceholders() {
    const defaultVal = Number(document.getElementById('aturanKuota')?.value || 0);
    const placeholderText = defaultVal > 0 ? `Default: ${defaultVal}` : 'Bebas';
    document.querySelectorAll('.input-kuota-khusus').forEach(inp => {
        inp.placeholder = placeholderText;
    });
}

window.openModalAturanLomba = (gayaId, jarakId) => {
    document.getElementById('aturanGayaId').value = gayaId;
    document.getElementById('aturanJarakId').value = jarakId;
    
    const gaya = window.configGaya.find(g => String(g.id) === String(gayaId));
    const jarak = gaya.jarak.find(j => String(j.id) === String(jarakId));
    
    const inputKuotaEl = document.getElementById('aturanKuota');
    const selectTipeEl = document.getElementById('aturanTipeKuota');
    inputKuotaEl.value = jarak.kuota || 0;
    selectTipeEl.value = jarak.tipe_kuota || 'per_ku_gender';
    selectTipeEl.onchange = syncKuotaKhususUI;
    inputKuotaEl.oninput = syncKuotaKhususPlaceholders;

    const kuotaKhususObj = (jarak.kuota_khusus && typeof jarak.kuota_khusus === 'object') ? jarak.kuota_khusus : {};
    const containerKhusus = document.getElementById('containerKuotaKhusus');
    const containerKU = document.getElementById('containerAturanKU');
    if (containerKhusus) containerKhusus.innerHTML = '';
    containerKU.innerHTML = '';
    
    if (!window.configKU || window.configKU.length === 0) {
        containerKU.innerHTML = '<p class="text-[11px] text-slate-400 italic p-2">Belum ada data Kelompok Umur (KU).</p>';
        if (containerKhusus) {
            containerKhusus.innerHTML = '<p class="text-[11px] text-amber-700/80 italic p-1">Belum ada data Kelompok Umur (KU).</p>';
        }
    } else {
        const sortedKU = [...window.configKU].sort((a,b) => b.tahunAkhir - a.tahunAkhir);
        const defaultNum = Number(jarak.kuota || 0);
        const phText = defaultNum > 0 ? `Default: ${defaultNum}` : 'Bebas';

        sortedKU.forEach(ku => {
            const isBlacklisted = (jarak.blacklist_ku || []).includes(ku.nama);
            const safeKu = escapeAttrVal(ku.nama);

            containerKU.innerHTML += `
                <label class="flex items-center gap-2 text-xs text-slate-700 cursor-pointer p-1.5 hover:bg-slate-100 rounded transition-colors">
                    <input type="checkbox" value="${safeKu}" class="chk-blacklist-ku w-4 h-4 text-red-500 rounded focus:ring-red-500" ${isBlacklisted ? 'checked' : ''}>
                    Tolak ${safeKu}
                </label>
            `;

            if (containerKhusus) {
                const rawPa = kuotaKhususObj[`${ku.nama}|||Putra`];
                const rawPi = kuotaKhususObj[`${ku.nama}|||Putri`];
                const valPa = (rawPa !== undefined && rawPa !== null && Number(rawPa) > 0) ? Number(rawPa) : '';
                const valPi = (rawPi !== undefined && rawPi !== null && Number(rawPi) > 0) ? Number(rawPi) : '';

                containerKhusus.innerHTML += `
                    <div class="bg-white border border-amber-200/80 rounded-lg p-2">
                        <div class="flex items-center justify-between mb-1.5">
                            <span class="text-[11px] font-extrabold text-slate-800">${safeKu}</span>
                            ${isBlacklisted ? '<span class="text-[9px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">Ditolak</span>' : ''}
                        </div>
                        <div class="grid grid-cols-2 gap-2">
                            <div class="flex items-center gap-1.5">
                                <span class="text-[10px] font-bold text-blue-700 w-7 shrink-0">Pa</span>
                                <input type="number" min="1" data-ku-nama="${safeKu}" data-gender="Putra" value="${valPa}" placeholder="${phText}" class="input-kuota-khusus w-full px-2 py-1 border border-slate-300 rounded text-xs font-bold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400">
                            </div>
                            <div class="flex items-center gap-1.5">
                                <span class="text-[10px] font-bold text-pink-600 w-7 shrink-0">Pi</span>
                                <input type="number" min="1" data-ku-nama="${safeKu}" data-gender="Putri" value="${valPi}" placeholder="${phText}" class="input-kuota-khusus w-full px-2 py-1 border border-slate-300 rounded text-xs font-bold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400">
                            </div>
                        </div>
                    </div>
                `;
            }
        });
    }

    syncKuotaKhususUI();
    document.getElementById('modalAturanLomba').classList.remove('hidden');
    document.getElementById('modalAturanLomba').classList.add('flex');
};

window.saveAturanLomba = async () => {
    const gayaId = document.getElementById('aturanGayaId').value;
    const jarakId = document.getElementById('aturanJarakId').value;
    const kuota = document.getElementById('aturanKuota').value;
    const tipeKuota = document.getElementById('aturanTipeKuota').value || 'per_ku_gender';
    
    const blacklist = Array.from(document.querySelectorAll('.chk-blacklist-ku:checked')).map(cb => cb.value);
    
    const gayaIndex = window.configGaya.findIndex(g => String(g.id) === String(gayaId));
    if (gayaIndex === -1) return;
    const jarakIndex = window.configGaya[gayaIndex].jarak.findIndex(j => String(j.id) === String(jarakId));
    if (jarakIndex === -1) return;
    
    window.configGaya[gayaIndex].jarak[jarakIndex].kuota = Number(kuota || 0);
    window.configGaya[gayaIndex].jarak[jarakIndex].tipe_kuota = tipeKuota;
    window.configGaya[gayaIndex].jarak[jarakIndex].blacklist_ku = blacklist;

    if (tipeKuota === 'per_ku_gender') {
        const kuotaKhususBaru = {};
        document.querySelectorAll('.input-kuota-khusus').forEach(inp => {
            const raw = inp.value.trim();
            if (raw === '') return;
            const num = Math.floor(Number(raw));
            if (Number.isFinite(num) && num > 0) {
                const kuNama = inp.dataset.kuNama || '';
                const gender = inp.dataset.gender || '';
                if (kuNama && gender) {
                    kuotaKhususBaru[`${kuNama}|||${gender}`] = num;
                }
            }
        });
        window.configGaya[gayaIndex].jarak[jarakIndex].kuota_khusus = kuotaKhususBaru;
    }

    const btn = document.getElementById('btnSaveAturanLomba');
    if (btn) {
        btn.innerText = 'Menyimpan Aturan... ⏳';
        btn.disabled = true;
    }

    try {
        const { error } = await supabaseClient
            .from('events')
            .update({ config_gaya: window.configGaya })
            .eq('id', currentEventId);

        if (error) throw error;

        window.renderGaya();
        window.closeModal('modalAturanLomba');
    } catch (err) {
        alert("Gagal menyimpan aturan lomba ke server: " + err.message);
    } finally {
        if (btn) {
            btn.innerText = 'Simpan Aturan';
            btn.disabled = false;
        }
    }
};

// ========================================================
// GLOBAL MODAL CLOSER
// ========================================================
window.closeModal = (modalId) => {
    const el = document.getElementById(modalId);
    el.firstElementChild.classList.remove('modal-enter');
    el.classList.add('hidden');
    el.classList.remove('flex');
};

// ========================================================
// MASTER SAVE KE DATABASE
// ========================================================
window.simpanKeDatabase = async () => {
    const btn = document.querySelector('button[onclick="window.simpanKeDatabase()"]');
    btn.innerHTML = 'Menyimpan... ⏳';
    btn.disabled = true;

    try {
        // Sinkronisasi input dinamis yg mungkin belum disave via tombol +
        window.tarifIndividu.forEach((t, i) => {
            if(document.getElementById(`tarif_qty_${i}`)) {
                t.qty = document.getElementById(`tarif_qty_${i}`).value;
                t.price = document.getElementById(`tarif_price_${i}`).value;
            }
        });
        window.tautanEkstra.forEach((t, i) => {
            if(document.getElementById(`tautan_title_${i}`)) {
                t.title = document.getElementById(`tautan_title_${i}`).value;
                t.url = document.getElementById(`tautan_url_${i}`).value;
            }
        });

        // Ambil File Upload
        const fileHeader = document.getElementById('inputHeader').files[0];
        const fileBg = document.getElementById('inputBg').files[0];
        const fileQris = document.getElementById('inputQris').files[0];

        let finalHeaderUrl = currentEventData.config?.header_url || null;
        let finalBgUrl = currentEventData.config?.bg_url || null;
        let finalQrisUrl = currentEventData.config?.qris_url || null;

        // FUNGSI HELPER UPLOAD SUPABASE
        const uploadFile = async (file, prefix) => {
            const readyFile = await compressImageTo150KB(file, 150);
            const ext = readyFile.name.split('.').pop();
            const fileName = `${prefix}_${currentEventId}_${Date.now()}.${ext}`;
            const { error } = await supabaseClient.storage.from('event-assets').upload(fileName, readyFile);
            if (error) throw error;
            const { data } = supabaseClient.storage.from('event-assets').getPublicUrl(fileName);
            return data.publicUrl;
        };

        if (fileHeader) finalHeaderUrl = await uploadFile(fileHeader, 'header');
        if (fileBg) finalBgUrl = await uploadFile(fileBg, 'bg');
        if (fileQris) finalQrisUrl = await uploadFile(fileQris, 'qris');

        const nilaiTarifTambahan = document.getElementById('inputTarifTambahan').value;

        // Rakit Data Config
        const newConfig = {
            ...currentEventData.config,
            tarif_tambahan: nilaiTarifTambahan,
            biaya_normal: nilaiTarifTambahan, 
            biaya_estafet: document.getElementById('inputBiayaEstafet').value,
            nama_kolam: document.getElementById('inputNamaKolam').value,
            admin_wa_1: document.getElementById('inputAdminWA1').value,
            admin_wa_2: document.getElementById('inputAdminWA2').value,
            info_pembayaran: document.getElementById('inputInfoPembayaran').value,
            header_url: finalHeaderUrl,
            bg_url: finalBgUrl,
            qris_url: finalQrisUrl,
            tarif_individu: window.tarifIndividu,
            tautan_ekstra: window.tautanEkstra,
            is_maintenance: Boolean(document.getElementById('toggleMaintenanceEvent')?.checked)
        };

        const isRegistrationOpen = document.getElementById('toggleStatusEvent').checked;
        const isClosedStatus = !isRegistrationOpen;

        const { error } = await supabaseClient
            .from('events')
            .update({
                config_ku: window.configKU,
                config_gaya: window.configGaya,
                config_estafet: window.configEstafet,
                config: newConfig,
                is_closed: isClosedStatus
            })
            .eq('id', currentEventId);

        if (error) throw error;

        alert("✅ Konfigurasi Lomba & Informasi Pendaftaran berhasil disimpan!");
        window.location.reload();

    } catch (err) {
        alert("Gagal menyimpan data: " + err.message);
    } finally {
        btn.innerHTML = 'Simpan Pengaturan';
        btn.disabled = false;
    }
};
