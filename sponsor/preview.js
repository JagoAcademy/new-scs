import { supabaseClient } from '../src/supabase.js';

let reusedLogoUrl = null;
let allSponsors = [];
let corporateRowCount = 0;

// --- DAFTAR "DEWA" YANG BOLEH MASUK ---
const AUTHORIZED_ADMINS = ['FAJAR', 'INDRA', 'AY'];

document.addEventListener('DOMContentLoaded', async () => {
    // --- VIP GATEKEEPER ---
    const currentSession = sessionStorage.getItem('pitching_name');

    if (!currentSession || !AUTHORIZED_ADMINS.includes(currentSession.toUpperCase())) {
        const isInvestorAdmin = confirm("Masuk investor atau admin? \n(Klik OK untuk Y, Cancel untuk N)");

        if (!isInvestorAdmin) {
            return window.location.replace('/openinvest.html');
        }

        const namaInput = prompt("Silakan tulis nama Anda:");

        if (!namaInput || namaInput.trim() === '') {
            return window.location.replace('/openinvest.html');
        }

        const upperName = namaInput.trim().toUpperCase();

        if (AUTHORIZED_ADMINS.includes(upperName)) {
            sessionStorage.setItem('pitching_name', upperName);
            sessionStorage.setItem('pitching_role', 'Super Admin');
            alert(`Selamat datang Super Admin ${upperName}! Akses Katalog Sponsor Terbuka.`);
        } else {
            alert("Akses Ditolak! Hubungi Vanessa 89691219977 untuk mendapat key akses halaman ini.");
            return window.location.replace('/openinvest.html');
        }
    }

    loadGallery();
    setupModalListeners();
    setupFilters();
    setupCorporateFlow();
});

async function loadGallery() {
    const grid = document.getElementById('sponsorGrid');
    const loading = document.getElementById('loadingState');

    try {
        const { data, error } = await supabaseClient.from('master_sponsors').select('*').order('id', { ascending: false });
        if (error) throw error;

        allSponsors = data || [];
        loading.classList.add('hidden');
        grid.classList.remove('hidden');

        renderCards(allSponsors);
    } catch (err) {
        loading.innerHTML = `<span class="text-4xl block mb-4">❌</span><p class="text-red-500 font-bold">Error: ${err.message}</p>`;
    }
}

function renderCards(data) {
    const grid = document.getElementById('sponsorGrid');
    if (!data || data.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-10 bg-slate-800 rounded-xl border border-slate-700" style="background-color:#1e293b;"><p class="text-slate-400 font-bold">Katalog kosong.</p></div>`;
        return;
    }

    let htmlContent = '';
    data.forEach(sponsor => {
        let badge = '';
        if (sponsor.sponsor_type === 'scs_partner') {
            badge = `<span class="bg-emerald-950 text-emerald-400 text-[9px] px-2 py-1 rounded border border-emerald-500/40 uppercase font-black tracking-wider flex items-center gap-1 w-max"><span>🟢</span> OFFICIAL</span>`;
        } else if (sponsor.sponsor_type === 'corporate') {
            badge = `<span class="bg-blue-950 text-blue-400 text-[9px] px-2 py-1 rounded border border-blue-500/40 uppercase font-black tracking-wider flex items-center gap-1 w-max"><span>🏢</span> CORPORATE</span>`;
        } else if (sponsor.sponsor_type === 'high_potential') {
            badge = `<span class="bg-amber-950 text-amber-400 text-[9px] px-2 py-1 rounded border border-amber-500/40 uppercase font-black tracking-wider flex items-center gap-1 w-max"><span>💎</span> HIGH POTENTIAL</span>`;
        } else {
            badge = `<span class="bg-slate-700 text-slate-200 text-[9px] px-2 py-1 rounded border border-slate-600 uppercase font-black tracking-wider flex items-center gap-1 w-max"><span>⚪</span> REGULAR</span>`;
        }

        const sponsorDataString = encodeURIComponent(JSON.stringify(sponsor));

        htmlContent += `
            <div onclick="openEditModal('${sponsorDataString}')" style="background-color:#1e293b;" class="bg-slate-800 rounded-2xl p-4 border border-slate-700 shadow-lg hover:border-amber-500 transition-all cursor-pointer flex flex-col justify-between h-full group">
                <div>
                    <div class="h-20 md:h-24 w-full bg-white rounded-xl mb-4 flex items-center justify-center p-3 border border-slate-600 group-hover:scale-[1.02] transition-transform">
                        <img src="${sponsor.logo_url || '/images/logo.png'}" class="max-h-full max-w-full object-contain">
                    </div>
                    <h3 class="font-black text-white text-sm truncate leading-tight">${sponsor.sponsor_name}</h3>
                    <p class="text-[10px] text-slate-400 mt-1 mb-3 truncate">${sponsor.kategori || 'General'}</p>
                </div>
                <div class="border-t border-slate-700/70 pt-3 flex flex-col gap-2">
                    ${badge}
                    ${(sponsor.sponsor_type === 'corporate' && sponsor.link_url) ? `<p class="text-[9px] text-blue-400 truncate bg-blue-950/60 p-1 rounded border border-blue-800/60">🔗 ${sponsor.link_url}</p>` : ''}
                </div>
            </div>
        `;
    });
    grid.innerHTML = htmlContent;
}

