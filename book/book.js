import { supabaseClient } from '../src/supabase.js';

function getAthleteUniqueKey(row) {
    const f1Id = String(row.f1_id || '').trim().toUpperCase();
    if (f1Id) return `F1:${f1Id}`;
    const nama = String(row.nama_peserta || '').trim().toUpperCase();
    const klub = String(row.klub_asal || 'INDIVIDU').trim().toUpperCase();
    const ku = String(row.kelompok_umur || '').trim().toUpperCase();
    const gender = String(row.gender || '').trim().toUpperCase();
    return `GUEST:${nama}|${klub}|${ku}|${gender}`;
}


let LINTASAN_MAX = 10; 
let currentEventId = null;
let currentEventData = null;
let allFlattenedData = []; 
let orderOfEvents = []; 
let startEventNumber = 1; // 1 atau 101
let isEventPro = true;
const FREE_LANE_LIMIT = 500;

function getTotalScheduledLanes() {
    let total = 0;
    orderOfEvents.forEach(ev => {
        total += matchSwimmersForEvent(ev).length;
    });
    return total;
}

function updateLaneQuotaUI() {
    const totalLanes = getTotalScheduledLanes();
    const badgeEl = document.getElementById('badgeKuotaLintasan');
    const bannerEl = document.getElementById('bannerLimitLintasan');
    const detailEl = document.getElementById('textLimitLintasanDetail');

    if (badgeEl) {
        if (isEventPro) {
            badgeEl.innerText = `${totalLanes} Lintasan`;
            badgeEl.className = "text-emerald-300 ml-1 bg-emerald-950/80 border border-emerald-500/40 px-2 py-0.5 rounded text-[10px]";
        } else if (totalLanes > FREE_LANE_LIMIT) {
            badgeEl.innerText = `${totalLanes} / ${FREE_LANE_LIMIT} Lintasan (Limit)`;
            badgeEl.className = "text-red-200 ml-1 bg-red-900 border border-red-400 px-2 py-0.5 rounded text-[10px] animate-pulse";
        } else {
            badgeEl.innerText = `${totalLanes} / ${FREE_LANE_LIMIT} Lintasan (Free)`;
            badgeEl.className = "text-amber-300 ml-1 bg-slate-800 border border-slate-600 px-2 py-0.5 rounded text-[10px]";
        }
    }

    if (bannerEl) {
        if (!isEventPro && totalLanes > FREE_LANE_LIMIT) {
            bannerEl.classList.remove('hidden');
            if (detailEl) {
                detailEl.innerHTML = `Total lintasan terpakai saat ini <strong>${totalLanes} lintasan</strong> (melebihi batas Free <strong>${FREE_LANE_LIMIT} lintasan</strong>). Upgrade ke <strong>Event Pro</strong> untuk mengunci Start List & mencetak PDF.`;
            }
        } else {
            bannerEl.classList.add('hidden');
        }
    }
}

function saveBookDraftLocal() {
    if (!currentEventId) return;
    try {
        localStorage.setItem(`scs_book_draft_${currentEventId}`, JSON.stringify({
            startEventNumber,
            orderOfEvents
        }));
    } catch (_) {}
}

window.bukaModalPaywallBook = function() {
    const totalLanes = getTotalScheduledLanes();
    const modal = document.getElementById('modalPaywallProBook');
    const sumEl = document.getElementById('paywallBookSummary');
    if (sumEl) {
        sumEl.innerHTML = `Susunan acara Anda saat ini memiliki <strong>${totalLanes} lintasan</strong> (melebihi batas maksimal <strong>${FREE_LANE_LIMIT} lintasan</strong> pada paket Free). Susunan acara Anda sudah tersimpan otomatis di browser ini.`;
    }
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
};

window.tutupModalPaywallBook = function() {
    const modal = document.getElementById('modalPaywallProBook');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
};

window.keHalamanUpgradePro = function() {
    saveBookDraftLocal();
    window.location.href = `/event-dashboard.html?id=${currentEventId}&upgrade=1`;
};

const SESI_OPTIONS = [
    { value: 'Sesi Pagi', label: '🌅 Sesi Pagi' },
    { value: 'Sesi Siang', label: '☀️ Sesi Siang' },
    { value: 'Sesi Sore', label: '🌇 Sesi Sore' },
    { value: 'Sesi Malam', label: '🌙 Sesi Malam' }
];

const TUTORIAL_STORAGE_KEY = 'scs_book_tutorial_seen_v2';

window.bukaModalTutorial = function() {
    const modal = document.getElementById('modalTutorialBuku');
    if (!modal) return;
    const chk = document.getElementById('chkHideTutorialAuto');
    if (chk) chk.checked = localStorage.getItem(TUTORIAL_STORAGE_KEY) === 'true';
    modal.classList.remove('hidden');
    modal.classList.add('flex');
};

window.tutupModalTutorial = function() {
    const modal = document.getElementById('modalTutorialBuku');
    const chk = document.getElementById('chkHideTutorialAuto');
    if (chk && chk.checked) {
        localStorage.setItem(TUTORIAL_STORAGE_KEY, 'true');
    } else if (chk && !chk.checked) {
        localStorage.removeItem(TUTORIAL_STORAGE_KEY);
    }
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
};

