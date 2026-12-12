import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as _}from"./supabase-e9059105.js";const T="f1s_startlist_offline_v2_";let w=[],$="EVENT TANPA NAMA";const F="f1s-startlist-assets-v1";document.addEventListener("DOMContentLoaded",async()=>{var t,s,i;U();const n=new URLSearchParams(window.location.search).get("id");if(!n){alert("ID Event tidak ditemukan!");return}try{if(!navigator.onLine)throw new Error("OFFLINE_MODE");const{data:a,error:o}=await _.from("events").select("*").eq("id",n).single();if(o)throw o;const l=await z(n,((t=a==null?void 0:a.config)==null?void 0:t.sponsor_tiers)||{}),{data:m,error:d}=await _.from("event_heats").select("*").eq("event_id",n).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0});if(d)throw d;H(a),I(l),N(m),await Promise.all([q(n,a,l,m),K()]),v("online")}catch(a){console.warn("Beralih ke mode offline cache:",(a==null?void 0:a.message)||a);const o=J(n);if(o&&o.eventData){H(o.eventData);const l=((i=(s=o.eventData)==null?void 0:s.config)==null?void 0:i.sponsor_tiers)||{},m=(o.sponsors||[]).map(d=>({...d,_tier:String(d._tier||l[String(d.id)]||"silver").toLowerCase()}));I(m),N(o.heats||[]),v("offline",o.savedAt)}else{const l=document.getElementById("heatContainer");l&&(l.innerHTML=`
                <div class="text-center p-10 border-2 border-dashed border-amber-300 rounded-2xl bg-amber-50">
                    <h3 class="text-amber-700 font-black text-lg">📡 Mode Offline — Data Belum Tersimpan</h3>
                    <p class="text-slate-600 text-sm mt-2">Halaman ini belum pernah dibuka saat online di perangkat ini. Nyalakan internet sebentar lalu refresh halaman agar data tersimpan otomatis untuk mode offline.</p>
                </div>`),v("offline-empty")}}});function U(){const e=document.getElementById("btnPrintStartlist"),n=document.getElementById("btnBackStartlist");n&&n.addEventListener("click",()=>{window.history.length>1?window.history.back():(window.close(),setTimeout(()=>{window.location.href="/"},200))}),e&&e.addEventListener("click",async()=>{const t=e.innerHTML;e.disabled=!0,e.innerHTML="⏳ MENYIAPKAN PDF...";try{document.fonts&&document.fonts.ready&&await document.fonts.ready;const s=Array.from(document.querySelectorAll("#printWrapper img"));await Promise.all(s.map(i=>i.complete?Promise.resolve():new Promise(a=>{i.onload=a,i.onerror=a})))}catch{}setTimeout(()=>{e.innerHTML=t,e.disabled=!1,window.print()},150)}),window.addEventListener("online",()=>v("online")),window.addEventListener("offline",()=>v("offline"))}function v(e,n=null){const t=document.getElementById("offlineStatusBadge");if(t)if(t.classList.remove("hidden","bg-emerald-50","text-emerald-700","border-emerald-200","bg-amber-50","text-amber-700","border-amber-200","bg-red-50","text-red-700","border-red-200"),e==="online")t.classList.add("bg-emerald-50","text-emerald-700","border-emerald-200"),t.innerText="🟢 Siap Offline";else if(e==="offline"){const s=n?` (${new Date(n).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})})`:"";t.classList.add("bg-amber-50","text-amber-700","border-amber-200"),t.innerText=`🟠 Mode Offline • Cache Lokal${s}`}else t.classList.add("bg-red-50","text-red-700","border-red-200"),t.innerText="🔴 Offline • Belum Ada Cache"}function H(e){if(!e)return;const n=e.event_name||"EVENT TANPA NAMA";$=n,document.getElementById("coverTitle").innerText=n;const t=document.getElementById("contentTitle");t&&(t.innerText=n);const s=document.getElementById("repeatTitle");s&&(s.innerText=n);let i="Jadwal belum dikonfirmasi";const a=e.start_date||e.event_date||e.tanggal;if(a)try{const u=new Date(a);isNaN(u.getTime())||(i=u.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}catch{}document.getElementById("coverDate").innerText=i;const o=e.config||{},l=e.kota||"",m=e.provinsi||"",d=o.nama_kolam||"";let p="";d&&(p+=`${d} - `),l&&m?p+=`${l}, ${m}`:(l||m)&&(p+=`${l}${m}`),document.getElementById("coverLocation").innerText=p||"Lokasi belum dikonfirmasi"}function k(e){return{main:1,platinum:2,gold:3,silver:4,bronze:5}[String(e||"").toLowerCase()]||4}async function z(e,n={}){try{const{data:t}=await _.from("event_sponsors").select("*").eq("event_id",e).maybeSingle();if(!t||!t.sponsor_ids||t.sponsor_ids.length===0)return[];const{data:s}=await _.from("master_sponsors").select("*").in("id",t.sponsor_ids),i={...n||{},...(t==null?void 0:t.sponsor_tiers)||{}};return(s||[]).map(a=>({...a,_tier:String(i[String(a.id)]||"silver").toLowerCase()})).sort((a,o)=>k(a._tier)-k(o._tier))}catch(t){return console.error("Gagal mengambil sponsor:",t),[]}}function I(e){const n=document.getElementById("coverSponsors"),t=document.getElementById("coverMainSponsor"),s=document.getElementById("coverBronzeFooter"),i=document.getElementById("contentMainSponsorHeader"),a=document.getElementById("repeatMainSponsorHeader");if(!n)return;if(!e||e.length===0){w=[],n.innerHTML='<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>',t&&t.classList.add("hidden"),s&&s.classList.add("hidden"),i&&i.classList.add("hidden"),a&&a.classList.add("hidden");return}const o=e.map(r=>({...r,_tier:String(r._tier||"silver").toLowerCase()})).sort((r,b)=>k(r._tier)-k(b._tier));w=o;const l=o.filter(r=>r._tier==="main"),m=o.filter(r=>["platinum","gold","silver"].includes(r._tier)),d=o.filter(r=>r._tier==="bronze"),p=document.getElementById("coverSpecialSponsorLabel"),u=(r,b="")=>{const c=r.offline_data_url||r.logo_url,f=String(r.sponsor_name||"SPONSOR").replace(/'/g,"\\'");return`
            <div class="flex items-center justify-center">
                <img src="${c}"
                     alt="${r.sponsor_name}"
                     class="${b} transition-transform hover:scale-105"
                     onerror="this.onerror=null; this.outerHTML='<div class=\\'bg-white border border-slate-200 px-2.5 py-1 rounded text-[10px] font-black text-slate-600 uppercase\\'>${f}</div>';">
            </div>`};t&&(l.length>0?(t.classList.remove("hidden"),t.innerHTML=`
                <div class="sponsor-main-banner">
                    <span class="block text-[8px] font-black text-amber-800 uppercase tracking-widest mb-1.5">
                        👑 PRESENTED BY • MAIN SPONSOR
                    </span>
                    <div class="flex items-center justify-center gap-6 flex-wrap">
                        ${l.map(r=>u(r,"")).join("")}
                    </div>
                </div>
            `):t.classList.add("hidden"));const S=l.length>0?'<span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>'+l.map(r=>`<img src="${r.offline_data_url||r.logo_url}" alt="${r.sponsor_name}" class="h-7 w-auto max-w-[90px] object-contain" onerror="this.style.display='none'">`).join(""):"";[i,a].forEach(r=>{r&&(l.length>0?(r.classList.remove("hidden"),r.classList.add("flex"),r.innerHTML=S):r.classList.add("hidden"))}),m.length>0?(p&&p.classList.remove("hidden"),n.innerHTML=m.map(r=>{const b=r._tier==="platinum"?"sp-tier-platinum":r._tier==="gold"?"sp-tier-gold":"sp-tier-silver";return u(r,b)}).join("")):(p&&p.classList.add("hidden"),n.innerHTML=l.length===0&&d.length===0?'<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>':""),s&&(d.length>0?(s.classList.remove("hidden"),s.classList.add("flex"),s.innerHTML=`
                <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Supporting Partners</p>
                <div class="sponsor-bronze-footer-logos flex items-center justify-center gap-4 flex-wrap">
                    ${d.map(r=>u(r,"")).join("")}
                </div>
            `):s.classList.add("hidden"))}function C(e,n,t,s){const i=n.length>0?`<div class="flex items-center gap-2 border-r border-slate-300 pr-3">
            <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
            ${n.map(a=>`<img src="${a.offline_data_url||a.logo_url}" alt="${a.sponsor_name}" class="h-8 w-auto max-w-[115px] object-contain" onerror="this.style.display='none'">`).join("")}
           </div>`:"";return`
        <div class="flex justify-between items-center gap-4 border-b-2 border-black pb-2.5 mb-4 px-1">
            <div class="text-left flex-1 min-w-0">
                <h1 class="text-base font-black uppercase text-black tracking-tight truncate">${e}</h1>
                <p class="text-[9px] font-bold text-slate-500 mt-0.5 uppercase">Buku Acara Resmi (Official Start List)</p>
            </div>
            <div class="flex items-center gap-3 shrink-0">
                ${i}
                <div class="text-right pr-1">
                    <p class="text-xs font-black text-slate-900 tracking-wide">Halaman ${t} dari ${s}</p>
                    <p class="text-[9px] font-mono font-bold text-slate-500">f1swimming.com • SCS</p>
                </div>
            </div>
        </div>
    `}function N(e){const n=document.getElementById("heatContainer"),t=document.getElementById("coverPageNumber"),s=w.filter(c=>c._tier==="main");if(!e||e.length===0){t&&(t.innerText="Halaman 1 dari 2"),n.innerHTML=`
            <div class="a4-page content-page">
                ${C($,s,2,2)}
                <div class="text-center p-10 border-2 border-dashed border-red-300 rounded-2xl bg-red-50">
                    <h3 class="text-red-600 font-black text-lg">⚠️ Buku Acara Kosong!</h3>
                    <p class="text-slate-600 text-sm mt-2">Anda belum meng-generate Start List. Harap masuk ke menu "Pusat Cetak > Buku Acara" lalu klik Kunci Start List.</p>
                </div>
            </div>`;return}const i=248,a=[[]];let o=a[0],l=18;const m=(c,f)=>{o.length>0&&l+f>i&&(o=[],a.push(o),l=18),o.push(c),l+=f},d={};e.forEach(c=>{const f=c.sesi||"SESI UTAMA";d[f]||(d[f]=[]),d[f].push(c)});const p=w.filter(c=>c._tier==="main"||c._tier==="platinum"),u=p.length>0,S=u?`<div class="bg-amber-50/80 border border-amber-200 px-3 py-1.5 mb-3 rounded-b-md flex items-center justify-between gap-2">
            <span class="text-[8px] font-black text-amber-900 uppercase tracking-widest">👑 Session Presented By:</span>
            <div class="flex items-center gap-3 flex-wrap">
                ${p.map(c=>`<img src="${c.offline_data_url||c.logo_url}" alt="${c.sponsor_name}" class="${c._tier==="main"?"h-7":"h-4"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
            </div>
           </div>`:"";Object.keys(d).forEach(c=>{const f=`
            <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-sm ${u?"mb-0 rounded-t-md":"mb-3 rounded-md"} print:rounded-none print:border-y-2 print:border-black print:bg-transparent print:text-black">
                --- ${c} ---
            </div>${S}`,y=u?23:12,L=d[c][0],O=L&&Array.isArray(L.lanes_data)?L.lanes_data.length:3,j=17+Math.max(O,3)*7.2;o.length>0&&l+y+j>i&&(o=[],a.push(o),l=18),o.push(f),l+=y,d[c].forEach(x=>{let E="";const B=[...x.lanes_data||[]].sort((h,g)=>h.lane-g.lane),A=B.length;for(let h=0;h<A;h++){const g=B[h];if(g&&g.nama){const M=String(g.nama).toUpperCase(),P=g.klub||"Individu";E+=`
                    <tr class="border-b border-slate-200 text-xs text-slate-800">
                        <td class="py-1.5 px-2 text-center font-bold">${g.lane}</td>
                        <td class="py-1.5 px-2 font-bold truncate max-w-0" title="${M}">${M}</td>
                        <td class="py-1.5 px-2 font-medium text-slate-600 truncate max-w-0 uppercase" title="${P}">${P}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${g.seed_time||"NT"}</td>
                    </tr>`}else E+=`
                    <tr class="border-b border-slate-200 text-xs text-slate-300">
                        <td class="py-1.5 px-2 text-center">${g?g.lane:h+1}</td>
                        <td class="py-1.5 px-2 italic truncate max-w-0">--- Kosong ---</td>
                        <td class="py-1.5 px-2 truncate max-w-0"></td>
                        <td class="py-1.5 px-2"></td>
                    </tr>`}const D=17+Math.max(A,3)*7.2,R=`
            <div class="avoid-break mb-4">
                <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                    <h3 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${x.event_number}: ${x.nomor_lomba} - ${x.gender} - ${x.kelompok_umur}</h3>
                    <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${x.heat_number} of ${x.total_heats}</span>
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
                    <tbody>${E}</tbody>
                </table>
            </div>`;m(R,D)})});const r=w.filter(c=>c._tier==="bronze");r.length>0&&m(`
            <div class="avoid-break mt-6 pt-3 border-t-2 border-slate-300 flex flex-col items-center gap-1.5">
                <span class="text-[8px] font-black text-slate-500 uppercase tracking-widest">Supporting Partners</span>
                <div class="flex items-center justify-center gap-4 flex-wrap">
                    ${r.map(c=>`<img src="${c.offline_data_url||c.logo_url}" alt="${c.sponsor_name}" class="h-6 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                </div>
            </div>
        `,18);const b=1+a.length;t&&(t.innerText=`Halaman 1 dari ${b}`),n.innerHTML=a.map((c,f)=>{const y=f+2;return`
            <div class="a4-page content-page">
                ${C($,s,y,b)}
                <div>${c.join("")}</div>
            </div>
        `}).join("")}async function K(){if("caches"in window)try{const e=await caches.open(F),n=new Set([window.location.pathname,window.location.href]);document.querySelectorAll('link[rel="stylesheet"], script[src]').forEach(t=>{const s=t.href||t.src;s&&s.startsWith(window.location.origin)&&n.add(s)}),await Promise.all(Array.from(n).map(t=>e.add(t).catch(()=>{})))}catch(e){console.warn("CacheStorage asset gagal:",e)}}async function q(e,n,t,s){try{const i=await Promise.all((t||[]).map(async o=>{const l=await W(o.logo_url);return{...o,offline_data_url:l}})),a={savedAt:Date.now(),eventData:n,sponsors:i,heats:s};localStorage.setItem(`${T}${e}`,JSON.stringify(a))}catch{try{const a={savedAt:Date.now(),eventData:n,sponsors:t,heats:s};localStorage.setItem(`${T}${e}`,JSON.stringify(a))}catch(a){console.warn("Gagal menyimpan cache offline:",a)}}}function J(e){try{const n=localStorage.getItem(`${T}${e}`);return n?JSON.parse(n):null}catch{return null}}async function W(e){if(!e||e.startsWith("data:"))return e;try{const t=await(await fetch(e,{mode:"cors"})).blob();return await new Promise(s=>{const i=new FileReader;i.onloadend=()=>s(i.result||e),i.onerror=()=>s(e),i.readAsDataURL(t)})}catch{return e}}
