import { supabaseClient } from './supabase.js';

let allAthletes = [];
let filteredAthletes = []; 
let currentPage = 1;
const itemsPerPage = 10;
let currentClubId = null; 
let currentClubData = null;
let currentAuthSession = null;
let isGodModeImpersonation = false;
const SUPER_ADMIN_EMAILS = [
    'radityaraja@gmail.com',
    'fajar@f1swimming.com',
    'jagorenangakademi@gmail.com',
    'indra@f1swimming.com',
    'donybaktiar.me@gmail.com'
];

// ==============================================================
// 🖼️ AUTO-COMPRESS GAMBAR KE TARGET 150 KB - 200 KB (BY JS)
// ==============================================================
async function compressImageToTargetKB(file, minKB = 150, maxKB = 200, maxDimension = 1400) {
    if (!file || !file.type || !file.type.startsWith('image/')) return file;
    const maxBytes = maxKB * 1024;
    const minBytes = minKB * 1024;

    if (file.size <= maxBytes) return file;

    return new Promise((resolve, reject) => {
        const objectUrl = URL.createObjectURL(file);
        const img = new Image();
        img.onload = async () => {
            URL.revokeObjectURL(objectUrl);
            try {
                let width = img.width;
                let height = img.height;

                if (width > maxDimension || height > maxDimension) {
                    const ratio = Math.min(maxDimension / width, maxDimension / height);
                    width = Math.round(width * ratio);
                    height = Math.round(height * ratio);
                }

                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');

                const renderBlob = (w, h, q) => new Promise(res => {
                    canvas.width = w;
                    canvas.height = h;
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(0, 0, w, h);
                    ctx.drawImage(img, 0, 0, w, h);
                    canvas.toBlob(b => res(b), 'image/jpeg', q);
                });

                let bestBlob = null;
                let scaleAttempts = 0;

                while (scaleAttempts < 4) {
                    let low = 0.35;
                    let high = 0.94;
                    let candidateBlob = null;

                    for (let i = 0; i < 6; i++) {
                        const mid = (low + high) / 2;
                        const blob = await renderBlob(width, height, mid);
                        if (!blob) break;

                        if (blob.size <= maxBytes) {
                            candidateBlob = blob;
                            if (blob.size >= minBytes) break;
                            low = mid;
                        } else {
                            high = mid;
                        }
                    }

                    if (candidateBlob) {
                        bestBlob = candidateBlob;
                        break;
                    }

                    bestBlob = await renderBlob(width, height, 0.35);
                    if (bestBlob && bestBlob.size <= maxBytes) break;

                    width = Math.round(width * 0.75);
                    height = Math.round(height * 0.75);
                    scaleAttempts++;
                }

                if (!bestBlob) {
                    resolve(file);
                    return;
                }

                const baseName = file.name.replace(/\.[^/.]+$/, '');
                const compressedFile = new File([bestBlob], `${baseName}.jpg`, {
                    type: 'image/jpeg',
                    lastModified: Date.now()
                });
                resolve(compressedFile);
            } catch (err) {
                reject(err);
            }
        };
        img.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            reject(new Error('Gagal membaca file gambar untuk dikompresi.'));
        };
        img.src = objectUrl;
    });
}

document.addEventListener('DOMContentLoaded', async () => {
    
    // ==========================================
    // LOGIKA TOGGLE VIEW DESKTOP/MOBILE
    // ==========================================
    const btnToggleView = document.getElementById('btnToggleView');
    const btnToggleViewMobile = document.getElementById('btnToggleViewMobile');
    const viewportMeta = document.getElementById('viewportMeta');
    
    const iconDesktop = document.getElementById('iconDesktop');
    const iconMobile = document.getElementById('iconMobile');
    const iconDesktopMobile = document.getElementById('iconDesktopMobile');
    const iconMobileMobile = document.getElementById('iconMobileMobile');

    let isDesktopMode = localStorage.getItem('scs_desktop_mode') === 'true';

    function applyViewportMode() {
        if (isDesktopMode) {
            viewportMeta.setAttribute('content', 'width=1280');
            if(iconDesktop) iconDesktop.classList.add('hidden');
            if(iconMobile) iconMobile.classList.remove('hidden');
            if(iconDesktopMobile) iconDesktopMobile.classList.add('hidden');
            if(iconMobileMobile) iconMobileMobile.classList.remove('hidden');
        } else {
            viewportMeta.setAttribute('content', 'width=device-width, initial-scale=1.0');
            if(iconDesktop) iconDesktop.classList.remove('hidden');
            if(iconMobile) iconMobile.classList.add('hidden');
            if(iconDesktopMobile) iconDesktopMobile.classList.remove('hidden');
            if(iconMobileMobile) iconMobileMobile.classList.add('hidden');
        }
    }

    applyViewportMode();

    function toggleViewMode() {
        isDesktopMode = !isDesktopMode;
        localStorage.setItem('scs_desktop_mode', isDesktopMode);
        applyViewportMode();
    }

    if (btnToggleView) btnToggleView.addEventListener('click', toggleViewMode);
    if (btnToggleViewMobile) btnToggleViewMobile.addEventListener('click', toggleViewMode);


    const logoutAction = async () => {
        await supabaseClient.auth.signOut();
        window.location.href = '/'; 
    };
    
    const logoutBtn = document.getElementById('logoutBtn');
    const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', logoutAction);
    if (mobileLogoutBtn) mobileLogoutBtn.addEventListener('click', logoutAction);

    const btnPrev = document.getElementById('btnPrevPage');
    const btnNext = document.getElementById('btnNextPage');
    
    if(btnPrev) {
        btnPrev.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderAthleteTable();
            }
        });
    }
    
    if(btnNext) {
        btnNext.addEventListener('click', () => {
            const totalPages = Math.ceil(filteredAthletes.length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                renderAthleteTable();
            }
        });
    }

    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenuPanel = document.getElementById('mobileMenuPanel');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const closeMobileMenu = document.getElementById('closeMobileMenu');

    function toggleMobileMenu() {
        if (!mobileMenuPanel) return;
        const isClosed = mobileMenuPanel.classList.contains('translate-x-full');
        if (isClosed) {
            mobileMenuPanel.classList.remove('translate-x-full');
            mobileMenuOverlay.classList.remove('hidden');
        } else {
            mobileMenuPanel.classList.add('translate-x-full');
            mobileMenuOverlay.classList.add('hidden');
        }
    }
    
    if (mobileMenuToggle) mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    if (closeMobileMenu) closeMobileMenu.addEventListener('click', toggleMobileMenu);
    if (mobileMenuOverlay) mobileMenuOverlay.addEventListener('click', toggleMobileMenu);

    const searchInput = document.getElementById('searchKlubAtlet');
    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            filteredAthletes = allAthletes.filter(atlet => 
                atlet.full_name.toLowerCase().includes(query) || 
                atlet.f1_id.toLowerCase().includes(query)
            );
            currentPage = 1;
            renderAthleteTable();
        });
    }

    const upgradeAction = () => {
        if (!currentClubData) return;
        const subject = encodeURIComponent(`Pengajuan Upgrade SCS PRO - ${currentClubData.club_name}`);
        const body = encodeURIComponent(`Halo Tim F1 Swimming,

Kami ingin mengajukan upgrade akun klub kami ke tier SCS PRO.
Berikut detail klub kami:
- Nama Klub: ${currentClubData.club_name || '-'}
- Head Coach: ${currentClubData.coach_name || '-'}
- No WhatsApp: ${currentClubData.contact_wa || '-'}
- Kota/Provinsi: ${currentClubData.kota_asal || '-'} / ${currentClubData.provinsi || '-'}

Mohon informasi lebih lanjut mengenai biaya dan proses aktivasinya.
Terima kasih.`);
        window.location.href = `mailto:support@f1swimming.com?subject=${subject}&body=${body}`;
    };

    const btnUpgradeTier = document.getElementById('btnUpgradeTier');
    const mobileBtnUpgradeTier = document.getElementById('mobileBtnUpgradeTier');
    if (btnUpgradeTier) btnUpgradeTier.addEventListener('click', upgradeAction);
    if (mobileBtnUpgradeTier) mobileBtnUpgradeTier.addEventListener('click', upgradeAction);

    const closeModalManualTimeBtn = document.getElementById('closeModalManualTimeBtn');
    if (closeModalManualTimeBtn) {
        closeModalManualTimeBtn.addEventListener('click', () => {
            const modal = document.getElementById('modalManualTime');
            modal.firstElementChild.classList.add('scale-95');
            setTimeout(() => modal.classList.add('hidden'), 200);
        });
    }

    const btnSaveManualTime = document.getElementById('btnSaveManualTime');
    if (btnSaveManualTime) {
        btnSaveManualTime.addEventListener('click', async () => {
            const f1Id = document.getElementById('mtF1Id').value;
            const eventName = document.getElementById('mtEventName').value.trim();
            const eventDate = document.getElementById('mtEventDate').value;
            const prov = document.getElementById('mtProvinsi').value;
            const kota = document.getElementById('mtKota').value;
            const gaya = document.getElementById('mtGaya').value;
            const jarak = document.getElementById('mtJarak').value;
            const waktu = document.getElementById('mtWaktu').value.trim();
            const statusMsg = document.getElementById('mtStatusMsg');
            
            const medaliVal = document.getElementById('mtMedali').value; 

            if (!eventName || !eventDate || !prov || !kota || !gaya || !jarak || !waktu) {
                statusMsg.innerText = "Semua kolom wajib diisi!";
                statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block mt-2";
                return;
            }

            let timeSeconds = 0;
            if (waktu.includes(':')) {
                const parts = waktu.split(':');
                timeSeconds = (parseInt(parts[0]) || 0) * 60 + parseFloat(parts[1] || 0);
            } else {
                timeSeconds = parseFloat(waktu);
            }

            if (isNaN(timeSeconds) || timeSeconds <= 0) {
                statusMsg.innerText = "Format waktu tidak valid! Gunakan format MM:SS.ms (contoh: 01:23.45)";
                statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block mt-2";
                return;
            }

            btnSaveManualTime.innerText = "Menyimpan Data...";
            btnSaveManualTime.disabled = true;
            btnSaveManualTime.classList.add('opacity-70');

            try {
                const nomorLomba = `${jarak} Gaya ${gaya}`;
                
                const { error: manualError } = await supabaseClient
                    .from('manual_results')
                    .insert([{
                        f1_id: f1Id,
                        event_name: eventName,
                        event_date: eventDate,
                        nomor_lomba: nomorLomba,
                        waktu_string: waktu,
                        time_seconds: timeSeconds,
                        medali: medaliVal ? medaliVal : null
                    }]);

                if (manualError) throw manualError;

                statusMsg.innerHTML = "✅ <strong>Berhasil!</strong><br><span class='text-xs font-normal'>Catatan waktu manual berhasil disuntikkan ke F1 ID atlet.</span>";
                statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-green-100 text-green-700 block mt-2";

                setTimeout(() => {
                    document.getElementById('closeModalManualTimeBtn').click();
                    btnSaveManualTime.innerText = "Simpan Catatan Waktu";
                    btnSaveManualTime.disabled = false;
                    btnSaveManualTime.classList.remove('opacity-70');
                    statusMsg.classList.add('hidden');
                }, 2000);

            } catch (err) {
                statusMsg.innerText = "Gagal menyimpan: " + err.message;
                statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block mt-2";
                btnSaveManualTime.innerText = "Simpan Catatan Waktu";
                btnSaveManualTime.disabled = false;
                btnSaveManualTime.classList.remove('opacity-70');
            }
        });
    }

    const btnOpenInboxDesktop = document.getElementById('btnOpenInboxDesktop');
    const btnOpenInboxMobile = document.getElementById('btnOpenInboxMobile');
    const modalInbox = document.getElementById('modalInbox');
    const closeModalInboxBtn = document.getElementById('closeModalInboxBtn');
    
    const openInboxHandler = () => {
        if(modalInbox) {
            modalInbox.classList.remove('hidden');
            setTimeout(() => modalInbox.firstElementChild.classList.remove('scale-95'), 10);
            fetchInbox(); 
            
            const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
            if(mobileMenuOverlay && !mobileMenuOverlay.classList.contains('hidden')) {
                document.getElementById('mobileMenuToggle').click(); 
            }
        }
    };

    if(btnOpenInboxDesktop) btnOpenInboxDesktop.addEventListener('click', openInboxHandler);
    if(btnOpenInboxMobile) btnOpenInboxMobile.addEventListener('click', openInboxHandler);
    
    if(closeModalInboxBtn) {
        closeModalInboxBtn.addEventListener('click', () => {
            modalInbox.firstElementChild.classList.add('scale-95');
            setTimeout(() => modalInbox.classList.add('hidden'), 200);
        });
    }

    let clickCount = 0;
    let clickTimer;

    const secretBtn = document.getElementById('secretAdminTrigger');
    
    if(secretBtn) {
        secretBtn.addEventListener('click', () => {
            clickCount++;
            clearTimeout(clickTimer);
            
            if (clickCount === 1) {
                secretBtn.style.color = "#3b82f6"; 
                secretBtn.style.transform = "scale(1.05)";
            } 
            else if (clickCount === 2) {
                secretBtn.style.color = "#f59e0b"; 
                secretBtn.style.transform = "scale(1.1)";
            } 
            else if (clickCount === 3) {
                secretBtn.style.color = "#ef4444"; 
                secretBtn.style.textShadow = "0 0 15px rgba(239,68,68,0.8)";
                secretBtn.style.transform = "scale(1.2)";
                
                sessionStorage.setItem('aztec_key', 'buka_sesame');

                setTimeout(() => {
                    window.location.href = '/admin.html';
                }, 500);
                
                clickCount = 0;
                return;
            }

            clickTimer = setTimeout(() => {
                clickCount = 0;
                secretBtn.style.color = ""; 
                secretBtn.style.transform = "scale(1)";
                secretBtn.style.textShadow = "none";
            }, 2000);
        });
    }

    supabaseClient.auth.onAuthStateChange((_event, session) => {
        if (session) currentAuthSession = session;
    });

    try {
        const { data: { session: initSess } } = await supabaseClient.auth.getSession();
        if (initSess) currentAuthSession = initSess;
    } catch (_) {}
    fetchDashboardData();
});