document.addEventListener('DOMContentLoaded', async () => {
    // ==========================================
    // LOGIKA TOGGLE VIEW DESKTOP/MOBILE
    // ==========================================
    const btnToggleView = document.getElementById('btnToggleView');
    const viewportMeta = document.getElementById('viewportMeta');
    const iconDesktop = document.getElementById('iconDesktop');
    const iconMobile = document.getElementById('iconMobile');

    let isDesktopMode = localStorage.getItem('scs_desktop_mode') === 'true';

    function applyViewportMode() {
        if (!viewportMeta) return;
        if (isDesktopMode) {
            viewportMeta.setAttribute('content', 'width=1280');
            if (iconDesktop) iconDesktop.classList.add('hidden');
            if (iconMobile) iconMobile.classList.remove('hidden');
        } else {
            viewportMeta.setAttribute('content', 'width=1280');
            if (iconDesktop) iconDesktop.classList.remove('hidden');
            if (iconMobile) iconMobile.classList.add('hidden');
        }
    }

    applyViewportMode();

    if (btnToggleView) {
        btnToggleView.addEventListener('click', () => {
            isDesktopMode = !isDesktopMode;
            localStorage.setItem('scs_desktop_mode', isDesktopMode);
            applyViewportMode();
        });
    }

    // Listener pilihan penomoran Event (#1 vs #101)
    const selectStartNum = document.getElementById('selectStartEventNumber');
    if (selectStartNum) {
        selectStartNum.addEventListener('change', (e) => {
            startEventNumber = parseInt(e.target.value, 10) || 1;
            renderSidebarList();
            renderKertasA4();
        });
    }

    const urlParams = new URLSearchParams(window.location.search);
    currentEventId = urlParams.get('id');
    
    const lanesParam = urlParams.get('lanes');
    if (lanesParam) {
        LINTASAN_MAX = parseInt(lanesParam, 10) || 10;
    }
    document.getElementById('infoLintasan').innerText = `${LINTASAN_MAX} Lintasan`;

    if (!currentEventId) {
        alert("ID Event tidak ditemukan!");
        return;
    }

    try {
        // 1. Ambil Data Event lengkap (termasuk config_ku, config_gaya, config_estafet dari Settings Lomba)
        const { data: eventData, error: evErr } = await supabaseClient
            .from('events')
            .select('*')
            .eq('id', currentEventId)
            .single();

        if (evErr) throw evErr;
        currentEventData = eventData;
        isEventPro = true;

        if (eventData) {
            document.getElementById('coverTitle').innerText = eventData.event_name || 'EVENT TANPA NAMA';
            const initContentTitle = document.getElementById('contentTitle');
            if (initContentTitle) initContentTitle.innerText = eventData.event_name || 'EVENT TANPA NAMA';
            
            let formattedDate = 'Jadwal belum dikonfirmasi';
            const rawDate = eventData.start_date || eventData.event_date || eventData.tanggal; 
            if (rawDate) {
                try {
                    const dateObj = new Date(rawDate);
                    if (!isNaN(dateObj.getTime())) {
                        formattedDate = dateObj.toLocaleDateString('id-ID', {
                            weekday: 'long', 
                            day: 'numeric', 
                            month: 'long', 
                            year: 'numeric'
                        });
                    }
                } catch (e) {
                    console.error("Gagal memformat tanggal:", e);
                }
            }
            document.getElementById('coverDate').innerText = formattedDate;
            
            const config = eventData.config || {};
            const namaKota = eventData.kota || '';
            const namaProvinsi = eventData.provinsi || '';
            const namaKolam = config.nama_kolam || '';
            
            let teksLokasiLengkap = '';
            if (namaKolam) teksLokasiLengkap += `${namaKolam} - `;
            if (namaKota && namaProvinsi) {
                teksLokasiLengkap += `${namaKota}, ${namaProvinsi}`;
            } else if (namaKota || namaProvinsi) {
                teksLokasiLengkap += `${namaKota}${namaProvinsi}`;
            }

            document.getElementById('coverLocation').innerText = teksLokasiLengkap || 'Lokasi belum dikonfirmasi';
            await renderCoverSponsors();
        }

        // 2. Tarik data peserta Lunas & populate dropdown dari Settings Lomba JSON + peserta
        await fetchAndSyncParticipants(false);

        // Pulihkan draft susunan acara lokal jika ada
        try {
            const savedDraft = JSON.parse(localStorage.getItem(`scs_book_draft_${currentEventId}`) || 'null');
            if (savedDraft && Array.isArray(savedDraft.orderOfEvents) && savedDraft.orderOfEvents.length > 0) {
                orderOfEvents = savedDraft.orderOfEvents;
                startEventNumber = Number(savedDraft.startEventNumber) >= 101 ? 101 : 1;
                const selStart = document.getElementById('selectStartEventNumber');
                if (selStart) selStart.value = String(startEventNumber);
                renderSidebarList();
                renderKertasA4();
            }
        } catch (_) {}
        updateLaneQuotaUI();

        // 3. Tampilkan Pop-up Tutorial otomatis jika belum pernah ditandai "Jangan tampilkan otomatis"
        if (localStorage.getItem(TUTORIAL_STORAGE_KEY) !== 'true') {
            window.bukaModalTutorial();
        }

    } catch (err) {
        console.error(err);
        alert("Gagal memuat data: " + err.message);
    }
});

// ==========================================
// RENDER SPONSOR VIP DI HALAMAN COVER
// ==========================================
let eventSponsorTiers = {};
let loadedEventSponsors = [];

function getTierOrderRank(tier) {
    const map = { main: 1, platinum: 2, gold: 3, silver: 4, bronze: 5 };
    return map[String(tier || '').toLowerCase()] || 4;
}

