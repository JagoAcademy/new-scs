import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as N}from"./supabase-d7f51e06.js";function ie(t){const e=String(t.f1_id||"").trim().toUpperCase();if(e)return`F1:${e}`;const n=String(t.nama_peserta||"").trim().toUpperCase(),a=String(t.klub_asal||"INDIVIDU").trim().toUpperCase(),r=String(t.kelompok_umur||"").trim().toUpperCase(),o=String(t.gender||"").trim().toUpperCase();return`GUEST:${n}|${a}|${r}|${o}`}let E=10,_=null,k=null,H=[],u=[],M=1,F=!0;const P=500;function Y(){let t=0;return u.forEach(e=>{t+=C(e).length}),t}function X(){const t=Y(),e=document.getElementById("badgeKuotaLintasan"),n=document.getElementById("bannerLimitLintasan"),a=document.getElementById("textLimitLintasanDetail");e&&(F?(e.innerText=`${t} Lintasan`,e.className="text-emerald-300 ml-1 bg-emerald-950/80 border border-emerald-500/40 px-2 py-0.5 rounded text-[10px]"):t>P?(e.innerText=`${t} / ${P} Lintasan (Limit)`,e.className="text-red-200 ml-1 bg-red-900 border border-red-400 px-2 py-0.5 rounded text-[10px] animate-pulse"):(e.innerText=`${t} / ${P} Lintasan (Free)`,e.className="text-amber-300 ml-1 bg-slate-800 border border-slate-600 px-2 py-0.5 rounded text-[10px]")),n&&(!F&&t>P?(n.classList.remove("hidden"),a&&(a.innerHTML=`Total lintasan terpakai saat ini <strong>${t} lintasan</strong> (melebihi batas Free <strong>${P} lintasan</strong>). Upgrade ke <strong>Event Pro</strong> untuk mengunci Start List & mencetak PDF.`)):n.classList.add("hidden"))}function Q(){if(_)try{localStorage.setItem(`scs_book_draft_${_}`,JSON.stringify({startEventNumber:M,orderOfEvents:u}))}catch{}}window.bukaModalPaywallBook=function(){const t=Y(),e=document.getElementById("modalPaywallProBook"),n=document.getElementById("paywallBookSummary");n&&(n.innerHTML=`Susunan acara Anda saat ini memiliki <strong>${t} lintasan</strong> (melebihi batas maksimal <strong>${P} lintasan</strong> pada paket Free). Susunan acara Anda sudah tersimpan otomatis di browser ini.`),e&&(e.classList.remove("hidden"),e.classList.add("flex"))};window.tutupModalPaywallBook=function(){const t=document.getElementById("modalPaywallProBook");t&&(t.classList.add("hidden"),t.classList.remove("flex"))};window.keHalamanUpgradePro=function(){Q(),window.location.href=`/event-dashboard.html?id=${_}&upgrade=1`};const le=[{value:"Sesi Pagi",label:"🌅 Sesi Pagi"},{value:"Sesi Siang",label:"☀️ Sesi Siang"},{value:"Sesi Sore",label:"🌇 Sesi Sore"},{value:"Sesi Malam",label:"🌙 Sesi Malam"}],j="scs_book_tutorial_seen_v2";window.bukaModalTutorial=function(){const t=document.getElementById("modalTutorialBuku");if(!t)return;const e=document.getElementById("chkHideTutorialAuto");e&&(e.checked=localStorage.getItem(j)==="true"),t.classList.remove("hidden"),t.classList.add("flex")};window.tutupModalTutorial=function(){const t=document.getElementById("modalTutorialBuku"),e=document.getElementById("chkHideTutorialAuto");e&&e.checked?localStorage.setItem(j,"true"):e&&!e.checked&&localStorage.removeItem(j),t&&(t.classList.add("hidden"),t.classList.remove("flex"))};document.addEventListener("DOMContentLoaded",async()=>{const t=document.getElementById("btnToggleView"),e=document.getElementById("viewportMeta"),n=document.getElementById("iconDesktop"),a=document.getElementById("iconMobile");let r=localStorage.getItem("scs_desktop_mode")==="true";function o(){e&&(r?(e.setAttribute("content","width=1280"),n&&n.classList.add("hidden"),a&&a.classList.remove("hidden")):(e.setAttribute("content","width=1280"),n&&n.classList.remove("hidden"),a&&a.classList.add("hidden")))}o(),t&&t.addEventListener("click",()=>{r=!r,localStorage.setItem("scs_desktop_mode",r),o()});const m=document.getElementById("selectStartEventNumber");m&&m.addEventListener("change",d=>{M=parseInt(d.target.value,10)||1,B(),S()});const s=new URLSearchParams(window.location.search);_=s.get("id");const i=s.get("lanes");if(i&&(E=parseInt(i,10)||10),document.getElementById("infoLintasan").innerText=`${E} Lintasan`,!_){alert("ID Event tidak ditemukan!");return}try{const{data:d,error:p}=await N.from("events").select("*").eq("id",_).single();if(p)throw p;if(k=d,F=!0,d){document.getElementById("coverTitle").innerText=d.event_name||"EVENT TANPA NAMA";const f=document.getElementById("contentTitle");f&&(f.innerText=d.event_name||"EVENT TANPA NAMA");let h="Jadwal belum dikonfirmasi";const l=d.start_date||d.event_date||d.tanggal;if(l)try{const b=new Date(l);isNaN(b.getTime())||(h=b.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}catch{}document.getElementById("coverDate").innerText=h;const g=d.config||{},T=d.kota||"",c=d.provinsi||"",v=g.nama_kolam||"";let y="";v&&(y+=`${v} - `),T&&c?y+=`${T}, ${c}`:(T||c)&&(y+=`${T}${c}`),document.getElementById("coverLocation").innerText=y||"Lokasi belum dikonfirmasi",await de()}await W(!1);try{const f=JSON.parse(localStorage.getItem(`scs_book_draft_${_}`)||"null");if(f&&Array.isArray(f.orderOfEvents)&&f.orderOfEvents.length>0){u=f.orderOfEvents,M=Number(f.startEventNumber)>=101?101:1;const h=document.getElementById("selectStartEventNumber");h&&(h.value=String(M)),B(),S()}}catch{}X(),localStorage.getItem(j)!=="true"&&window.bukaModalTutorial()}catch(d){alert("Gagal memuat data: "+d.message)}});let z={},D=[];function V(t){return{main:1,platinum:2,gold:3,silver:4,bronze:5}[String(t||"").toLowerCase()]||4}async function de(){var t;try{const{data:e}=await N.from("event_sponsors").select("*").eq("event_id",_).maybeSingle(),n=document.getElementById("coverSponsors"),a=document.getElementById("coverMainSponsor"),r=document.getElementById("contentMainSponsorHeader"),o=document.getElementById("coverBronzeFooter");if(!e||!e.sponsor_ids||e.sponsor_ids.length===0){n.innerHTML='<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>',a&&a.classList.add("hidden"),r&&r.classList.add("hidden"),o&&o.classList.add("hidden");return}const{data:m}=await N.from("master_sponsors").select("*").in("id",e.sponsor_ids);if(!m||m.length===0){n.innerHTML='<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>';return}z={...((t=k==null?void 0:k.config)==null?void 0:t.sponsor_tiers)||{},...(e==null?void 0:e.sponsor_tiers)||{}};const s=m.map(l=>{const g=String(z[String(l.id)]||"silver").toLowerCase();return{...l,_tier:g}}).sort((l,g)=>V(l._tier)-V(g._tier));D=s;const i=s.filter(l=>l._tier==="main"),d=s.filter(l=>["platinum","gold","silver"].includes(l._tier)),p=s.filter(l=>l._tier==="bronze"),f=document.getElementById("coverSpecialSponsorLabel"),h=(l,g)=>`
            <div class="flex items-center justify-center">
                <img src="${l.logo_url}"
                     alt="${l.sponsor_name}"
                     class="${g} transition-transform hover:scale-105"
                     onerror="this.onerror=null; this.outerHTML='<div class=\\'bg-white border border-slate-200 px-2.5 py-1 rounded text-[10px] font-black text-slate-600 uppercase\\'>${l.sponsor_name}</div>';">
            </div>`;a&&(i.length>0?(a.classList.remove("hidden"),a.innerHTML=`
                    <div class="sponsor-main-banner">
                        <span class="block text-[8px] font-black text-amber-800 uppercase tracking-widest mb-1.5">
                            👑 PRESENTED BY • MAIN SPONSOR
                        </span>
                        <div class="flex items-center justify-center gap-6 flex-wrap">
                            ${i.map(l=>h(l,"")).join("")}
                        </div>
                    </div>
                `):a.classList.add("hidden")),r&&(i.length>0?(r.classList.remove("hidden"),r.classList.add("flex"),r.innerHTML=`
                    <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
                    ${i.map(l=>`<img src="${l.logo_url}" alt="${l.sponsor_name}" class="h-8 w-auto max-w-[115px] object-contain" onerror="this.style.display='none'">`).join("")}
                `):r.classList.add("hidden")),u.length>0&&S(),d.length>0?(f&&f.classList.remove("hidden"),n.innerHTML=d.map(l=>{const g=l._tier==="platinum"?"sp-tier-platinum":l._tier==="gold"?"sp-tier-gold":"sp-tier-silver";return h(l,g)}).join("")):(f&&f.classList.add("hidden"),n.innerHTML=i.length===0&&p.length===0?'<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>':""),o&&(p.length>0?(o.classList.remove("hidden"),o.classList.add("flex"),o.innerHTML=`
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Supporting Partners</p>
                    <div class="sponsor-bronze-footer-logos flex items-center justify-center gap-4 flex-wrap">
                        ${p.map(l=>h(l,"")).join("")}
                    </div>
                `):o.classList.add("hidden"))}catch{}}async function W(t=!1){const{data:e,error:n}=await N.from("event_registrations").select("*").eq("event_id",_).eq("status_pembayaran","Lunas");if(n)throw n;const a=e||[];ce(a);const r=new Set(a.map(ie)).size,o=document.getElementById("badgePesertaLunas");o&&(o.innerText=`${r} Atlet Lunas`),t&&(B(),S(),alert(`✅ Data peserta berhasil diperbarui!

• Total pendaftar Lunas: ${r} atlet (${H.length} nomor lomba).
• Urutan acara tetap terjaga. Klik "💾 Kunci Start List" untuk menyimpan hasil update ke database.`))}window.updatePesertaTerdaftar=async function(){const t=document.getElementById("btnUpdatePeserta");if(!t)return;const e=t.innerHTML;t.innerHTML="<span>⏳</span> Mengupdate Peserta...",t.disabled=!0;try{await W(!0)}catch(n){alert("Gagal memperbarui peserta terdaftar: "+n.message)}finally{t.innerHTML=e,t.disabled=!1}};function Z(){const t=Array.isArray(k==null?void 0:k.config_ku)?k.config_ku:[],e=Array.isArray(k==null?void 0:k.config_gaya)?k.config_gaya:[],n=Array.isArray(k==null?void 0:k.config_estafet)?k.config_estafet:[],a=[...t].sort((s,i)=>Number(i.tahunAkhir||0)-Number(s.tahunAkhir||0)),r=new Set,o=new Set,m=[];return a.forEach(s=>{s!=null&&s.nama&&o.add(s.nama)}),e.forEach(s=>{(s.jarak||[]).forEach(i=>{if(i.aktif===!1)return;const d=`${s.nama} ${i.nama}`.trim();r.add(d);const p=Array.isArray(i.blacklist_ku)?i.blacklist_ku:[];a.filter(h=>!p.includes(h.nama)).forEach(h=>{["Putra","Putri"].forEach(l=>{m.push({nomor:d,ku:h.nama,gender:l,isEstafet:!1})})})})}),n.forEach(s=>{(s.items||s.list||[]).forEach(d=>{const p=`${s.nama} ${d.jarak} (${d.jenis})`.trim();r.add(p),a.forEach(f=>{m.push({nomor:p,ku:f.nama,gender:d.jenis||"Mix",isEstafet:!0})})})}),{nomorOptions:r,kuOptions:o,combinations:m}}function ce(t){H=[];const{nomorOptions:e,kuOptions:n}=Z();t.forEach(s=>{Array.isArray(s.nomor_lomba)&&s.nomor_lomba.forEach(i=>{let d="",p="NT";typeof i=="object"&&i!==null?(d=i.gaya,p=i.seed_time||"NT"):d=i,d&&e.add(d),s.kelompok_umur&&n.add(s.kelompok_umur),H.push({id_pendaftaran:s.id,f1_id:s.f1_id,nama:s.nama_peserta,klub:s.klub_asal,gender:s.gender,ku:s.kelompok_umur,nomor_lomba:d,seed_time:p})})});const a=document.getElementById("buildNomor"),r=document.getElementById("buildKU"),o=a.value,m=r.value;a.innerHTML="",r.innerHTML="",Array.from(e).forEach(s=>{a.innerHTML+=`<option value="${s}">${s}</option>`}),Array.from(n).forEach(s=>{r.innerHTML+=`<option value="${s}">${s}</option>`}),o&&e.has(o)&&(a.value=o),m&&n.has(m)&&(r.value=m)}function C(t){return H.filter(e=>e.nomor_lomba!==t.nomor||e.ku!==t.ku?!1:!!(e.gender===t.gender||e.gender==="Regu/Tim"&&(t.isEstafet||t.nomor.toLowerCase().includes("estafet"))))}window.loadUrutanTersimpan=async function(){var t;try{const e=document.getElementById("btnLoadDB");e.innerHTML="<span>⏳</span> Memuat...";const{data:n,error:a}=await N.from("event_heats").select("sesi, event_number, nomor_lomba, kelompok_umur, gender").eq("event_id",_).order("event_number",{ascending:!0});if(a)throw a;if(!n||n.length===0)return e.innerHTML="<span>📥</span> Load Urutan Tersimpan",alert("Belum ada jadwal yang tersimpan di database.");if(u.length>0&&!confirm("Peringatan: Me-load data tersimpan akan menimpa susunan di layar saat ini. Lanjutkan?")){e.innerHTML="<span>📥</span> Load Urutan Tersimpan";return}let r=[],o=new Set;n.forEach(i=>{o.has(i.event_number)||(o.add(i.event_number),r.push(i))}),M=Number(((t=r[0])==null?void 0:t.event_number)||1)>=101?101:1;const s=document.getElementById("selectStartEventNumber");s&&(s.value=String(M)),u=r.map((i,d)=>({id:Date.now()+d+Math.random(),sesi:i.sesi||"Sesi Pagi",nomor:i.nomor_lomba,ku:i.kelompok_umur,gender:i.gender,isEstafet:String(i.nomor_lomba||"").toLowerCase().includes("estafet")})),B(),S(),e.innerHTML="<span>📥</span> Load Urutan Tersimpan"}catch(e){alert("Gagal memuat data tersimpan: "+e.message),document.getElementById("btnLoadDB").innerHTML="<span>📥</span> Load Urutan Tersimpan"}};window.autoGenerateSemua=function(){const{combinations:t}=Z();if(t.length===0&&H.length===0)return alert("Master Nomor Lomba & KU di Settings Lomba masih kosong. Silakan atur nomor lomba di menu Settings Lomba terlebih dahulu.");if(!(u.length>0&&!confirm("Susunan acara saat ini akan ditimpa dengan semua nomor lomba dari Settings Lomba. Lanjutkan?"))){if(u=[],t.length>0)t.forEach((e,n)=>{u.push({id:Date.now()+n+Math.random(),sesi:"Sesi Pagi",nomor:e.nomor,ku:e.ku,gender:e.gender,isEstafet:e.isEstafet})});else{let e=new Set,n=[];H.forEach(a=>{let r=`${a.nomor_lomba}|${a.gender}|${a.ku}`;e.has(r)||(e.add(r),n.push({nomor:a.nomor_lomba,gender:a.gender,ku:a.ku}))}),n.forEach((a,r)=>{u.push({id:Date.now()+r+Math.random(),sesi:"Sesi Pagi",nomor:a.nomor,ku:a.ku,gender:a.gender,isEstafet:!1})})}B(),S()}};window.kosongkanSemuaAcara=function(){confirm("Yakin ingin mereset seluruh daftar acara?")&&(u=[],B(),S())};window.tambahkanEventLomba=function(){const t=document.getElementById("buildSesi").value,e=document.getElementById("buildNomor").value,n=document.getElementById("buildKU").value,a=document.getElementById("buildGender").value;if(!e||!n)return alert("Pilih Nomor Lomba dan Kelompok Umur terlebih dahulu!");if(u.some(o=>o.nomor===e&&o.ku===n&&o.gender===a))return alert(`Kombinasi Lomba ini (${e}, ${a}, ${n}) sudah ditambahkan ke daftar!`);u.push({id:Date.now()+Math.random(),sesi:t,nomor:e,ku:n,gender:a,isEstafet:e.toLowerCase().includes("estafet")}),B(),S()};window.hapusEventLomba=function(t){u=u.filter(e=>e.id!==t),B(),S()};window.geserUrutanAcara=function(t,e){const n=t+e;if(n<0||n>=u.length)return;const a=u[t];u[t]=u[n],u[n]=a,B(),S()};window.ubahSesiAcara=function(t,e){u[t]&&(u[t].sesi=e,S())};function B(){Q(),X();const t=document.getElementById("listOrderEvents"),e=document.getElementById("countTotalEvents");if(e&&(e.innerText=u.length),t.innerHTML="",u.length===0){t.innerHTML='<li class="text-xs text-slate-400 text-center italic mt-10">Belum ada acara ditambahkan.</li>';return}u.forEach((n,a)=>{const r=M+a,o=C(n).length,m=o>0?"bg-emerald-100 text-emerald-800 border-emerald-200":"bg-slate-100 text-slate-500 border-slate-200",s=le.map(i=>`<option value="${i.value}" ${n.sesi===i.value?"selected":""}>${i.label}</option>`).join("");t.innerHTML+=`
        <li class="bg-white p-2.5 border border-slate-200 hover:border-blue-300 shadow-sm rounded-xl transition-all space-y-2">
            <div class="flex items-start justify-between gap-2">
                <div class="flex items-start gap-2.5 min-w-0">
                    <div class="px-2 py-1 rounded-lg bg-slate-900 text-amber-400 flex items-center justify-center shrink-0 font-mono text-[10px] font-black">
                        #${r}
                    </div>
                    <div class="min-w-0">
                        <p class="text-xs font-black text-slate-800 leading-snug truncate" title="${n.nomor}">${n.nomor}</p>
                        <div class="flex items-center gap-1.5 flex-wrap mt-0.5">
                            <span class="text-[10px] text-slate-500 font-bold">${n.ku} • ${n.gender}</span>
                            <span class="text-[9px] font-extrabold px-1.5 py-0.2 rounded border ${m}">👥 ${o}</span>
                        </div>
                    </div>
                </div>
                <button onclick="hapusEventLomba(${n.id})" title="Hapus Acara" class="text-slate-400 hover:text-red-600 transition-colors p-1.5 shrink-0 bg-slate-50 hover:bg-red-50 rounded-lg border border-slate-200/70 cursor-pointer">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
            </div>

            <div class="flex items-center justify-between gap-1.5 pt-1.5 border-t border-slate-100">
                <select onchange="ubahSesiAcara(${a}, this.value)" class="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-[10px] font-bold text-slate-700 outline-none focus:border-blue-400 cursor-pointer">
                    ${s}
                </select>
                <div class="flex items-center gap-1 shrink-0">
                    <button type="button" onclick="geserUrutanAcara(${a}, -1)" ${a===0?"disabled":""} title="Geser Naik" class="px-2 py-1 rounded bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-700 text-[10px] font-black disabled:opacity-30 cursor-pointer">
                        ▲
                    </button>
                    <button type="button" onclick="geserUrutanAcara(${a}, 1)" ${a===u.length-1?"disabled":""} title="Geser Turun" class="px-2 py-1 rounded bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-700 text-[10px] font-black disabled:opacity-30 cursor-pointer">
                        ▼
                    </button>
                </div>
            </div>
        </li>`})}function ee(t,e){if(t===0)return[];let n=Math.ceil(t/e),a=Array(n).fill(e),r=n*e-t,o=Math.min(n,2),m=0;for(;r>0;)a[m%o]--,r--,m++;return a}function te(t){let e=[],n=Math.floor((t+1)/2),a=!0,r=n,o=n+1;e.push(n);for(let m=1;m<t;m++)a&&o<=t?(e.push(o),o++):!a&&r-1>=1?(r--,e.push(r)):o<=t?(e.push(o),o++):(r--,e.push(r)),a=!a;return e}function J(t,e,n,a){const r=e.length>0?`<div class="flex items-center gap-2 border-r border-slate-300 pr-3">
            <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
            ${e.map(o=>`<img src="${o.logo_url}" alt="${o.sponsor_name}" class="h-8 w-auto max-w-[115px] object-contain" onerror="this.style.display='none'">`).join("")}
           </div>`:"";return`
        <div class="flex justify-between items-center gap-4 border-b-2 border-black pb-2.5 mb-4 px-1">
            <div class="text-left flex-1 min-w-0">
                <h1 class="text-base font-black uppercase text-black tracking-tight truncate">${t}</h1>
                <p class="text-[9px] font-bold text-slate-500 mt-0.5 uppercase">Buku Acara Resmi (Official Start List)</p>
            </div>
            <div class="flex items-center gap-3 shrink-0">
                ${r}
                <div class="text-right pr-1">
                    <p class="text-xs font-black text-slate-900 tracking-wide">Halaman ${n} dari ${a}</p>
                    <p class="text-[9px] font-mono font-bold text-slate-500">f1swimming.com • SCS</p>
                </div>
            </div>
        </div>
    `}function S(){const t=document.getElementById("heatContainer"),e=document.getElementById("coverPageNumber"),n=(k==null?void 0:k.event_name)||"EVENT TANPA NAMA",a=D.filter(c=>c._tier==="main");if(u.length===0){e&&(e.innerText="Halaman 1 dari 2"),t.innerHTML=`
            <div class="a4-page content-page">
                ${J(n,a,2,2)}
                <div class="text-center p-10 text-slate-400 font-bold border-2 border-dashed border-slate-300 rounded-xl print-hidden">
                    👈 Gunakan Panel Builder di sebelah kiri untuk menyusun Buku Acara.
                </div>
            </div>`;return}let r=te(E);const o=248,m=[[]];let s=m[0],i=18;const d=(c,v)=>{s.length>0&&i+v>o&&(s=[],m.push(s),i=18),s.push(c),i+=v};let p={};u.forEach((c,v)=>{p[c.sesi]||(p[c.sesi]=[]),p[c.sesi].push({...c,eventNumber:M+v})});const f=D.filter(c=>c._tier==="main"||c._tier==="platinum"),h=f.length>0,l=h?`<div class="bg-amber-50/80 border border-amber-200 px-3 py-1.5 mb-3 rounded-b-md flex items-center justify-between gap-2">
            <span class="text-[8px] font-black text-amber-900 uppercase tracking-widest">👑 Session Presented By:</span>
            <div class="flex items-center gap-3 flex-wrap">
                ${f.map(c=>`<img src="${c.logo_url}" alt="${c.sponsor_name}" class="${c._tier==="main"?"h-7":"h-4"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
            </div>
           </div>`:"";Object.keys(p).forEach(c=>{const v=`
            <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-sm ${h?"mb-0 rounded-t-md":"mb-3 rounded-md"} print:rounded-none">
                --- ${c} ---
            </div>${l}`,y=h?23:12,b=p[c][0],ne=(b?C(b):[]).length===0?14:17+Math.max(E,3)*7.2;s.length>0&&i+y+ne>o&&(s=[],m.push(s),i=18),s.push(v),i+=y,p[c].forEach($=>{let U=C($);if(U.sort((I,A)=>I.seed_time==="NT"&&A.seed_time==="NT"?I.nama.localeCompare(A.nama):I.seed_time==="NT"?-1:A.seed_time==="NT"?1:A.seed_time.localeCompare(I.seed_time)),U.length===0){d(`
                <div class="avoid-break mb-3 p-3 rounded-lg border border-dashed border-amber-300 bg-amber-50/60 flex justify-between items-center">
                    <span class="text-xs font-extrabold text-slate-800 uppercase">Event #${$.eventNumber}: ${$.nomor} - ${$.gender} - ${$.ku}</span>
                    <span class="text-[11px] text-amber-700 font-bold italic">Belum ada peserta Lunas</span>
                </div>`,14);return}let q=ee(U.length,E),K=0;q.forEach((I,A)=>{let ae=A+1,se=q.length,O="",R=U.slice(K,K+I);K+=I,R.sort((x,w)=>x.seed_time==="NT"&&w.seed_time==="NT"?x.nama.localeCompare(w.nama):x.seed_time==="NT"?1:w.seed_time==="NT"?-1:x.seed_time.localeCompare(w.seed_time));let G={};for(let x=0;x<I;x++){let w=r[x];G[w]=R[x]}for(let x=1;x<=E;x++)if(G[x]){const w=G[x];O+=`
                        <tr class="border-b border-slate-200 text-xs text-slate-800">
                            <td class="py-1.5 px-2 text-center font-bold">${x}</td>
                            <td class="py-1.5 px-2 font-bold truncate max-w-0" title="${w.nama.toUpperCase()}">${w.nama.toUpperCase()}</td>
                            <td class="py-1.5 px-2 font-medium text-slate-600 truncate max-w-0 uppercase" title="${w.klub}">${w.klub}</td>
                            <td class="py-1.5 px-2 text-center font-mono text-slate-500">${w.seed_time}</td>
                        </tr>`}else O+=`
                        <tr class="border-b border-slate-200 text-xs text-slate-300">
                            <td class="py-1.5 px-2 text-center">${x}</td>
                            <td class="py-1.5 px-2 italic truncate max-w-0">--- Kosong ---</td>
                            <td class="py-1.5 px-2 truncate max-w-0"></td>
                            <td class="py-1.5 px-2"></td>
                        </tr>`;const re=17+Math.max(E,3)*7.2,oe=`
                <div class="avoid-break mb-4">
                    <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                        <h3 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${$.eventNumber}: ${$.nomor} - ${$.gender} - ${$.ku}</h3>
                        <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${ae} of ${se}</span>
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
                        <tbody>${O}</tbody>
                    </table>
                </div>`;d(oe,re)})})});const g=D.filter(c=>c._tier==="bronze");g.length>0&&d(`
            <div class="avoid-break mt-6 pt-3 border-t-2 border-slate-300 flex flex-col items-center gap-1.5">
                <span class="text-[8px] font-black text-slate-500 uppercase tracking-widest">Supporting Partners</span>
                <div class="flex items-center justify-center gap-4 flex-wrap">
                    ${g.map(c=>`<img src="${c.logo_url}" alt="${c.sponsor_name}" class="h-6 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                </div>
            </div>
        `,18);const T=1+m.length;e&&(e.innerText=`Halaman 1 dari ${T}`),t.innerHTML=m.map((c,v)=>{const y=v+2;return`
            <div class="a4-page content-page">
                ${J(n,a,y,T)}
                <div>${c.join("")}</div>
            </div>
        `}).join("")}window.simpanKeDatabase=async function(){if(u.length===0)return alert("Belum ada acara yang ditambahkan ke Buku Acara!");const t=document.getElementById("btnSimpanBuku");t.innerText="Menyimpan... ⏳",t.disabled=!0;try{const{error:e}=await N.from("event_heats").delete().eq("event_id",_);let n=[],a=te(E);u.forEach((s,i)=>{let d=M+i,p=C(s);if(p.sort((l,g)=>l.seed_time==="NT"&&g.seed_time==="NT"?l.nama.localeCompare(g.nama):l.seed_time==="NT"?-1:g.seed_time==="NT"?1:g.seed_time.localeCompare(l.seed_time)),p.length===0){let l=[];for(let g=1;g<=E;g++)l.push({lane:g,nama:null});n.push({event_id:_,sesi:s.sesi,event_number:d,nomor_lomba:s.nomor,kelompok_umur:s.ku,gender:s.gender,heat_number:1,total_heats:1,lanes_data:l});return}let f=ee(p.length,E),h=0;f.forEach((l,g)=>{let T=g+1,c=[],v=p.slice(h,h+l);h+=l,v.sort((b,L)=>b.seed_time==="NT"&&L.seed_time==="NT"?b.nama.localeCompare(L.nama):b.seed_time==="NT"?1:L.seed_time==="NT"?-1:b.seed_time.localeCompare(L.seed_time));let y={};for(let b=0;b<l;b++){let L=a[b];y[L]=v[b]}for(let b=1;b<=E;b++)if(y[b]){const L=y[b];c.push({lane:b,f1_id:L.f1_id,id_pendaftaran:L.id_pendaftaran,nama:L.nama,klub:L.klub,seed_time:L.seed_time})}else c.push({lane:b,nama:null});n.push({event_id:_,sesi:s.sesi,event_number:d,nomor_lomba:s.nomor,kelompok_umur:s.ku,gender:s.gender,heat_number:T,total_heats:f.length,lanes_data:c})})});const r=new Map;n.forEach(s=>{r.set(`${s.event_id}_${s.event_number}_${s.heat_number}`,s)});const o=Array.from(r.values()),{error:m}=await N.from("event_heats").upsert(o,{onConflict:"event_id,event_number,heat_number"});if(m)throw m;alert("✅ Susunan Acara & Start List berhasil dikunci ke Database! Lanjutkan ke Seri/Heat Builder jika ada perubahan lintasan lapangan.")}catch(e){alert("Gagal menyimpan ke database: "+e.message)}finally{t.innerText="💾 Kunci Start List",t.disabled=!1}};window.bukaHalamanCetak=function(){confirm(`Pastikan Anda sudah mengklik '💾 Kunci Start List' agar data terbaru masuk ke database.

Lanjutkan ke halaman Cetak PDF?`)&&(window.location.href=`/book/print-startlist.html?id=${_}`)};