function setupFilters() {
    const btns = document.querySelectorAll('.filter-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            btns.forEach(b => {
                b.classList.remove('bg-amber-500', 'text-slate-900');
                b.classList.add('bg-slate-800', 'text-slate-400');
            });
            e.target.classList.remove('bg-slate-800', 'text-slate-400');
            e.target.classList.add('bg-amber-500', 'text-slate-900');

            const filter = e.target.getAttribute('data-filter');
            if (filter === 'all') renderCards(allSponsors);
            else renderCards(allSponsors.filter(s => s.sponsor_type === filter));
        });
    });
}

function setLogoPreviewState(srcUrl = '', labelText = '') {
    const previewLogo = document.getElementById('editPreviewLogo');
    const placeholder = document.getElementById('logoPlaceholder');
    const removeBtn = document.getElementById('btnRemoveLogo');
    const fileLabel = document.getElementById('editLogoFileName');

    if (srcUrl) {
        previewLogo.src = srcUrl;
        previewLogo.classList.remove('hidden');
        if (placeholder) placeholder.classList.add('hidden');
        if (removeBtn) removeBtn.classList.remove('hidden');
        if (fileLabel) fileLabel.innerText = labelText || 'Logo aktif terpasang.';
    } else {
        previewLogo.src = '';
        previewLogo.classList.add('hidden');
        if (placeholder) placeholder.classList.remove('hidden');
        if (removeBtn) removeBtn.classList.add('hidden');
        if (fileLabel) fileLabel.innerText = 'Gunakan logo transparan/putih agar tampil bersih di pitch & banner.';
    }
}

window.openEditModal = function(encodedData) {
    const sponsor = JSON.parse(decodeURIComponent(encodedData));
    document.getElementById('editSponsorId').value = sponsor.id;
    document.getElementById('editSponsorName').value = sponsor.sponsor_name || '';
    document.getElementById('editSponsorUrl').value = sponsor.link_url || '';
    document.getElementById('editSponsorType').value = sponsor.sponsor_type || 'unofficial';
    document.getElementById('editSponsorKategori').value = sponsor.kategori || '';
    document.getElementById('editSponsorBenefit').value = sponsor.jenis_bantuan || '';
    document.getElementById('editSponsorSyarat').value = sponsor.syarat || '';

    document.getElementById('editTargetGender').value = sponsor.target_gender || 'ALL';
    document.getElementById('editTargetUmur').value = sponsor.target_umur || 'ALL';

    reusedLogoUrl = sponsor.logo_url || null;
    document.getElementById('editUploadLogo').value = '';
    setLogoPreviewState(reusedLogoUrl, reusedLogoUrl ? 'Logo tersimpan di database.' : '');

    document.getElementById('modalTitleText').innerHTML = '<span>✏️</span> DETAIL SPONSOR';
    document.getElementById('btnDeleteSponsor').classList.remove('hidden');
    document.getElementById('editStatusMsg').classList.add('hidden');
    document.getElementById('modalEditSponsor').classList.remove('hidden');
};