async function renderCoverSponsors() {
    try {
        const { data: linkData } = await supabaseClient
            .from('event_sponsors')
            .select('*')
            .eq('event_id', currentEventId)
            .maybeSingle();

        const coverSponsorDiv = document.getElementById('coverSponsors');
        const mainSponsorDiv = document.getElementById('coverMainSponsor');
        const contentHeaderDiv = document.getElementById('contentMainSponsorHeader');
        const bronzeFooterDiv = document.getElementById('coverBronzeFooter');

        if (!linkData || !linkData.sponsor_ids || linkData.sponsor_ids.length === 0) {
            coverSponsorDiv.innerHTML = `<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>`;
            if (mainSponsorDiv) mainSponsorDiv.classList.add('hidden');
            if (contentHeaderDiv) contentHeaderDiv.classList.add('hidden');
            if (bronzeFooterDiv) bronzeFooterDiv.classList.add('hidden');
            return;
        }

        const { data: sponsors } = await supabaseClient
            .from('master_sponsors')
            .select('*')
            .in('id', linkData.sponsor_ids);

        if (!sponsors || sponsors.length === 0) {
            coverSponsorDiv.innerHTML = `<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>`;
            return;
        }

        eventSponsorTiers = {
            ...(currentEventData?.config?.sponsor_tiers || {}),
            ...(linkData?.sponsor_tiers || {})
        };

        const enriched = sponsors.map(sp => {
            const rawTier = String(eventSponsorTiers[String(sp.id)] || 'silver').toLowerCase();
            return { ...sp, _tier: rawTier };
        }).sort((a, b) => getTierOrderRank(a._tier) - getTierOrderRank(b._tier));

        loadedEventSponsors = enriched;

        const mainList = enriched.filter(s => s._tier === 'main');
        const specialList = enriched.filter(s => ['platinum', 'gold', 'silver'].includes(s._tier));
        const bronzeList = enriched.filter(s => s._tier === 'bronze');
        const specialLabelEl = document.getElementById('coverSpecialSponsorLabel');

        const renderLogoItem = (sp, imgCls) => `
            <div class="flex items-center justify-center">
                <img src="${sp.logo_url}"
                     alt="${sp.sponsor_name}"
                     class="${imgCls} transition-transform hover:scale-105"
                     onerror="this.onerror=null; this.outerHTML='<div class=\\'bg-white border border-slate-200 px-2.5 py-1 rounded text-[10px] font-black text-slate-600 uppercase\\'>${sp.sponsor_name}</div>';">
            </div>`;

        if (mainSponsorDiv) {
            if (mainList.length > 0) {
                mainSponsorDiv.classList.remove('hidden');
                mainSponsorDiv.innerHTML = `
                    <div class="sponsor-main-banner">
                        <span class="block text-[8px] font-black text-amber-800 uppercase tracking-widest mb-1.5">
                            👑 PRESENTED BY • MAIN SPONSOR
                        </span>
                        <div class="flex items-center justify-center gap-6 flex-wrap">
                            ${mainList.map(sp => renderLogoItem(sp, '')).join('')}
                        </div>
                    </div>
                `;
            } else {
                mainSponsorDiv.classList.add('hidden');
            }
        }

        if (contentHeaderDiv) {
            if (mainList.length > 0) {
                contentHeaderDiv.classList.remove('hidden');
                contentHeaderDiv.classList.add('flex');
                contentHeaderDiv.innerHTML = `
                    <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
                    ${mainList.map(sp => `<img src="${sp.logo_url}" alt="${sp.sponsor_name}" class="h-8 w-auto max-w-[115px] object-contain" onerror="this.style.display='none'">`).join('')}
                `;
            } else {
                contentHeaderDiv.classList.add('hidden');
            }
        }
        if (orderOfEvents.length > 0) {
            renderKertasA4();
        }

        if (specialList.length > 0) {
            if (specialLabelEl) specialLabelEl.classList.remove('hidden');
            coverSponsorDiv.innerHTML = specialList.map(sp => {
                const cls = sp._tier === 'platinum' ? 'sp-tier-platinum' : (sp._tier === 'gold' ? 'sp-tier-gold' : 'sp-tier-silver');
                return renderLogoItem(sp, cls);
            }).join('');
        } else {
            if (specialLabelEl) specialLabelEl.classList.add('hidden');
            coverSponsorDiv.innerHTML = mainList.length === 0 && bronzeList.length === 0
                ? `<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>`
                : '';
        }

        if (bronzeFooterDiv) {
            if (bronzeList.length > 0) {
                bronzeFooterDiv.classList.remove('hidden');
                bronzeFooterDiv.classList.add('flex');
                bronzeFooterDiv.innerHTML = `
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Supporting Partners</p>
                    <div class="sponsor-bronze-footer-logos flex items-center justify-center gap-4 flex-wrap">
                        ${bronzeList.map(sp => renderLogoItem(sp, '')).join('')}
                    </div>
                `;
            } else {
                bronzeFooterDiv.classList.add('hidden');
            }
        }
    } catch (err) {
        console.error("Gagal merender sponsor cover:", err);
    }
}

// ==========================================
// SINKRONISASI DATA PESERTA LUNAS & SETTINGS LOMBA JSON
// ==========================================
async function fetchAndSyncParticipants(showFeedback = false) {
    const { data: peserta, error } = await supabaseClient
        .from('event_registrations')
        .select('*')
        .eq('event_id', currentEventId)
        .eq('status_pembayaran', 'Lunas');

    if (error) throw error;

    const rows = peserta || [];
    prepareData(rows);
    const uniqueAthleteCount = new Set(rows.map(getAthleteUniqueKey)).size;

    const badgeEl = document.getElementById('badgePesertaLunas');
    if (badgeEl) {
        badgeEl.innerText = `${uniqueAthleteCount} Atlet Lunas`;
    }

    if (showFeedback) {
        renderSidebarList();
        renderKertasA4();
        alert(`✅ Data peserta berhasil diperbarui!\n\n• Total pendaftar Lunas: ${uniqueAthleteCount} atlet (${allFlattenedData.length} nomor lomba).\n• Urutan acara tetap terjaga. Klik "💾 Kunci Start List" untuk menyimpan hasil update ke database.`);
    }
}

window.updatePesertaTerdaftar = async function() {
    const btn = document.getElementById('btnUpdatePeserta');
    if (!btn) return;
    const oldHtml = btn.innerHTML;
    btn.innerHTML = `<span>⏳</span> Mengupdate Peserta...`;
    btn.disabled = true;

    try {
        await fetchAndSyncParticipants(true);
    } catch (err) {
        alert("Gagal memperbarui peserta terdaftar: " + err.message);
    } finally {
        btn.innerHTML = oldHtml;
        btn.disabled = false;
    }
};

function getMasterSettingsItems() {
    const kuList = Array.isArray(currentEventData?.config_ku) ? currentEventData.config_ku : [];
    const gayaList = Array.isArray(currentEventData?.config_gaya) ? currentEventData.config_gaya : [];
    const estafetList = Array.isArray(currentEventData?.config_estafet) ? currentEventData.config_estafet : [];

    const sortedKU = [...kuList].sort((a, b) => Number(b.tahunAkhir || 0) - Number(a.tahunAkhir || 0));
    const nomorOptions = new Set();
    const kuOptions = new Set();
    const combinations = [];

    sortedKU.forEach(ku => {
        if (ku?.nama) kuOptions.add(ku.nama);
    });

    // 1. Nomor Lomba Individu dari config_gaya Settings Lomba
    gayaList.forEach(gaya => {
        (gaya.jarak || []).forEach(jrk => {
            if (jrk.aktif === false) return;
            const namaNomor = `${gaya.nama} ${jrk.nama}`.trim();
            nomorOptions.add(namaNomor);

            const blacklist = Array.isArray(jrk.blacklist_ku) ? jrk.blacklist_ku : [];
            const eligibleKUs = sortedKU.filter(ku => !blacklist.includes(ku.nama));

            eligibleKUs.forEach(ku => {
                ['Putra', 'Putri'].forEach(gender => {
                    combinations.push({
                        nomor: namaNomor,
                        ku: ku.nama,
                        gender: gender,
                        isEstafet: false
                    });
                });
            });
        });
    });

    // 2. Nomor Lomba Estafet dari config_estafet Settings Lomba
    estafetList.forEach(estafet => {
        const items = estafet.items || estafet.list || [];
        items.forEach(item => {
            const namaEstafet = `${estafet.nama} ${item.jarak} (${item.jenis})`.trim();
            nomorOptions.add(namaEstafet);

            sortedKU.forEach(ku => {
                combinations.push({
                    nomor: namaEstafet,
                    ku: ku.nama,
                    gender: item.jenis || 'Mix',
                    isEstafet: true
                });
            });
        });
    });

    return { nomorOptions, kuOptions, combinations };
}

