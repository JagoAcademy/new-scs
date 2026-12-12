import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as I}from"./supabase-e9059105.js";function J(t){const e=String(t.f1_id||"").trim().toUpperCase();if(e)return`F1:${e}`;const n=String(t.nama_peserta||"").trim().toUpperCase(),r=String(t.klub_asal||"INDIVIDU").trim().toUpperCase(),s=String(t.kelompok_umur||"").trim().toUpperCase(),i=String(t.gender||"").trim().toUpperCase();return`GUEST:${n}|${r}|${s}|${i}`}let E=10,y=null,k=null,B=[],u=[],$=1,C=!0;const N=500;function O(){let t=0;return u.forEach(e=>{t+=P(e).length}),t}function G(){const t=O(),e=document.getElementById("badgeKuotaLintasan"),n=document.getElementById("bannerLimitLintasan"),r=document.getElementById("textLimitLintasanDetail");e&&(C?(e.innerText=`${t} Lintasan`,e.className="text-emerald-300 ml-1 bg-emerald-950/80 border border-emerald-500/40 px-2 py-0.5 rounded text-[10px]"):t>N?(e.innerText=`${t} / ${N} Lintasan (Limit)`,e.className="text-red-200 ml-1 bg-red-900 border border-red-400 px-2 py-0.5 rounded text-[10px] animate-pulse"):(e.innerText=`${t} / ${N} Lintasan (Free)`,e.className="text-amber-300 ml-1 bg-slate-800 border border-slate-600 px-2 py-0.5 rounded text-[10px]")),n&&(!C&&t>N?(n.classList.remove("hidden"),r&&(r.innerHTML=`Total lintasan terpakai saat ini <strong>${t} lintasan</strong> (melebihi batas Free <strong>${N} lintasan</strong>). Upgrade ke <strong>Event Pro</strong> untuk mengunci Start List & mencetak PDF.`)):n.classList.add("hidden"))}function q(){if(y)try{localStorage.setItem(`scs_book_draft_${y}`,JSON.stringify({startEventNumber:$,orderOfEvents:u}))}catch{}}window.bukaModalPaywallBook=function(){const t=O(),e=document.getElementById("modalPaywallProBook"),n=document.getElementById("paywallBookSummary");n&&(n.innerHTML=`Susunan acara Anda saat ini memiliki <strong>${t} lintasan</strong> (melebihi batas maksimal <strong>${N} lintasan</strong> pada paket Free). Susunan acara Anda sudah tersimpan otomatis di browser ini.`),e&&(e.classList.remove("hidden"),e.classList.add("flex"))};window.tutupModalPaywallBook=function(){const t=document.getElementById("modalPaywallProBook");t&&(t.classList.add("hidden"),t.classList.remove("flex"))};window.keHalamanUpgradePro=function(){q(),window.location.href=`/event-dashboard.html?id=${y}&upgrade=1`};const Y=[{value:"Sesi Pagi",label:"🌅 Sesi Pagi"},{value:"Sesi Siang",label:"☀️ Sesi Siang"},{value:"Sesi Sore",label:"🌇 Sesi Sore"},{value:"Sesi Malam",label:"🌙 Sesi Malam"}],A="scs_book_tutorial_seen_v2";window.bukaModalTutorial=function(){const t=document.getElementById("modalTutorialBuku");if(!t)return;const e=document.getElementById("chkHideTutorialAuto");e&&(e.checked=localStorage.getItem(A)==="true"),t.classList.remove("hidden"),t.classList.add("flex")};window.tutupModalTutorial=function(){const t=document.getElementById("modalTutorialBuku"),e=document.getElementById("chkHideTutorialAuto");e&&e.checked?localStorage.setItem(A,"true"):e&&!e.checked&&localStorage.removeItem(A),t&&(t.classList.add("hidden"),t.classList.remove("flex"))};document.addEventListener("DOMContentLoaded",async()=>{const t=document.getElementById("btnToggleView"),e=document.getElementById("viewportMeta"),n=document.getElementById("iconDesktop"),r=document.getElementById("iconMobile");let s=localStorage.getItem("scs_desktop_mode")==="true";function i(){e&&(s?(e.setAttribute("content","width=1280"),n&&n.classList.add("hidden"),r&&r.classList.remove("hidden")):(e.setAttribute("content","width=1280"),n&&n.classList.remove("hidden"),r&&r.classList.add("hidden")))}i(),t&&t.addEventListener("click",()=>{s=!s,localStorage.setItem("scs_desktop_mode",s),i()});const m=document.getElementById("selectStartEventNumber");m&&m.addEventListener("change",d=>{$=parseInt(d.target.value,10)||1,M(),S()});const a=new URLSearchParams(window.location.search);y=a.get("id");const l=a.get("lanes");if(l&&(E=parseInt(l,10)||10),document.getElementById("infoLintasan").innerText=`${E} Lintasan`,!y){alert("ID Event tidak ditemukan!");return}try{const{data:d,error:c}=await I.from("events").select("*").eq("id",y).single();if(c)throw c;if(k=d,C=!0,d){document.getElementById("coverTitle").innerText=d.event_name||"EVENT TANPA NAMA",document.getElementById("contentTitle").innerText=d.event_name||"EVENT TANPA NAMA";let p="Jadwal belum dikonfirmasi";const g=d.start_date||d.event_date||d.tanggal;if(g)try{const L=new Date(g);isNaN(L.getTime())||(p=L.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}catch(L){console.error("Gagal memformat tanggal:",L)}document.getElementById("coverDate").innerText=p;const o=d.config||{},f=d.kota||"",x=d.provinsi||"",v=o.nama_kolam||"";let T="";v&&(T+=`${v} - `),f&&x?T+=`${f}, ${x}`:(f||x)&&(T+=`${f}${x}`),document.getElementById("coverLocation").innerText=T||"Lokasi belum dikonfirmasi",await X()}await F(!1);try{const p=JSON.parse(localStorage.getItem(`scs_book_draft_${y}`)||"null");if(p&&Array.isArray(p.orderOfEvents)&&p.orderOfEvents.length>0){u=p.orderOfEvents,$=Number(p.startEventNumber)>=101?101:1;const g=document.getElementById("selectStartEventNumber");g&&(g.value=String($)),M(),S()}}catch{}G(),localStorage.getItem(A)!=="true"&&window.bukaModalTutorial()}catch(d){console.error(d),alert("Gagal memuat data: "+d.message)}});let j={},D=[];function K(t){return{main:1,platinum:2,gold:3,silver:4,bronze:5}[String(t||"").toLowerCase()]||4}async function X(){var t;try{const{data:e}=await I.from("event_sponsors").select("*").eq("event_id",y).maybeSingle(),n=document.getElementById("coverSponsors"),r=document.getElementById("coverMainSponsor"),s=document.getElementById("contentMainSponsorHeader");if(!e||!e.sponsor_ids||e.sponsor_ids.length===0){n.innerHTML='<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>',r&&r.classList.add("hidden"),s&&s.classList.add("hidden");return}const{data:i}=await I.from("master_sponsors").select("*").in("id",e.sponsor_ids);if(!i||i.length===0){n.innerHTML='<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>';return}j={...((t=k==null?void 0:k.config)==null?void 0:t.sponsor_tiers)||{},...(e==null?void 0:e.sponsor_tiers)||{}};const m=i.map(o=>{const f=String(j[String(o.id)]||"silver").toLowerCase();return{...o,_tier:f}}).sort((o,f)=>K(o._tier)-K(f._tier));D=m;const a=m.filter(o=>o._tier==="main"),l=m.filter(o=>o._tier==="platinum"),d=m.filter(o=>o._tier==="gold"),c=m.filter(o=>o._tier==="silver"||o._tier==="bronze"),p=(o,f)=>`
            <div class="flex flex-col items-center justify-center">
                <img src="${o.logo_url}"
                     alt="${o.sponsor_name}"
                     class="${f} transition-transform hover:scale-105"
                     onerror="this.onerror=null; this.outerHTML='<div class=\\'bg-white border border-slate-200 px-3 py-1.5 rounded shadow-xs text-xs font-black text-slate-600 uppercase\\'>${o.sponsor_name}</div>';">
            </div>`;r&&(a.length>0?(r.classList.remove("hidden"),r.innerHTML=`
                    <div class="sponsor-main-banner">
                        <span class="inline-block bg-amber-500 text-slate-950 text-[9px] font-black px-3 py-0.5 rounded-full uppercase tracking-widest mb-2.5">
                            👑 PRESENTED BY • MAIN SPONSOR
                        </span>
                        <div class="flex items-center justify-center gap-8 flex-wrap">
                            ${a.map(o=>`
                                <div class="flex flex-col items-center">
                                    ${p(o,"")}
                                    <span class="text-[10px] font-black text-slate-700 uppercase tracking-wider mt-1.5">${o.sponsor_name}</span>
                                </div>
                            `).join("")}
                        </div>
                    </div>
                `):r.classList.add("hidden")),s&&(a.length>0?(s.classList.remove("hidden"),s.classList.add("flex"),s.innerHTML=`
                    <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
                    ${a.map(o=>`<img src="${o.logo_url}" alt="${o.sponsor_name}" class="h-7 w-auto max-w-[90px] object-contain" onerror="this.style.display='none'">`).join("")}
                `):s.classList.add("hidden"));let g='<div class="w-full space-y-4">';l.length>0&&(g+=`
                <div class="space-y-1.5">
                    <p class="text-[9px] font-black text-cyan-700 uppercase tracking-widest">💎 Platinum Partners</p>
                    <div class="sponsor-platinum-logos flex items-center justify-center gap-6 flex-wrap">
                        ${l.map(o=>p(o,"")).join("")}
                    </div>
                </div>
            `),d.length>0&&(g+=`
                <div class="space-y-1.5 pt-2 border-t border-slate-100">
                    <p class="text-[9px] font-black text-amber-700 uppercase tracking-widest">🥇 Gold Partners</p>
                    <div class="sponsor-gold-logos flex items-center justify-center gap-5 flex-wrap">
                        ${d.map(o=>p(o,"")).join("")}
                    </div>
                </div>
            `),c.length>0&&(g+=`
                <div class="space-y-1.5 pt-2 border-t border-slate-100">
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Silver & Supporting Partners</p>
                    <div class="sponsor-supporting-logos flex items-center justify-center gap-4 flex-wrap">
                        ${c.map(o=>p(o,"")).join("")}
                    </div>
                </div>
            `),g+="</div>",n.innerHTML=g}catch(e){console.error("Gagal merender sponsor cover:",e)}}async function F(t=!1){const{data:e,error:n}=await I.from("event_registrations").select("*").eq("event_id",y).eq("status_pembayaran","Lunas");if(n)throw n;const r=e||[];Q(r);const s=new Set(r.map(J)).size,i=document.getElementById("badgePesertaLunas");i&&(i.innerText=`${s} Atlet Lunas`),t&&(M(),S(),alert(`✅ Data peserta berhasil diperbarui!

• Total pendaftar Lunas: ${s} atlet (${B.length} nomor lomba).
• Urutan acara tetap terjaga. Klik "💾 Kunci Start List" untuk menyimpan hasil update ke database.`))}window.updatePesertaTerdaftar=async function(){const t=document.getElementById("btnUpdatePeserta");if(!t)return;const e=t.innerHTML;t.innerHTML="<span>⏳</span> Mengupdate Peserta...",t.disabled=!0;try{await F(!0)}catch(n){alert("Gagal memperbarui peserta terdaftar: "+n.message)}finally{t.innerHTML=e,t.disabled=!1}};function R(){const t=Array.isArray(k==null?void 0:k.config_ku)?k.config_ku:[],e=Array.isArray(k==null?void 0:k.config_gaya)?k.config_gaya:[],n=Array.isArray(k==null?void 0:k.config_estafet)?k.config_estafet:[],r=[...t].sort((a,l)=>Number(l.tahunAkhir||0)-Number(a.tahunAkhir||0)),s=new Set,i=new Set,m=[];return r.forEach(a=>{a!=null&&a.nama&&i.add(a.nama)}),e.forEach(a=>{(a.jarak||[]).forEach(l=>{if(l.aktif===!1)return;const d=`${a.nama} ${l.nama}`.trim();s.add(d);const c=Array.isArray(l.blacklist_ku)?l.blacklist_ku:[];r.filter(g=>!c.includes(g.nama)).forEach(g=>{["Putra","Putri"].forEach(o=>{m.push({nomor:d,ku:g.nama,gender:o,isEstafet:!1})})})})}),n.forEach(a=>{(a.items||a.list||[]).forEach(d=>{const c=`${a.nama} ${d.jarak} (${d.jenis})`.trim();s.add(c),r.forEach(p=>{m.push({nomor:c,ku:p.nama,gender:d.jenis||"Mix",isEstafet:!0})})})}),{nomorOptions:s,kuOptions:i,combinations:m}}function Q(t){B=[];const{nomorOptions:e,kuOptions:n}=R();t.forEach(a=>{Array.isArray(a.nomor_lomba)&&a.nomor_lomba.forEach(l=>{let d="",c="NT";typeof l=="object"&&l!==null?(d=l.gaya,c=l.seed_time||"NT"):d=l,d&&e.add(d),a.kelompok_umur&&n.add(a.kelompok_umur),B.push({id_pendaftaran:a.id,f1_id:a.f1_id,nama:a.nama_peserta,klub:a.klub_asal,gender:a.gender,ku:a.kelompok_umur,nomor_lomba:d,seed_time:c})})});const r=document.getElementById("buildNomor"),s=document.getElementById("buildKU"),i=r.value,m=s.value;r.innerHTML="",s.innerHTML="",Array.from(e).forEach(a=>{r.innerHTML+=`<option value="${a}">${a}</option>`}),Array.from(n).forEach(a=>{s.innerHTML+=`<option value="${a}">${a}</option>`}),i&&e.has(i)&&(r.value=i),m&&n.has(m)&&(s.value=m)}function P(t){return B.filter(e=>e.nomor_lomba!==t.nomor||e.ku!==t.ku?!1:!!(e.gender===t.gender||e.gender==="Regu/Tim"&&(t.isEstafet||t.nomor.toLowerCase().includes("estafet"))))}window.loadUrutanTersimpan=async function(){var t;try{const e=document.getElementById("btnLoadDB");e.innerHTML="<span>⏳</span> Memuat...";const{data:n,error:r}=await I.from("event_heats").select("sesi, event_number, nomor_lomba, kelompok_umur, gender").eq("event_id",y).order("event_number",{ascending:!0});if(r)throw r;if(!n||n.length===0)return e.innerHTML="<span>📥</span> Load Urutan Tersimpan",alert("Belum ada jadwal yang tersimpan di database.");if(u.length>0&&!confirm("Peringatan: Me-load data tersimpan akan menimpa susunan di layar saat ini. Lanjutkan?")){e.innerHTML="<span>📥</span> Load Urutan Tersimpan";return}let s=[],i=new Set;n.forEach(l=>{i.has(l.event_number)||(i.add(l.event_number),s.push(l))}),$=Number(((t=s[0])==null?void 0:t.event_number)||1)>=101?101:1;const a=document.getElementById("selectStartEventNumber");a&&(a.value=String($)),u=s.map((l,d)=>({id:Date.now()+d+Math.random(),sesi:l.sesi||"Sesi Pagi",nomor:l.nomor_lomba,ku:l.kelompok_umur,gender:l.gender,isEstafet:String(l.nomor_lomba||"").toLowerCase().includes("estafet")})),M(),S(),e.innerHTML="<span>📥</span> Load Urutan Tersimpan"}catch(e){alert("Gagal memuat data tersimpan: "+e.message),document.getElementById("btnLoadDB").innerHTML="<span>📥</span> Load Urutan Tersimpan"}};window.autoGenerateSemua=function(){const{combinations:t}=R();if(t.length===0&&B.length===0)return alert("Master Nomor Lomba & KU di Settings Lomba masih kosong. Silakan atur nomor lomba di menu Settings Lomba terlebih dahulu.");if(!(u.length>0&&!confirm("Susunan acara saat ini akan ditimpa dengan semua nomor lomba dari Settings Lomba. Lanjutkan?"))){if(u=[],t.length>0)t.forEach((e,n)=>{u.push({id:Date.now()+n+Math.random(),sesi:"Sesi Pagi",nomor:e.nomor,ku:e.ku,gender:e.gender,isEstafet:e.isEstafet})});else{let e=new Set,n=[];B.forEach(r=>{let s=`${r.nomor_lomba}|${r.gender}|${r.ku}`;e.has(s)||(e.add(s),n.push({nomor:r.nomor_lomba,gender:r.gender,ku:r.ku}))}),n.forEach((r,s)=>{u.push({id:Date.now()+s+Math.random(),sesi:"Sesi Pagi",nomor:r.nomor,ku:r.ku,gender:r.gender,isEstafet:!1})})}M(),S()}};window.kosongkanSemuaAcara=function(){confirm("Yakin ingin mereset seluruh daftar acara?")&&(u=[],M(),S())};window.tambahkanEventLomba=function(){const t=document.getElementById("buildSesi").value,e=document.getElementById("buildNomor").value,n=document.getElementById("buildKU").value,r=document.getElementById("buildGender").value;if(!e||!n)return alert("Pilih Nomor Lomba dan Kelompok Umur terlebih dahulu!");if(u.some(i=>i.nomor===e&&i.ku===n&&i.gender===r))return alert(`Kombinasi Lomba ini (${e}, ${r}, ${n}) sudah ditambahkan ke daftar!`);u.push({id:Date.now()+Math.random(),sesi:t,nomor:e,ku:n,gender:r,isEstafet:e.toLowerCase().includes("estafet")}),M(),S()};window.hapusEventLomba=function(t){u=u.filter(e=>e.id!==t),M(),S()};window.geserUrutanAcara=function(t,e){const n=t+e;if(n<0||n>=u.length)return;const r=u[t];u[t]=u[n],u[n]=r,M(),S()};window.ubahSesiAcara=function(t,e){u[t]&&(u[t].sesi=e,S())};function M(){q(),G();const t=document.getElementById("listOrderEvents"),e=document.getElementById("countTotalEvents");if(e&&(e.innerText=u.length),t.innerHTML="",u.length===0){t.innerHTML='<li class="text-xs text-slate-400 text-center italic mt-10">Belum ada acara ditambahkan.</li>';return}u.forEach((n,r)=>{const s=$+r,i=P(n).length,m=i>0?"bg-emerald-100 text-emerald-800 border-emerald-200":"bg-slate-100 text-slate-500 border-slate-200",a=Y.map(l=>`<option value="${l.value}" ${n.sesi===l.value?"selected":""}>${l.label}</option>`).join("");t.innerHTML+=`
        <li class="bg-white p-2.5 border border-slate-200 hover:border-blue-300 shadow-sm rounded-xl transition-all space-y-2">
            <div class="flex items-start justify-between gap-2">
                <div class="flex items-start gap-2.5 min-w-0">
                    <div class="px-2 py-1 rounded-lg bg-slate-900 text-amber-400 flex items-center justify-center shrink-0 font-mono text-[10px] font-black">
                        #${s}
                    </div>
                    <div class="min-w-0">
                        <p class="text-xs font-black text-slate-800 leading-snug truncate" title="${n.nomor}">${n.nomor}</p>
                        <div class="flex items-center gap-1.5 flex-wrap mt-0.5">
                            <span class="text-[10px] text-slate-500 font-bold">${n.ku} • ${n.gender}</span>
                            <span class="text-[9px] font-extrabold px-1.5 py-0.2 rounded border ${m}">👥 ${i}</span>
                        </div>
                    </div>
                </div>
                <button onclick="hapusEventLomba(${n.id})" title="Hapus Acara" class="text-slate-400 hover:text-red-600 transition-colors p-1.5 shrink-0 bg-slate-50 hover:bg-red-50 rounded-lg border border-slate-200/70 cursor-pointer">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
            </div>

            <div class="flex items-center justify-between gap-1.5 pt-1.5 border-t border-slate-100">
                <select onchange="ubahSesiAcara(${r}, this.value)" class="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-[10px] font-bold text-slate-700 outline-none focus:border-blue-400 cursor-pointer">
                    ${a}
                </select>
                <div class="flex items-center gap-1 shrink-0">
                    <button type="button" onclick="geserUrutanAcara(${r}, -1)" ${r===0?"disabled":""} title="Geser Naik" class="px-2 py-1 rounded bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-700 text-[10px] font-black disabled:opacity-30 cursor-pointer">
                        ▲
                    </button>
                    <button type="button" onclick="geserUrutanAcara(${r}, 1)" ${r===u.length-1?"disabled":""} title="Geser Turun" class="px-2 py-1 rounded bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-700 text-[10px] font-black disabled:opacity-30 cursor-pointer">
                        ▼
                    </button>
                </div>
            </div>
        </li>`})}function V(t,e){if(t===0)return[];let n=Math.ceil(t/e),r=Array(n).fill(e),s=n*e-t,i=Math.min(n,2),m=0;for(;s>0;)r[m%i]--,s--,m++;return r}function z(t){let e=[],n=Math.floor((t+1)/2),r=!0,s=n,i=n+1;e.push(n);for(let m=1;m<t;m++)r&&i<=t?(e.push(i),i++):!r&&s-1>=1?(s--,e.push(s)):i<=t?(e.push(i),i++):(s--,e.push(s)),r=!r;return e}function S(){const t=document.getElementById("heatContainer");if(t.innerHTML="",u.length===0){t.innerHTML=`
        <div class="text-center p-10 text-slate-400 font-bold border-2 border-dashed border-slate-300 rounded-xl print-hidden">
            👈 Gunakan Panel Builder di sebelah kiri untuk menyusun Buku Acara.
        </div>`;return}let e=z(E);const n=250;let r=2,s=22,i={};u.forEach((a,l)=>{i[a.sesi]||(i[a.sesi]=[]),i[a.sesi].push({...a,eventNumber:$+l})}),Object.keys(i).forEach(a=>{s+=16;const l=D.filter(c=>c._tier==="main"||c._tier==="platinum"),d=l.length>0?`<div class="bg-amber-50/80 border border-amber-200 px-3 py-1.5 mb-4 -mt-3 rounded-b-md flex items-center justify-between gap-2">
                <span class="text-[8px] font-black text-amber-900 uppercase tracking-widest">👑 Session Presented By:</span>
                <div class="flex items-center gap-3 flex-wrap">
                    ${l.map(c=>`<img src="${c.logo_url}" alt="${c.sponsor_name}" class="${c._tier==="main"?"h-6":"h-4"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                </div>
               </div>`:"";t.innerHTML+=`
        <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-sm mb-4 mt-8 print:mt-4 rounded-md print:rounded-none">
            --- ${a} ---
        </div>${d}`,i[a].forEach(c=>{let p=P(c);if(p.sort((x,v)=>x.seed_time==="NT"&&v.seed_time==="NT"?x.nama.localeCompare(v.nama):x.seed_time==="NT"?-1:v.seed_time==="NT"?1:v.seed_time.localeCompare(x.seed_time)),p.length===0){t.innerHTML+=`
                <div class="avoid-break mb-4 p-3 rounded-lg border border-dashed border-amber-300 bg-amber-50/60 flex justify-between items-center">
                    <span class="text-xs font-extrabold text-slate-800 uppercase">Event #${c.eventNumber}: ${c.nomor} - ${c.gender} - ${c.ku}</span>
                    <span class="text-[11px] text-amber-700 font-bold italic">Belum ada peserta Lunas</span>
                </div>`;return}let g=V(p.length,E),o="",f=0;g.forEach((x,v)=>{let T=v+1,L=g.length,b="",_=p.slice(f,f+x);f+=x,_.sort((h,w)=>h.seed_time==="NT"&&w.seed_time==="NT"?h.nama.localeCompare(w.nama):h.seed_time==="NT"?1:w.seed_time==="NT"?-1:h.seed_time.localeCompare(w.seed_time));let H={};for(let h=0;h<x;h++){let w=e[h];H[w]=_[h]}for(let h=1;h<=E;h++)if(H[h]){const w=H[h];b+=`
                        <tr class="border-b border-slate-200 text-xs text-slate-800">
                            <td class="py-1.5 px-2 text-center font-bold">${h}</td>
                            <td class="py-1.5 px-2 font-bold truncate max-w-0" title="${w.nama.toUpperCase()}">${w.nama.toUpperCase()}</td>
                            <td class="py-1.5 px-2 font-medium text-slate-600 truncate max-w-0 uppercase" title="${w.klub}">${w.klub}</td>
                            <td class="py-1.5 px-2 text-center font-mono text-slate-500">${w.seed_time}</td>
                        </tr>`}else b+=`
                        <tr class="border-b border-slate-200 text-xs text-slate-300">
                            <td class="py-1.5 px-2 text-center">${h}</td>
                            <td class="py-1.5 px-2 italic truncate max-w-0">--- Kosong ---</td>
                            <td class="py-1.5 px-2 truncate max-w-0"></td>
                            <td class="py-1.5 px-2"></td>
                        </tr>`;const U=15+E*6.4;s+U>n?(r+=1,s=20+U):s+=U,o+=`
                <div class="avoid-break mb-6 mt-4">
                    <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                        <h3 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${c.eventNumber}: ${c.nomor} - ${c.gender} - ${c.ku}</h3>
                        <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${T} of ${L} • <span class="text-slate-900">Hal. ${r}</span></span>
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
                </div>`}),t.innerHTML+=o})});const m=D.filter(a=>["main","platinum","gold"].includes(a._tier));m.length>0&&(t.innerHTML+=`
            <div class="avoid-break mt-8 pt-4 border-t-2 border-slate-300 flex flex-col items-center gap-2">
                <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Official Event Partners</span>
                <div class="flex items-center justify-center gap-5 flex-wrap">
                    ${m.map(a=>`<img src="${a.logo_url}" alt="${a.sponsor_name}" class="${a._tier==="main"?"h-9":a._tier==="platinum"?"h-7":"h-5"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                </div>
            </div>
        `)}window.simpanKeDatabase=async function(){if(u.length===0)return alert("Belum ada acara yang ditambahkan ke Buku Acara!");const t=document.getElementById("btnSimpanBuku");t.innerText="Menyimpan... ⏳",t.disabled=!0;try{const{error:e}=await I.from("event_heats").delete().eq("event_id",y);e&&console.warn("[Book] Delete warning (fallback ke upsert):",e.message);let n=[],r=z(E);u.forEach((a,l)=>{let d=$+l,c=P(a);if(c.sort((o,f)=>o.seed_time==="NT"&&f.seed_time==="NT"?o.nama.localeCompare(f.nama):o.seed_time==="NT"?-1:f.seed_time==="NT"?1:f.seed_time.localeCompare(o.seed_time)),c.length===0){let o=[];for(let f=1;f<=E;f++)o.push({lane:f,nama:null});n.push({event_id:y,sesi:a.sesi,event_number:d,nomor_lomba:a.nomor,kelompok_umur:a.ku,gender:a.gender,heat_number:1,total_heats:1,lanes_data:o});return}let p=V(c.length,E),g=0;p.forEach((o,f)=>{let x=f+1,v=[],T=c.slice(g,g+o);g+=o,T.sort((b,_)=>b.seed_time==="NT"&&_.seed_time==="NT"?b.nama.localeCompare(_.nama):b.seed_time==="NT"?1:_.seed_time==="NT"?-1:b.seed_time.localeCompare(_.seed_time));let L={};for(let b=0;b<o;b++){let _=r[b];L[_]=T[b]}for(let b=1;b<=E;b++)if(L[b]){const _=L[b];v.push({lane:b,f1_id:_.f1_id,id_pendaftaran:_.id_pendaftaran,nama:_.nama,klub:_.klub,seed_time:_.seed_time})}else v.push({lane:b,nama:null});n.push({event_id:y,sesi:a.sesi,event_number:d,nomor_lomba:a.nomor,kelompok_umur:a.ku,gender:a.gender,heat_number:x,total_heats:p.length,lanes_data:v})})});const s=new Map;n.forEach(a=>{s.set(`${a.event_id}_${a.event_number}_${a.heat_number}`,a)});const i=Array.from(s.values()),{error:m}=await I.from("event_heats").upsert(i,{onConflict:"event_id,event_number,heat_number"});if(m)throw m;alert("✅ Susunan Acara & Start List berhasil dikunci ke Database! Lanjutkan ke Seri/Heat Builder jika ada perubahan lintasan lapangan.")}catch(e){console.error("Gagal simpan:",e),alert("Gagal menyimpan ke database: "+e.message)}finally{t.innerText="💾 Kunci Start List",t.disabled=!1}};window.bukaHalamanCetak=function(){confirm(`Pastikan Anda sudah mengklik '💾 Kunci Start List' agar data terbaru masuk ke database.

Lanjutkan ke halaman Cetak PDF?`)&&(window.location.href=`/book/print-startlist.html?id=${y}`)};