function setupModalListeners() {
    const modal = document.getElementById('modalEditSponsor');
    const closeModal = () => modal.classList.add('hidden');

    document.getElementById('btnAddNewSponsor').addEventListener('click', () => {
        document.getElementById('editSponsorId').value = '';
        ['editSponsorName', 'editSponsorUrl', 'editSponsorKategori', 'editSponsorBenefit', 'editSponsorSyarat', 'editUploadLogo'].forEach(id => {
            document.getElementById(id).value = '';
        });
        document.getElementById('editSponsorType').value = 'unofficial';
        document.getElementById('editTargetGender').value = 'ALL';
        document.getElementById('editTargetUmur').value = 'ALL';

        reusedLogoUrl = null;
        setLogoPreviewState('');

        document.getElementById('modalTitleText').innerHTML = '<span>➕</span> TAMBAH SPONSOR';
        document.getElementById('btnDeleteSponsor').classList.add('hidden');
        document.getElementById('editStatusMsg').classList.add('hidden');
        modal.classList.remove('hidden');
    });

    document.getElementById('btnCloseModal').addEventListener('click', closeModal);
    const btnCancel = document.getElementById('btnCancelModal');
    if (btnCancel) btnCancel.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
    });

    document.getElementById('editUploadLogo').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setLogoPreviewState(event.target.result, `File siap upload: ${file.name}`);
                reusedLogoUrl = null;
            };
            reader.readAsDataURL(file);
        }
    });

    const btnRemoveLogo = document.getElementById('btnRemoveLogo');
    if (btnRemoveLogo) {
        btnRemoveLogo.addEventListener('click', () => {
            reusedLogoUrl = null;
            document.getElementById('editUploadLogo').value = '';
            setLogoPreviewState('');
        });
    }

    document.getElementById('btnSaveSponsor').addEventListener('click', async () => {
        const id = document.getElementById('editSponsorId').value;
        const name = document.getElementById('editSponsorName').value.trim();
        if (!name) return alert("Nama Sponsor wajib diisi!");

        const btn = document.getElementById('btnSaveSponsor');
        btn.innerText = "⏳ MENYIMPAN...";
        btn.disabled = true;

        try {
            let finalLogoUrl = reusedLogoUrl || '';
            const fileLogo = document.getElementById('editUploadLogo').files[0];

            if (fileLogo) {
                const ext = fileLogo.name.split('.').pop();
                const fileName = `brand_${Date.now()}_${Math.random().toString(36).substring(7)}.${ext}`;
                const { error: upErr } = await supabaseClient.storage.from('sponsor-ads').upload(fileName, fileLogo);
                if (upErr) throw upErr;
                const { data: urlData } = supabaseClient.storage.from('sponsor-ads').getPublicUrl(fileName);
                finalLogoUrl = urlData.publicUrl;
            }

            const payloadData = {
                sponsor_name: name,
                link_url: document.getElementById('editSponsorUrl').value.trim(),
                sponsor_type: document.getElementById('editSponsorType').value,
                kategori: document.getElementById('editSponsorKategori').value.trim(),
                jenis_bantuan: document.getElementById('editSponsorBenefit').value.trim(),
                syarat: document.getElementById('editSponsorSyarat').value.trim(),
                target_gender: document.getElementById('editTargetGender').value,
                target_umur: document.getElementById('editTargetUmur').value,
                logo_url: finalLogoUrl
            };

            if (id) {
                await supabaseClient.from('master_sponsors').update(payloadData).eq('id', id);
            } else {
                await supabaseClient.from('master_sponsors').insert([payloadData]);
            }

            closeModal();
            loadGallery();
        } catch (err) {
            alert(err.message);
        } finally {
            btn.innerText = "💾 SIMPAN SPONSOR";
            btn.disabled = false;
        }
    });

    document.getElementById('btnDeleteSponsor').addEventListener('click', async () => {
        const id = document.getElementById('editSponsorId').value;
        if (!confirm("Yakin hapus permanen?")) return;
        try {
            await supabaseClient.from('master_sponsors').delete().eq('id', id);
            closeModal();
            loadGallery();
        } catch (err) {
            alert(err.message);
        }
    });
}