function prepareData(rawRegistrations) {
    allFlattenedData = [];
    const { nomorOptions, kuOptions } = getMasterSettingsItems();

    rawRegistrations.forEach(atlet => {
        if (!Array.isArray(atlet.nomor_lomba)) return;
        
        atlet.nomor_lomba.forEach(nomor => {
            let namaLomba = "";
            let waktuSeed = 'NT';

            if (typeof nomor === 'object' && nomor !== null) {
                namaLomba = nomor.gaya;
                waktuSeed = nomor.seed_time || 'NT';
            } else {
                namaLomba = nomor;
            }

            if (namaLomba) nomorOptions.add(namaLomba);
            if (atlet.kelompok_umur) kuOptions.add(atlet.kelompok_umur);
            
            allFlattenedData.push({
                id_pendaftaran: atlet.id,
                f1_id: atlet.f1_id, 
                nama: atlet.nama_peserta,
                klub: atlet.klub_asal,
                gender: atlet.gender,
                ku: atlet.kelompok_umur,
                nomor_lomba: namaLomba,
                seed_time: waktuSeed 
            });
        });
    });

    const selectNomor = document.getElementById('buildNomor');
    const selectKU = document.getElementById('buildKU');
    
    const prevNomor = selectNomor.value;
    const prevKU = selectKU.value;

    selectNomor.innerHTML = '';
    selectKU.innerHTML = '';
    
    Array.from(nomorOptions).forEach(n => {
        selectNomor.innerHTML += `<option value="${n}">${n}</option>`;
    });
    
    Array.from(kuOptions).forEach(ku => {
        selectKU.innerHTML += `<option value="${ku}">${ku}</option>`;
    });

    if (prevNomor && nomorOptions.has(prevNomor)) selectNomor.value = prevNomor;
    if (prevKU && kuOptions.has(prevKU)) selectKU.value = prevKU;
}

function matchSwimmersForEvent(ev) {
    return allFlattenedData.filter(s => {
        if (s.nomor_lomba !== ev.nomor || s.ku !== ev.ku) return false;
        if (s.gender === ev.gender) return true;
        // Dukungan pendaftaran estafet yang disimpan dengan gender 'Regu/Tim'
        if (s.gender === 'Regu/Tim' && (ev.isEstafet || ev.nomor.toLowerCase().includes('estafet'))) return true;
        return false;
    });
}

window.loadUrutanTersimpan = async function() {
    try {
        const btn = document.getElementById('btnLoadDB');
        btn.innerHTML = "<span>⏳</span> Memuat...";
        
        const { data, error } = await supabaseClient
            .from('event_heats')
            .select('sesi, event_number, nomor_lomba, kelompok_umur, gender')
            .eq('event_id', currentEventId)
            .order('event_number', { ascending: true });

        if (error) throw error;
        if (!data || data.length === 0) {
            btn.innerHTML = "<span>📥</span> Load Urutan Tersimpan";
            return alert("Belum ada jadwal yang tersimpan di database.");
        }

        if (orderOfEvents.length > 0) {
            if (!confirm("Peringatan: Me-load data tersimpan akan menimpa susunan di layar saat ini. Lanjutkan?")) {
                btn.innerHTML = "<span>📥</span> Load Urutan Tersimpan";
                return;
            }
        }

        let uniqueEvents = [];
        let seen = new Set();
        data.forEach(row => {
            if (!seen.has(row.event_number)) {
                seen.add(row.event_number);
                uniqueEvents.push(row);
            }
        });

        // Otomatis deteksi apakah penomoran sebelumnya dimulai dari #101 atau #1
        const firstNum = Number(uniqueEvents[0]?.event_number || 1);
        startEventNumber = firstNum >= 101 ? 101 : 1;
        const selectStartNum = document.getElementById('selectStartEventNumber');
        if (selectStartNum) selectStartNum.value = String(startEventNumber);

        orderOfEvents = uniqueEvents.map((row, idx) => ({
            id: Date.now() + idx + Math.random(),
            sesi: row.sesi || 'Sesi Pagi',
            nomor: row.nomor_lomba,
            ku: row.kelompok_umur,
            gender: row.gender,
            isEstafet: String(row.nomor_lomba || '').toLowerCase().includes('estafet')
        }));

        renderSidebarList();
        renderKertasA4();
        
        btn.innerHTML = "<span>📥</span> Load Urutan Tersimpan";
    } catch (err) {
        alert("Gagal memuat data tersimpan: " + err.message);
        document.getElementById('btnLoadDB').innerHTML = "<span>📥</span> Load Urutan Tersimpan";
    }
};

window.autoGenerateSemua = function() {
    const { combinations } = getMasterSettingsItems();

    if (combinations.length === 0 && allFlattenedData.length === 0) {
        return alert("Master Nomor Lomba & KU di Settings Lomba masih kosong. Silakan atur nomor lomba di menu Settings Lomba terlebih dahulu.");
    }

    if (orderOfEvents.length > 0) {
        if (!confirm("Susunan acara saat ini akan ditimpa dengan semua nomor lomba dari Settings Lomba. Lanjutkan?")) return;
    }

    orderOfEvents = [];

    if (combinations.length > 0) {
        combinations.forEach((c, idx) => {
            orderOfEvents.push({
                id: Date.now() + idx + Math.random(),
                sesi: 'Sesi Pagi',
                nomor: c.nomor,
                ku: c.ku,
                gender: c.gender,
                isEstafet: c.isEstafet
            });
        });
    } else {
        // Fallback jika settings-lomba kosong namun ada data registrasi lama
        let comboSet = new Set();
        let uniqueCombos = [];
        allFlattenedData.forEach(s => {
            let key = `${s.nomor_lomba}|${s.gender}|${s.ku}`;
            if (!comboSet.has(key)) {
                comboSet.add(key);
                uniqueCombos.push({ nomor: s.nomor_lomba, gender: s.gender, ku: s.ku });
            }
        });
        uniqueCombos.forEach((c, idx) => {
            orderOfEvents.push({
                id: Date.now() + idx + Math.random(),
                sesi: 'Sesi Pagi',
                nomor: c.nomor,
                ku: c.ku,
                gender: c.gender,
                isEstafet: false
            });
        });
    }

    renderSidebarList();
    renderKertasA4();
};

