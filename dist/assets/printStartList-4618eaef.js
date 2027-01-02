import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as S}from"./supabase-d7f51e06.js";const $="f1s_startlist_offline_v2_";let _=[],A="EVENT TANPA NAMA";const z="f1s-startlist-assets-v1";document.addEventListener("DOMContentLoaded",async()=>{var t,i,l;U();const n=new URLSearchParams(window.location.search).get("id");if(!n){alert("ID Event tidak ditemukan!");return}try{if(!navigator.onLine)throw new Error("OFFLINE_MODE");const{data:a,error:s}=await S.from("events").select("*").eq("id",n).single();if(s)throw s;const c=await K(n,((t=a==null?void 0:a.config)==null?void 0:t.sponsor_tiers)||{}),{data:m,error:d}=await S.from("event_heats").select("*").eq("event_id",n).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0});if(d)throw d;I(a),C(c),j(m),await Promise.all([J(n,a,c,m),q()]),k("online")}catch{const s=W(n);if(s&&s.eventData){I(s.eventData);const c=((l=(i=s.eventData)==null?void 0:i.config)==null?void 0:l.sponsor_tiers)||{},m=(s.sponsors||[]).map(d=>({...d,_tier:String(d._tier||c[String(d.id)]||"silver").toLowerCase()}));C(m),j(s.heats||[]),k("offline",s.savedAt)}else{const c=document.getElementById("heatContainer");c&&(c.innerHTML=`
                <div class="text-center p-10 border-2 border-dashed border-amber-300 rounded-2xl bg-amber-50">
                    <h3 class="text-amber-700 font-black text-lg">📡 Mode Offline — Data Belum Tersimpan</h3>
                    <p class="text-slate-600 text-sm mt-2">Halaman ini belum pernah dibuka saat online di perangkat ini. Nyalakan internet sebentar lalu refresh halaman agar data tersimpan otomatis untuk mode offline.</p>
                </div>`),k("offline-empty")}}});function U(){const e=document.getElementById("btnPrintStartlist"),n=document.getElementById("btnBackStartlist");n&&n.addEventListener("click",()=>{window.history.length>1?window.history.back():(window.close(),setTimeout(()=>{window.location.href="/"},200))}),e&&e.addEventListener("click",async()=>{const t=e.innerHTML;e.disabled=!0,e.innerHTML="⏳ MENYIAPKAN PDF...";try{document.fonts&&document.fonts.ready&&await document.fonts.ready;const i=Array.from(document.querySelectorAll("#printWrapper img"));await Promise.all(i.map(l=>l.complete?Promise.resolve():new Promise(a=>{l.onload=a,l.onerror=a})))}catch{}setTimeout(()=>{e.innerHTML=t,e.disabled=!1,window.print()},150)}),window.addEventListener("online",()=>k("online")),window.addEventListener("offline",()=>k("offline"))}function k(e,n=null){const t=document.getElementById("offlineStatusBadge");if(t)if(t.classList.remove("hidden","bg-emerald-50","text-emerald-700","border-emerald-200","bg-amber-50","text-amber-700","border-amber-200","bg-red-50","text-red-700","border-red-200"),e==="online")t.classList.add("bg-emerald-50","text-emerald-700","border-emerald-200"),t.innerText="🟢 Siap Offline";else if(e==="offline"){const i=n?` (${new Date(n).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})})`:"";t.classList.add("bg-amber-50","text-amber-700","border-amber-200"),t.innerText=`🟠 Mode Offline • Cache Lokal${i}`}else t.classList.add("bg-red-50","text-red-700","border-red-200"),t.innerText="🔴 Offline • Belum Ada Cache"}function I(e){if(!e)return;const n=e.event_name||"EVENT TANPA NAMA";A=n,document.getElementById("coverTitle").innerText=n;const t=document.getElementById("contentTitle");t&&(t.innerText=n);const i=document.getElementById("repeatTitle");i&&(i.innerText=n);let l="Jadwal belum dikonfirmasi";const a=e.start_date||e.event_date||e.tanggal;if(a)try{const u=new Date(a);isNaN(u.getTime())||(l=u.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}catch{}document.getElementById("coverDate").innerText=l;const s=e.config||{},c=e.kota||"",m=e.provinsi||"",d=s.nama_kolam||"";let f="";d&&(f+=`${d} - `),c&&m?f+=`${c}, ${m}`:(c||m)&&(f+=`${c}${m}`),document.getElementById("coverLocation").innerText=f||"Lokasi belum dikonfirmasi"}function L(e){return{main:1,platinum:2,gold:3,silver:4,bronze:5}[String(e||"").toLowerCase()]||4}async function K(e,n={}){try{const{data:t}=await S.from("event_sponsors").select("*").eq("event_id",e).maybeSingle();if(!t||!t.sponsor_ids||t.sponsor_ids.length===0)return[];const{data:i}=await S.from("master_sponsors").select("*").in("id",t.sponsor_ids),l={...n||{},...(t==null?void 0:t.sponsor_tiers)||{}};return(i||[]).map(a=>({...a,_tier:String(l[String(a.id)]||"silver").toLowerCase()})).sort((a,s)=>L(a._tier)-L(s._tier))}catch{return[]}}function C(e){const n=document.getElementById("coverSponsors"),t=document.getElementById("coverMainSponsor"),i=document.getElementById("coverBronzeFooter"),l=document.getElementById("contentMainSponsorHeader"),a=document.getElementById("repeatMainSponsorHeader");if(!n)return;if(!e||e.length===0){_=[],n.innerHTML='<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>',t&&t.classList.add("hidden"),i&&i.classList.add("hidden"),l&&l.classList.add("hidden"),a&&a.classList.add("hidden");return}const s=e.map(o=>({...o,_tier:String(o._tier||"silver").toLowerCase()})).sort((o,g)=>L(o._tier)-L(g._tier));_=s;const c=s.filter(o=>o._tier==="main"),m=s.filter(o=>["platinum","gold","silver"].includes(o._tier)),d=s.filter(o=>o._tier==="bronze"),f=document.getElementById("coverSpecialSponsorLabel"),u=(o,g="")=>{const r=o.offline_data_url||o.logo_url,p=String(o.sponsor_name||"SPONSOR").replace(/'/g,"\\'");return`
            <div class="flex items-center justify-center">
                <img src="${r}"
                     alt="${o.sponsor_name}"
                     class="${g} transition-transform hover:scale-105"
                     onerror="this.onerror=null; this.outerHTML='<div class=\\'bg-white border border-slate-200 px-2.5 py-1 rounded text-[10px] font-black text-slate-600 uppercase\\'>${p}</div>';">
            </div>`};t&&(c.length>0?(t.classList.remove("hidden"),t.innerHTML=`
                <div class="sponsor-main-banner">
                    <span class="block text-[8px] font-black text-amber-800 uppercase tracking-widest mb-1.5">
                        👑 PRESENTED BY • MAIN SPONSOR
                    </span>
                    <div class="flex items-center justify-center gap-6 flex-wrap">
                        ${c.map(o=>u(o,"")).join("")}
                    </div>
                </div>
            `):t.classList.add("hidden"));const v=c.length>0?'<span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>'+c.map(o=>`<img src="${o.offline_data_url||o.logo_url}" alt="${o.sponsor_name}" class="h-7 w-auto max-w-[90px] object-contain" onerror="this.style.display='none'">`).join(""):"";[l,a].forEach(o=>{o&&(c.length>0?(o.classList.remove("hidden"),o.classList.add("flex"),o.innerHTML=v):o.classList.add("hidden"))}),m.length>0?(f&&f.classList.remove("hidden"),n.innerHTML=m.map(o=>{const g=o._tier==="platinum"?"sp-tier-platinum":o._tier==="gold"?"sp-tier-gold":"sp-tier-silver";return u(o,g)}).join("")):(f&&f.classList.add("hidden"),n.innerHTML=c.length===0&&d.length===0?'<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>':""),i&&(d.length>0?(i.classList.remove("hidden"),i.classList.add("flex"),i.innerHTML=`
                <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Supporting Partners</p>
                <div class="sponsor-bronze-footer-logos flex items-center justify-center gap-4 flex-wrap">
                    ${d.map(o=>u(o,"")).join("")}
                </div>
            `):i.classList.add("hidden"))}function N(e,n,t,i){const l=n.length>0?`<div class="flex items-center gap-2 border-r border-slate-300 pr-3">
            <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
            ${n.map(a=>`<img src="${a.offline_data_url||a.logo_url}" alt="${a.sponsor_name}" class="h-8 w-auto max-w-[115px] object-contain" onerror="this.style.display='none'">`).join("")}
           </div>`:"";return`
        <div class="flex justify-between items-center gap-4 border-b-2 border-black pb-2.5 mb-4 px-1">
            <div class="text-left flex-1 min-w-0">
                <h1 class="text-base font-black uppercase text-black tracking-tight truncate">${e}</h1>
                <p class="text-[9px] font-bold text-slate-500 mt-0.5 uppercase">Buku Acara Resmi (Official Start List)</p>
            </div>
            <div class="flex items-center gap-3 shrink-0">
                ${l}
                <div class="text-right pr-1">
                    <p class="text-xs font-black text-slate-900 tracking-wide">Halaman ${t} dari ${i}</p>
                    <p class="text-[9px] font-mono font-bold text-slate-500">f1swimming.com • SCS</p>
                </div>
            </div>
        </div>
    `}function j(e){const n=document.getElementById("heatContainer"),t=document.getElementById("coverPageNumber"),i=_.filter(r=>r._tier==="main");if(!e||e.length===0){t&&(t.innerText="Halaman 1 dari 2"),n.innerHTML=`
            <div class="a4-page content-page">
                ${N(A,i,2,2)}
                <div class="text-center p-10 border-2 border-dashed border-red-300 rounded-2xl bg-red-50">
                    <h3 class="text-red-600 font-black text-lg">⚠️ Buku Acara Kosong!</h3>
                    <p class="text-slate-600 text-sm mt-2">Anda belum meng-generate Start List. Harap masuk ke menu "Pusat Cetak > Buku Acara" lalu klik Kunci Start List.</p>
                </div>
            </div>`;return}const l=248,a=[[]];let s=a[0],c=18;const m=(r,p)=>{s.length>0&&c+p>l&&(s=[],a.push(s),c=18),s.push(r),c+=p},d={};e.forEach(r=>{const p=r.sesi||"SESI UTAMA";d[p]||(d[p]=[]),d[p].push(r)});const f=_.filter(r=>r._tier==="main"||r._tier==="platinum"),u=f.length>0,v=u?`<div class="bg-amber-50/80 border border-amber-200 px-3 py-1.5 mb-3 rounded-b-md flex items-center justify-between gap-2">
            <span class="text-[8px] font-black text-amber-900 uppercase tracking-widest">👑 Session Presented By:</span>
            <div class="flex items-center gap-3 flex-wrap">
                ${f.map(r=>`<img src="${r.offline_data_url||r.logo_url}" alt="${r.sponsor_name}" class="${r._tier==="main"?"h-7":"h-4"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
            </div>
           </div>`:"";Object.keys(d).forEach(r=>{const p=`
            <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-sm ${u?"mb-0 rounded-t-md":"mb-3 rounded-md"} print:rounded-none print:border-y-2 print:border-black print:bg-transparent print:text-black">
                --- ${r} ---
            </div>${v}`,x=u?23:12,y=d[r][0],E=y&&Array.isArray(y.lanes_data)?y.lanes_data.length:3,D=17+Math.max(E,3)*7.2;s.length>0&&c+x+D>l&&(s=[],a.push(s),c=18),s.push(p),c+=x,d[r].forEach(h=>{let T="";const B=[...h.lanes_data||[]].sort((w,b)=>w.lane-b.lane),M=B.length;for(let w=0;w<M;w++){const b=B[w];if(b&&b.nama){const P=String(b.nama).toUpperCase(),H=b.klub||"Individu";T+=`
                    <tr class="border-b border-slate-200 text-xs text-slate-800">
                        <td class="py-1.5 px-2 text-center font-bold">${b.lane}</td>
                        <td class="py-1.5 px-2 font-bold truncate max-w-0" title="${P}">${P}</td>
                        <td class="py-1.5 px-2 font-medium text-slate-600 truncate max-w-0 uppercase" title="${H}">${H}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${b.seed_time||"NT"}</td>
                    </tr>`}else T+=`
                    <tr class="border-b border-slate-200 text-xs text-slate-300">
                        <td class="py-1.5 px-2 text-center">${b?b.lane:w+1}</td>
                        <td class="py-1.5 px-2 italic truncate max-w-0">--- Kosong ---</td>
                        <td class="py-1.5 px-2 truncate max-w-0"></td>
                        <td class="py-1.5 px-2"></td>
                    </tr>`}const R=17+Math.max(M,3)*7.2,F=`
            <div class="avoid-break mb-4">
                <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                    <h3 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${h.event_number}: ${h.nomor_lomba} - ${h.gender} - ${h.kelompok_umur}</h3>
                    <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${h.heat_number} of ${h.total_heats}</span>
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
                    <tbody>${T}</tbody>
                </table>
            </div>`;m(F,R)})});const o=V(_,!0);o&&m(o.html,o.mm);const g=1+a.length;t&&(t.innerText=`Halaman 1 dari ${g}`),n.innerHTML=a.map((r,p)=>{const x=p+2;return`
            <div class="a4-page content-page">
                ${N(A,i,x,g)}
                <div>${r.join("")}</div>
            </div>
        `}).join("")}async function q(){if("caches"in window)try{const e=await caches.open(z),n=new Set([window.location.pathname,window.location.href]);document.querySelectorAll('link[rel="stylesheet"], script[src]').forEach(t=>{const i=t.href||t.src;i&&i.startsWith(window.location.origin)&&n.add(i)}),await Promise.all(Array.from(n).map(t=>e.add(t).catch(()=>{})))}catch{}}async function J(e,n,t,i){try{const l=await Promise.all((t||[]).map(async s=>{const c=await G(s.logo_url);return{...s,offline_data_url:c}})),a={savedAt:Date.now(),eventData:n,sponsors:l,heats:i};localStorage.setItem(`${$}${e}`,JSON.stringify(a))}catch{try{const a={savedAt:Date.now(),eventData:n,sponsors:t,heats:i};localStorage.setItem(`${$}${e}`,JSON.stringify(a))}catch{}}}function W(e){try{const n=localStorage.getItem(`${$}${e}`);return n?JSON.parse(n):null}catch{return null}}async function G(e){if(!e||e.startsWith("data:"))return e;try{const t=await(await fetch(e,{mode:"cors"})).blob();return await new Promise(i=>{const l=new FileReader;l.onloadend=()=>i(l.result||e),l.onerror=()=>i(e),l.readAsDataURL(t)})}catch{return e}}function O(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function V(e,n){if(!Array.isArray(e)||e.length===0)return null;const t={main:1,platinum:2,gold:3,silver:4,bronze:5},i={main:"max-height:36px;max-width:140px;",platinum:"max-height:28px;max-width:108px;",gold:"max-height:23px;max-width:92px;",silver:"max-height:19px;max-width:80px;",bronze:"max-height:17px;max-width:72px;"},l=[...e].sort((r,p)=>(t[r._tier]||4)-(t[p._tier]||4)),a=l.filter(r=>r._tier==="main"),s=l.filter(r=>r._tier!=="main"),c=(r,p)=>{const x=O(n&&r.offline_data_url||r.logo_url),y=O(r.sponsor_name||"Sponsor"),E=i[p]||i.silver;return'<img src="'+x+'" alt="'+y+'" style="'+E+`width:auto;height:auto;object-fit:contain;" onerror="this.style.display='none'">`},m=a.length>0||s.some(r=>r._tier!=="bronze")?"Official Event Sponsors &amp; Partners":"Supporting Partners",d=a.length>0?'<div class="flex items-center justify-center gap-4 flex-wrap'+(s.length>0?" pb-2 border-b border-slate-200 w-full":"")+'">'+a.map(r=>c(r,"main")).join("")+"</div>":"",f=s.length>0?'<div class="flex items-center justify-center gap-3 flex-wrap">'+s.map(r=>c(r,r._tier)).join("")+"</div>":"",u='<div class="avoid-break mt-6 pt-3 border-t-2 border-slate-300 flex flex-col items-center gap-2"><span class="text-[8px] font-black text-slate-500 uppercase tracking-widest">'+m+"</span>"+d+f+"</div>",v=a.length>0?Math.ceil(a.length/3):0,o=s.length>0?Math.ceil(s.length/5):0,g=14+v*14+o*11+(a.length>0&&s.length>0?4:0);return{html:u,mm:g}}