// ==============================================================
// 🚀 SISTEM KOTAK MASUK (INBOX) KLUB & PELATIH
// ==============================================================
async function fetchInbox() {
    if (!currentClubId) return;
    const { data, error } = await supabaseClient
        .from('club_inbox')
        .select('*')
        .eq('club_id', currentClubId)
        .order('created_at', { ascending: false });
        
    if (!error && data) {
        const unread = data.filter(d => !d.is_read && !d.is_actioned).length;
        const badgeD = document.getElementById('inboxBadgeDesktop');
        const badgeM = document.getElementById('inboxBadgeMobile');
        
        if (unread > 0) {
            const displayCount = unread > 99 ? '99+' : unread;
            if (badgeD) { badgeD.innerText = displayCount; badgeD.classList.remove('hidden'); }
            if (badgeM) { badgeM.innerText = displayCount; badgeM.classList.remove('hidden'); }
        } else {
            if (badgeD) badgeD.classList.add('hidden');
            if (badgeM) badgeM.classList.add('hidden');
        }
        renderInbox(data);
    }
}

function renderInbox(data) {
    const container = document.getElementById('inboxList');
    if (!container) return;
    if (!data || data.length === 0) {
        container.innerHTML = `<div class="p-8 text-center text-gray-400 text-sm font-bold">Tidak ada pesan masuk.</div>`;
        return;
    }
    
    let html = '';
    data.forEach(item => {
        const dateStr = new Date(item.created_at).toLocaleDateString('id-ID');
        let actionHtml = '';
        
        if (item.message_type === 'KLAIM_ATLET' && !item.is_actioned) {
            actionHtml = `
                <div class="flex gap-2 mt-3" id="actionInbox_${item.id}">
                    <button onclick="window.approveAtlet('${item.id}', '${item.related_f1_id}')" class="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-700 transition">Terima & Tautkan</button>
                    <button onclick="window.rejectAtlet('${item.id}')" class="bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-red-100 transition">Tolak</button>
                </div>
            `;
        } else if (item.is_actioned) {
            actionHtml = `<p class="mt-2 text-[10px] font-bold text-gray-400 uppercase">✅ Sudah diproses</p>`;
        }
        
        html += `
            <div class="p-4 border-b border-gray-100 bg-white hover:bg-slate-50 transition-colors ${!item.is_read && !item.is_actioned ? 'border-l-4 border-l-blue-500' : ''}">
                <div class="flex justify-between items-start mb-1">
                    <span class="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider">${item.message_type.replace('_', ' ')}</span>
                    <span class="text-[10px] text-gray-400 font-bold">${dateStr}</span>
                </div>
                <p class="text-sm text-gray-700 font-medium leading-relaxed">${item.content}</p>
                ${actionHtml}
            </div>
        `;
    });
    container.innerHTML = html;
}

window.approveAtlet = async function(inboxId, f1Id) {
    document.getElementById(`actionInbox_${inboxId}`).innerHTML = '<span class="text-xs text-blue-500 font-bold">Memproses...</span>';
    
    const { data: userData } = await supabaseClient.auth.getUser();
    const currentUserIdGlobal = userData?.user?.id;
    const targetOwnerId = (isGodModeImpersonation && currentClubData?.owner_id)
        ? currentClubData.owner_id
        : currentUserIdGlobal;

    const { error: err1 } = await supabaseClient.from('athletes').update({ club_id: currentClubId, owner_id: targetOwnerId }).eq('f1_id', f1Id);
    
    if (!err1) {
        await supabaseClient.from('club_inbox').update({ is_actioned: true, is_read: true }).eq('id', inboxId);
        fetchDashboardData(); 
        fetchInbox();
    }
};

window.rejectAtlet = async function(inboxId) {
    document.getElementById(`actionInbox_${inboxId}`).innerHTML = '<span class="text-xs text-red-500 font-bold">Ditolak...</span>';
    await supabaseClient.from('club_inbox').update({ is_actioned: true, is_read: true }).eq('id', inboxId);
    fetchInbox();
};