window.kosongkanSemuaAcara = function() {
    if (!confirm("Yakin ingin mereset seluruh daftar acara?")) return;
    orderOfEvents = [];
    renderSidebarList();
    renderKertasA4();
};

window.tambahkanEventLomba = function() {
    const sesi = document.getElementById('buildSesi').value;
    const nomor = document.getElementById('buildNomor').value;
    const ku = document.getElementById('buildKU').value;
    const gender = document.getElementById('buildGender').value;

    if (!nomor || !ku) {
        return alert("Pilih Nomor Lomba dan Kelompok Umur terlebih dahulu!");
    }

    const isDuplicate = orderOfEvents.some(ev => ev.nomor === nomor && ev.ku === ku && ev.gender === gender);
    if (isDuplicate) {
        return alert(`Kombinasi Lomba ini (${nomor}, ${gender}, ${ku}) sudah ditambahkan ke daftar!`);
    }

    orderOfEvents.push({
        id: Date.now() + Math.random(), 
        sesi: sesi,
        nomor: nomor,
        ku: ku,
        gender: gender,
        isEstafet: nomor.toLowerCase().includes('estafet')
    });

    renderSidebarList();
    renderKertasA4();
};

window.hapusEventLomba = function(id) {
    orderOfEvents = orderOfEvents.filter(ev => ev.id !== id);
    renderSidebarList();
    renderKertasA4();
};

window.geserUrutanAcara = function(index, delta) {
    const targetIdx = index + delta;
    if (targetIdx < 0 || targetIdx >= orderOfEvents.length) return;
    const temp = orderOfEvents[index];
    orderOfEvents[index] = orderOfEvents[targetIdx];
    orderOfEvents[targetIdx] = temp;
    renderSidebarList();
    renderKertasA4();
};

window.ubahSesiAcara = function(index, newSesi) {
    if (!orderOfEvents[index]) return;
    orderOfEvents[index].sesi = newSesi;
    renderKertasA4();
};

function renderSidebarList() {
    saveBookDraftLocal();
    updateLaneQuotaUI();
    const listContainer = document.getElementById('listOrderEvents');
    const countTotalEl = document.getElementById('countTotalEvents');
    if (countTotalEl) countTotalEl.innerText = orderOfEvents.length;

    listContainer.innerHTML = '';

    if (orderOfEvents.length === 0) {
        listContainer.innerHTML = `<li class="text-xs text-slate-400 text-center italic mt-10">Belum ada acara ditambahkan.</li>`;
        return;
    }

    orderOfEvents.forEach((ev, index) => {
        const displayEventNum = startEventNumber + index;
        const swimmerCount = matchSwimmersForEvent(ev).length;
        const countBadgeClass = swimmerCount > 0
            ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
            : 'bg-slate-100 text-slate-500 border-slate-200';

        const sesiSelectHtml = SESI_OPTIONS.map(opt =>
            `<option value="${opt.value}" ${ev.sesi === opt.value ? 'selected' : ''}>${opt.label}</option>`
        ).join('');

        listContainer.innerHTML += `
        <li class="bg-white p-2.5 border border-slate-200 hover:border-blue-300 shadow-sm rounded-xl transition-all space-y-2">
            <div class="flex items-start justify-between gap-2">
                <div class="flex items-start gap-2.5 min-w-0">
                    <div class="px-2 py-1 rounded-lg bg-slate-900 text-amber-400 flex items-center justify-center shrink-0 font-mono text-[10px] font-black">
                        #${displayEventNum}
                    </div>
                    <div class="min-w-0">
                        <p class="text-xs font-black text-slate-800 leading-snug truncate" title="${ev.nomor}">${ev.nomor}</p>
                        <div class="flex items-center gap-1.5 flex-wrap mt-0.5">
                            <span class="text-[10px] text-slate-500 font-bold">${ev.ku} • ${ev.gender}</span>
                            <span class="text-[9px] font-extrabold px-1.5 py-0.2 rounded border ${countBadgeClass}">👥 ${swimmerCount}</span>
                        </div>
                    </div>
                </div>
                <button onclick="hapusEventLomba(${ev.id})" title="Hapus Acara" class="text-slate-400 hover:text-red-600 transition-colors p-1.5 shrink-0 bg-slate-50 hover:bg-red-50 rounded-lg border border-slate-200/70 cursor-pointer">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
            </div>

            <div class="flex items-center justify-between gap-1.5 pt-1.5 border-t border-slate-100">
                <select onchange="ubahSesiAcara(${index}, this.value)" class="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-[10px] font-bold text-slate-700 outline-none focus:border-blue-400 cursor-pointer">
                    ${sesiSelectHtml}
                </select>
                <div class="flex items-center gap-1 shrink-0">
                    <button type="button" onclick="geserUrutanAcara(${index}, -1)" ${index === 0 ? 'disabled' : ''} title="Geser Naik" class="px-2 py-1 rounded bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-700 text-[10px] font-black disabled:opacity-30 cursor-pointer">
                        ▲
                    </button>
                    <button type="button" onclick="geserUrutanAcara(${index}, 1)" ${index === orderOfEvents.length - 1 ? 'disabled' : ''} title="Geser Turun" class="px-2 py-1 rounded bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-700 text-[10px] font-black disabled:opacity-30 cursor-pointer">
                        ▼
                    </button>
                </div>
            </div>
        </li>`;
    });
}

function calculateFinaHeats(totalPeserta, jumlahLintasan) {
    if (totalPeserta === 0) return [];
    let totalHeats = Math.ceil(totalPeserta / jumlahLintasan);
    let heats = Array(totalHeats).fill(jumlahLintasan);
    let shortfall = (totalHeats * jumlahLintasan) - totalPeserta;
    let limitBagi = Math.min(totalHeats, 2); 
    let i = 0;
    while (shortfall > 0) {
        heats[i % limitBagi]--; 
        shortfall--;
        i++;
    }
    return heats; 
}

