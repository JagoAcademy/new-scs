import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as I}from"./supabase-e9059105.js";function J(t){const e=String(t.f1_id||"").trim().toUpperCase();if(e)return`F1:${e}`;const n=String(t.nama_peserta||"").trim().toUpperCase(),s=String(t.klub_asal||"INDIVIDU").trim().toUpperCase(),r=String(t.kelompok_umur||"").trim().toUpperCase(),o=String(t.gender||"").trim().toUpperCase();return`GUEST:${n}|${s}|${r}|${o}`}let E=10,v=null,y=null,N=[],u=[],$=1,D=!0;const B=500;function O(){let t=0;return u.forEach(e=>{t+=P(e).length}),t}function G(){const t=O(),e=document.getElementById("badgeKuotaLintasan"),n=document.getElementById("bannerLimitLintasan"),s=document.getElementById("textLimitLintasanDetail");e&&(D?(e.innerText=`${t} Lintasan`,e.className="text-emerald-300 ml-1 bg-emerald-950/80 border border-emerald-500/40 px-2 py-0.5 rounded text-[10px]"):t>B?(e.innerText=`${t} / ${B} Lintasan (Limit)`,e.className="text-red-200 ml-1 bg-red-900 border border-red-400 px-2 py-0.5 rounded text-[10px] animate-pulse"):(e.innerText=`${t} / ${B} Lintasan (Free)`,e.className="text-amber-300 ml-1 bg-slate-800 border border-slate-600 px-2 py-0.5 rounded text-[10px]")),n&&(!D&&t>B?(n.classList.remove("hidden"),s&&(s.innerHTML=`Total lintasan terpakai saat ini <strong>${t} lintasan</strong> (melebihi batas Free <strong>${B} lintasan</strong>). Upgrade ke <strong>Event Pro</strong> untuk mengunci Start List & mencetak PDF.`)):n.classList.add("hidden"))}function F(){if(v)try{localStorage.setItem(`scs_book_draft_${v}`,JSON.stringify({startEventNumber:$,orderOfEvents:u}))}catch{}}window.bukaModalPaywallBook=function(){const t=O(),e=document.getElementById("modalPaywallProBook"),n=document.getElementById("paywallBookSummary");n&&(n.innerHTML=`Susunan acara Anda saat ini memiliki <strong>${t} lintasan</strong> (melebihi batas maksimal <strong>${B} lintasan</strong> pada paket Free). Susunan acara Anda sudah tersimpan otomatis di browser ini.`),e&&(e.classList.remove("hidden"),e.classList.add("flex"))};window.tutupModalPaywallBook=function(){const t=document.getElementById("modalPaywallProBook");t&&(t.classList.add("hidden"),t.classList.remove("flex"))};window.keHalamanUpgradePro=function(){F(),window.location.href=`/event-dashboard.html?id=${v}&upgrade=1`};const Y=[{value:"Sesi Pagi",label:"🌅 Sesi Pagi"},{value:"Sesi Siang",label:"☀️ Sesi Siang"},{value:"Sesi Sore",label:"🌇 Sesi Sore"},{value:"Sesi Malam",label:"🌙 Sesi Malam"}],A="scs_book_tutorial_seen_v2";window.bukaModalTutorial=function(){const t=document.getElementById("modalTutorialBuku");if(!t)return;const e=document.getElementById("chkHideTutorialAuto");e&&(e.checked=localStorage.getItem(A)==="true"),t.classList.remove("hidden"),t.classList.add("flex")};window.tutupModalTutorial=function(){const t=document.getElementById("modalTutorialBuku"),e=document.getElementById("chkHideTutorialAuto");e&&e.checked?localStorage.setItem(A,"true"):e&&!e.checked&&localStorage.removeItem(A),t&&(t.classList.add("hidden"),t.classList.remove("flex"))};document.addEventListener("DOMContentLoaded",async()=>{const t=document.getElementById("btnToggleView"),e=document.getElementById("viewportMeta"),n=document.getElementById("iconDesktop"),s=document.getElementById("iconMobile");let r=localStorage.getItem("scs_desktop_mode")==="true";function o(){e&&(r?(e.setAttribute("content","width=1280"),n&&n.classList.add("hidden"),s&&s.classList.remove("hidden")):(e.setAttribute("content","width=1280"),n&&n.classList.remove("hidden"),s&&s.classList.add("hidden")))}o(),t&&t.addEventListener("click",()=>{r=!r,localStorage.setItem("scs_desktop_mode",r),o()});const m=document.getElementById("selectStartEventNumber");m&&m.addEventListener("change",d=>{$=parseInt(d.target.value,10)||1,M(),S()});const a=new URLSearchParams(window.location.search);v=a.get("id");const l=a.get("lanes");if(l&&(E=parseInt(l,10)||10),document.getElementById("infoLintasan").innerText=`${E} Lintasan`,!v){alert("ID Event tidak ditemukan!");return}try{const{data:d,error:c}=await I.from("events").select("*").eq("id",v).single();if(c)throw c;if(y=d,D=!0,d){document.getElementById("coverTitle").innerText=d.event_name||"EVENT TANPA NAMA",document.getElementById("contentTitle").innerText=d.event_name||"EVENT TANPA NAMA";let g="Jadwal belum dikonfirmasi";const h=d.start_date||d.event_date||d.tanggal;if(h)try{const w=new Date(h);isNaN(w.getTime())||(g=w.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}catch(w){console.error("Gagal memformat tanggal:",w)}document.getElementById("coverDate").innerText=g;const f=d.config||{},p=d.kota||"",i=d.provinsi||"",x=f.nama_kolam||"";let T="";x&&(T+=`${x} - `),p&&i?T+=`${p}, ${i}`:(p||i)&&(T+=`${p}${i}`),document.getElementById("coverLocation").innerText=T||"Lokasi belum dikonfirmasi",await X()}await q(!1);try{const g=JSON.parse(localStorage.getItem(`scs_book_draft_${v}`)||"null");if(g&&Array.isArray(g.orderOfEvents)&&g.orderOfEvents.length>0){u=g.orderOfEvents,$=Number(g.startEventNumber)>=101?101:1;const h=document.getElementById("selectStartEventNumber");h&&(h.value=String($)),M(),S()}}catch{}G(),localStorage.getItem(A)!=="true"&&window.bukaModalTutorial()}catch(d){console.error(d),alert("Gagal memuat data: "+d.message)}});let j={},C=[];function K(t){return{main:1,platinum:2,gold:3,silver:4,bronze:5}[String(t||"").toLowerCase()]||4}async function X(){var t;try{const{data:e}=await I.from("event_sponsors").select("*").eq("event_id",v).maybeSingle(),n=document.getElementById("coverSponsors"),s=document.getElementById("coverMainSponsor"),r=document.getElementById("contentMainSponsorHeader"),o=document.getElementById("coverBronzeFooter");if(!e||!e.sponsor_ids||e.sponsor_ids.length===0){n.innerHTML='<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>',s&&s.classList.add("hidden"),r&&r.classList.add("hidden"),o&&o.classList.add("hidden");return}const{data:m}=await I.from("master_sponsors").select("*").in("id",e.sponsor_ids);if(!m||m.length===0){n.innerHTML='<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>';return}j={...((t=y==null?void 0:y.config)==null?void 0:t.sponsor_tiers)||{},...(e==null?void 0:e.sponsor_tiers)||{}};const a=m.map(i=>{const x=String(j[String(i.id)]||"silver").toLowerCase();return{...i,_tier:x}}).sort((i,x)=>K(i._tier)-K(x._tier));C=a;const l=a.filter(i=>i._tier==="main"),d=a.filter(i=>i._tier==="platinum"),c=a.filter(i=>i._tier==="gold"),g=a.filter(i=>i._tier==="silver"),h=a.filter(i=>i._tier==="bronze"),f=(i,x)=>`
            <div class="flex flex-col items-center justify-center">
                <img src="${i.logo_url}"
                     alt="${i.sponsor_name}"
                     class="${x} transition-transform hover:scale-105"
                     onerror="this.onerror=null; this.outerHTML='<div class=\\'bg-white border border-slate-200 px-3 py-1.5 rounded shadow-xs text-xs font-black text-slate-600 uppercase\\'>${i.sponsor_name}</div>';">
            </div>`;s&&(l.length>0?(s.classList.remove("hidden"),s.innerHTML=`
                    <div class="sponsor-main-banner">
                        <span class="inline-block bg-amber-500 text-slate-950 text-[9px] font-black px-3 py-0.5 rounded-full uppercase tracking-widest mb-2.5">
                            👑 PRESENTED BY • MAIN SPONSOR
                        </span>
                        <div class="flex items-center justify-center gap-8 flex-wrap">
                            ${l.map(i=>`
                                <div class="flex flex-col items-center">
                                    ${f(i,"")}
                                    <span class="text-[10px] font-black text-slate-700 uppercase tracking-wider mt-1.5">${i.sponsor_name}</span>
                                </div>
                            `).join("")}
                        </div>
                    </div>
                `):s.classList.add("hidden")),r&&(l.length>0?(r.classList.remove("hidden"),r.classList.add("flex"),r.innerHTML=`
                    <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
                    ${l.map(i=>`<img src="${i.logo_url}" alt="${i.sponsor_name}" class="h-7 w-auto max-w-[90px] object-contain" onerror="this.style.display='none'">`).join("")}
                `):r.classList.add("hidden"));let p='<div class="w-full space-y-4">';d.length>0&&(p+=`
                <div class="space-y-1.5">
                    <p class="text-[9px] font-black text-cyan-700 uppercase tracking-widest">💎 Platinum Partners</p>
                    <div class="sponsor-platinum-logos flex items-center justify-center gap-6 flex-wrap">
                        ${d.map(i=>f(i,"")).join("")}
                    </div>
                </div>
            `),c.length>0&&(p+=`
                <div class="space-y-1.5 pt-2 border-t border-slate-100">
                    <p class="text-[9px] font-black text-amber-700 uppercase tracking-widest">🥇 Gold Partners</p>
                    <div class="sponsor-gold-logos flex items-center justify-center gap-5 flex-wrap">
                        ${c.map(i=>f(i,"")).join("")}
                    </div>
                </div>
            `),g.length>0&&(p+=`
                <div class="space-y-1.5 pt-2 border-t border-slate-100">
                    <p class="text-[8px] font-black text-slate-500 uppercase tracking-widest">🥈 Silver Partners</p>
                    <div class="sponsor-supporting-logos flex items-center justify-center gap-4 flex-wrap">
                        ${g.map(i=>f(i,"")).join("")}
                    </div>
                </div>
            `),p+="</div>",n.innerHTML=p,o&&(h.length>0?(o.classList.remove("hidden"),o.classList.add("flex"),o.innerHTML=`
                    <p class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest">🥉 Bronze &amp; In-Kind Partners</p>
                    <div class="sponsor-bronze-footer-logos flex items-center justify-center gap-4 flex-wrap">
                        ${h.map(i=>f(i,"")).join("")}
                    </div>
                `):o.classList.add("hidden"))}catch(e){console.error("Gagal merender sponsor cover:",e)}}async function q(t=!1){const{data:e,error:n}=await I.from("event_registrations").select("*").eq("event_id",v).eq("status_pembayaran","Lunas");if(n)throw n;const s=e||[];Q(s);const r=new Set(s.map(J)).size,o=document.getElementById("badgePesertaLunas");o&&(o.innerText=`${r} Atlet Lunas`),t&&(M(),S(),alert(`✅ Data peserta berhasil diperbarui!

• Total pendaftar Lunas: ${r} atlet (${N.length} nomor lomba).
• Urutan acara tetap terjaga. Klik "💾 Kunci Start List" untuk menyimpan hasil update ke database.`))}window.updatePesertaTerdaftar=async function(){const t=document.getElementById("btnUpdatePeserta");if(!t)return;const e=t.innerHTML;t.innerHTML="<span>⏳</span> Mengupdate Peserta...",t.disabled=!0;try{await q(!0)}catch(n){alert("Gagal memperbarui peserta terdaftar: "+n.message)}finally{t.innerHTML=e,t.disabled=!1}};function z(){const t=Array.isArray(y==null?void 0:y.config_ku)?y.config_ku:[],e=Array.isArray(y==null?void 0:y.config_gaya)?y.config_gaya:[],n=Array.isArray(y==null?void 0:y.config_estafet)?y.config_estafet:[],s=[...t].sort((a,l)=>Number(l.tahunAkhir||0)-Number(a.tahunAkhir||0)),r=new Set,o=new Set,m=[];return s.forEach(a=>{a!=null&&a.nama&&o.add(a.nama)}),e.forEach(a=>{(a.jarak||[]).forEach(l=>{if(l.aktif===!1)return;const d=`${a.nama} ${l.nama}`.trim();r.add(d);const c=Array.isArray(l.blacklist_ku)?l.blacklist_ku:[];s.filter(h=>!c.includes(h.nama)).forEach(h=>{["Putra","Putri"].forEach(f=>{m.push({nomor:d,ku:h.nama,gender:f,isEstafet:!1})})})})}),n.forEach(a=>{(a.items||a.list||[]).forEach(d=>{const c=`${a.nama} ${d.jarak} (${d.jenis})`.trim();r.add(c),s.forEach(g=>{m.push({nomor:c,ku:g.nama,gender:d.jenis||"Mix",isEstafet:!0})})})}),{nomorOptions:r,kuOptions:o,combinations:m}}function Q(t){N=[];const{nomorOptions:e,kuOptions:n}=z();t.forEach(a=>{Array.isArray(a.nomor_lomba)&&a.nomor_lomba.forEach(l=>{let d="",c="NT";typeof l=="object"&&l!==null?(d=l.gaya,c=l.seed_time||"NT"):d=l,d&&e.add(d),a.kelompok_umur&&n.add(a.kelompok_umur),N.push({id_pendaftaran:a.id,f1_id:a.f1_id,nama:a.nama_peserta,klub:a.klub_asal,gender:a.gender,ku:a.kelompok_umur,nomor_lomba:d,seed_time:c})})});const s=document.getElementById("buildNomor"),r=document.getElementById("buildKU"),o=s.value,m=r.value;s.innerHTML="",r.innerHTML="",Array.from(e).forEach(a=>{s.innerHTML+=`<option value="${a}">${a}</option>`}),Array.from(n).forEach(a=>{r.innerHTML+=`<option value="${a}">${a}</option>`}),o&&e.has(o)&&(s.value=o),m&&n.has(m)&&(r.value=m)}function P(t){return N.filter(e=>e.nomor_lomba!==t.nomor||e.ku!==t.ku?!1:!!(e.gender===t.gender||e.gender==="Regu/Tim"&&(t.isEstafet||t.nomor.toLowerCase().includes("estafet"))))}window.loadUrutanTersimpan=async function(){var t;try{const e=document.getElementById("btnLoadDB");e.innerHTML="<span>⏳</span> Memuat...";const{data:n,error:s}=await I.from("event_heats").select("sesi, event_number, nomor_lomba, kelompok_umur, gender").eq("event_id",v).order("event_number",{ascending:!0});if(s)throw s;if(!n||n.length===0)return e.innerHTML="<span>📥</span> Load Urutan Tersimpan",alert("Belum ada jadwal yang tersimpan di database.");if(u.length>0&&!confirm("Peringatan: Me-load data tersimpan akan menimpa susunan di layar saat ini. Lanjutkan?")){e.innerHTML="<span>📥</span> Load Urutan Tersimpan";return}let r=[],o=new Set;n.forEach(l=>{o.has(l.event_number)||(o.add(l.event_number),r.push(l))}),$=Number(((t=r[0])==null?void 0:t.event_number)||1)>=101?101:1;const a=document.getElementById("selectStartEventNumber");a&&(a.value=String($)),u=r.map((l,d)=>({id:Date.now()+d+Math.random(),sesi:l.sesi||"Sesi Pagi",nomor:l.nomor_lomba,ku:l.kelompok_umur,gender:l.gender,isEstafet:String(l.nomor_lomba||"").toLowerCase().includes("estafet")})),M(),S(),e.innerHTML="<span>📥</span> Load Urutan Tersimpan"}catch(e){alert("Gagal memuat data tersimpan: "+e.message),document.getElementById("btnLoadDB").innerHTML="<span>📥</span> Load Urutan Tersimpan"}};window.autoGenerateSemua=function(){const{combinations:t}=z();if(t.length===0&&N.length===0)return alert("Master Nomor Lomba & KU di Settings Lomba masih kosong. Silakan atur nomor lomba di menu Settings Lomba terlebih dahulu.");if(!(u.length>0&&!confirm("Susunan acara saat ini akan ditimpa dengan semua nomor lomba dari Settings Lomba. Lanjutkan?"))){if(u=[],t.length>0)t.forEach((e,n)=>{u.push({id:Date.now()+n+Math.random(),sesi:"Sesi Pagi",nomor:e.nomor,ku:e.ku,gender:e.gender,isEstafet:e.isEstafet})});else{let e=new Set,n=[];N.forEach(s=>{let r=`${s.nomor_lomba}|${s.gender}|${s.ku}`;e.has(r)||(e.add(r),n.push({nomor:s.nomor_lomba,gender:s.gender,ku:s.ku}))}),n.forEach((s,r)=>{u.push({id:Date.now()+r+Math.random(),sesi:"Sesi Pagi",nomor:s.nomor,ku:s.ku,gender:s.gender,isEstafet:!1})})}M(),S()}};window.kosongkanSemuaAcara=function(){confirm("Yakin ingin mereset seluruh daftar acara?")&&(u=[],M(),S())};window.tambahkanEventLomba=function(){const t=document.getElementById("buildSesi").value,e=document.getElementById("buildNomor").value,n=document.getElementById("buildKU").value,s=document.getElementById("buildGender").value;if(!e||!n)return alert("Pilih Nomor Lomba dan Kelompok Umur terlebih dahulu!");if(u.some(o=>o.nomor===e&&o.ku===n&&o.gender===s))return alert(`Kombinasi Lomba ini (${e}, ${s}, ${n}) sudah ditambahkan ke daftar!`);u.push({id:Date.now()+Math.random(),sesi:t,nomor:e,ku:n,gender:s,isEstafet:e.toLowerCase().includes("estafet")}),M(),S()};window.hapusEventLomba=function(t){u=u.filter(e=>e.id!==t),M(),S()};window.geserUrutanAcara=function(t,e){const n=t+e;if(n<0||n>=u.length)return;const s=u[t];u[t]=u[n],u[n]=s,M(),S()};window.ubahSesiAcara=function(t,e){u[t]&&(u[t].sesi=e,S())};function M(){F(),G();const t=document.getElementById("listOrderEvents"),e=document.getElementById("countTotalEvents");if(e&&(e.innerText=u.length),t.innerHTML="",u.length===0){t.innerHTML='<li class="text-xs text-slate-400 text-center italic mt-10">Belum ada acara ditambahkan.</li>';return}u.forEach((n,s)=>{const r=$+s,o=P(n).length,m=o>0?"bg-emerald-100 text-emerald-800 border-emerald-200":"bg-slate-100 text-slate-500 border-slate-200",a=Y.map(l=>`<option value="${l.value}" ${n.sesi===l.value?"selected":""}>${l.label}</option>`).join("");t.innerHTML+=`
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
                <select onchange="ubahSesiAcara(${s}, this.value)" class="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-[10px] font-bold text-slate-700 outline-none focus:border-blue-400 cursor-pointer">
                    ${a}
                </select>
                <div class="flex items-center gap-1 shrink-0">
                    <button type="button" onclick="geserUrutanAcara(${s}, -1)" ${s===0?"disabled":""} title="Geser Naik" class="px-2 py-1 rounded bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-700 text-[10px] font-black disabled:opacity-30 cursor-pointer">
                        ▲
                    </button>
                    <button type="button" onclick="geserUrutanAcara(${s}, 1)" ${s===u.length-1?"disabled":""} title="Geser Turun" class="px-2 py-1 rounded bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-700 text-[10px] font-black disabled:opacity-30 cursor-pointer">
                        ▼
                    </button>
                </div>
            </div>
        </li>`})}function R(t,e){if(t===0)return[];let n=Math.ceil(t/e),s=Array(n).fill(e),r=n*e-t,o=Math.min(n,2),m=0;for(;r>0;)s[m%o]--,r--,m++;return s}function V(t){let e=[],n=Math.floor((t+1)/2),s=!0,r=n,o=n+1;e.push(n);for(let m=1;m<t;m++)s&&o<=t?(e.push(o),o++):!s&&r-1>=1?(r--,e.push(r)):o<=t?(e.push(o),o++):(r--,e.push(r)),s=!s;return e}function S(){const t=document.getElementById("heatContainer");if(t.innerHTML="",u.length===0){t.innerHTML=`
        <div class="text-center p-10 text-slate-400 font-bold border-2 border-dashed border-slate-300 rounded-xl print-hidden">
            👈 Gunakan Panel Builder di sebelah kiri untuk menyusun Buku Acara.
        </div>`;return}let e=V(E);const n=250;let s=2,r=22,o={};u.forEach((a,l)=>{o[a.sesi]||(o[a.sesi]=[]),o[a.sesi].push({...a,eventNumber:$+l})}),Object.keys(o).forEach(a=>{r+=16;const l=C.filter(c=>c._tier==="main"||c._tier==="platinum"),d=l.length>0?`<div class="bg-amber-50/80 border border-amber-200 px-3 py-1.5 mb-4 -mt-3 rounded-b-md flex items-center justify-between gap-2">
                <span class="text-[8px] font-black text-amber-900 uppercase tracking-widest">👑 Session Presented By:</span>
                <div class="flex items-center gap-3 flex-wrap">
                    ${l.map(c=>`<img src="${c.logo_url}" alt="${c.sponsor_name}" class="${c._tier==="main"?"h-6":"h-4"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                </div>
               </div>`:"";t.innerHTML+=`
        <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-sm mb-4 mt-8 print:mt-4 rounded-md print:rounded-none">
            --- ${a} ---
        </div>${d}`,o[a].forEach(c=>{let g=P(c);if(g.sort((i,x)=>i.seed_time==="NT"&&x.seed_time==="NT"?i.nama.localeCompare(x.nama):i.seed_time==="NT"?-1:x.seed_time==="NT"?1:x.seed_time.localeCompare(i.seed_time)),g.length===0){t.innerHTML+=`
                <div class="avoid-break mb-4 p-3 rounded-lg border border-dashed border-amber-300 bg-amber-50/60 flex justify-between items-center">
                    <span class="text-xs font-extrabold text-slate-800 uppercase">Event #${c.eventNumber}: ${c.nomor} - ${c.gender} - ${c.ku}</span>
                    <span class="text-[11px] text-amber-700 font-bold italic">Belum ada peserta Lunas</span>
                </div>`;return}let h=R(g.length,E),f="",p=0;h.forEach((i,x)=>{let T=x+1,w=h.length,b="",_=g.slice(p,p+i);p+=i,_.sort((k,L)=>k.seed_time==="NT"&&L.seed_time==="NT"?k.nama.localeCompare(L.nama):k.seed_time==="NT"?1:L.seed_time==="NT"?-1:k.seed_time.localeCompare(L.seed_time));let H={};for(let k=0;k<i;k++){let L=e[k];H[L]=_[k]}for(let k=1;k<=E;k++)if(H[k]){const L=H[k];b+=`
                        <tr class="border-b border-slate-200 text-xs text-slate-800">
                            <td class="py-1.5 px-2 text-center font-bold">${k}</td>
                            <td class="py-1.5 px-2 font-bold truncate max-w-0" title="${L.nama.toUpperCase()}">${L.nama.toUpperCase()}</td>
                            <td class="py-1.5 px-2 font-medium text-slate-600 truncate max-w-0 uppercase" title="${L.klub}">${L.klub}</td>
                            <td class="py-1.5 px-2 text-center font-mono text-slate-500">${L.seed_time}</td>
                        </tr>`}else b+=`
                        <tr class="border-b border-slate-200 text-xs text-slate-300">
                            <td class="py-1.5 px-2 text-center">${k}</td>
                            <td class="py-1.5 px-2 italic truncate max-w-0">--- Kosong ---</td>
                            <td class="py-1.5 px-2 truncate max-w-0"></td>
                            <td class="py-1.5 px-2"></td>
                        </tr>`;const U=15+E*6.4;r+U>n?(s+=1,r=20+U):r+=U,f+=`
                <div class="avoid-break mb-6 mt-4">
                    <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                        <h3 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${c.eventNumber}: ${c.nomor} - ${c.gender} - ${c.ku}</h3>
                        <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${T} of ${w} • <span class="text-slate-900">Hal. ${s}</span></span>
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
                        <tbody>${b}</tbody>
                    </table>
                </div>`}),t.innerHTML+=f})});const m=C.filter(a=>a._tier==="bronze");m.length>0&&(t.innerHTML+=`
            <div class="avoid-break mt-8 pt-4 border-t-2 border-slate-300 flex flex-col items-center gap-2">
                <span class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest">🥉 Bronze &amp; Supporting Partners</span>
                <div class="flex items-center justify-center gap-4 flex-wrap">
                    ${m.map(a=>`<img src="${a.logo_url}" alt="${a.sponsor_name}" class="h-6 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                </div>
            </div>
        `)}window.simpanKeDatabase=async function(){if(u.length===0)return alert("Belum ada acara yang ditambahkan ke Buku Acara!");const t=document.getElementById("btnSimpanBuku");t.innerText="Menyimpan... ⏳",t.disabled=!0;try{const{error:e}=await I.from("event_heats").delete().eq("event_id",v);e&&console.warn("[Book] Delete warning (fallback ke upsert):",e.message);let n=[],s=V(E);u.forEach((a,l)=>{let d=$+l,c=P(a);if(c.sort((f,p)=>f.seed_time==="NT"&&p.seed_time==="NT"?f.nama.localeCompare(p.nama):f.seed_time==="NT"?-1:p.seed_time==="NT"?1:p.seed_time.localeCompare(f.seed_time)),c.length===0){let f=[];for(let p=1;p<=E;p++)f.push({lane:p,nama:null});n.push({event_id:v,sesi:a.sesi,event_number:d,nomor_lomba:a.nomor,kelompok_umur:a.ku,gender:a.gender,heat_number:1,total_heats:1,lanes_data:f});return}let g=R(c.length,E),h=0;g.forEach((f,p)=>{let i=p+1,x=[],T=c.slice(h,h+f);h+=f,T.sort((b,_)=>b.seed_time==="NT"&&_.seed_time==="NT"?b.nama.localeCompare(_.nama):b.seed_time==="NT"?1:_.seed_time==="NT"?-1:b.seed_time.localeCompare(_.seed_time));let w={};for(let b=0;b<f;b++){let _=s[b];w[_]=T[b]}for(let b=1;b<=E;b++)if(w[b]){const _=w[b];x.push({lane:b,f1_id:_.f1_id,id_pendaftaran:_.id_pendaftaran,nama:_.nama,klub:_.klub,seed_time:_.seed_time})}else x.push({lane:b,nama:null});n.push({event_id:v,sesi:a.sesi,event_number:d,nomor_lomba:a.nomor,kelompok_umur:a.ku,gender:a.gender,heat_number:i,total_heats:g.length,lanes_data:x})})});const r=new Map;n.forEach(a=>{r.set(`${a.event_id}_${a.event_number}_${a.heat_number}`,a)});const o=Array.from(r.values()),{error:m}=await I.from("event_heats").upsert(o,{onConflict:"event_id,event_number,heat_number"});if(m)throw m;alert("✅ Susunan Acara & Start List berhasil dikunci ke Database! Lanjutkan ke Seri/Heat Builder jika ada perubahan lintasan lapangan.")}catch(e){console.error("Gagal simpan:",e),alert("Gagal menyimpan ke database: "+e.message)}finally{t.innerText="💾 Kunci Start List",t.disabled=!1}};window.bukaHalamanCetak=function(){confirm(`Pastikan Anda sudah mengklik '💾 Kunci Start List' agar data terbaru masuk ke database.

Lanjutkan ke halaman Cetak PDF?`)&&(window.location.href=`/book/print-startlist.html?id=${v}`)};