async function fetchDashboardData() {
    try {
        const dashParams = new URLSearchParams(window.location.search);
        const rawDashRedirect = dashParams.get('redirect');
        if (rawDashRedirect) {
            try {
                const parsed = new URL(rawDashRedirect);
                const host = parsed.hostname.toLowerCase();
                if (host === 'f1swimming.com' || host.endsWith('.f1swimming.com') || host === 'localhost') {
                    sessionStorage.setItem('scs_onboard_redirect', parsed.toString());
                }
            } catch (e) {}
        }

        if (window.location.hash && window.location.hash.includes('access_token=')) {
            const hashParams = new URLSearchParams(window.location.hash.substring(1));
            const accessToken = hashParams.get('access_token');
            const refreshToken = hashParams.get('refresh_token');
            if (accessToken && refreshToken) {
                await supabaseClient.auth.setSession({
                    access_token: accessToken,
                    refresh_token: refreshToken
                });
                window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }
        }
        const { data: { session }, error: sessionError } = await supabaseClient.auth.getSession();
        
        if (sessionError || !session) {
            window.location.href = '/auth.html';
            return;
        }

        currentAuthSession = session;
        const userId = session.user.id; 
        const userEmail = (session.user.email || '').toLowerCase();

        const godClubIdParam = dashParams.get('god_club_id');
        let clubData = null;
        let clubError = null;
        isGodModeImpersonation = false;

        if (godClubIdParam && SUPER_ADMIN_EMAILS.includes(userEmail)) {
            const resGod = await supabaseClient
                .from('clubs')
                .select('*')
                .eq('id', godClubIdParam)
                .single();
            clubData = resGod.data;
            clubError = resGod.error;

            if (clubData) {
                isGodModeImpersonation = true;
                sessionStorage.setItem('aztec_key', 'buka_sesame');
                const godBanner = document.getElementById('godModeBanner');
                const godClubLabel = document.getElementById('godModeBannerClubName');
                const godClubMeta = document.getElementById('godModeBannerMeta');
                if (godBanner) godBanner.classList.remove('hidden');
                if (godClubLabel) godClubLabel.innerText = `${clubData.club_name} (ID #${clubData.id})`;
                if (godClubMeta) godClubMeta.innerText = `Owner: ${clubData.admin_email || '-'} • Coach: ${clubData.coach_name || '-'}`;
            } else {
                alert(`⚠️ Klub dengan ID #${godClubIdParam} tidak ditemukan.`);
            }
        }

        if (!isGodModeImpersonation) {
            const resOwn = await supabaseClient
                .from('clubs')
                .select('*')
                .eq('owner_id', userId)
                .single();
            clubData = resOwn.data;
            clubError = resOwn.error;
        }

        if (clubError || !clubData) {
            const modalOnboard = document.getElementById('modalOnboarding');
            modalOnboard.classList.remove('hidden'); 
            
            const btnSaveOnboard = document.getElementById('btnSaveOnboarding');
            
            btnSaveOnboard.onclick = async () => {
                const cName = document.getElementById('onboardClubName').value.trim();
                const cCoach = document.getElementById('onboardCoachName').value.trim();
                const cWa = document.getElementById('onboardContactWa').value.trim();
                const cProv = document.getElementById('onboardProvinsi').value;
                const cKota = document.getElementById('onboardKota').value;
                const onboardMsg = document.getElementById('onboardMsg');

                if (!cName || !cCoach || !cWa || !cProv || !cKota) {
                    onboardMsg.innerText = "Semua kolom wajib diisi!";
                    onboardMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block";
                    return;
                }

                btnSaveOnboard.innerText = "Membangun Klub...";
                btnSaveOnboard.disabled = true;

                try {
                    const { data: createdClub, error: insertErr } = await supabaseClient
                        .from('clubs')
                        .insert([{
                            club_name: cName,
                            coach_name: cCoach,
                            contact_wa: cWa,
                            provinsi: cProv,
                            kota_asal: cKota,
                            owner_id: userId,
                            admin_email: userEmail
                        }])
                        .select('id')
                        .single();

                    if (insertErr) throw insertErr;
                    if (createdClub?.id) {
                        localStorage.setItem(`scs_new_club_tutorial_${createdClub.id}`, 'active');
                    }

                    const returnEventUrl = sessionStorage.getItem('scs_onboard_redirect');
                    if (returnEventUrl) {
                        sessionStorage.removeItem('scs_onboard_redirect');
                        onboardMsg.innerText = "✅ Klub berhasil dibangun! Mengembalikan Anda ke halaman lomba...";
                        onboardMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-green-100 text-green-600 block";

                        const { data: { session: activeSess } } = await supabaseClient.auth.getSession();
                        setTimeout(() => {
                            const base = returnEventUrl.split('#')[0];
                            if (activeSess?.access_token && activeSess?.refresh_token) {
                                const hash = `access_token=${encodeURIComponent(activeSess.access_token)}&refresh_token=${encodeURIComponent(activeSess.refresh_token)}`;
                                window.location.replace(`${base}#${hash}`);
                            } else {
                                window.location.replace(base);
                            }
                        }, 1200);
                        return;
                    }

                    onboardMsg.innerText = "✅ Klub berhasil dibangun! Memuat Command Center...";
                    onboardMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-green-100 text-green-600 block";
                    
                    setTimeout(() => {
                        modalOnboard.classList.add('hidden');
                        fetchDashboardData(); 
                    }, 1500);

                } catch (err) {
                    onboardMsg.innerText = "Gagal: " + err.message;
                    onboardMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block";
                    btnSaveOnboard.innerText = "Buat Klub & Mulai 🚀";
                    btnSaveOnboard.disabled = false;
                }
            };
            return; 
        }

        currentClubId = clubData.id; 
        currentClubData = clubData; 

        await fetchInbox();

        const displayName = clubData.short_name || clubData.club_name;
        
        const clubNameEl = document.getElementById('clubNameDisplay');
        const mobileClubNameEl = document.getElementById('mobileClubNameDisplay');
        if (clubNameEl) clubNameEl.innerText = displayName;
        if (mobileClubNameEl) mobileClubNameEl.innerText = displayName;

        const badgesContainer = document.getElementById('clubBadges');
        const mobileBadgesContainer = document.getElementById('mobileClubBadges');
        let badgesHTML = '';
        if (clubData.is_verified) badgesHTML += `<span class="bg-green-100 text-green-700 text-[9px] font-extrabold px-2 py-0.5 rounded-sm tracking-wider uppercase border border-green-200">Verified</span>`;
        if (clubData.tier && clubData.tier !== 'Basic') badgesHTML += `<span class="bg-scsGold text-blue-900 text-[9px] font-extrabold px-2 py-0.5 rounded-sm tracking-wider uppercase">${clubData.tier} Tier</span>`;
        
        if (badgesContainer) badgesContainer.innerHTML = badgesHTML;
        if (mobileBadgesContainer) mobileBadgesContainer.innerHTML = badgesHTML;

        const logoEl = document.getElementById('clubLogoDisplay');
        const mobileLogoEl = document.getElementById('mobileClubLogoDisplay');
        const editLogoPreview = document.getElementById('editLogoPreview'); 
        
        const fallbackLogo = `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=1e3a8a&color=fff&bold=true`;
        const finalLogo = clubData.logo_url || fallbackLogo;

        if (logoEl) logoEl.src = finalLogo;
        if (mobileLogoEl) mobileLogoEl.src = finalLogo;
        if (editLogoPreview) editLogoPreview.src = finalLogo;

        const { data: myEvents, error: eventsErr } = await supabaseClient
            .from('events')
            .select('*')
            .eq('club_id', currentClubId);
            
        const targetCollabUserId = (isGodModeImpersonation && clubData.owner_id) ? clubData.owner_id : userId;
        const { data: collabData, error: collabErr } = await supabaseClient
            .from('event_collaborators')
            .select('role, events(*)')
            .eq('user_id', targetCollabUserId);

        let allEventsToDisplay = [];

        if (myEvents) {
            myEvents.forEach(ev => {
                if (ev.subdomain && ev.subdomain.startsWith('unofficial-')) return; 
                allEventsToDisplay.push({ ...ev, isCollab: false });
            });
        }

        if (collabData) {
            collabData.forEach(c => {
                if (c.events) {
                    if (c.events.subdomain && c.events.subdomain.startsWith('unofficial-')) return;
                    allEventsToDisplay.push({ ...c.events, isCollab: true, collabRole: c.role });
                }
            });
        }
        
        const totalEventEl = document.getElementById('valEventAktif');
        if (totalEventEl) totalEventEl.innerText = allEventsToDisplay.length;

        const eventContainer = document.getElementById('eventListContainer');
        if (eventContainer) {
            let evHTML = '';
            
            if (allEventsToDisplay.length > 0) {
                allEventsToDisplay.sort((a, b) => b.id - a.id);

                allEventsToDisplay.forEach(ev => {
                    if (ev.isCollab) {
                        evHTML += `
                            <div class="border border-purple-300 bg-white p-4 rounded-2xl shadow-[0_0_15px_rgba(168,85,247,0.2)] hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:border-purple-400 transition-all group flex flex-col justify-between relative overflow-hidden">
                                <div class="absolute top-0 right-0 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-[9px] font-black px-2 py-1 rounded-bl-lg tracking-widest uppercase z-10 shadow-sm">
                                    Collab: ${ev.collabRole}
                                </div>
                                <div class="relative z-20">
                                    <h3 class="font-extrabold text-purple-900 text-lg group-hover:text-purple-700 transition pr-16">${ev.event_name}</h3>
                                    <p class="text-xs text-gray-500 mt-1 font-mono">🔗 ${ev.subdomain}.f1swimming.com</p>
                                    <p class="text-xs text-gray-500 mt-1">📅 ${ev.event_date} s/d ${ev.end_date}</p>
                                </div>
                                <a href="/event-dashboard.html?id=${ev.id}" class="relative z-20 mt-4 bg-purple-50 text-purple-700 border border-purple-100 text-center text-xs font-bold py-2 rounded-lg hover:bg-purple-600 hover:text-white transition shadow-sm">Masuk Panel Panitia &raquo;</a>
                            </div>
                        `;
                    } else {
                        evHTML += `
                            <div class="border border-emerald-100 bg-white p-4 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-300 transition-all group flex flex-col justify-between relative overflow-hidden">
                                <div class="absolute top-0 right-0 bg-emerald-100 text-emerald-700 border-l border-b border-emerald-200 text-[9px] font-black px-2 py-1 rounded-bl-lg tracking-widest uppercase z-10">
                                    Owner
                                </div>
                                <div class="relative z-20">
                                    <h3 class="font-extrabold text-emerald-900 text-lg group-hover:text-emerald-700 transition pr-12">${ev.event_name}</h3>
                                    <p class="text-xs text-gray-500 mt-1 font-mono">🔗 ${ev.subdomain}.f1swimming.com</p>
                                    <p class="text-xs text-gray-500 mt-1">📅 ${ev.event_date} s/d ${ev.end_date}</p>
                                </div>
                                <a href="/event-dashboard.html?id=${ev.id}" class="relative z-20 mt-4 bg-emerald-50 text-emerald-700 text-center text-xs font-bold py-2 rounded-lg hover:bg-emerald-600 hover:text-white transition">Masuk Panel Panitia &raquo;</a>
                            </div>
                        `;
                    }
                });
            } else {
                evHTML += `<p class="text-sm text-gray-500 italic w-full col-span-2 text-center py-4">Belum ada event lomba yang dibuat atau dikolaborasikan.</p>`;
            }

            eventContainer.innerHTML = evHTML;
        }

        await fetchProEventsSection();

        const { data: athletesData, error: athletesError } = await supabaseClient
            .from('athletes')
            .select('*')
            .eq('club_id', currentClubId);

        if (athletesError) throw athletesError;

        const totalAtletEl = document.getElementById('valTotalAtlet');
        if (totalAtletEl) totalAtletEl.innerText = athletesData.length;

        let pendingCount = athletesData.filter(a => a.is_verified === false).length;
        const pendingEl = document.getElementById('valF1Pending');
        if (pendingEl) pendingEl.innerText = pendingCount;

        const totalAtlet = athletesData.length;
        const verifiedAtlet = athletesData.filter(a => a.is_verified).length;
        const totalPoin = (totalAtlet * 5) + (verifiedAtlet * 5);
        const poinEl = document.getElementById('valPoinKlub');
        if (poinEl) poinEl.innerText = totalPoin.toLocaleString('id-ID');

        allAthletes = athletesData.sort((a, b) => a.full_name.localeCompare(b.full_name));
        filteredAthletes = [...allAthletes]; 
        currentPage = 1;
        renderAthleteTable();
        updateOnboardingAndAlerts(currentAuthSession, currentClubData, allAthletes);

    } catch (error) {
        console.error('Gagal menarik data:', error.message);
        document.getElementById('athleteTableBody').innerHTML = `
            <tr><td colspan="5" class="p-8 text-center text-red-500 font-bold">Gagal memuat data: ${error.message}</td></tr>
        `;
    }
}