function generateSpearheadPattern(lanes) {
    let pattern = [];
    let start = Math.floor((lanes + 1) / 2); 
    let toggle = true;
    let l = start;
    let r = start + 1;
    
    pattern.push(start);
    for (let i = 1; i < lanes; i++) {
        if (toggle && r <= lanes) {
            pattern.push(r);
            r++;
        } else if (!toggle && l - 1 >= 1) {
            l--;
            pattern.push(l);
        } else {
            if (r <= lanes) { pattern.push(r); r++; }
            else { l--; pattern.push(l); }
        }
        toggle = !toggle;
    }
    return pattern;
}

function buildContentPageHeaderHtml(eventTitle, mainSponsors, pageNum, totalPages) {
    const mainBadgeHtml = mainSponsors.length > 0
        ? `<div class="flex items-center gap-2 border-r border-slate-300 pr-3">
            <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
            ${mainSponsors.map(sp => `<img src="${sp.logo_url}" alt="${sp.sponsor_name}" class="h-8 w-auto max-w-[115px] object-contain" onerror="this.style.display='none'">`).join('')}
           </div>`
        : '';

    return `
        <div class="flex justify-between items-center gap-4 border-b-2 border-black pb-2.5 mb-4 px-1">
            <div class="text-left flex-1 min-w-0">
                <h1 class="text-base font-black uppercase text-black tracking-tight truncate">${eventTitle}</h1>
                <p class="text-[9px] font-bold text-slate-500 mt-0.5 uppercase">Buku Acara Resmi (Official Start List)</p>
            </div>
            <div class="flex items-center gap-3 shrink-0">
                ${mainBadgeHtml}
                <div class="text-right pr-1">
                    <p class="text-xs font-black text-slate-900 tracking-wide">Halaman ${pageNum} dari ${totalPages}</p>
                    <p class="text-[9px] font-mono font-bold text-slate-500">f1swimming.com • SCS</p>
                </div>
            </div>
        </div>
    `;
}