function setupCorporateFlow() {
    const btnOpen = document.getElementById('btnOpenCorporateModal');
    const btnClose = document.getElementById('btnCloseCorporate');
    const btnAddRow = document.getElementById('btnAddCorporateRow');
    const btnSave = document.getElementById('btnSaveCorporate');
    const modal = document.getElementById('modalCorporate');
    const listContainer = document.getElementById('corporateBrandList');

    btnOpen.addEventListener('click', () => {
        listContainer.innerHTML = '';
        corporateRowCount = 0;
        appendCorporateRow();
        modal.classList.remove('hidden');
    });

    btnClose.addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
    });
    btnAddRow.addEventListener('click', appendCorporateRow);

    btnSave.addEventListener('click', async () => {
        const rows = document.querySelectorAll('.corp-row-item');
        let payloadArray = [];
        let uploadPromises = [];

        let hasData = false;
        rows.forEach(row => {
            if (row.querySelector('.corp-name').value.trim() !== '') hasData = true;
        });

        if (!hasData) return alert("Isi minimal 1 nama brand Corporate!");

        btnSave.innerHTML = `<span class="animate-pulse">⏳ SEDANG MENYUNTIK DATA...</span>`;
        btnSave.disabled = true;

        try {
            rows.forEach((row, index) => {
                const name = row.querySelector('.corp-name').value.trim();
                if (!name) return;

                const url = row.querySelector('.corp-url').value.trim();
                const category = row.querySelector('.corp-category').value.trim() || 'Corporate Deal';
                const fileInput = row.querySelector('.corp-file').files[0];

                let uploadTask = (async () => {
                    let finalLogo = '';
                    if (fileInput) {
                        const ext = fileInput.name.split('.').pop();
                        const fileName = `corp_${Date.now()}_${index}.${ext}`;
                        const { error } = await supabaseClient.storage.from('sponsor-ads').upload(fileName, fileInput);
                        if (!error) {
                            const { data } = supabaseClient.storage.from('sponsor-ads').getPublicUrl(fileName);
                            finalLogo = data.publicUrl;
                        }
                    }

                    payloadArray.push({
                        sponsor_name: name,
                        link_url: url,
                        sponsor_type: 'corporate',
                        kategori: category,
                        jenis_bantuan: 'Corporate Special Deal',
                        syarat: 'Exclusive Corporate Campaign',
                        target_gender: 'ALL',
                        target_umur: 'ALL',
                        logo_url: finalLogo
                    });
                })();

                uploadPromises.push(uploadTask);
            });

            await Promise.all(uploadPromises);

            const { error: dbErr } = await supabaseClient.from('master_sponsors').insert(payloadArray);
            if (dbErr) throw dbErr;

            alert(`🚀 BOOM! ${payloadArray.length} Brand berhasil disuntik sebagai entitas independen!`);
            modal.classList.add('hidden');
            document.querySelector('[data-filter="corporate"]').click();
            loadGallery();

        } catch (err) {
            alert("Gagal Injeksi: " + err.message);
        } finally {
            btnSave.innerHTML = `<span>🚀</span> SUNTIK KE DATABASE`;
            btnSave.disabled = false;
        }
    });
}

function appendCorporateRow() {
    corporateRowCount++;
    const container = document.getElementById('corporateBrandList');

    const rowHTML = `
        <div style="background-color:#1e293b;" class="corp-row-item bg-slate-800 p-4 sm:p-5 rounded-2xl border border-slate-700 relative transition-colors hover:border-blue-500/60">
            <button type="button" onclick="this.parentElement.remove()" title="Hapus Baris" class="absolute top-3 right-3 bg-slate-700 hover:bg-red-600 text-slate-200 hover:text-white w-7 h-7 rounded-lg font-bold shadow flex items-center justify-center transition cursor-pointer">&times;</button>

            <div class="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
                <div class="shrink-0 w-28 sm:w-32">
                    <label class="block text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1.5">Logo Brand</label>
                    <div class="w-full h-24 sm:h-28 bg-white rounded-xl border-2 border-dashed border-slate-400 flex flex-col items-center justify-center relative overflow-hidden cursor-pointer hover:border-blue-500" onclick="document.getElementById('corpFile${corporateRowCount}').click()">
                        <img id="corpPreview${corporateRowCount}" src="" class="w-full h-full object-contain absolute inset-0 z-10 hidden bg-white p-2">
                        <span class="text-2xl text-slate-400 z-0 font-bold">+</span>
                    </div>
                    <input type="file" id="corpFile${corporateRowCount}" class="corp-file hidden" accept="image/*" onchange="
                        if(this.files[0]){
                            const reader = new FileReader();
                            reader.onload = e => {
                                const img = document.getElementById('corpPreview${corporateRowCount}');
                                img.src = e.target.result;
                                img.classList.remove('hidden');
                            };
                            reader.readAsDataURL(this.files[0]);
                        }
                    ">
                </div>

                <div class="flex-1 w-full space-y-3.5 pr-6 sm:pr-8">
                    <div>
                        <label class="block text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">Nama Brand *</label>
                        <input type="text" class="corp-name sb-input w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white outline-none" placeholder="Cth: JD Sports / iBox">
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                            <label class="block text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1">URL Target Promo</label>
                            <input type="text" class="corp-url sb-input w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" placeholder="https://...">
                        </div>
                        <div>
                            <label class="block text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1">Kategori / Divisi</label>
                            <input type="text" class="corp-category sb-input w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" placeholder="Cth: Retail Fashion">
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', rowHTML);
}