function renderAthleteTable() {
    const tbody = document.getElementById('athleteTableBody');
    const pageInd = document.getElementById('pageIndicator');
    const btnPrev = document.getElementById('btnPrevPage');
    const btnNext = document.getElementById('btnNextPage');
    
    if (!tbody) return;
    tbody.innerHTML = ''; 

    if (filteredAthletes.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="p-8 text-center text-gray-500">Tidak ada atlet yang cocok dengan pencarian.</td></tr>`;
        if(pageInd) pageInd.innerText = `Hal 1 / 1`;
        if(btnPrev) btnPrev.disabled = true;
        if(btnNext) btnNext.disabled = true;
        return;
    }

    const totalPages = Math.ceil(filteredAthletes.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const athletesToShow = filteredAthletes.slice(startIndex, endIndex);

    athletesToShow.forEach((atlet, idx) => {
        const actualIndex = startIndex + idx + 1; 
        const genderIcon = atlet.gender === 'Putra' ? '👦 Putra' : '👧 Putri';
        
        let avatarUrl = atlet.foto_url ? atlet.foto_url : `https://ui-avatars.com/api/?name=${encodeURIComponent(atlet.full_name)}&background=f3f4f6&color=374151`;
        if(atlet.hide_foto && !atlet.foto_url) avatarUrl = '/images/f1logo.png';
        
        const isEmas = atlet.is_verified;
        
        const statusDokumen = isEmas 
            ? '<span class="text-amber-500 text-xs ml-1 drop-shadow-sm" title="Terverifikasi">✅</span>' 
            : '<span class="text-gray-400 text-xs ml-1" title="Menunggu Verifikasi Pusat">⏳</span>';
        
        const f1BadgeClass = isEmas
            ? "inline-flex items-center gap-1 bg-gradient-to-r from-amber-100 to-amber-50 border border-amber-300 text-amber-700 hover:from-amber-200 hover:to-amber-100 px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-widest shadow-sm transition-colors cursor-pointer group"
            : "inline-flex items-center gap-1 bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200 hover:border-blue-300 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-widest shadow-sm transition-colors cursor-pointer group";

        const f1Icon = isEmas 
            ? '<span class="text-amber-500 group-hover:scale-110 transition-transform">✅</span>' 
            : '<span class="text-blue-500 group-hover:scale-110 transition-transform">🌊</span>';

        const f1TextClass = isEmas
            ? "font-mono font-black text-amber-500 hover:text-amber-400 transition-colors cursor-pointer drop-shadow-[0_0_2px_rgba(245,158,11,0.3)]"
            : "font-mono font-bold text-gray-700 hover:text-blue-600 transition-colors cursor-pointer";

        const safeName = atlet.full_name.replace(/'/g, "\\'");
        const row = `
            <tr class="hover:bg-blue-50/50 transition-colors group border-b border-gray-50">
                <td class="p-4 text-center font-bold text-gray-400">${actualIndex}</td>
                <td class="p-4">
                    <div class="flex items-center gap-3">
                        <a href="/f1-id.html?id=${atlet.f1_id}" title="Lihat Profil" class="shrink-0 relative">
                            <img src="${avatarUrl}" class="w-10 h-10 rounded-lg object-cover border border-gray-200 shadow-sm hover:scale-105 transition-transform ${atlet.hide_foto ? 'opacity-80' : ''}">
                            ${atlet.hide_foto ? '<span class="absolute -top-1 -right-1 text-[10px]">🔒</span>' : ''}
                        </a>
                        <div>
                            <a href="/f1-id.html?id=${atlet.f1_id}" class="font-extrabold text-gray-800 hover:text-blue-600 transition-colors" title="Lihat Profil">
                                ${atlet.full_name} 
                            </a>
                            ${statusDokumen}
                            <p class="text-xs text-gray-500">${genderIcon}</p>
                        </div>
                    </div>
                </td>
                <td class="p-4">
                    <div class="flex flex-col items-start gap-1">
                        <a href="/f1-id.html?id=${atlet.f1_id}" class="${f1BadgeClass}" title="Lihat Profil">
                            ${f1Icon} F1 ID
                        </a>
                        <a href="/f1-id.html?id=${atlet.f1_id}" class="${f1TextClass}" title="Lihat Profil">${atlet.f1_id}</a>
                    </div>
                </td>
                <td class="p-4">
                    <p class="font-bold text-gray-700">${atlet.dob}</p>
                </td>
                <td class="p-4 text-center">
                    <div class="flex items-center justify-center gap-2">
                        <button onclick="window.openEditVerify('${atlet.f1_id}')" class="text-blue-600 font-bold text-xs hover:bg-blue-100 flex items-center gap-1 bg-blue-50 px-2 py-1.5 rounded-lg border border-blue-200 transition-colors" title="Edit / Verif">
                            ✏️ Edit
                        </button>
                        <button onclick="window.openManualTime('${atlet.f1_id}', '${safeName}')" class="text-emerald-600 font-bold text-xs hover:bg-emerald-100 flex items-center gap-1 bg-emerald-50 px-2 py-1.5 rounded-lg border border-emerald-200 transition-colors" title="Input Waktu Manual">
                            ⏱️ Waktu
                        </button>
                    </div>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });

    if(pageInd) pageInd.innerText = `Hal ${currentPage} / ${totalPages}`;
    if(btnPrev) btnPrev.disabled = currentPage === 1;
    if(btnNext) btnNext.disabled = currentPage === totalPages;
}

const modalEditVerify = document.getElementById('modalEditVerify');
const closeModalEditVerifyBtn = document.getElementById('closeModalEditVerifyBtn');
const btnSaveEditVerify = document.getElementById('btnSaveEditVerify');
const btnQuickVerify = document.getElementById('btnQuickVerify');

if (btnQuickVerify) {
    btnQuickVerify.addEventListener('click', () => {
        filteredAthletes = allAthletes.filter(a => a.is_verified === false);
        currentPage = 1;
        renderAthleteTable();
        document.getElementById('searchKlubAtlet').scrollIntoView({ behavior: 'smooth' });
        alert(`Ditemukan ${filteredAthletes.length} atlet yang belum diverifikasi. Silakan klik tombol 'Edit / Verif' di tabel.`);
    });
}

window.openManualTime = function(f1Id, name) {
    document.getElementById('mtF1Id').value = f1Id;
    document.getElementById('mtName').value = name;
    
    document.getElementById('mtEventName').value = '';
    document.getElementById('mtEventDate').value = '';
    document.getElementById('mtWaktu').value = '';
    document.getElementById('mtStatusMsg').classList.add('hidden');

    const modal = document.getElementById('modalManualTime');
    modal.classList.remove('hidden');
    setTimeout(() => modal.firstElementChild.classList.remove('scale-95'), 10);
};

window.openEditVerify = function(f1_id) {
    const atlet = allAthletes.find(a => a.f1_id === f1_id);
    if (!atlet) return;

    document.getElementById('evF1Id').value = atlet.f1_id;
    document.getElementById('evName').value = (atlet.full_name || '').replace(/👑/g, '').trim();
    document.getElementById('evDOB').value = atlet.dob;
    document.getElementById('evGender').value = atlet.gender;
    
    document.getElementById('evHideFoto').checked = atlet.hide_foto || false;
    
    document.getElementById('evFoto').value = '';
    document.getElementById('evAkta').value = '';
    
    document.getElementById('evStatusMsg').classList.add('hidden');

    modalEditVerify.classList.remove('hidden');
    setTimeout(() => modalEditVerify.firstElementChild.classList.remove('scale-95'), 10);
};

if(closeModalEditVerifyBtn) {
    closeModalEditVerifyBtn.addEventListener('click', () => {
        modalEditVerify.firstElementChild.classList.add('scale-95');
        setTimeout(() => modalEditVerify.classList.add('hidden'), 200);
    });
}

if(btnSaveEditVerify) {
    btnSaveEditVerify.addEventListener('click', async () => {
        const f1Id = document.getElementById('evF1Id').value;
        const newName = document.getElementById('evName').value.trim();
        const newDOB = document.getElementById('evDOB').value;
        const newGender = document.getElementById('evGender').value;
        
        const fotoFile = document.getElementById('evFoto').files[0];
        const aktaFile = document.getElementById('evAkta').files[0];
        const isHideFoto = document.getElementById('evHideFoto').checked;
        
        const statusMsg = document.getElementById('evStatusMsg');
        const atlet = allAthletes.find(a => a.f1_id === f1Id);

        if (!newName || !newDOB || !newGender) {
            statusMsg.innerText = "Nama, Tanggal Lahir, dan Gender wajib diisi!";
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block mt-2";
            return;
        }

        const dataBerubah = (newName !== atlet.full_name) || (newDOB !== atlet.dob) || (newGender !== atlet.gender);
        
        if ((!atlet.akta_url && !aktaFile) || (dataBerubah && !aktaFile && !atlet.akta_url)) {
            statusMsg.innerText = "Wajib upload Akta Kelahiran untuk pengajuan verifikasi / perubahan data!";
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block mt-2";
            return;
        }

        btnSaveEditVerify.innerText = "Mengunggah Data...";
        btnSaveEditVerify.disabled = true;
        btnSaveEditVerify.classList.add('opacity-70');
        
        statusMsg.innerText = "Mohon tunggu, sedang mengirim ke server pusat...";
        statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-blue-50 text-blue-600 block mt-2";

        try {
            const timeStamp = Date.now();
            let finalFotoUrl = atlet.foto_url;
            let finalAktaUrl = atlet.akta_url;
            
            let isUploadBaru = false;

            if (fotoFile) {
                const compressedFoto = await compressImageToTargetKB(fotoFile, 150, 200, 1000);
                const fotoExt = compressedFoto.name.split('.').pop();
                const fotoPath = `foto/${f1Id}_${timeStamp}.${fotoExt}`;
                const { error: fotoError } = await supabaseClient.storage.from('berkas-atlet').upload(fotoPath, compressedFoto);
                if (fotoError) throw fotoError;
                const { data: fotoUrlData } = supabaseClient.storage.from('berkas-atlet').getPublicUrl(fotoPath);
                finalFotoUrl = fotoUrlData.publicUrl;
                isUploadBaru = true;
            }

            if (aktaFile) {
                const compressedAkta = aktaFile.type.startsWith('image/')
                    ? await compressImageToTargetKB(aktaFile, 150, 200, 1600)
                    : aktaFile;
                const aktaExt = compressedAkta.name.split('.').pop();
                const aktaPath = `akta/${f1Id}_${timeStamp}.${aktaExt}`;
                const { error: aktaError } = await supabaseClient.storage.from('berkas-atlet').upload(aktaPath, compressedAkta);
                if (aktaError) throw aktaError;
                const { data: aktaUrlData } = supabaseClient.storage.from('berkas-atlet').getPublicUrl(aktaPath);
                finalAktaUrl = aktaUrlData.publicUrl;
                isUploadBaru = true;
            }

            let updatePayload = {
                foto_url: finalFotoUrl,
                akta_url: finalAktaUrl,
                hide_foto: isHideFoto
            };
            
            if (isUploadBaru) {
                updatePayload.is_verified = false;
            }

            if (dataBerubah) {
                const { error: editErr } = await supabaseClient
                    .from('f1_edit_requests')
                    .insert({
                        f1_id: f1Id,
                        new_name: newName,
                        new_dob: newDOB,
                        new_gender: newGender,
                        new_foto_url: finalFotoUrl,
                        new_akta_url: finalAktaUrl,
                        status: 'PENDING'
                    });

                if (editErr) throw editErr;
                
                await supabaseClient.from('athletes').update(updatePayload).eq('f1_id', f1Id);

                statusMsg.innerHTML = "✅ <strong>Usulan Edit Terkirim!</strong><br><span class='text-xs font-normal'>Status Privasi dan File Foto berhasil disimpan, tapi Nama/DOB menunggu persetujuan Admin Pusat.</span>";
                statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-amber-100 text-amber-700 block mt-2";
            } else {
                const { error: updateError } = await supabaseClient
                    .from('athletes')
                    .update(updatePayload)
                    .eq('f1_id', f1Id);

                if (updateError) throw updateError;

                if (isUploadBaru) {
                    statusMsg.innerHTML = "✅ <strong>Berkas berhasil dikirim!</strong><br><span class='text-xs font-normal'>Menunggu verifikasi awal Admin Pusat untuk mengaktifkan F1 ID.</span>";
                } else {
                    statusMsg.innerHTML = "✅ <strong>Pengaturan Privasi & Data berhasil disimpan!</strong>";
                }
                statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-green-100 text-green-700 block mt-2";
            }

            setTimeout(() => {
                closeModalEditVerifyBtn.click();
                btnSaveEditVerify.innerText = "Simpan & Kirim Pengajuan";
                btnSaveEditVerify.disabled = false;
                btnSaveEditVerify.classList.remove('opacity-70');
                
                document.getElementById('searchKlubAtlet').value = '';
                fetchDashboardData();
            }, 2500);

        } catch (err) {
            console.error(err);
            statusMsg.innerText = "Gagal memproses: " + err.message;
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block mt-2";
            btnSaveEditVerify.innerText = "Simpan & Kirim Pengajuan";
            btnSaveEditVerify.disabled = false;
            btnSaveEditVerify.classList.remove('opacity-70');
        }
    });
}

const btnEditProfilKlub = document.getElementById('btnEditProfilKlub');
const mobileBtnEditProfil = document.getElementById('mobileBtnEditProfil');
const modalEditProfile = document.getElementById('modalEditProfile');
const closeModalProfileBtn = document.getElementById('closeModalProfileBtn');

const tabProfilKlubBtn = document.getElementById('tabProfilKlubBtn');
const tabAkunBtn = document.getElementById('tabAkunBtn');
const formProfilKlub = document.getElementById('formProfilKlub');
const formAkun = document.getElementById('formAkun');

const elProvinsi = document.getElementById('editProvinsi');
const elKota = document.getElementById('editKota');
const eventProvinsi = document.getElementById('inputEventProvinsi');
const eventKota = document.getElementById('inputEventKota');
const onboardProvinsi = document.getElementById('onboardProvinsi'); 
const onboardKota = document.getElementById('onboardKota'); 
const mtProvinsi = document.getElementById('mtProvinsi'); 
const mtKota = document.getElementById('mtKota'); 

async function loadProvinsi() {
    try {
        const response = await fetch('https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json');
        const provinces = await response.json();
        
        const defaultOption = '<option value="">-- Pilih Provinsi --</option>';
        if (elProvinsi) elProvinsi.innerHTML = defaultOption;
        if (eventProvinsi) eventProvinsi.innerHTML = defaultOption;
        if (onboardProvinsi) onboardProvinsi.innerHTML = defaultOption; 
        if (mtProvinsi) mtProvinsi.innerHTML = defaultOption;

        provinces.forEach(prov => {
            const opt = `<option value="${prov.name}" data-id="${prov.id}">${prov.name}</option>`;
            if (elProvinsi) elProvinsi.innerHTML += opt;
            if (eventProvinsi) eventProvinsi.innerHTML += opt;
            if (onboardProvinsi) onboardProvinsi.innerHTML += opt; 
            if (mtProvinsi) mtProvinsi.innerHTML += opt;
        });
    } catch (error) {
        if (elProvinsi) elProvinsi.innerHTML = '<option value="">Gagal memuat API</option>';
        if (eventProvinsi) eventProvinsi.innerHTML = '<option value="">Gagal memuat API</option>';
        if (onboardProvinsi) onboardProvinsi.innerHTML = '<option value="">Gagal memuat API</option>'; 
        if (mtProvinsi) mtProvinsi.innerHTML = '<option value="">Gagal memuat API</option>';
    }
}
loadProvinsi(); 

if (elProvinsi) {
    elProvinsi.addEventListener('change', async function() {
        handleProvinsiChange(this, elKota);
    });
}

if (eventProvinsi) {
    eventProvinsi.addEventListener('change', async function() {
        handleProvinsiChange(this, eventKota);
    });
}

if (onboardProvinsi) {
    onboardProvinsi.addEventListener('change', async function() {
        handleProvinsiChange(this, onboardKota);
    });
}

if (mtProvinsi) {
    mtProvinsi.addEventListener('change', async function() {
        handleProvinsiChange(this, mtKota);
    });
}

async function handleProvinsiChange(provElement, kotaElement) {
    const selectedOption = provElement.options[provElement.selectedIndex];
    const provId = selectedOption.getAttribute('data-id');
    
    if (!provId) {
        kotaElement.innerHTML = '<option value="">Pilih Provinsi Dulu</option>';
        kotaElement.disabled = true;
        return;
    }

    kotaElement.innerHTML = '<option value="">Memuat Kota...</option>';
    kotaElement.disabled = true;

    try {
        const response = await fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${provId}.json`);
        const cities = await response.json();
        
        kotaElement.innerHTML = '<option value="">-- Pilih Kota/Kab --</option>';
        cities.forEach(city => {
            kotaElement.innerHTML += `<option value="${city.name}">${city.name}</option>`;
        });
        kotaElement.disabled = false;
    } catch (error) {
        console.error("Gagal load API Kota");
    }
}