function renderKertasA4() {
    const container = document.getElementById('heatContainer');
    const coverPageNumEl = document.getElementById('coverPageNumber');
    const eventTitle = currentEventData?.event_name || 'EVENT TANPA NAMA';
    const mainSponsors = loadedEventSponsors.filter(s => s._tier === 'main');

    if (orderOfEvents.length === 0) {
        if (coverPageNumEl) coverPageNumEl.innerText = 'Halaman 1 dari 2';
        container.innerHTML = `
            <div class="a4-page content-page">
                ${buildContentPageHeaderHtml(eventTitle, mainSponsors, 2, 2)}
                <div class="text-center p-10 text-slate-400 font-bold border-2 border-dashed border-slate-300 rounded-xl print-hidden">
                    👈 Gunakan Panel Builder di sebelah kiri untuk menyusun Buku Acara.
                </div>
            </div>`;
        return;
    }

    let spearheadPattern = generateSpearheadPattern(LINTASAN_MAX);
    const MAX_MM_PER_PAGE = 248;
    const pages = [[]];
    let currentPageChunks = pages[0];
    let estUsedMm = 18;

    const pushChunk = (htmlChunk, mmNeeded) => {
        if (currentPageChunks.length > 0 && estUsedMm + mmNeeded > MAX_MM_PER_PAGE) {
            currentPageChunks = [];
            pages.push(currentPageChunks);
            estUsedMm = 18;
        }
        currentPageChunks.push(htmlChunk);
        estUsedMm += mmNeeded;
    };

    let groupedBySesi = {};
    orderOfEvents.forEach((ev, index) => {
        if (!groupedBySesi[ev.sesi]) groupedBySesi[ev.sesi] = [];
        groupedBySesi[ev.sesi].push({ ...ev, eventNumber: startEventNumber + index });
    });

    const topTierSesiSponsors = loadedEventSponsors.filter(s => s._tier === 'main' || s._tier === 'platinum');
    const hasSesiSponsor = topTierSesiSponsors.length > 0;
    const sesiSponsorStrip = hasSesiSponsor
        ? `<div class="bg-amber-50/80 border border-amber-200 px-3 py-1.5 mb-3 rounded-b-md flex items-center justify-between gap-2">
            <span class="text-[8px] font-black text-amber-900 uppercase tracking-widest">👑 Session Presented By:</span>
            <div class="flex items-center gap-3 flex-wrap">
                ${topTierSesiSponsors.map(sp => `<img src="${sp.logo_url}" alt="${sp.sponsor_name}" class="${sp._tier === 'main' ? 'h-7' : 'h-4'} w-auto object-contain" onerror="this.style.display='none'">`).join('')}
            </div>
           </div>`
        : '';

    Object.keys(groupedBySesi).forEach(namaSesi => {
        const sesiBannerHtml = `
            <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-sm ${hasSesiSponsor ? 'mb-0 rounded-t-md' : 'mb-3 rounded-md'} print:rounded-none">
                --- ${namaSesi} ---
            </div>${sesiSponsorStrip}`;
        const sesiMm = hasSesiSponsor ? 23 : 12;
        const firstEv = groupedBySesi[namaSesi][0];
        const firstEvSwimmers = firstEv ? matchSwimmersForEvent(firstEv) : [];
        const firstBlockMm = firstEvSwimmers.length === 0 ? 14 : (17 + Math.max(LINTASAN_MAX, 3) * 7.2);

        if (currentPageChunks.length > 0 && estUsedMm + sesiMm + firstBlockMm > MAX_MM_PER_PAGE) {
            currentPageChunks = [];
            pages.push(currentPageChunks);
            estUsedMm = 18;
        }
        currentPageChunks.push(sesiBannerHtml);
        estUsedMm += sesiMm;

        groupedBySesi[namaSesi].forEach(ev => {
            let swimmers = matchSwimmersForEvent(ev);

            swimmers.sort((a, b) => {
                if (a.seed_time === 'NT' && b.seed_time === 'NT') return a.nama.localeCompare(b.nama);
                if (a.seed_time === 'NT') return -1; 
                if (b.seed_time === 'NT') return 1;
                return b.seed_time.localeCompare(a.seed_time); 
            });

            if (swimmers.length === 0) {
                pushChunk(`
                <div class="avoid-break mb-3 p-3 rounded-lg border border-dashed border-amber-300 bg-amber-50/60 flex justify-between items-center">
                    <span class="text-xs font-extrabold text-slate-800 uppercase">Event #${ev.eventNumber}: ${ev.nomor} - ${ev.gender} - ${ev.ku}</span>
                    <span class="text-[11px] text-amber-700 font-bold italic">Belum ada peserta Lunas</span>
                </div>`, 14);
                return;
            }

            let heatDistribution = calculateFinaHeats(swimmers.length, LINTASAN_MAX);
            let swimmerIndex = 0;

            heatDistribution.forEach((jumlahOrangDalamHeat, heatIdx) => {
                let heatNumber = heatIdx + 1;
                let totalHeats = heatDistribution.length;
                let tbodyHtml = '';

                let heatSwimmers = swimmers.slice(swimmerIndex, swimmerIndex + jumlahOrangDalamHeat);
                swimmerIndex += jumlahOrangDalamHeat;

                heatSwimmers.sort((a, b) => {
                    if (a.seed_time === 'NT' && b.seed_time === 'NT') return a.nama.localeCompare(b.nama);
                    if (a.seed_time === 'NT') return 1; 
                    if (b.seed_time === 'NT') return -1;
                    return a.seed_time.localeCompare(b.seed_time); 
                });

                let assignedLanes = {};
                for (let k = 0; k < jumlahOrangDalamHeat; k++) {
                    let targetLane = spearheadPattern[k];
                    assignedLanes[targetLane] = heatSwimmers[k];
                }

                for (let lintasan = 1; lintasan <= LINTASAN_MAX; lintasan++) {
                    if (assignedLanes[lintasan]) {
                        const swimmer = assignedLanes[lintasan];
                        tbodyHtml += `
                        <tr class="border-b border-slate-200 text-xs text-slate-800">
                            <td class="py-1.5 px-2 text-center font-bold">${lintasan}</td>
                            <td class="py-1.5 px-2 font-bold truncate max-w-0" title="${swimmer.nama.toUpperCase()}">${swimmer.nama.toUpperCase()}</td>
                            <td class="py-1.5 px-2 font-medium text-slate-600 truncate max-w-0 uppercase" title="${swimmer.klub}">${swimmer.klub}</td>
                            <td class="py-1.5 px-2 text-center font-mono text-slate-500">${swimmer.seed_time}</td>
                        </tr>`;
                    } else {
                        tbodyHtml += `
                        <tr class="border-b border-slate-200 text-xs text-slate-300">
                            <td class="py-1.5 px-2 text-center">${lintasan}</td>
                            <td class="py-1.5 px-2 italic truncate max-w-0">--- Kosong ---</td>
                            <td class="py-1.5 px-2 truncate max-w-0"></td>
                            <td class="py-1.5 px-2"></td>
                        </tr>`;
                    }
                }

                const laneCount = Math.max(LINTASAN_MAX, 3);
                const blockMm = 17 + (laneCount * 7.2);
                const heatBlockHtml = `
                <div class="avoid-break mb-4">
                    <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                        <h3 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${ev.eventNumber}: ${ev.nomor} - ${ev.gender} - ${ev.ku}</h3>
                        <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${heatNumber} of ${totalHeats}</span>
                    </div>
                    <table class="w-full text-left border-collapse table-fixed">
                        <thead>
                            <tr class="text-[9px] text-slate-400 uppercase tracking-widest border-b border-slate-200 bg-slate-50/50 print:bg-transparent">
                                <th class="py-1.5 px-2 w-10 text-center font-bold">LINT</th>
                                <th class="py-1.5 px-2 w-1/2 font-bold">NAMA ATLET</th>
                                <th class="py-1.5 px-2 w-1/3 font-bold">KLUB / SEKOLAH</th>
                                <th class="py-1.5 px-2 text-center font-bold">SEED TIME</th>
                            </tr>
                        </thead>
                        <tbody>${tbodyHtml}</tbody>
                    </table>
                </div>`;

                pushChunk(heatBlockHtml, blockMm);
            });
        });
    });

    const closingFooter = buildBookClosingFooterChunk(loadedEventSponsors, false);
    if (closingFooter) {
        pushChunk(closingFooter.html, closingFooter.mm);
    }

    const totalPages = 1 + pages.length;
    if (coverPageNumEl) {
        coverPageNumEl.innerText = `Halaman 1 dari ${totalPages}`;
    }

    container.innerHTML = pages.map((chunks, idx) => {
        const pageNum = idx + 2;
        return `
            <div class="a4-page content-page">
                ${buildContentPageHeaderHtml(eventTitle, mainSponsors, pageNum, totalPages)}
                <div>${chunks.join('')}</div>
            </div>
        `;
    }).join('');
}

