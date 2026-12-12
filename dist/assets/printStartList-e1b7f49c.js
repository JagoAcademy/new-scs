import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as x}from"./supabase-e9059105.js";const y="f1s_startlist_offline_v2_";let h=[];const k="f1s-startlist-assets-v1";document.addEventListener("DOMContentLoaded",async()=>{var t,o,l;E();const a=new URLSearchParams(window.location.search).get("id");if(!a){alert("ID Event tidak ditemukan!");return}try{if(!navigator.onLine)throw new Error("OFFLINE_MODE");const{data:s,error:n}=await x.from("events").select("*").eq("id",a).single();if(n)throw n;const i=await T(a,((t=s==null?void 0:s.config)==null?void 0:t.sponsor_tiers)||{}),{data:c,error:d}=await x.from("event_heats").select("*").eq("event_id",a).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0});if(d)throw d;v(s),_(i),L(c),await Promise.all([B(a,s,i,c),$()]),b("online")}catch(s){console.warn("Beralih ke mode offline cache:",(s==null?void 0:s.message)||s);const n=M(a);if(n&&n.eventData){v(n.eventData);const i=((l=(o=n.eventData)==null?void 0:o.config)==null?void 0:l.sponsor_tiers)||{},c=(n.sponsors||[]).map(d=>({...d,_tier:String(d._tier||i[String(d.id)]||"silver").toLowerCase()}));_(c),L(n.heats||[]),b("offline",n.savedAt)}else{const i=document.getElementById("heatContainer");i&&(i.innerHTML=`
                <div class="text-center p-10 border-2 border-dashed border-amber-300 rounded-2xl bg-amber-50">
                    <h3 class="text-amber-700 font-black text-lg">📡 Mode Offline — Data Belum Tersimpan</h3>
                    <p class="text-slate-600 text-sm mt-2">Halaman ini belum pernah dibuka saat online di perangkat ini. Nyalakan internet sebentar lalu refresh halaman agar data tersimpan otomatis untuk mode offline.</p>
                </div>`),b("offline-empty")}}});function E(){const e=document.getElementById("btnPrintStartlist"),a=document.getElementById("btnBackStartlist");a&&a.addEventListener("click",()=>{window.history.length>1?window.history.back():(window.close(),setTimeout(()=>{window.location.href="/"},200))}),e&&e.addEventListener("click",async()=>{const t=e.innerHTML;e.disabled=!0,e.innerHTML="⏳ MENYIAPKAN PDF...";try{document.fonts&&document.fonts.ready&&await document.fonts.ready;const o=Array.from(document.querySelectorAll("#printWrapper img"));await Promise.all(o.map(l=>l.complete?Promise.resolve():new Promise(s=>{l.onload=s,l.onerror=s})))}catch{}setTimeout(()=>{e.innerHTML=t,e.disabled=!1,window.print()},150)}),window.addEventListener("online",()=>b("online")),window.addEventListener("offline",()=>b("offline"))}function b(e,a=null){const t=document.getElementById("offlineStatusBadge");if(t)if(t.classList.remove("hidden","bg-emerald-50","text-emerald-700","border-emerald-200","bg-amber-50","text-amber-700","border-amber-200","bg-red-50","text-red-700","border-red-200"),e==="online")t.classList.add("bg-emerald-50","text-emerald-700","border-emerald-200"),t.innerText="🟢 Siap Offline";else if(e==="offline"){const o=a?` (${new Date(a).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})})`:"";t.classList.add("bg-amber-50","text-amber-700","border-amber-200"),t.innerText=`🟠 Mode Offline • Cache Lokal${o}`}else t.classList.add("bg-red-50","text-red-700","border-red-200"),t.innerText="🔴 Offline • Belum Ada Cache"}function v(e){if(!e)return;const a=e.event_name||"EVENT TANPA NAMA";document.getElementById("coverTitle").innerText=a,document.getElementById("contentTitle").innerText=a,document.getElementById("repeatTitle").innerText=a;let t="Jadwal belum dikonfirmasi";const o=e.start_date||e.event_date||e.tanggal;if(o)try{const d=new Date(o);isNaN(d.getTime())||(t=d.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}catch{}document.getElementById("coverDate").innerText=t;const l=e.config||{},s=e.kota||"",n=e.provinsi||"",i=l.nama_kolam||"";let c="";i&&(c+=`${i} - `),s&&n?c+=`${s}, ${n}`:(s||n)&&(c+=`${s}${n}`),document.getElementById("coverLocation").innerText=c||"Lokasi belum dikonfirmasi"}function w(e){return{main:1,platinum:2,gold:3,silver:4,bronze:5}[String(e||"").toLowerCase()]||4}async function T(e,a={}){try{const{data:t}=await x.from("event_sponsors").select("*").eq("event_id",e).maybeSingle();if(!t||!t.sponsor_ids||t.sponsor_ids.length===0)return[];const{data:o}=await x.from("master_sponsors").select("*").in("id",t.sponsor_ids),l={...a||{},...(t==null?void 0:t.sponsor_tiers)||{}};return(o||[]).map(s=>({...s,_tier:String(l[String(s.id)]||"silver").toLowerCase()})).sort((s,n)=>w(s._tier)-w(n._tier))}catch(t){return console.error("Gagal mengambil sponsor:",t),[]}}function _(e){const a=document.getElementById("coverSponsors"),t=document.getElementById("coverMainSponsor"),o=document.getElementById("coverBronzeFooter"),l=document.getElementById("contentMainSponsorHeader"),s=document.getElementById("repeatMainSponsorHeader");if(!a)return;if(!e||e.length===0){h=[],a.innerHTML='<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>',t&&t.classList.add("hidden"),o&&o.classList.add("hidden"),l&&l.classList.add("hidden"),s&&s.classList.add("hidden");return}const n=e.map(r=>({...r,_tier:String(r._tier||"silver").toLowerCase()})).sort((r,p)=>w(r._tier)-w(p._tier));h=n;const i=n.filter(r=>r._tier==="main"),c=n.filter(r=>["platinum","gold","silver"].includes(r._tier)),d=n.filter(r=>r._tier==="bronze"),f=document.getElementById("coverSpecialSponsorLabel"),u=(r,p="")=>{const g=r.offline_data_url||r.logo_url,S=String(r.sponsor_name||"SPONSOR").replace(/'/g,"\\'");return`
            <div class="flex items-center justify-center">
                <img src="${g}"
                     alt="${r.sponsor_name}"
                     class="${p} transition-transform hover:scale-105"
                     onerror="this.onerror=null; this.outerHTML='<div class=\\'bg-white border border-slate-200 px-2.5 py-1 rounded text-[10px] font-black text-slate-600 uppercase\\'>${S}</div>';">
            </div>`};t&&(i.length>0?(t.classList.remove("hidden"),t.innerHTML=`
                <div class="sponsor-main-banner">
                    <span class="block text-[8px] font-black text-amber-800 uppercase tracking-widest mb-1.5">
                        👑 PRESENTED BY • MAIN SPONSOR
                    </span>
                    <div class="flex items-center justify-center gap-6 flex-wrap">
                        ${i.map(r=>u(r,"")).join("")}
                    </div>
                </div>
            `):t.classList.add("hidden"));const m=i.length>0?'<span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>'+i.map(r=>`<img src="${r.offline_data_url||r.logo_url}" alt="${r.sponsor_name}" class="h-7 w-auto max-w-[90px] object-contain" onerror="this.style.display='none'">`).join(""):"";[l,s].forEach(r=>{r&&(i.length>0?(r.classList.remove("hidden"),r.classList.add("flex"),r.innerHTML=m):r.classList.add("hidden"))}),c.length>0?(f&&f.classList.remove("hidden"),a.innerHTML=c.map(r=>{const p=r._tier==="platinum"?"sp-tier-platinum":r._tier==="gold"?"sp-tier-gold":"sp-tier-silver";return u(r,p)}).join("")):(f&&f.classList.add("hidden"),a.innerHTML=i.length===0&&d.length===0?'<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>':""),o&&(d.length>0?(o.classList.remove("hidden"),o.classList.add("flex"),o.innerHTML=`
                <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Supporting Partners</p>
                <div class="sponsor-bronze-footer-logos flex items-center justify-center gap-4 flex-wrap">
                    ${d.map(r=>u(r,"")).join("")}
                </div>
            `):o.classList.add("hidden"))}function L(e){const a=document.getElementById("heatContainer");if(a.innerHTML="",!e||e.length===0){a.innerHTML=`
        <div class="text-center p-10 border-2 border-dashed border-red-300 rounded-2xl bg-red-50">
            <h3 class="text-red-600 font-black text-lg">⚠️ Buku Acara Kosong!</h3>
            <p class="text-slate-600 text-sm mt-2">Anda belum meng-generate Start List. Harap masuk ke menu "Pusat Cetak > Buku Acara" lalu klik Kunci Start List.</p>
        </div>`;return}const t={};e.forEach(n=>{const i=n.sesi||"SESI UTAMA";t[i]||(t[i]=[]),t[i].push(n)});const o=h.filter(n=>n._tier==="main"||n._tier==="platinum"),l=o.length>0?`<div class="bg-amber-50/80 border border-amber-200 px-3 py-1.5 mb-4 -mt-3 rounded-b-md flex items-center justify-between gap-2">
            <span class="text-[8px] font-black text-amber-900 uppercase tracking-widest">👑 Session Presented By:</span>
            <div class="flex items-center gap-3 flex-wrap">
                ${o.map(n=>`<img src="${n.offline_data_url||n.logo_url}" alt="${n.sponsor_name}" class="${n._tier==="main"?"h-6":"h-4"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
            </div>
           </div>`:"";Object.keys(t).forEach(n=>{a.innerHTML+=`
        <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-sm mb-4 mt-8 print:mt-4 rounded-md print:rounded-none print:border-y-2 print:border-black print:bg-transparent print:text-black">
            --- ${n} ---
        </div>${l}`;let i="";t[n].forEach(c=>{let d="";const f=[...c.lanes_data||[]].sort((m,r)=>m.lane-r.lane),u=f.length;for(let m=0;m<u;m++){const r=f[m];if(r&&r.nama){const p=String(r.nama).toUpperCase(),g=r.klub||"Individu";d+=`
                    <tr class="border-b border-slate-200 text-xs text-slate-800">
                        <td class="py-1.5 px-2 text-center font-bold">${r.lane}</td>
                        <td class="py-1.5 px-2 font-bold truncate max-w-0" title="${p}">${p}</td>
                        <td class="py-1.5 px-2 font-medium text-slate-600 truncate max-w-0 uppercase" title="${g}">${g}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${r.seed_time||"NT"}</td>
                    </tr>`}else d+=`
                    <tr class="border-b border-slate-200 text-xs text-slate-300">
                        <td class="py-1.5 px-2 text-center">${r?r.lane:m+1}</td>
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
            </div>`}),a.innerHTML+=i});const s=h.filter(n=>n._tier==="bronze");s.length>0&&(a.innerHTML+=`
            <div class="avoid-break mt-8 pt-4 border-t-2 border-slate-300 flex flex-col items-center gap-2">
                <span class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest">🥉 Bronze &amp; Supporting Partners</span>
                <div class="flex items-center justify-center gap-4 flex-wrap">
                    ${s.map(n=>`<img src="${n.offline_data_url||n.logo_url}" alt="${n.sponsor_name}" class="h-6 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                </div>
            </div>
        `)}async function $(){if("caches"in window)try{const e=await caches.open(k),a=new Set([window.location.pathname,window.location.href]);document.querySelectorAll('link[rel="stylesheet"], script[src]').forEach(t=>{const o=t.href||t.src;o&&o.startsWith(window.location.origin)&&a.add(o)}),await Promise.all(Array.from(a).map(t=>e.add(t).catch(()=>{})))}catch(e){console.warn("CacheStorage asset gagal:",e)}}async function B(e,a,t,o){try{const l=await Promise.all((t||[]).map(async n=>{const i=await A(n.logo_url);return{...n,offline_data_url:i}})),s={savedAt:Date.now(),eventData:a,sponsors:l,heats:o};localStorage.setItem(`${y}${e}`,JSON.stringify(s))}catch{try{const s={savedAt:Date.now(),eventData:a,sponsors:t,heats:o};localStorage.setItem(`${y}${e}`,JSON.stringify(s))}catch(s){console.warn("Gagal menyimpan cache offline:",s)}}}function M(e){try{const a=localStorage.getItem(`${y}${e}`);return a?JSON.parse(a):null}catch{return null}}async function A(e){if(!e||e.startsWith("data:"))return e;try{const t=await(await fetch(e,{mode:"cors"})).blob();return await new Promise(o=>{const l=new FileReader;l.onloadend=()=>o(l.result||e),l.onerror=()=>o(e),l.readAsDataURL(t)})}catch{return e}}