function hasUserSetPassword(session) {
    const user = session?.user;
    if (!user) return false;
    const providers = user.app_metadata?.providers || [];
    const localDone = localStorage.getItem(`scs_password_set_${user.id}`) === 'true';
    return providers.includes('email') || localDone;
}

function openProfileModal(defaultTab = 'profil') {
    if (!currentClubData) return;
    
    document.getElementById('editClubName').value = currentClubData.club_name || '';
    document.getElementById('editShortName').value = currentClubData.short_name || '';
    document.getElementById('editCoachName').value = currentClubData.coach_name || '';
    document.getElementById('editContactWa').value = currentClubData.contact_wa || '';
    document.getElementById('editProvinsi').value = currentClubData.provinsi || '';
    
    if(currentClubData.provinsi) {
        document.getElementById('editKota').innerHTML = `<option value="${currentClubData.kota_asal}">${currentClubData.kota_asal}</option>`;
        document.getElementById('editKota').disabled = false;
    }
    
    if (isGodModeImpersonation) {
        document.getElementById('editAuthEmail').value = currentClubData.admin_email || '(Email Pemilik Klub)';
        const btnAuth = document.getElementById('btnSaveAuthInfo');
        if (btnAuth) {
            btnAuth.disabled = true;
            btnAuth.innerText = '🔒 Dinonaktifkan saat God Mode';
            btnAuth.classList.add('opacity-50', 'cursor-not-allowed');
        }
    } else {
        supabaseClient.auth.getUser().then(({data}) => {
            if(data.user) document.getElementById('editAuthEmail').value = data.user.email;
        });
    }

    const missingPassNote = document.getElementById('akunPasswordMissingNote');
    if (missingPassNote) {
        if (!hasUserSetPassword(currentAuthSession)) {
            missingPassNote.classList.remove('hidden');
        } else {
            missingPassNote.classList.add('hidden');
        }
    }

    document.getElementById('statusProfilMsg').classList.add('hidden');
    document.getElementById('statusAkunMsg').classList.add('hidden');
    
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    if(mobileMenuOverlay && !mobileMenuOverlay.classList.contains('hidden')) {
        document.getElementById('mobileMenuToggle').click(); 
    }

    if (defaultTab === 'akun' && tabAkunBtn) {
        tabAkunBtn.click();
    } else if (tabProfilKlubBtn) {
        tabProfilKlubBtn.click();
    }

    modalEditProfile.classList.remove('hidden');
    setTimeout(() => {
        modalEditProfile.firstElementChild.classList.remove('scale-95');
        if (defaultTab === 'akun') {
            const passInput = document.getElementById('editAuthPassword');
            if (passInput) passInput.focus();
        }
    }, 10);
}

const btnToggleEditAuthPass = document.getElementById('btnToggleEditAuthPass');
if (btnToggleEditAuthPass) {
    btnToggleEditAuthPass.addEventListener('click', () => {
        const input = document.getElementById('editAuthPassword');
        if (!input) return;
        const isHidden = input.type === 'password';
        input.type = isHidden ? 'text' : 'password';
        btnToggleEditAuthPass.innerText = isHidden ? 'Sembunyikan' : 'Tampilkan';
        btnToggleEditAuthPass.classList.toggle('bg-blue-100', isHidden);
        btnToggleEditAuthPass.classList.toggle('text-blue-700', isHidden);
    });
}

if (btnEditProfilKlub) btnEditProfilKlub.addEventListener('click', () => openProfileModal('profil'));
if (mobileBtnEditProfil) mobileBtnEditProfil.addEventListener('click', () => openProfileModal('profil'));

if (closeModalProfileBtn) {
    closeModalProfileBtn.addEventListener('click', () => {
        modalEditProfile.firstElementChild.classList.add('scale-95');
        setTimeout(() => modalEditProfile.classList.add('hidden'), 200);
    });
}

if (tabProfilKlubBtn && tabAkunBtn) {
    tabProfilKlubBtn.addEventListener('click', () => {
        tabProfilKlubBtn.className = "flex-1 py-3 text-sm font-bold text-blue-900 border-b-2 border-blue-900 bg-white";
        tabAkunBtn.className = "flex-1 py-3 text-sm font-bold text-gray-500 border-b-2 border-transparent bg-gray-50 hover:bg-gray-100 transition-colors";
        formProfilKlub.classList.remove('hidden');
        formAkun.classList.add('hidden');
    });
    tabAkunBtn.addEventListener('click', () => {
        tabAkunBtn.className = "flex-1 py-3 text-sm font-bold text-blue-900 border-b-2 border-blue-900 bg-white";
        tabProfilKlubBtn.className = "flex-1 py-3 text-sm font-bold text-gray-500 border-b-2 border-transparent bg-gray-50 hover:bg-gray-100 transition-colors";
        formAkun.classList.remove('hidden');
        formProfilKlub.classList.add('hidden');
    });
}

