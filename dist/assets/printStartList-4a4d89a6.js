import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as f}from"./supabase-e9059105.js";const u="f1s_startlist_offline_v1_",w="f1s-startlist-assets-v1";document.addEventListener("DOMContentLoaded",async()=>{y();const t=new URLSearchParams(window.location.search).get("id");if(!t){alert("ID Event tidak ditemukan!");return}try{if(!navigator.onLine)throw new Error("OFFLINE_MODE");const{data:n,error:a}=await f.from("events").select("*").eq("id",t).single();if(a)throw a;const r=await k(t),{data:o,error:s}=await f.from("event_heats").select("*").eq("event_id",t).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0});if(s)throw s;g(n),h(r),x(o),await Promise.all([v(t,n,r,o),E()]),m("online")}catch(n){console.warn("Beralih ke mode offline cache:",(n==null?void 0:n.message)||n);const a=T(t);if(a&&a.eventData)g(a.eventData),h(a.sponsors||[]),x(a.heats||[]),m("offline",a.savedAt);else{const r=document.getElementById("heatContainer");r&&(r.innerHTML=`
                <div class="text-center p-10 border-2 border-dashed border-amber-300 rounded-2xl bg-amber-50">
                    <h3 class="text-amber-700 font-black text-lg">📡 Mode Offline — Data Belum Tersimpan</h3>
                    <p class="text-slate-600 text-sm mt-2">Halaman ini belum pernah dibuka saat online di perangkat ini. Nyalakan internet sebentar lalu refresh halaman agar data tersimpan otomatis untuk mode offline.</p>
                </div>`),m("offline-empty")}}});function y(){const e=document.getElementById("btnPrintStartlist"),t=document.getElementById("btnBackStartlist");t&&t.addEventListener("click",()=>{window.history.length>1?window.history.back():(window.close(),setTimeout(()=>{window.location.href="/"},200))}),e&&e.addEventListener("click",async()=>{const n=e.innerHTML;e.disabled=!0,e.innerHTML="⏳ MENYIAPKAN PDF...";try{document.fonts&&document.fonts.ready&&await document.fonts.ready;const a=Array.from(document.querySelectorAll("#printWrapper img"));await Promise.all(a.map(r=>r.complete?Promise.resolve():new Promise(o=>{r.onload=o,r.onerror=o})))}catch{}setTimeout(()=>{e.innerHTML=n,e.disabled=!1,window.print()},150)}),window.addEventListener("online",()=>m("online")),window.addEventListener("offline",()=>m("offline"))}function m(e,t=null){const n=document.getElementById("offlineStatusBadge");if(n)if(n.classList.remove("hidden","bg-emerald-50","text-emerald-700","border-emerald-200","bg-amber-50","text-amber-700","border-amber-200","bg-red-50","text-red-700","border-red-200"),e==="online")n.classList.add("bg-emerald-50","text-emerald-700","border-emerald-200"),n.innerText="🟢 Siap Offline";else if(e==="offline"){const a=t?` (${new Date(t).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})})`:"";n.classList.add("bg-amber-50","text-amber-700","border-amber-200"),n.innerText=`🟠 Mode Offline • Cache Lokal${a}`}else n.classList.add("bg-red-50","text-red-700","border-red-200"),n.innerText="🔴 Offline • Belum Ada Cache"}function g(e){if(!e)return;const t=e.event_name||"EVENT TANPA NAMA";document.getElementById("coverTitle").innerText=t,document.getElementById("contentTitle").innerText=t,document.getElementById("repeatTitle").innerText=t;let n="Jadwal belum dikonfirmasi";const a=e.start_date||e.event_date||e.tanggal;if(a)try{const i=new Date(a);isNaN(i.getTime())||(n=i.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}catch{}document.getElementById("coverDate").innerText=n;const r=e.config||{},o=e.kota||"",s=e.provinsi||"",c=r.nama_kolam||"";let d="";c&&(d+=`${c} - `),o&&s?d+=`${o}, ${s}`:(o||s)&&(d+=`${o}${s}`),document.getElementById("coverLocation").innerText=d||"Lokasi belum dikonfirmasi"}async function k(e){try{const{data:t}=await f.from("event_sponsors").select("sponsor_ids").eq("event_id",e).single();if(!t||!t.sponsor_ids||t.sponsor_ids.length===0)return[];const{data:n}=await f.from("master_sponsors").select("*").in("id",t.sponsor_ids);return n||[]}catch(t){return console.error("Gagal mengambil sponsor:",t),[]}}function h(e){const t=document.getElementById("coverSponsors");if(!t)return;if(!e||e.length===0){t.innerHTML='<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>';return}let n="";e.forEach(a=>{const r=a.offline_data_url||a.logo_url,o=String(a.sponsor_name||"SPONSOR").replace(/'/g,"\\'");n+=`
            <img src="${r}" 
                 alt="${a.sponsor_name}" 
                 class="transition-transform hover:scale-105"
                 onerror="this.onerror=null; this.outerHTML='<div class=\\'bg-white border border-slate-200 px-4 py-2 rounded shadow-sm text-sm font-black text-slate-400 uppercase\\'>${o}</div>';">
        `}),t.innerHTML=n}function x(e){const t=document.getElementById("heatContainer");if(t.innerHTML="",!e||e.length===0){t.innerHTML=`
        <div class="text-center p-10 border-2 border-dashed border-red-300 rounded-2xl bg-red-50">
            <h3 class="text-red-600 font-black text-lg">⚠️ Buku Acara Kosong!</h3>
            <p class="text-slate-600 text-sm mt-2">Anda belum meng-generate Start List. Harap masuk ke menu "Pusat Cetak > Buku Acara" lalu klik Kunci Start List.</p>
        </div>`;return}const n={};e.forEach(a=>{const r=a.sesi||"SESI UTAMA";n[r]||(n[r]=[]),n[r].push(a)}),Object.keys(n).forEach(a=>{t.innerHTML+=`
        <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-sm mb-4 mt-8 print:mt-4 rounded-md print:rounded-none print:border-y-2 print:border-black print:bg-transparent print:text-black">
            --- ${a} ---
        </div>`;let r="";n[a].forEach(o=>{let s="";const c=[...o.lanes_data||[]].sort((i,l)=>i.lane-l.lane),d=c.length;for(let i=0;i<d;i++){const l=c[i];if(l&&l.nama){const p=String(l.nama).toUpperCase(),b=l.klub||"Individu";s+=`
                    <tr class="border-b border-slate-200 text-xs text-slate-800">
                        <td class="py-1.5 px-2 text-center font-bold">${l.lane}</td>
                        <td class="py-1.5 px-2 font-bold truncate max-w-0" title="${p}">${p}</td>
                        <td class="py-1.5 px-2 font-medium text-slate-600 truncate max-w-0 uppercase" title="${b}">${b}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${l.seed_time||"NT"}</td>
                    </tr>`}else s+=`
                    <tr class="border-b border-slate-200 text-xs text-slate-300">
                        <td class="py-1.5 px-2 text-center">${l?l.lane:i+1}</td>
                        <td class="py-1.5 px-2 italic truncate max-w-0">--- Kosong ---</td>
                        <td class="py-1.5 px-2 truncate max-w-0"></td>
                        <td class="py-1.5 px-2"></td>
                    </tr>`}r+=`
            <div class="avoid-break mb-6 mt-4">
                <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                    <h3 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${o.event_number}: ${o.nomor_lomba} - ${o.gender} - ${o.kelompok_umur}</h3>
                    <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${o.heat_number} of ${o.total_heats}</span>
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
                    <tbody>${s}</tbody>
                </table>
            </div>`}),t.innerHTML+=r})}async function E(){if("caches"in window)try{const e=await caches.open(w),t=new Set([window.location.pathname,window.location.href]);document.querySelectorAll('link[rel="stylesheet"], script[src]').forEach(n=>{const a=n.href||n.src;a&&a.startsWith(window.location.origin)&&t.add(a)}),await Promise.all(Array.from(t).map(n=>e.add(n).catch(()=>{})))}catch(e){console.warn("CacheStorage asset gagal:",e)}}async function v(e,t,n,a){try{const r=await Promise.all((n||[]).map(async s=>{const c=await S(s.logo_url);return{...s,offline_data_url:c}})),o={savedAt:Date.now(),eventData:t,sponsors:r,heats:a};localStorage.setItem(`${u}${e}`,JSON.stringify(o))}catch{try{const o={savedAt:Date.now(),eventData:t,sponsors:n,heats:a};localStorage.setItem(`${u}${e}`,JSON.stringify(o))}catch(o){console.warn("Gagal menyimpan cache offline:",o)}}}function T(e){try{const t=localStorage.getItem(`${u}${e}`);return t?JSON.parse(t):null}catch{return null}}async function S(e){if(!e||e.startsWith("data:"))return e;try{const n=await(await fetch(e,{mode:"cors"})).blob();return await new Promise(a=>{const r=new FileReader;r.onloadend=()=>a(r.result||e),r.onerror=()=>a(e),r.readAsDataURL(n)})}catch{return e}}
