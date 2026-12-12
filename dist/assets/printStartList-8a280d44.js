import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as x}from"./supabase-e9059105.js";const v="f1s_startlist_offline_v2_";let h=[];const E="f1s-startlist-assets-v1";document.addEventListener("DOMContentLoaded",async()=>{var t,o,l;T();const r=new URLSearchParams(window.location.search).get("id");if(!r){alert("ID Event tidak ditemukan!");return}try{if(!navigator.onLine)throw new Error("OFFLINE_MODE");const{data:a,error:n}=await x.from("events").select("*").eq("id",r).single();if(n)throw n;const i=await $(r,((t=a==null?void 0:a.config)==null?void 0:t.sponsor_tiers)||{}),{data:c,error:d}=await x.from("event_heats").select("*").eq("event_id",r).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0});if(d)throw d;_(a),k(i),L(c),await Promise.all([P(r,a,i,c),B()]),b("online")}catch(a){console.warn("Beralih ke mode offline cache:",(a==null?void 0:a.message)||a);const n=A(r);if(n&&n.eventData){_(n.eventData);const i=((l=(o=n.eventData)==null?void 0:o.config)==null?void 0:l.sponsor_tiers)||{},c=(n.sponsors||[]).map(d=>({...d,_tier:String(d._tier||i[String(d.id)]||"silver").toLowerCase()}));k(c),L(n.heats||[]),b("offline",n.savedAt)}else{const i=document.getElementById("heatContainer");i&&(i.innerHTML=`
                <div class="text-center p-10 border-2 border-dashed border-amber-300 rounded-2xl bg-amber-50">
                    <h3 class="text-amber-700 font-black text-lg">📡 Mode Offline — Data Belum Tersimpan</h3>
                    <p class="text-slate-600 text-sm mt-2">Halaman ini belum pernah dibuka saat online di perangkat ini. Nyalakan internet sebentar lalu refresh halaman agar data tersimpan otomatis untuk mode offline.</p>
                </div>`),b("offline-empty")}}});function T(){const e=document.getElementById("btnPrintStartlist"),r=document.getElementById("btnBackStartlist");r&&r.addEventListener("click",()=>{window.history.length>1?window.history.back():(window.close(),setTimeout(()=>{window.location.href="/"},200))}),e&&e.addEventListener("click",async()=>{const t=e.innerHTML;e.disabled=!0,e.innerHTML="⏳ MENYIAPKAN PDF...";try{document.fonts&&document.fonts.ready&&await document.fonts.ready;const o=Array.from(document.querySelectorAll("#printWrapper img"));await Promise.all(o.map(l=>l.complete?Promise.resolve():new Promise(a=>{l.onload=a,l.onerror=a})))}catch{}setTimeout(()=>{e.innerHTML=t,e.disabled=!1,window.print()},150)}),window.addEventListener("online",()=>b("online")),window.addEventListener("offline",()=>b("offline"))}function b(e,r=null){const t=document.getElementById("offlineStatusBadge");if(t)if(t.classList.remove("hidden","bg-emerald-50","text-emerald-700","border-emerald-200","bg-amber-50","text-amber-700","border-amber-200","bg-red-50","text-red-700","border-red-200"),e==="online")t.classList.add("bg-emerald-50","text-emerald-700","border-emerald-200"),t.innerText="🟢 Siap Offline";else if(e==="offline"){const o=r?` (${new Date(r).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})})`:"";t.classList.add("bg-amber-50","text-amber-700","border-amber-200"),t.innerText=`🟠 Mode Offline • Cache Lokal${o}`}else t.classList.add("bg-red-50","text-red-700","border-red-200"),t.innerText="🔴 Offline • Belum Ada Cache"}function _(e){if(!e)return;const r=e.event_name||"EVENT TANPA NAMA";document.getElementById("coverTitle").innerText=r,document.getElementById("contentTitle").innerText=r,document.getElementById("repeatTitle").innerText=r;let t="Jadwal belum dikonfirmasi";const o=e.start_date||e.event_date||e.tanggal;if(o)try{const d=new Date(o);isNaN(d.getTime())||(t=d.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}catch{}document.getElementById("coverDate").innerText=t;const l=e.config||{},a=e.kota||"",n=e.provinsi||"",i=l.nama_kolam||"";let c="";i&&(c+=`${i} - `),a&&n?c+=`${a}, ${n}`:(a||n)&&(c+=`${a}${n}`),document.getElementById("coverLocation").innerText=c||"Lokasi belum dikonfirmasi"}function w(e){return{main:1,platinum:2,gold:3,silver:4,bronze:5}[String(e||"").toLowerCase()]||4}async function $(e,r={}){try{const{data:t}=await x.from("event_sponsors").select("*").eq("event_id",e).maybeSingle();if(!t||!t.sponsor_ids||t.sponsor_ids.length===0)return[];const{data:o}=await x.from("master_sponsors").select("*").in("id",t.sponsor_ids),l={...r||{},...(t==null?void 0:t.sponsor_tiers)||{}};return(o||[]).map(a=>({...a,_tier:String(l[String(a.id)]||"silver").toLowerCase()})).sort((a,n)=>w(a._tier)-w(n._tier))}catch(t){return console.error("Gagal mengambil sponsor:",t),[]}}function k(e){const r=document.getElementById("coverSponsors"),t=document.getElementById("coverMainSponsor"),o=document.getElementById("coverBronzeFooter"),l=document.getElementById("contentMainSponsorHeader"),a=document.getElementById("repeatMainSponsorHeader");if(!r)return;if(!e||e.length===0){h=[],r.innerHTML='<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>',t&&t.classList.add("hidden"),o&&o.classList.add("hidden"),l&&l.classList.add("hidden"),a&&a.classList.add("hidden");return}const n=e.map(s=>({...s,_tier:String(s._tier||"silver").toLowerCase()})).sort((s,y)=>w(s._tier)-w(y._tier));h=n;const i=n.filter(s=>s._tier==="main"),c=n.filter(s=>s._tier==="platinum"),d=n.filter(s=>s._tier==="gold"),u=n.filter(s=>s._tier==="silver"),g=n.filter(s=>s._tier==="bronze"),m=s=>{const y=s.offline_data_url||s.logo_url,S=String(s.sponsor_name||"SPONSOR").replace(/'/g,"\\'");return`
            <div class="flex flex-col items-center justify-center">
                <img src="${y}"
                     alt="${s.sponsor_name}"
                     class="transition-transform hover:scale-105"
                     onerror="this.onerror=null; this.outerHTML='<div class=\\'bg-white border border-slate-200 px-3 py-1.5 rounded shadow-xs text-xs font-black text-slate-600 uppercase\\'>${S}</div>';">
            </div>`};t&&(i.length>0?(t.classList.remove("hidden"),t.innerHTML=`
                <div class="sponsor-main-banner">
                    <span class="inline-block bg-amber-500 text-slate-950 text-[9px] font-black px-3 py-0.5 rounded-full uppercase tracking-widest mb-2.5">
                        👑 PRESENTED BY • MAIN SPONSOR
                    </span>
                    <div class="flex items-center justify-center gap-8 flex-wrap">
                        ${i.map(s=>`
                            <div class="flex flex-col items-center">
                                ${m(s)}
                                <span class="text-[10px] font-black text-slate-700 uppercase tracking-wider mt-1.5">${s.sponsor_name}</span>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `):t.classList.add("hidden"));const p=i.length>0?'<span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>'+i.map(s=>`<img src="${s.offline_data_url||s.logo_url}" alt="${s.sponsor_name}" class="h-7 w-auto max-w-[90px] object-contain" onerror="this.style.display='none'">`).join(""):"";[l,a].forEach(s=>{s&&(i.length>0?(s.classList.remove("hidden"),s.classList.add("flex"),s.innerHTML=p):s.classList.add("hidden"))});let f='<div class="w-full space-y-4">';c.length>0&&(f+=`
            <div class="space-y-1.5">
                <p class="text-[9px] font-black text-cyan-700 uppercase tracking-widest">💎 Platinum Partners</p>
                <div class="sponsor-platinum-logos flex items-center justify-center gap-6 flex-wrap">
                    ${c.map(m).join("")}
                </div>
            </div>`),d.length>0&&(f+=`
            <div class="space-y-1.5 pt-2 border-t border-slate-100">
                <p class="text-[9px] font-black text-amber-700 uppercase tracking-widest">🥇 Gold Partners</p>
                <div class="sponsor-gold-logos flex items-center justify-center gap-5 flex-wrap">
                    ${d.map(m).join("")}
                </div>
            </div>`),u.length>0&&(f+=`
            <div class="space-y-1.5 pt-2 border-t border-slate-100">
                <p class="text-[8px] font-black text-slate-500 uppercase tracking-widest">🥈 Silver Partners</p>
                <div class="sponsor-supporting-logos flex items-center justify-center gap-4 flex-wrap">
                    ${u.map(m).join("")}
                </div>
            </div>`),f+="</div>",r.innerHTML=f,o&&(g.length>0?(o.classList.remove("hidden"),o.classList.add("flex"),o.innerHTML=`
                <p class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest">🥉 Bronze &amp; In-Kind Partners</p>
                <div class="sponsor-bronze-footer-logos flex items-center justify-center gap-4 flex-wrap">
                    ${g.map(m).join("")}
                </div>
            `):o.classList.add("hidden"))}function L(e){const r=document.getElementById("heatContainer");if(r.innerHTML="",!e||e.length===0){r.innerHTML=`
        <div class="text-center p-10 border-2 border-dashed border-red-300 rounded-2xl bg-red-50">
            <h3 class="text-red-600 font-black text-lg">⚠️ Buku Acara Kosong!</h3>
            <p class="text-slate-600 text-sm mt-2">Anda belum meng-generate Start List. Harap masuk ke menu "Pusat Cetak > Buku Acara" lalu klik Kunci Start List.</p>
        </div>`;return}const t={};e.forEach(n=>{const i=n.sesi||"SESI UTAMA";t[i]||(t[i]=[]),t[i].push(n)});const o=h.filter(n=>n._tier==="main"||n._tier==="platinum"),l=o.length>0?`<div class="bg-amber-50/80 border border-amber-200 px-3 py-1.5 mb-4 -mt-3 rounded-b-md flex items-center justify-between gap-2">
            <span class="text-[8px] font-black text-amber-900 uppercase tracking-widest">👑 Session Presented By:</span>
            <div class="flex items-center gap-3 flex-wrap">
                ${o.map(n=>`<img src="${n.offline_data_url||n.logo_url}" alt="${n.sponsor_name}" class="${n._tier==="main"?"h-6":"h-4"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
            </div>
           </div>`:"";Object.keys(t).forEach(n=>{r.innerHTML+=`
        <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-sm mb-4 mt-8 print:mt-4 rounded-md print:rounded-none print:border-y-2 print:border-black print:bg-transparent print:text-black">
            --- ${n} ---
        </div>${l}`;let i="";t[n].forEach(c=>{let d="";const u=[...c.lanes_data||[]].sort((m,p)=>m.lane-p.lane),g=u.length;for(let m=0;m<g;m++){const p=u[m];if(p&&p.nama){const f=String(p.nama).toUpperCase(),s=p.klub||"Individu";d+=`
                    <tr class="border-b border-slate-200 text-xs text-slate-800">
                        <td class="py-1.5 px-2 text-center font-bold">${p.lane}</td>
                        <td class="py-1.5 px-2 font-bold truncate max-w-0" title="${f}">${f}</td>
                        <td class="py-1.5 px-2 font-medium text-slate-600 truncate max-w-0 uppercase" title="${s}">${s}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${p.seed_time||"NT"}</td>
                    </tr>`}else d+=`
                    <tr class="border-b border-slate-200 text-xs text-slate-300">
                        <td class="py-1.5 px-2 text-center">${p?p.lane:m+1}</td>
                        <td class="py-1.5 px-2 italic truncate max-w-0">--- Kosong ---</td>
                        <td class="py-1.5 px-2 truncate max-w-0"></td>
                        <td class="py-1.5 px-2"></td>
                    </tr>`}i+=`
            <div class="avoid-break mb-6 mt-4">
                <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                    <h3 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${c.event_number}: ${c.nomor_lomba} - ${c.gender} - ${c.kelompok_umur}</h3>
                    <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${c.heat_number} of ${c.total_heats}</span>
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
                    <tbody>${d}</tbody>
                </table>
            </div>`}),r.innerHTML+=i});const a=h.filter(n=>n._tier==="bronze");a.length>0&&(r.innerHTML+=`
            <div class="avoid-break mt-8 pt-4 border-t-2 border-slate-300 flex flex-col items-center gap-2">
                <span class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest">🥉 Bronze &amp; Supporting Partners</span>
                <div class="flex items-center justify-center gap-4 flex-wrap">
                    ${a.map(n=>`<img src="${n.offline_data_url||n.logo_url}" alt="${n.sponsor_name}" class="h-6 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                </div>
            </div>
        `)}async function B(){if("caches"in window)try{const e=await caches.open(E),r=new Set([window.location.pathname,window.location.href]);document.querySelectorAll('link[rel="stylesheet"], script[src]').forEach(t=>{const o=t.href||t.src;o&&o.startsWith(window.location.origin)&&r.add(o)}),await Promise.all(Array.from(r).map(t=>e.add(t).catch(()=>{})))}catch(e){console.warn("CacheStorage asset gagal:",e)}}async function P(e,r,t,o){try{const l=await Promise.all((t||[]).map(async n=>{const i=await H(n.logo_url);return{...n,offline_data_url:i}})),a={savedAt:Date.now(),eventData:r,sponsors:l,heats:o};localStorage.setItem(`${v}${e}`,JSON.stringify(a))}catch{try{const a={savedAt:Date.now(),eventData:r,sponsors:t,heats:o};localStorage.setItem(`${v}${e}`,JSON.stringify(a))}catch(a){console.warn("Gagal menyimpan cache offline:",a)}}}function A(e){try{const r=localStorage.getItem(`${v}${e}`);return r?JSON.parse(r):null}catch{return null}}async function H(e){if(!e||e.startsWith("data:"))return e;try{const t=await(await fetch(e,{mode:"cors"})).blob();return await new Promise(o=>{const l=new FileReader;l.onloadend=()=>o(l.result||e),l.onerror=()=>o(e),l.readAsDataURL(t)})}catch{return e}}