window.simpanKeDatabase = async function() {
    if (orderOfEvents.length === 0) {
        return alert("Belum ada acara yang ditambahkan ke Buku Acara!");
    }
    // Paywall 500 lintasan dinonaktifkan

    const btnSimpan = document.getElementById('btnSimpanBuku');
    btnSimpan.innerText = "Menyimpan... ⏳";
    btnSimpan.disabled = true;

    try {
        const { error: delErr } = await supabaseClient
            .from('event_heats')
            .delete()
            .eq('event_id', currentEventId);
        if (delErr) {
            console.warn('[Book] Delete warning (fallback ke upsert):', delErr.message);
        }

        let dataToInsert = [];
        let spearheadPattern = generateSpearheadPattern(LINTASAN_MAX);

        orderOfEvents.forEach((ev, index) => {
            let eventNumber = startEventNumber + index;
            let swimmers = matchSwimmersForEvent(ev);

            swimmers.sort((a, b) => {
                if (a.seed_time === 'NT' && b.seed_time === 'NT') return a.nama.localeCompare(b.nama);
                if (a.seed_time === 'NT') return -1;
                if (b.seed_time === 'NT') return 1;
                return b.seed_time.localeCompare(a.seed_time); 
            });

            // Jika belum ada peserta lunas, tetap simpan slot susunan acara agar urutan & nomor event tersimpan di DB
            if (swimmers.length === 0) {
                let emptyLanes = [];
                for (let lintasan = 1; lintasan <= LINTASAN_MAX; lintasan++) {
                    emptyLanes.push({ lane: lintasan, nama: null });
                }
                dataToInsert.push({
                    event_id: currentEventId,
                    sesi: ev.sesi,
                    event_number: eventNumber,
                    nomor_lomba: ev.nomor,
                    kelompok_umur: ev.ku,
                    gender: ev.gender,
                    heat_number: 1,
                    total_heats: 1,
                    lanes_data: emptyLanes
                });
                return;
            }

            let heatDistribution = calculateFinaHeats(swimmers.length, LINTASAN_MAX);
            let swimmerIndex = 0;

            heatDistribution.forEach((jumlahOrang, heatIdx) => {
                let heatNumber = heatIdx + 1;
                let lanesDataArray = [];

                let heatSwimmers = swimmers.slice(swimmerIndex, swimmerIndex + jumlahOrang);
                swimmerIndex += jumlahOrang;

                heatSwimmers.sort((a, b) => {
                    if (a.seed_time === 'NT' && b.seed_time === 'NT') return a.nama.localeCompare(b.nama);
                    if (a.seed_time === 'NT') return 1;
                    if (b.seed_time === 'NT') return -1;
                    return a.seed_time.localeCompare(b.seed_time); 
                });

                let assignedLanes = {};
                for (let k = 0; k < jumlahOrang; k++) {
                    let targetLane = spearheadPattern[k];
                    assignedLanes[targetLane] = heatSwimmers[k];
                }

                for (let lintasan = 1; lintasan <= LINTASAN_MAX; lintasan++) {
                    if (assignedLanes[lintasan]) {
                        const atlet = assignedLanes[lintasan];
                        lanesDataArray.push({
                            lane: lintasan,
                            f1_id: atlet.f1_id,
                            id_pendaftaran: atlet.id_pendaftaran,
                            nama: atlet.nama,
                            klub: atlet.klub,
                            seed_time: atlet.seed_time
                        });
                    } else {
                        lanesDataArray.push({
                            lane: lintasan,
                            nama: null
                        });
                    }
                }

                dataToInsert.push({
                    event_id: currentEventId,
                    sesi: ev.sesi,
                    event_number: eventNumber,
                    nomor_lomba: ev.nomor,
                    kelompok_umur: ev.ku,
                    gender: ev.gender,
                    heat_number: heatNumber,
                    total_heats: heatDistribution.length,
                    lanes_data: lanesDataArray
                });
            });
        });

        // Deduplikasi berdasarkan (event_id, event_number, heat_number) agar tidak menabrak unique_event_heat_per_event
        const uniqueMap = new Map();
        dataToInsert.forEach(row => {
            uniqueMap.set(`${row.event_id}_${row.event_number}_${row.heat_number}`, row);
        });
        const cleanPayload = Array.from(uniqueMap.values());

        const { error: insertErr } = await supabaseClient
            .from('event_heats')
            .upsert(cleanPayload, { onConflict: 'event_id,event_number,heat_number' });
        if (insertErr) throw insertErr;

        alert("✅ Susunan Acara & Start List berhasil dikunci ke Database! Lanjutkan ke Seri/Heat Builder jika ada perubahan lintasan lapangan.");

    } catch (err) {
        console.error("Gagal simpan:", err);
        alert("Gagal menyimpan ke database: " + err.message);
    } finally {
        btnSimpan.innerText = "💾 Kunci Start List";
        btnSimpan.disabled = false;
    }
};

window.bukaHalamanCetak = function() {
    // Paywall 500 lintasan dinonaktifkan
    if (confirm("Pastikan Anda sudah mengklik '💾 Kunci Start List' agar data terbaru masuk ke database.\n\nLanjutkan ke halaman Cetak PDF?")) {
        window.location.href = `/book/print-startlist.html?id=${currentEventId}`;
    }
};

function escapeFooterAttr(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function buildBookClosingFooterChunk(sponsors, useOfflineSrc) {
    if (!Array.isArray(sponsors) || sponsors.length === 0) return null;
    const rankMap = { main: 1, platinum: 2, gold: 3, silver: 4, bronze: 5 };
    const sizeMap = {
        main: 'max-height:36px;max-width:140px;',
        platinum: 'max-height:28px;max-width:108px;',
        gold: 'max-height:23px;max-width:92px;',
        silver: 'max-height:19px;max-width:80px;',
        bronze: 'max-height:17px;max-width:72px;'
    };
    const sorted = [...sponsors].sort(
        (a, b) => (rankMap[a._tier] || 4) - (rankMap[b._tier] || 4)
    );
    const mains = sorted.filter((s) => s._tier === 'main');
    const others = sorted.filter((s) => s._tier !== 'main');

    const renderImg = (sp, tierKey) => {
        const src = escapeFooterAttr(useOfflineSrc ? (sp.offline_data_url || sp.logo_url) : sp.logo_url);
        const name = escapeFooterAttr(sp.sponsor_name || 'Sponsor');
        const sizeStyle = sizeMap[tierKey] || sizeMap.silver;
        return '<img src="' + src + '" alt="' + name + '" style="' + sizeStyle + 'width:auto;height:auto;object-fit:contain;" onerror="this.style.display=\'none\'">';
    };

    const heading = mains.length > 0 || others.some((s) => s._tier !== 'bronze')
        ? 'Official Event Sponsors &amp; Partners'
        : 'Supporting Partners';

    const mainRowHtml = mains.length > 0
        ? '<div class="flex items-center justify-center gap-4 flex-wrap' + (others.length > 0 ? ' pb-2 border-b border-slate-200 w-full' : '') + '">' +
          mains.map((sp) => renderImg(sp, 'main')).join('') +
          '</div>'
        : '';

    const otherRowHtml = others.length > 0
        ? '<div class="flex items-center justify-center gap-3 flex-wrap">' +
          others.map((sp) => renderImg(sp, sp._tier)).join('') +
          '</div>'
        : '';

    const html = '<div class="avoid-break mt-6 pt-3 border-t-2 border-slate-300 flex flex-col items-center gap-2">' +
        '<span class="text-[8px] font-black text-slate-500 uppercase tracking-widest">' + heading + '</span>' +
        mainRowHtml +
        otherRowHtml +
        '</div>';

    const mainRows = mains.length > 0 ? Math.ceil(mains.length / 3) : 0;
    const otherRows = others.length > 0 ? Math.ceil(others.length / 5) : 0;
    const mm = 14 + (mainRows * 14) + (otherRows * 11) + (mains.length > 0 && others.length > 0 ? 4 : 0);

    return { html, mm };
}