const btnSaveProfileInfo = document.getElementById('btnSaveProfileInfo');
if (btnSaveProfileInfo) {
    btnSaveProfileInfo.addEventListener('click', async () => {
        const cName = document.getElementById('editClubName').value.trim();
        const cShort = document.getElementById('editShortName').value.trim().toUpperCase();
        const cCoach = document.getElementById('editCoachName').value.trim();
        const cWa = document.getElementById('editContactWa').value.trim();
        const fileLogo = document.getElementById('inputEditLogo').files[0];
        const statusMsg = document.getElementById('statusProfilMsg');
        const cProv = document.getElementById('editProvinsi').value;
        const cKota = document.getElementById('editKota').value;

        if (!cName) {
            statusMsg.innerText = "Nama Klub wajib diisi!";
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block mt-4";
            return;
        }

        btnSaveProfileInfo.innerText = "Menyimpan...";
        btnSaveProfileInfo.disabled = true;

        try {
            let newLogoUrl = currentClubData.logo_url;

            if (fileLogo) {
                const compressedLogo = await compressImageToTargetKB(fileLogo, 150, 200, 800);
                const fileExt = compressedLogo.name.split('.').pop();
                const fileName = `logo_${currentClubId}_${Date.now()}.${fileExt}`;
                const { error: uploadError } = await supabaseClient.storage.from('logo-klub').upload(fileName, compressedLogo);
                if (uploadError) throw uploadError;
                
                const { data: urlData } = supabaseClient.storage.from('logo-klub').getPublicUrl(fileName);
                newLogoUrl = urlData.publicUrl;
            }

            const { error: updateError } = await supabaseClient
                .from('clubs')
                .update({
                    club_name: cName,
                    short_name: cShort,
                    coach_name: cCoach,
                    contact_wa: cWa,
                    logo_url: newLogoUrl,
                    provinsi: cProv, 
                    kota_asal: cKota 
                })
                .eq('id', currentClubId);

            if (updateError) throw updateError;

            statusMsg.innerText = "✅ Profil klub berhasil diperbarui!";
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-green-100 text-green-600 block mt-4";
            
            setTimeout(() => {
                fetchDashboardData(); 
                closeModalProfileBtn.click();
                btnSaveProfileInfo.innerText = "Simpan Profil Klub";
                btnSaveProfileInfo.disabled = false;
            }, 1500);

        } catch (err) {
            statusMsg.innerText = "Gagal menyimpan: " + err.message;
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block mt-4";
            btnSaveProfileInfo.innerText = "Simpan Profil Klub";
            btnSaveProfileInfo.disabled = false;
        }
    });
}

const btnSaveAuthInfo = document.getElementById('btnSaveAuthInfo');
if (btnSaveAuthInfo) {
    btnSaveAuthInfo.addEventListener('click', async () => {
        const newEmail = document.getElementById('editAuthEmail').value.trim();
        const newPass = document.getElementById('editAuthPassword').value.trim();
        const statusMsg = document.getElementById('statusAkunMsg');

        if (!newEmail && !newPass) return;

        btnSaveAuthInfo.innerText = "Memproses...";
        btnSaveAuthInfo.disabled = true;

        try {
            let updates = {};
            if (newEmail) updates.email = newEmail;
            if (newPass) updates.password = newPass;

            const { data, error } = await supabaseClient.auth.updateUser(updates);
            if (error) throw error;

            if (newPass && data?.user?.id) {
                localStorage.setItem(`scs_password_set_${data.user.id}`, 'true');
                if (currentAuthSession?.user) {
                    const existingProviders = currentAuthSession.user.app_metadata?.providers || [];
                    if (!existingProviders.includes('email')) {
                        currentAuthSession.user.app_metadata = {
                            ...currentAuthSession.user.app_metadata,
                            providers: [...existingProviders, 'email']
                        };
                    }
                }
                const missingPassNote = document.getElementById('akunPasswordMissingNote');
                if (missingPassNote) missingPassNote.classList.add('hidden');
                updateOnboardingAndAlerts(currentAuthSession, currentClubData, allAthletes);
            }

            statusMsg.innerHTML = "✅ <strong>Berhasil!</strong><br><span class='font-normal text-xs'>Perubahan akun & password telah disimpan.</span>";
            statusMsg.className = "text-sm text-center rounded-lg p-3 bg-green-100 text-green-700 block mt-4";
            document.getElementById('editAuthPassword').value = '';

            setTimeout(() => {
                btnSaveAuthInfo.innerText = "Terapkan Perubahan Akun";
                btnSaveAuthInfo.disabled = false;
            }, 3000);

        } catch (err) {
            statusMsg.innerText = "Gagal mengubah: " + err.message;
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block mt-4";
            btnSaveAuthInfo.innerText = "Terapkan Perubahan Akun";
            btnSaveAuthInfo.disabled = false;
        }
    });
}

const btnAddAthlete = document.getElementById('btnAddAthlete');
const modalAddAthlete = document.getElementById('modalAddAthlete');
const closeModalBtn = document.getElementById('closeModalBtn');
const btnSaveAthlete = document.getElementById('btnSaveAthlete');
const btnProsesExcel = document.getElementById('btnProsesExcel');

const btnCreateEvent = document.getElementById('btnCreateEvent');
const modalCreateEvent = document.getElementById('modalCreateEvent');
const closeModalEventBtn = document.getElementById('closeModalEventBtn');
const btnSaveEvent = document.getElementById('btnSaveEvent');

if (btnAddAthlete && modalAddAthlete && closeModalBtn) {
    btnAddAthlete.addEventListener('click', () => {
        modalAddAthlete.classList.remove('hidden');
        setTimeout(() => modalAddAthlete.firstElementChild.classList.remove('scale-95'), 10);
    });

    closeModalBtn.addEventListener('click', () => {
        modalAddAthlete.firstElementChild.classList.add('scale-95');
        setTimeout(() => modalAddAthlete.classList.add('hidden'), 200);
    });

    const tabManualBtn = document.getElementById('tabManualBtn');
    const tabExcelBtn = document.getElementById('tabExcelBtn');
    const sectionManual = document.getElementById('sectionManual');
    const sectionExcel = document.getElementById('sectionExcel');
    const statusMsg = document.getElementById('statusMsg');

    if(tabManualBtn && tabExcelBtn) {
        tabManualBtn.addEventListener('click', () => {
            tabManualBtn.className = "flex-1 py-1.5 bg-white shadow-sm rounded-md text-sm font-bold text-blue-900 transition-all";
            tabExcelBtn.className = "flex-1 py-1.5 text-gray-500 text-sm font-bold hover:text-blue-900 transition-all";
            sectionManual.classList.remove('hidden');
            sectionExcel.classList.add('hidden');
            btnSaveAthlete.classList.remove('hidden');
            btnProsesExcel.classList.add('hidden');
            statusMsg.classList.add('hidden');
        });

        tabExcelBtn.addEventListener('click', () => {
            tabExcelBtn.className = "flex-1 py-1.5 bg-white shadow-sm rounded-md text-sm font-bold text-blue-900 transition-all";
            tabManualBtn.className = "flex-1 py-1.5 text-gray-500 text-sm font-bold hover:text-blue-900 transition-all";
            sectionExcel.classList.remove('hidden');
            sectionManual.classList.add('hidden');
            btnProsesExcel.classList.remove('hidden');
            btnProsesExcel.style.display = 'flex';
            btnSaveAthlete.classList.add('hidden');
            statusMsg.classList.add('hidden');
        });
    }
}

if (btnSaveAthlete) {
    btnSaveAthlete.addEventListener('click', async () => {
        const inputNama = document.getElementById('inputNama').value.trim();
        const inputDOB = document.getElementById('inputDOB').value;
        const inputGender = document.getElementById('inputGender').value;
        const statusMsg = document.getElementById('statusMsg');

        if (!inputNama || !inputDOB) {
            statusMsg.innerText = "Nama dan Tanggal Lahir wajib diisi!";
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block";
            return;
        }

        if (!currentClubId) return;

        btnSaveAthlete.innerText = "Memproses...";
        btnSaveAthlete.disabled = true;

        try {
            const cleanNama = inputNama.trim().replace(/\s+/g, ' ');
            const normalizedTarget = cleanNama.toLowerCase();

            const { data: sameDobList, error: checkErr } = await supabaseClient
                .from('athletes')
                .select('f1_id, full_name, club_id')
                .eq('dob', inputDOB);
            if (checkErr) throw checkErr;

            const matched = (sameDobList || []).find(
                a => (a.full_name || '').trim().replace(/\s+/g, ' ').toLowerCase() === normalizedTarget
            );

            let generatedF1Id = null;
            let infoPrefix = 'Berhasil!';

            if (matched) {
                if (matched.club_id === currentClubId) {
                    throw new Error(`Atlet ini sudah terdaftar di klub Anda dengan F1 ID: ${matched.f1_id}`);
                } else if (!matched.club_id) {
                    const { error: linkErr } = await supabaseClient
                        .from('athletes')
                        .update({ club_id: currentClubId })
                        .eq('f1_id', matched.f1_id);
                    if (linkErr) throw linkErr;
                    generatedF1Id = matched.f1_id;
                    infoPrefix = 'Atlet dari pendaftaran lomba otomatis ditautkan!';
                } else {
                    throw new Error(`Atlet dengan Nama & Tgl Lahir ini sudah terdaftar di klub lain (F1 ID: ${matched.f1_id}). Gunakan fitur Tautkan Atlet jika berpindah klub.`);
                }
            } else {
                const parts = inputDOB.split('-');
                const yy = (parts[0] || '00').slice(-2);
                const mm = (parts[1] || '00').padStart(2, '0');

                for (let attempt = 0; attempt < 25; attempt++) {
                    const suffix = attempt < 15
                        ? (Math.floor(Math.random() * 900) + 100)
                        : (Math.floor(Math.random() * 9000) + 1000);
                    const candidate = `F1-${yy}${mm}${suffix}`;
                    const { data: idUsed } = await supabaseClient
                        .from('athletes')
                        .select('f1_id')
                        .eq('f1_id', candidate)
                        .maybeSingle();
                    if (!idUsed) {
                        generatedF1Id = candidate;
                        break;
                    }
                }
                if (!generatedF1Id) {
                    generatedF1Id = `F1-${yy}${mm}${Date.now().toString().slice(-5)}`;
                }

                const { error } = await supabaseClient
                    .from('athletes')
                    .insert([{
                        f1_id: generatedF1Id,
                        full_name: cleanNama,
                        dob: inputDOB,
                        gender: inputGender,
                        club_id: currentClubId 
                    }]);

                if (error) {
                    if (error.code === '23505') throw new Error("Gagal! Atlet dengan Nama dan Tanggal Lahir tersebut sudah terdaftar di database.");
                    throw error;
                }
            }

            statusMsg.innerText = `${infoPrefix} F1 ID: ${generatedF1Id}`;
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-green-100 text-green-600 block";

            document.getElementById('inputNama').value = '';
            document.getElementById('inputDOB').value = '';

            setTimeout(() => {
                closeModalBtn.click();
                btnSaveAthlete.innerText = "Simpan & Generate F1 ID";
                btnSaveAthlete.disabled = false;
                statusMsg.classList.add('hidden');
                fetchDashboardData();
            }, 1500);

        } catch (err) {
            statusMsg.innerText = err.message;
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block";
            btnSaveAthlete.innerText = "Simpan & Generate F1 ID";
            btnSaveAthlete.disabled = false;
        }
    });
}

