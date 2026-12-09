import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as m}from"./supabase-e9059105.js";import"./egress-monitor-10e12ef2.js";let w=1;const M=10;let B=[],k=1;const G=10;let P=[],v=1;const U=10;let A=[],h=null,C=[];function $(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}document.addEventListener("DOMContentLoaded",async()=>{if(sessionStorage.getItem("aztec_key")!=="buka_sesame"){H();return}const{data:{user:e},error:t}=await m.auth.getUser();if(t||!e){window.location.replace("/auth.html");return}if(!["radityaraja@gmail.com","fajar@f1swimming.com","jagorenangakademi@gmail.com","indra@f1swimming.com","donybaktiar.me@gmail.com"].includes(e.email)){R(e.email);return}document.getElementById("btnAdminLogout").addEventListener("click",async()=>{await m.auth.signOut(),window.location.replace("/auth.html")}),y();const n=document.getElementById("searchClub");n&&n.addEventListener("input",g=>{const b=g.target.value.toLowerCase();window.allClubsAdmin&&(B=window.allClubsAdmin.filter(c=>c.club_name&&c.club_name.toLowerCase().includes(b)||c.coach_name&&c.coach_name.toLowerCase().includes(b)||c.kota_asal&&c.kota_asal.toLowerCase().includes(b)||c.provinsi&&c.provinsi.toLowerCase().includes(b)),w=1,D(B))});const o=document.getElementById("btnPrevClub"),r=document.getElementById("btnNextClub");o&&o.addEventListener("click",()=>{w>1&&(w--,D(B))}),r&&r.addEventListener("click",()=>{const g=Math.ceil(B.length/M);w<g&&(w++,D(B))});const s=document.getElementById("searchUnboundAthlete");s&&s.addEventListener("input",g=>{const b=g.target.value.toLowerCase();window.allUnboundAthletes&&(P=window.allUnboundAthletes.filter(c=>c.full_name&&c.full_name.toLowerCase().includes(b)||c.f1_id&&c.f1_id.toLowerCase().includes(b)),k=1,S(P))});const l=document.getElementById("btnPrevUnbound"),p=document.getElementById("btnNextUnbound");l&&l.addEventListener("click",()=>{k>1&&(k--,S(P))}),p&&p.addEventListener("click",()=>{const g=Math.ceil(P.length/G);k<g&&(k++,S(P))});const f=document.getElementById("searchEventGod");f&&f.addEventListener("input",g=>{const b=g.target.value.toLowerCase();window.allEventsGod&&(A=window.allEventsGod.filter(c=>c.event_name&&c.event_name.toLowerCase().includes(b)||c.subdomain&&c.subdomain.toLowerCase().includes(b)||c.kota&&c.kota.toLowerCase().includes(b)),v=1,N(A))});const d=document.getElementById("btnPrevEventsGod"),i=document.getElementById("btnNextEventsGod");d&&d.addEventListener("click",()=>{v>1&&(v--,N(A))}),i&&i.addEventListener("click",()=>{const g=Math.ceil(A.length/U);v<g&&(v++,N(A))});const E=document.getElementById("btnCloseGodClubModal"),_=document.getElementById("modalGodClub");E&&_&&E.addEventListener("click",()=>{_.classList.add("hidden"),h=null});const I=document.getElementById("btnGodOpenDashboardFromModal");I&&I.addEventListener("click",()=>{h&&window.openClubDashboardGodMode(h.id)});const u=document.getElementById("btnGodToggleClubTier");u&&u.addEventListener("click",async()=>{if(!h)return;const b=h.event_tier==="PRO"?"BASIC":"PRO";if(confirm(`Ubah kasta klub "${h.club_name}" menjadi ${b}?`))try{const{error:c}=await m.from("clubs").update({event_tier:b}).eq("id",h.id);if(c)throw c;h.event_tier=b,j(),await y(),alert(`✅ Kasta klub berhasil diubah menjadi ${b}!`)}catch(c){alert("Gagal ubah tier klub: "+c.message)}});const x=document.getElementById("btnGodSaveClubInfo");x&&x.addEventListener("click",async()=>{if(!h)return;const g={club_name:document.getElementById("godEditClubName").value.trim(),short_name:document.getElementById("godEditShortName").value.trim(),coach_name:document.getElementById("godEditCoachName").value.trim(),contact_wa:document.getElementById("godEditContactWa").value.trim(),kota_asal:document.getElementById("godEditKota").value.trim(),provinsi:document.getElementById("godEditProvinsi").value.trim()};if(!g.club_name)return alert("Nama klub wajib diisi!");x.disabled=!0,x.innerText="⏳ Menyimpan...";try{const{error:b}=await m.from("clubs").update(g).eq("id",h.id);if(b)throw b;Object.assign(h,g),document.getElementById("godModalClubTitle").innerText=g.club_name,await y(),alert("✅ Profil klub berhasil diperbarui!")}catch(b){alert("Gagal menyimpan profil klub: "+b.message)}finally{x.disabled=!1,x.innerText="💾 Simpan Perubahan Klub"}});const T=document.getElementById("godSearchClubAthlete");T&&T.addEventListener("input",g=>{const b=g.target.value.toLowerCase(),c=C.filter(L=>L.full_name&&L.full_name.toLowerCase().includes(b)||L.f1_id&&L.f1_id.toLowerCase().includes(b));O(c)})});function R(e){document.body.innerHTML=`
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:6rem;margin-bottom:20px;">🛑</span>
            <h1 style="font-size:2rem;font-weight:900;text-transform:uppercase;margin-bottom:10px;">Akses Ditolak!</h1>
            <p style="color:#94a3b8;">Sistem mendeteksi email Anda (${e}) tidak terotorisasi.</p>
        </div>`,setTimeout(()=>window.location.replace("/dashboard.html"),3e3)}function H(){document.body.innerHTML=`
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:6rem;margin-bottom:20px;">🗿</span>
            <h1 style="font-size:3rem;font-weight:900;text-transform:uppercase;">Boss Pintunya ga disini 🤣</h1>
        </div>`,setTimeout(()=>window.location.replace("/dashboard.html"),2500)}async function y(){try{await K();const{data:e,error:t}=await m.from("athletes").select("*, clubs(club_name)").eq("is_verified",!1).not("foto_url","is",null).not("akta_url","is",null);if(t)throw t;q(e);const{data:a,error:n}=await m.from("f1_edit_requests").select("*, athletes (full_name, dob, gender, clubs(club_name))").eq("status","PENDING").order("created_at",{ascending:!1});if(n)throw n;Q(a);const{data:o,error:r}=await m.from("clubs").select("*").order("id",{ascending:!1});if(r)throw r;const s=await Promise.all(o.map(async i=>{const{count:E,error:_}=await m.from("athletes").select("*",{count:"exact",head:!0}).eq("club_id",i.id);return{...i,athlete_count:_?0:E||0}}));window.allClubsAdmin=s||[],B=[...window.allClubsAdmin],w=1,D(B);const{data:l,error:p}=await m.from("athletes").select("*").is("club_id",null).order("full_name",{ascending:!0});if(p)throw p;window.allUnboundAthletes=l||[],P=[...window.allUnboundAthletes],k=1,S(P);const{data:f,error:d}=await m.from("events").select("*").order("id",{ascending:!1});d||(window.allEventsGod=f||[],A=[...window.allEventsGod],N(A))}catch(e){console.error("Gagal memuat admin:",e)}}async function K(){const e=document.getElementById("upgradeQueueTableBody");try{const{data:t,error:a}=await m.from("event_transactions").select("*, events(event_name)").eq("status","PENDING").order("created_at",{ascending:!1});if(a)throw a;if(document.getElementById("badgeUpgradeQueue").innerText=`${t?t.length:0} Pending`,!t||t.length===0){e.innerHTML='<tr><td colspan="4" class="p-8 text-center text-slate-500 font-bold">Tidak ada pengajuan bayar PRO baru. Server aman! ☕</td></tr>';return}let n="";t.forEach(o=>{var l;const r=((l=o.events)==null?void 0:l.event_name)||"Event ID: "+o.event_id,s=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR"}).format(o.nominal);n+=`
                <tr class="hover:bg-slate-800 transition-colors">
                    <td class="p-4">
                        <p class="font-extrabold text-white text-base">${r}</p>
                        <p class="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Trans ID: #${o.id} • ${o.jenis_transaksi}</p>
                    </td>
                    <td class="p-4">
                        <span class="text-sm font-black text-amber-400 bg-amber-900/30 px-3 py-1.5 rounded-lg border border-amber-700/50 shadow-inner">${s}</span>
                    </td>
                    <td class="p-4">
                        <a href="${o.bukti_url}" target="_blank" class="px-4 py-2 bg-blue-900/50 text-blue-400 rounded-lg text-xs font-bold hover:bg-blue-600 hover:text-white transition border border-blue-800 inline-flex items-center gap-2">
                            <span>📄</span> Cek Struk
                        </a>
                    </td>
                    <td class="p-4 text-center space-x-2">
                        <button onclick="rejectUpgrade(${o.id})" class="px-4 py-2 bg-slate-700 hover:bg-red-600 text-white font-bold rounded-lg text-xs shadow-lg transition">TOLAK</button>
                        <button onclick="approveUpgrade(${o.id}, ${o.event_id}, '${r}')" class="px-5 py-2 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-black rounded-lg text-xs shadow-[0_0_15px_rgba(16,185,129,0.3)] transition transform hover:scale-105">✅ AKTIFKAN PRO</button>
                    </td>
                </tr>
            `}),e.innerHTML=n}catch(t){console.error("Gagal load upgrade requests:",t),e.innerHTML=`<tr><td colspan="4" class="p-8 text-center text-red-500 font-bold">Error memuat transaksi: ${t.message}</td></tr>`}}window.approveUpgrade=async(e,t,a)=>{if(confirm(`Yakin ingin ACC pembayaran dan mengaktifkan kasta PRO/EMAS untuk event:

👉 ${a}

Pastikan uang sudah masuk mutasi BCA!`))try{const{error:n}=await m.from("event_transactions").update({status:"APPROVED"}).eq("id",e);if(n)throw n;const{error:o}=await m.from("events").update({event_tier:"PRO"}).eq("id",t);if(o)throw o;alert(`✅ BOOM! Transaksi sukses di-ACC.
Event "${a}" resmi menjadi PRO/EMAS!`),y()}catch(n){alert("Gagal menyetujui: "+n.message)}};window.rejectUpgrade=async e=>{if(confirm("Yakin ingin MENOLAK bukti bayar ini? Transaksi akan dibatalkan."))try{const{error:t}=await m.from("event_transactions").update({status:"REJECTED"}).eq("id",e);if(t)throw t;y()}catch(t){alert("Gagal menolak transaksi: "+t.message)}};function q(e){const t=document.getElementById("queueTableBody");if(document.getElementById("badgeQueue").innerText=`${e?e.length:0} Pending`,!e||e.length===0){t.innerHTML='<tr><td colspan="4" class="p-8 text-center text-slate-500 font-bold">Tidak ada antrian verifikasi awal.</td></tr>';return}let a="";e.forEach(n=>{var r;const o=(r=n.clubs)!=null&&r.club_name?`<span class="text-slate-300 font-medium">${n.clubs.club_name}</span>`:'<span class="px-2 py-0.5 bg-rose-500/20 text-rose-400 border border-rose-500/40 rounded text-[10px] font-bold">⚠️ Tanpa Klub</span>';a+=`
            <tr class="hover:bg-slate-800 transition-colors">
                <td class="p-4">
                    <p class="font-extrabold text-white">${n.full_name}</p>
                    <p class="text-xs font-mono text-emerald-400 mt-0.5">${n.f1_id}</p>
                </td>
                <td class="p-4">${o}</td>
                <td class="p-4">
                    <div class="flex gap-2">
                        <a href="${n.foto_url}" target="_blank" class="px-2 py-1 bg-blue-900/50 text-blue-400 rounded text-[10px] font-bold hover:bg-blue-900 transition border border-blue-800">📸 Lihat Foto</a>
                        <a href="${n.akta_url}" target="_blank" class="px-2 py-1 bg-purple-900/50 text-purple-400 rounded text-[10px] font-bold hover:bg-purple-900 transition border border-purple-800">📄 Lihat Akta</a>
                    </div>
                </td>
                <td class="p-4 text-center">
                    <button onclick="approveAthlete('${n.f1_id}')" class="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs shadow-lg transition transform hover:scale-105">✅ APPROVE</button>
                </td>
            </tr>
        `}),t.innerHTML=a}function Q(e){const t=document.getElementById("editQueueTableBody");if(document.getElementById("badgeEditQueue").innerText=`${e?e.length:0} Pending`,!e||e.length===0){t.innerHTML='<tr><td colspan="5" class="p-8 text-center text-slate-500 font-bold">Tidak ada usulan perubahan data. Server aman! ☕</td></tr>';return}let a="";e.forEach(n=>{var s;const o=n.athletes||{},r=((s=o==null?void 0:o.clubs)==null?void 0:s.club_name)||"Tanpa Klub";a+=`
            <tr class="hover:bg-slate-800 transition-colors">
                <td class="p-4">
                    <p class="font-mono font-bold text-amber-400">${n.f1_id}</p>
                    <p class="text-[10px] text-slate-500 mt-1">${r}</p>
                </td>
                <td class="p-4 bg-red-950/20 border-r border-slate-700">
                    <p class="text-sm font-bold text-slate-300 line-through">${o.full_name||"N/A"}</p>
                    <p class="text-xs text-slate-500 mt-0.5">${o.gender||"N/A"} • ${o.dob||"N/A"}</p>
                </td>
                <td class="p-4 bg-emerald-950/20">
                    <p class="text-sm font-extrabold text-emerald-400">${n.new_name}</p>
                    <p class="text-xs text-emerald-600 mt-0.5">${n.new_gender} • ${n.new_dob}</p>
                </td>
                <td class="p-4">
                    <a href="${n.new_akta_url}" target="_blank" class="px-3 py-1.5 bg-purple-900/50 text-purple-400 rounded text-[10px] font-bold hover:bg-purple-900 transition border border-purple-800 inline-block">📄 Cek Akta</a>
                </td>
                <td class="p-4 text-center space-x-2">
                    <button onclick="rejectEdit(${n.id})" class="px-3 py-1.5 bg-slate-700 hover:bg-red-600 text-white font-bold rounded-lg text-xs shadow-lg transition">TOLAK</button>
                    <button onclick="approveEdit(${n.id}, '${n.f1_id}', '${n.new_name}', '${n.new_dob}', '${n.new_gender}', '${n.new_foto_url}', '${n.new_akta_url}')" class="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs shadow-lg transition transform hover:scale-105">✅ ACC</button>
                </td>
            </tr>
        `}),t.innerHTML=a}function S(e){const t=document.getElementById("unboundAthleteTableBody"),a=document.getElementById("badgeUnboundQueue"),n=document.getElementById("unboundCountInfo"),o=document.getElementById("btnPrevUnbound"),r=document.getElementById("btnNextUnbound"),s=document.getElementById("pageInfoUnbound"),l=window.allUnboundAthletes?window.allUnboundAthletes.length:0;if(a&&(a.innerText=`${l} Atlet`),!e||e.length===0){t.innerHTML='<tr><td colspan="5" class="p-8 text-center text-slate-500 font-bold">Semua atlet sudah terikat ke club! 🎉</td></tr>',n&&(n.innerText="Menampilkan 0 atlet tanpa klub."),o&&(o.disabled=!0),r&&(r.disabled=!0),s&&(s.innerText="Page 1 of 1");return}const p=Math.ceil(e.length/G);k>p&&(k=p),k<1&&(k=1);const f=(k-1)*G,d=f+G,i=e.slice(f,d),_=[...window.allClubsAdmin||[]].sort((u,x)=>(u.club_name||"").localeCompare(x.club_name||"")).map(u=>{const x=u.kota_asal?` (${u.kota_asal})`:"";return`<option value="${u.id}">${u.club_name}${x}</option>`}).join("");let I="";if(i.forEach((u,x)=>{const T=f+x+1,g=u.is_verified?'<span class="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded text-[10px] font-black uppercase tracking-wider">✅ Verified</span>':'<span class="px-2.5 py-1 bg-slate-700/60 text-slate-400 border border-slate-600 rounded text-[10px] font-bold uppercase tracking-wider">⏳ Pending</span>';I+=`
            <tr class="hover:bg-slate-700/40 transition-colors">
                <td class="p-4 text-center text-slate-500 font-bold">${T}</td>
                <td class="p-4">
                    <a href="/f1-id.html?id=${u.f1_id}" target="_blank" class="font-extrabold text-white hover:text-cyan-400 transition-colors">${u.full_name}</a>
                    <div class="flex items-center gap-2 mt-0.5 text-xs">
                        <span class="font-mono text-cyan-400 font-bold">${u.f1_id}</span>
                        <span class="text-slate-600">•</span>
                        <span class="text-slate-400">${u.gender||"-"} (${u.dob||"-"})</span>
                    </div>
                </td>
                <td class="p-4 text-center">${g}</td>
                <td class="p-4">
                    <select id="clubSelect_${u.f1_id}" class="bg-slate-900 border border-slate-600 text-xs font-bold rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block w-full min-w-[220px] p-2.5 text-white">
                        <option value="">-- Pilih Club Tujuan --</option>
                        ${_}
                    </select>
                </td>
                <td class="p-4 text-center">
                    <button id="btnLink_${u.f1_id}" onclick="linkAthleteToClub('${u.f1_id}')" class="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-black rounded-lg text-xs shadow-lg transition transform hover:scale-105">
                        🔗 Tautkan
                    </button>
                </td>
            </tr>
        `}),t.innerHTML=I,n){const u=Math.min(d,e.length);n.innerText=`Menampilkan ${f+1}-${u} dari total ${e.length} atlet tanpa klub.`}s&&(s.innerText=`Page ${k} of ${p}`),o&&(o.disabled=k===1),r&&(r.disabled=k===p)}window.linkAthleteToClub=async e=>{const t=document.getElementById(`clubSelect_${e}`),a=document.getElementById(`btnLink_${e}`);if(!t)return;const n=t.value;if(!n){alert("Pilih club tujuan terlebih dahulu!"),t.focus();return}const o=(window.allClubsAdmin||[]).find(l=>String(l.id)===String(n)),r=(window.allUnboundAthletes||[]).find(l=>l.f1_id===e);if(!o){alert("Data club tidak ditemukan. Coba muat ulang halaman.");return}const s=r?`${r.full_name} (${e})`:e;if(confirm(`Yakin ingin menautkan atlet:

🏊 ${s}

Ke dalam club:
🏢 ${o.club_name}?`)){a&&(a.disabled=!0,a.innerText="⏳ Menautkan...");try{const{error:l}=await m.from("athletes").update({club_id:o.id,owner_id:o.owner_id||null}).eq("f1_id",e);if(l)throw l;alert(`✅ Berhasil! ${s} kini resmi terdaftar di ${o.club_name}.`),y()}catch(l){alert("Gagal menautkan atlet: "+l.message),a&&(a.disabled=!1,a.innerText="🔗 Tautkan")}}};function D(e){const t=document.getElementById("clubTableBody"),a=document.getElementById("clubCountInfo"),n=document.getElementById("btnPrevClub"),o=document.getElementById("btnNextClub"),r=document.getElementById("pageInfoClub");if(!e||e.length===0){t.innerHTML='<tr><td colspan="7" class="p-8 text-center text-slate-500 font-bold">Tidak ada klub ditemukan.</td></tr>',a&&(a.innerText="Menampilkan 0 klub."),n&&(n.disabled=!0),o&&(o.disabled=!0),r&&(r.innerText="Page 1 of 1");return}const s=Math.ceil(e.length/M);w>s&&(w=s),w<1&&(w=1);const l=(w-1)*M,p=l+M,f=e.slice(l,p);let d="";if(f.forEach((i,E)=>{const _=l+E+1,I=i.kota_asal?`${$(i.kota_asal)}, ${$(i.provinsi||"")}`:$(i.provinsi)||"Belum diatur",u=i.athlete_count||0,T=i.event_tier==="PRO"?'<span class="px-2 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/50 rounded text-[10px] font-black tracking-widest uppercase">PRO</span>':'<span class="px-2 py-1 bg-slate-700/50 text-slate-400 border border-slate-600 rounded text-[10px] font-bold tracking-widest uppercase">BASIC</span>';d+=`
            <tr class="hover:bg-slate-700/50 transition-colors">
                <td class="p-4 text-center text-slate-500 font-bold">${_}</td>
                <td class="p-4">
                    <p class="font-extrabold text-white">${$(i.club_name)}</p>
                    <p class="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">${$(i.short_name)||"NO-TAG"} • ID #${i.id}</p>
                </td>
                <td class="p-4 text-center font-mono font-bold text-emerald-400">${u} Atlet</td>
                <td class="p-4 text-slate-400 text-xs">${I}</td>
                <td class="p-4 text-slate-300 font-bold flex items-center gap-2">
                    <span class="text-lg">👤</span> ${$(i.coach_name)||"Belum diisi"}
                </td>
                <td class="p-4 text-center">${T}</td>
                <td class="p-4 text-center">
                    <div class="inline-flex items-center gap-1.5">
                        <button onclick="openGodClubModal('${i.id}')" class="px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/40 font-black rounded-lg text-xs transition">
                            ⚡ Kelola
                        </button>
                        <button onclick="openClubDashboardGodMode('${i.id}')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-lg text-xs shadow transition">
                            👁️ Dashboard
                        </button>
                    </div>
                </td>
            </tr>
        `}),t.innerHTML=d,a){const i=Math.min(p,e.length);a.innerText=`Menampilkan ${l+1}-${i} dari total ${e.length} klub.`}r&&(r.innerText=`Page ${w} of ${s}`),n&&(n.disabled=w===1),o&&(o.disabled=w===s)}window.approveAthlete=async e=>{if(confirm(`Yakin ingin ACC aktivasi F1 ID: ${e}?`))try{const{error:t}=await m.from("athletes").update({is_verified:!0}).eq("f1_id",e);if(t)throw t;alert("Boom! F1 ID berhasil diaktifkan."),y()}catch(t){alert("Gagal ACC: "+t.message)}};window.approveEdit=async(e,t,a,n,o,r,s)=>{if(confirm(`Yakin ACC revisi untuk ${t}? Sistem akan DITIMPA & F1 ID akan di-update otomatis!`))try{let l=t;const p=n.split("-")[0];if(p&&p.length===4){const E=p.substring(2,4),_=t.substring(5);l=`F1-${E}${_}`}const f=String(a||"").replace(/👑/g,"").trim(),{error:d}=await m.from("athletes").update({f1_id:l,full_name:f,dob:n,gender:o,foto_url:r,akta_url:s,is_verified:!0}).eq("f1_id",t);if(d)throw d;const{error:i}=await m.from("f1_edit_requests").update({status:"APPROVED"}).eq("id",e);if(i)throw i;alert(`BAM! Data berhasil diubah!
F1 ID otomatis di-update menjadi: ${l}`),y()}catch(l){console.error(l),alert("Gagal ACC Edit: "+l.message)}};window.rejectEdit=async e=>{if(confirm("Tolak pengajuan perubahan data ini?"))try{const{error:t}=await m.from("f1_edit_requests").update({status:"REJECTED"}).eq("id",e);if(t)throw t;y()}catch(t){alert("Gagal menolak: "+t.message)}};window.openClubDashboardGodMode=e=>{const t=(window.allClubsAdmin||[]).find(a=>String(a.id)===String(e));if(!t)return alert("Data klub tidak ditemukan.");sessionStorage.setItem("scs_god_club_id",String(t.id)),sessionStorage.setItem("aztec_key","buka_sesame"),window.open(`/dashboard.html?god_club_id=${encodeURIComponent(t.id)}`,"_blank")};function j(){const e=document.getElementById("btnGodToggleClubTier");if(!e||!h)return;h.event_tier==="PRO"?(e.className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-amber-300 border border-amber-500/40 font-black rounded-xl text-xs shadow transition",e.innerText="Status: PRO 👑 (Klik ubah ke BASIC)"):(e.className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-xs shadow transition",e.innerText="Status: BASIC (Klik Upgrade PRO ⚡)")}window.openGodClubModal=async e=>{const t=(window.allClubsAdmin||[]).find(o=>String(o.id)===String(e));if(!t)return alert("Data klub tidak ditemukan.");h={...t};const a=document.getElementById("modalGodClub");if(!a)return;document.getElementById("godModalClubIdTag").innerText=`ID #${t.id}`,document.getElementById("godModalClubTitle").innerText=t.club_name||"Detail Klub",document.getElementById("godEditClubName").value=t.club_name||"",document.getElementById("godEditShortName").value=t.short_name||"",document.getElementById("godEditCoachName").value=t.coach_name||"",document.getElementById("godEditContactWa").value=t.contact_wa||"",document.getElementById("godEditKota").value=t.kota_asal||"",document.getElementById("godEditProvinsi").value=t.provinsi||"",document.getElementById("godSearchClubAthlete").value="",j();const n=document.getElementById("godClubAthletesList");n.innerHTML='<p class="p-4 text-center text-xs text-slate-400">Memuat atlet klub...</p>',a.classList.remove("hidden");try{const{data:o,error:r}=await m.from("athletes").select("*").eq("club_id",t.id).order("full_name",{ascending:!0});if(r)throw r;C=o||[],document.getElementById("godModalAthleteCount").innerText=C.length,O(C)}catch(o){n.innerHTML=`<p class="p-4 text-center text-xs text-red-400">Gagal memuat atlet: ${$(o.message)}</p>`}};function O(e){const t=document.getElementById("godClubAthletesList");if(t){if(!e||e.length===0){t.innerHTML='<p class="p-4 text-center text-xs text-slate-500">Belum ada atlet terdaftar di klub ini.</p>';return}t.innerHTML=e.map(a=>{const n=a.is_verified?'<span class="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded text-[10px] font-bold">✅ Verified</span>':`<button onclick="godQuickVerifyAthlete('${a.f1_id}')" class="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded text-[10px] font-black transition">⚡ ACC Verify</button>`;return`
            <div class="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-900/80">
                <div>
                    <a href="/f1-id.html?id=${a.f1_id}" target="_blank" class="text-xs font-extrabold text-white hover:text-cyan-400">${$(a.full_name)}</a>
                    <p class="text-[11px] font-mono text-slate-400">${a.f1_id} • ${a.gender||"-"} • ${a.dob||"-"}</p>
                </div>
                <div class="flex items-center gap-2">
                    ${n}
                    <button onclick="godUnlinkAthlete('${a.f1_id}')" class="px-2.5 py-1 bg-red-500/20 hover:bg-red-600 text-red-300 hover:text-white rounded text-[10px] font-bold transition">
                        Lepas Klub
                    </button>
                </div>
            </div>
        `}).join("")}}window.godQuickVerifyAthlete=async e=>{try{const{error:t}=await m.from("athletes").update({is_verified:!0}).eq("f1_id",e);if(t)throw t;const a=C.find(n=>n.f1_id===e);a&&(a.is_verified=!0),O(C),y()}catch(t){alert("Gagal verifikasi atlet: "+t.message)}};window.godUnlinkAthlete=async e=>{if(confirm(`Lepaskan atlet ${e} dari klub ini? Atlet akan masuk ke daftar "Atlet Belum Terikat Club".`))try{const{error:t}=await m.from("athletes").update({club_id:null,owner_id:null}).eq("f1_id",e);if(t)throw t;C=C.filter(a=>a.f1_id!==e),document.getElementById("godModalAthleteCount").innerText=C.length,O(C),y()}catch(t){alert("Gagal melepas atlet: "+t.message)}};function N(e){const t=document.getElementById("eventsGodTableBody"),a=document.getElementById("eventsGodCountInfo"),n=document.getElementById("btnPrevEventsGod"),o=document.getElementById("btnNextEventsGod"),r=document.getElementById("pageInfoEventsGod");if(!t)return;if(!e||e.length===0){t.innerHTML='<tr><td colspan="5" class="p-8 text-center text-slate-500 font-bold">Tidak ada event ditemukan.</td></tr>',a&&(a.innerText="Menampilkan 0 event."),n&&(n.disabled=!0),o&&(o.disabled=!0),r&&(r.innerText="Page 1 of 1");return}const s=Math.ceil(e.length/U);v>s&&(v=s),v<1&&(v=1);const l=(v-1)*U,p=l+U,f=e.slice(l,p);if(t.innerHTML=f.map((d,i)=>{const E=l+i+1,_=d.event_tier==="PRO",I=!!d.is_closed,u=d.subdomain?`https://${d.subdomain}.f1swimming.com`:"#",x=_?`<button onclick="godToggleEventTier('${d.id}', 'BASIC')" class="px-2.5 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/50 rounded text-[10px] font-black uppercase hover:bg-amber-500 hover:text-slate-950 transition">PRO 👑</button>`:`<button onclick="godToggleEventTier('${d.id}', 'PRO')" class="px-2.5 py-1 bg-slate-700/60 text-slate-300 border border-slate-600 rounded text-[10px] font-bold uppercase hover:bg-amber-500 hover:text-slate-950 transition">BASIC</button>`,T=I?`<button onclick="godToggleEventClosed('${d.id}', false)" class="px-2.5 py-1 bg-red-500/20 text-red-400 border border-red-500/40 rounded text-[10px] font-black uppercase hover:bg-emerald-600 hover:text-white transition">⛔ TUTUP</button>`:`<button onclick="godToggleEventClosed('${d.id}', true)" class="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded text-[10px] font-black uppercase hover:bg-red-600 hover:text-white transition">🟢 BUKA</button>`;return`
            <tr class="hover:bg-slate-700/40 transition-colors">
                <td class="p-4 text-center text-slate-500 font-bold">${E}</td>
                <td class="p-4">
                    <p class="font-extrabold text-white">${$(d.event_name)}</p>
                    <a href="${u}" target="_blank" class="text-[11px] font-mono text-cyan-400 hover:underline">${$(d.subdomain||"-")}.f1swimming.com</a>
                </td>
                <td class="p-4 text-center">${x}</td>
                <td class="p-4 text-center">${T}</td>
                <td class="p-4 text-center">
                    <div class="inline-flex items-center gap-1.5">
                        <a href="/event-dashboard.html?id=${d.id}" target="_blank" class="px-2.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-[11px] transition">Panel Event</a>
                        <a href="/event-peserta.html?id=${d.id}" target="_blank" class="px-2.5 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold rounded-lg text-[11px] transition">Peserta</a>
                        <a href="/sponsor/simulation.html?id=${d.id}" onclick="sessionStorage.setItem('aztec_key', 'buka_sesame')" target="_blank" class="px-2.5 py-1.5 bg-purple-600/80 hover:bg-purple-500 text-white font-bold rounded-lg text-[11px] transition">🧪 Simulasi</a>
                    </div>
                </td>
            </tr>
        `}).join(""),a){const d=Math.min(p,e.length);a.innerText=`Menampilkan ${l+1}-${d} dari total ${e.length} event.`}r&&(r.innerText=`Page ${v} of ${s}`),n&&(n.disabled=v===1),o&&(o.disabled=v===s)}window.godToggleEventTier=async(e,t)=>{if(confirm(`Ubah kasta event ID #${e} menjadi ${t}?`))try{const{error:a}=await m.from("events").update({event_tier:t}).eq("id",e);if(a)throw a;y()}catch(a){alert("Gagal ubah kasta event: "+a.message)}};window.godToggleEventClosed=async(e,t)=>{if(confirm(`Yakin ingin ${t?"MENUTUP":"MEMBUKA KEMBALI"} pendaftaran event ID #${e}?`))try{const{error:n}=await m.from("events").update({is_closed:t}).eq("id",e);if(n)throw n;y()}catch(n){alert("Gagal ubah status pendaftaran event: "+n.message)}};