if (btnProsesExcel) {
    btnProsesExcel.addEventListener('click', async () => {
        const fileInput = document.getElementById('inputExcel');
        const statusMsg = document.getElementById('statusMsg');

        if (!fileInput.files.length) {
            statusMsg.innerText = "Pilih file Excel/CSV terlebih dahulu!";
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block mt-3";
            return;
        }

        if (!currentClubId) return;

        const file = fileInput.files[0];
        btnProsesExcel.innerHTML = "Membaca data file...";
        btnProsesExcel.disabled = true;
        btnProsesExcel.classList.add('opacity-70');

        const reader = new FileReader();
        reader.onload = async function(e) {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, {type: 'array'});
                const firstSheet = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[firstSheet];
                const excelData = XLSX.utils.sheet_to_json(worksheet, {header: 1});

                excelData.shift();

                const parsedRows = [];
                excelData.forEach(row => {
                    if (row.length >= 2) {
                        const rawNama = row[0];
                        let dob = row[1];
                        let gender = row[2] || 'Putra';

                        if (typeof dob === 'number') {
                            const dateObj = new Date(Math.round((dob - 25569) * 86400 * 1000));
                            dob = dateObj.toISOString().split('T')[0];
                        }

                        const cleanNama = String(rawNama || '').trim().replace(/\s+/g, ' ');
                        const cleanDob = String(dob || '').trim();
                        if (cleanNama && cleanDob) {
                            parsedRows.push({ nama: cleanNama, dob: cleanDob, gender });
                        }
                    }
                });

                if (parsedRows.length === 0) throw new Error("Data kosong atau format tabel salah.");

                const uniqueDobs = [...new Set(parsedRows.map(r => r.dob))];
                const { data: existingByDob } = await supabaseClient
                    .from('athletes')
                    .select('f1_id, full_name, dob, club_id')
                    .in('dob', uniqueDobs);

                const existingMap = new Map();
                const reservedIds = new Set();
                (existingByDob || []).forEach(a => {
                    reservedIds.add(a.f1_id);
                    const key = `${(a.full_name || '').trim().replace(/\s+/g, ' ').toLowerCase()}|||${a.dob}`;
                    existingMap.set(key, a);
                });

                const athletesToInsert = [];
                const guestIdsToLink = [];
                let skippedCount = 0;

                for (const item of parsedRows) {
                    const key = `${item.nama.toLowerCase()}|||${item.dob}`;
                    const matched = existingMap.get(key);

                    if (matched) {
                        if (!matched.club_id) {
                            guestIdsToLink.push(matched.f1_id);
                            matched.club_id = currentClubId;
                        } else {
                            skippedCount++;
                        }
                        continue;
                    }

                    const parts = item.dob.split('-');
                    const yy = (parts[0] || '00').slice(-2);
                    const mm = (parts[1] || '00').padStart(2, '0');
                    let generatedF1Id = null;

                    for (let attempt = 0; attempt < 25; attempt++) {
                        const suffix = attempt < 15
                            ? (Math.floor(Math.random() * 900) + 100)
                            : (Math.floor(Math.random() * 9000) + 1000);
                        const candidate = `F1-${yy}${mm}${suffix}`;
                        if (reservedIds.has(candidate)) continue;

                        const { data: idUsed } = await supabaseClient
                            .from('athletes')
                            .select('f1_id')
                            .eq('f1_id', candidate)
                            .maybeSingle();
                        if (!idUsed) {
                            generatedF1Id = candidate;
                            reservedIds.add(candidate);
                            break;
                        }
                    }

                    if (!generatedF1Id) {
                        generatedF1Id = `F1-${yy}${mm}${Date.now().toString().slice(-5)}`;
                        reservedIds.add(generatedF1Id);
                    }

                    existingMap.set(key, { f1_id: generatedF1Id, full_name: item.nama, dob: item.dob, club_id: currentClubId });
                    athletesToInsert.push({
                        f1_id: generatedF1Id,
                        full_name: item.nama,
                        dob: item.dob,
                        gender: item.gender,
                        club_id: currentClubId 
                    });
                }

                if (guestIdsToLink.length > 0) {
                    btnProsesExcel.innerHTML = `Menautkan ${guestIdsToLink.length} atlet eks-tamu...`;
                    const { error: linkBatchErr } = await supabaseClient
                        .from('athletes')
                        .update({ club_id: currentClubId })
                        .in('f1_id', guestIdsToLink);
                    if (linkBatchErr) throw linkBatchErr;
                }

                if (athletesToInsert.length > 0) {
                    btnProsesExcel.innerHTML = `Menyuntik ${athletesToInsert.length} atlet baru ke Database...`;
                    const { error } = await supabaseClient
                        .from('athletes')
                        .insert(athletesToInsert);
                    if (error) throw error;
                }

                statusMsg.innerText = `Selesai! ${athletesToInsert.length} baru, ${guestIdsToLink.length} ditautkan${skippedCount ? `, ${skippedCount} duplikat dilewati` : ''}.`;
                statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-green-100 text-green-600 block mt-3";

                document.getElementById('inputExcel').value = '';

                setTimeout(() => {
                    closeModalBtn.click();
                    btnProsesExcel.innerHTML = "Mulai Import Data";
                    btnProsesExcel.disabled = false;
                    btnProsesExcel.classList.remove('opacity-70');
                    statusMsg.classList.add('hidden');
                    fetchDashboardData();
                }, 2000);

            } catch (err) {
                statusMsg.innerText = "Gagal import: " + err.message;
                statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block mt-3";
                btnProsesExcel.innerHTML = "Mulai Import Data";
                btnProsesExcel.disabled = false;
                btnProsesExcel.classList.remove('opacity-70');
            }
        };
        reader.readAsArrayBuffer(file);
    });
}

if (btnCreateEvent && modalCreateEvent && closeModalEventBtn) {
    btnCreateEvent.addEventListener('click', () => {
        modalCreateEvent.classList.remove('hidden');
        setTimeout(() => modalCreateEvent.firstElementChild.classList.remove('scale-95'), 10);
    });

    closeModalEventBtn.addEventListener('click', () => {
        modalCreateEvent.firstElementChild.classList.add('scale-95');
        setTimeout(() => modalCreateEvent.classList.add('hidden'), 200);
    });
}

if (btnSaveEvent) {
    btnSaveEvent.addEventListener('click', async () => {
        const inputEventName = document.getElementById('inputEventName').value.trim();
        let inputSubdomain = document.getElementById('inputSubdomain').value.trim().toLowerCase();
        const inputEventStartDate = document.getElementById('inputEventStartDate').value;
        const inputEventEndDate = document.getElementById('inputEventEndDate').value;
        const inputProvinsi = document.getElementById('inputEventProvinsi').value; 
        const inputKota = document.getElementById('inputEventKota').value; 
        const statusMsg = document.getElementById('eventStatusMsg');

        inputSubdomain = inputSubdomain.replace(/[^a-z0-9-]/g, '');

        if (!inputEventName || !inputSubdomain || !inputEventStartDate || !inputEventEndDate || !inputProvinsi || !inputKota) {
            statusMsg.innerText = "Semua kolom wajib diisi, termasuk Provinsi & Kota!";
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block";
            return;
        }

        if (!currentClubId) return;

        if (new Date(inputEventEndDate) < new Date(inputEventStartDate)) {
            statusMsg.innerText = "Tanggal Selesai tidak boleh mendahului Tanggal Mulai!";
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block";
            return;
        }

        btnSaveEvent.innerText = "Memproses...";
        btnSaveEvent.disabled = true;

        try {
            const { data, error } = await supabaseClient
                .from('events')
                .insert([{
                    event_name: inputEventName,
                    subdomain: inputSubdomain,
                    event_date: inputEventStartDate,
                    end_date: inputEventEndDate,
                    provinsi: inputProvinsi, 
                    kota: inputKota,         
                    club_id: currentClubId 
                }])
                .select()
                .single();

            if (error) throw error;

            statusMsg.innerText = "Event berhasil dibuat! Mengalihkan ke Dashboard Event...";
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-green-100 text-green-600 block";

            setTimeout(() => {
                window.location.href = `/event-dashboard.html?id=${data.id}`;
            }, 1500);

        } catch (err) {
            statusMsg.innerText = "Gagal membuat event: " + err.message;
            statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-100 text-red-600 block";
            btnSaveEvent.innerText = "Buat Event Sekarang";
            btnSaveEvent.disabled = false;
        }
    });
}

// ==============================================================
// 🚀 NOTE KELENGKAPAN AKUN & TUTORIAL KLUB BARU
// ==============================================================
function updateOnboardingAndAlerts(session, clubData, athletesList) {
    if (!clubData) return;
    if (isGodModeImpersonation) return;

    const isProfileComplete = Boolean(
        clubData.club_name &&
        clubData.short_name &&
        clubData.coach_name &&
        clubData.contact_wa &&
        clubData.provinsi &&
        clubData.kota_asal &&
        clubData.logo_url
    );
    const isPasswordSet = hasUserSetPassword(session);
    const hasAthletes = Array.isArray(athletesList) && athletesList.length > 0;

    // 1. Atur Banner Note jika profil klub atau password belum diisi
    const alertBox = document.getElementById('incompleteAccountAlert');
    const alertTitle = document.getElementById('incompleteAlertTitle');
    const alertDesc = document.getElementById('incompleteAlertDesc');
    const btnAlertPass = document.getElementById('btnAlertOpenPassword');
    const btnAlertProfil = document.getElementById('btnAlertOpenProfil');

    if (alertBox) {
        if (!isProfileComplete || !isPasswordSet) {
            alertBox.classList.remove('hidden');
            if (!isProfileComplete && !isPasswordSet) {
                alertTitle.innerText = 'Lengkapi Profil Klub & Password Anda';
                alertDesc.innerText = 'Profil klub (logo/singkatan/pelatih) dan password login belum lengkap. Segera lengkapi password Anda agar akun aman.';
                if (btnAlertPass) btnAlertPass.classList.remove('hidden');
                if (btnAlertProfil) btnAlertProfil.classList.remove('hidden');
            } else if (!isPasswordSet) {
                alertTitle.innerText = 'Note: Lengkapi Password Anda';
                alertDesc.innerText = 'Anda login menggunakan Google dan belum mengatur password. Lengkapi password Anda sekarang agar bisa login menggunakan email & sandi.';
                if (btnAlertPass) btnAlertPass.classList.remove('hidden');
                if (btnAlertProfil) btnAlertProfil.classList.add('hidden');
            } else {
                alertTitle.innerText = 'Lengkapi Profil Klub Anda';
                alertDesc.innerText = 'Logo klub atau singkatan klub Anda belum diisi. Lengkapi profil klub agar tampil maksimal di daftar peserta lomba.';
                if (btnAlertPass) btnAlertPass.classList.add('hidden');
                if (btnAlertProfil) btnAlertProfil.classList.remove('hidden');
            }
        } else {
            alertBox.classList.add('hidden');
        }
    }

    if (btnAlertPass && !btnAlertPass.dataset.bound) {
        btnAlertPass.dataset.bound = '1';
        btnAlertPass.addEventListener('click', () => openProfileModal('akun'));
    }
    if (btnAlertProfil && !btnAlertProfil.dataset.bound) {
        btnAlertProfil.dataset.bound = '1';
        btnAlertProfil.addEventListener('click', () => openProfileModal('profil'));
    }

    // 2. Atur Tutorial 3 Langkah untuk Klub Baru
    const tutorialCard = document.getElementById('newClubTutorialCard');
    if (!tutorialCard) return;

    const dismissedKey = `scs_tutorial_dismissed_${clubData.id}`;
    const activeNewKey = `scs_new_club_tutorial_${clubData.id}`;
    const isDismissed = localStorage.getItem(dismissedKey) === 'true';
    const isNewlyJoined = localStorage.getItem(activeNewKey) === 'active' || !isProfileComplete || !isPasswordSet || !hasAthletes;

    if (isDismissed || !isNewlyJoined) {
        tutorialCard.classList.add('hidden');
        return;
    }

    tutorialCard.classList.remove('hidden');

    const completedCount = [isProfileComplete, isPasswordSet, hasAthletes].filter(Boolean).length;
    const progressBadge = document.getElementById('tutorialProgressBadge');
    if (progressBadge) {
        progressBadge.innerText = completedCount === 3
            ? '🎉 3 / 3 Semua Selesai!'
            : `${completedCount} / 3 Selesai`;
    }

    const applyStepUI = (stepNum, done) => {
        const btn = document.getElementById(`tutStep${stepNum}Btn`);
        const icon = document.getElementById(`tutStep${stepNum}Icon`);
        const status = document.getElementById(`tutStep${stepNum}Status`);
        if (!btn || !icon || !status) return;

        if (done) {
            btn.className = 'text-left p-4 rounded-2xl border border-emerald-400/50 bg-emerald-500/20 hover:bg-emerald-500/30 transition-all flex items-start gap-3 cursor-pointer group';
            icon.className = 'w-7 h-7 rounded-full bg-emerald-400 text-blue-950 font-black text-xs flex items-center justify-center shrink-0 mt-0.5';
            icon.innerText = '✓';
            status.className = 'text-[10px] font-black text-emerald-300 shrink-0';
            status.innerText = '✅ Selesai';
        } else {
            btn.className = 'text-left p-4 rounded-2xl border border-white/20 bg-white/10 hover:bg-white/20 transition-all flex items-start gap-3 cursor-pointer group';
            icon.className = 'w-7 h-7 rounded-full bg-white text-blue-900 font-black text-xs flex items-center justify-center shrink-0 mt-0.5';
            icon.innerText = String(stepNum);
            status.className = 'text-[10px] font-bold text-amber-300 shrink-0';
            status.innerText = 'Belum';
        }
    };

    applyStepUI(1, isProfileComplete);
    applyStepUI(2, isPasswordSet);
    applyStepUI(3, hasAthletes);

    const step1Btn = document.getElementById('tutStep1Btn');
    const step2Btn = document.getElementById('tutStep2Btn');
    const step3Btn = document.getElementById('tutStep3Btn');
    const dismissBtn = document.getElementById('btnDismissTutorial');

    if (step1Btn && !step1Btn.dataset.bound) {
        step1Btn.dataset.bound = '1';
        step1Btn.addEventListener('click', () => openProfileModal('profil'));
    }
    if (step2Btn && !step2Btn.dataset.bound) {
        step2Btn.dataset.bound = '1';
        step2Btn.addEventListener('click', () => openProfileModal('akun'));
    }
    if (step3Btn && !step3Btn.dataset.bound) {
        step3Btn.dataset.bound = '1';
        step3Btn.addEventListener('click', () => {
            const addBtn = document.getElementById('btnAddAthlete');
            if (addBtn) addBtn.click();
        });
    }
    if (dismissBtn && !dismissBtn.dataset.bound) {
        dismissBtn.dataset.bound = '1';
        dismissBtn.addEventListener('click', () => {
            localStorage.setItem(dismissedKey, 'true');
            localStorage.removeItem(activeNewKey);
            tutorialCard.classList.add('hidden');
        });
    }
}


// ==============================================================
// 👑 EVENT SEDANG BERLANGSUNG (KHUSUS TIER PRO - ETALASE PESERTA)
// ==============================================================
async function fetchProEventsSection() {
    const container = document.getElementById('proEventsContainer');
    if (!container) return;

    try {
        // Kolom sesuai schema public.events: id, event_name, event_date, end_date, subdomain, config, provinsi, kota, is_closed, event_tier
        const { data: proEvents, error } = await supabaseClient
            .from('events')
            .select('id, event_name, event_date, end_date, subdomain, config, provinsi, kota, is_closed, event_tier')
            .ilike('event_tier', 'PRO');

        if (error) throw error;

        const now = new Date();
        const yyyy = now.getFullYear();
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        const todayStr = `${yyyy}-${mm}-${dd}`;

        const activeProEvents = (proEvents || []).filter(ev => {
            if (!ev.subdomain || ev.subdomain.startsWith('unofficial-')) return false;
            if (String(ev.event_tier || '').toUpperCase() !== 'PRO') return false;

            const endDate = ev.end_date || ev.event_date;
            if (!endDate) return true;
            return endDate >= todayStr;
        });

        activeProEvents.sort((a, b) => {
            const aStart = a.event_date || '';
            const aEnd = a.end_date || aStart;
            const bStart = b.event_date || '';
            const bEnd = b.end_date || bStart;

            const aLive = (aStart && aStart <= todayStr && aEnd >= todayStr) ? 0 : 1;
            const bLive = (bStart && bStart <= todayStr && bEnd >= todayStr) ? 0 : 1;
            if (aLive !== bLive) return aLive - bLive;
            return aStart.localeCompare(bStart);
        });

        if (activeProEvents.length === 0) {
            container.innerHTML = `
                <div class="col-span-full text-center py-6 px-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p class="text-sm font-bold text-slate-600">Belum ada event tier Pro yang sedang berlangsung saat ini.</p>
                    <p class="text-xs text-slate-400 mt-1">Klik tombol <strong>Jelajahi Event</strong> di bawah untuk melihat seluruh jadwal kejuaraan.</p>
                </div>
            `;
            return;
        }

        const { data: { session: latestSess } } = await supabaseClient.auth.getSession();
        const activeSess = latestSess || currentAuthSession;
        const buildSessionHash = (sess) => (sess?.access_token && sess?.refresh_token)
            ? `#access_token=${encodeURIComponent(sess.access_token)}&refresh_token=${encodeURIComponent(sess.refresh_token)}`
            : '';
        const sessionHash = buildSessionHash(activeSess);

        let html = '';

        activeProEvents.forEach(ev => {
            const cfg = ev.config || {};
            const startDate = ev.event_date || '-';
            const endDate = ev.end_date || startDate;
            const isLiveNow = startDate !== '-' && startDate <= todayStr && endDate >= todayStr;

            let statusBadge = '';
            if (ev.is_closed) {
                statusBadge = `<span class="inline-flex items-center gap-1 bg-slate-200 text-slate-700 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">⛔ Pendaftaran Ditutup</span>`;
            } else if (isLiveNow) {
                statusBadge = `<span class="inline-flex items-center gap-1 bg-red-100 text-red-700 border border-red-200 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider"><span class="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>Sedang Berlangsung</span>`;
            } else {
                statusBadge = `<span class="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 border border-emerald-200 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">✅ Buka Pendaftaran</span>`;
            }

            const kolam = cfg.nama_kolam ? `${cfg.nama_kolam.trim()} — ` : '';
            const wilayah = [ev.kota, ev.provinsi].filter(Boolean).join(', ') || 'Indonesia';
            const lokasiText = `${kolam}${wilayah}`;

            // Arahkan ke portal publik pendaftaran peserta sambil membawa session login klub
            const baseRegUrl = `https://${ev.subdomain}.f1swimming.com`;
            const publicRegUrl = `${baseRegUrl}${sessionHash}`;
            const publicResultUrl = `https://${ev.subdomain}.f1swimming.com/result`;

            html += `
                <div class="border-2 border-amber-200 bg-gradient-to-br from-white to-amber-50/40 p-5 rounded-2xl shadow-sm hover:shadow-md hover:border-amber-400 transition-all flex flex-col justify-between relative overflow-hidden group">
                    <div class="absolute top-0 right-0 bg-gradient-to-r from-amber-400 to-yellow-500 text-blue-950 text-[9px] font-black px-2.5 py-1 rounded-bl-xl tracking-widest uppercase shadow-xs">
                        👑 PRO EVENT
                    </div>
                    <div>
                        <div class="mb-2 pr-20">
                            ${statusBadge}
                        </div>
                        <h3 class="font-extrabold text-blue-950 text-base md:text-lg group-hover:text-blue-700 transition leading-snug">${ev.event_name}</h3>
                        <p class="text-xs text-slate-600 font-semibold mt-1.5">📍 ${lokasiText}</p>
                        <p class="text-xs text-slate-500 mt-1">📅 ${startDate === endDate ? startDate : `${startDate} s/d ${endDate}`}</p>
                        <p class="text-[11px] text-blue-600 font-mono mt-1 truncate">🔗 ${ev.subdomain}.f1swimming.com</p>
                    </div>
                    <div class="mt-4 grid grid-cols-2 gap-2">
                        <a href="${publicRegUrl}" data-base-reg-url="${baseRegUrl}" target="_blank" rel="noopener noreferrer" class="btn-pro-reg bg-blue-900 hover:bg-blue-800 text-white text-center text-xs font-extrabold py-2.5 px-3 rounded-xl shadow-sm transition">
                            ${ev.is_closed ? 'Info Lomba' : 'Daftar Atlet'} &raquo;
                        </a>
                        <a href="${publicResultUrl}" target="_blank" rel="noopener noreferrer" class="bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-center text-xs font-extrabold py-2.5 px-3 rounded-xl transition">
                            🏆 Live Result
                        </a>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;

        if (!container.dataset.sessionSyncBound) {
            container.dataset.sessionSyncBound = '1';
            const refreshLinkToken = (e) => {
                const link = e.target.closest('a.btn-pro-reg');
                if (!link) return;
                const base = link.getAttribute('data-base-reg-url');
                const freshHash = buildSessionHash(currentAuthSession);
                if (base && freshHash) {
                    link.href = `${base}${freshHash}`;
                }
            };
            container.addEventListener('pointerdown', refreshLinkToken);
            container.addEventListener('click', refreshLinkToken);
        }
    } catch (err) {
        console.error('Gagal memuat event Pro:', err.message);
        container.innerHTML = `
            <div class="col-span-full text-center py-4 text-xs font-bold text-red-500">
                Gagal memuat daftar event Pro: ${err.message}
            </div>
        `;
    }
}
