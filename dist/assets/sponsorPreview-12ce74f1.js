import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as Ce}from"./supabase-d7f51e06.js";import{c as Le,n as Te,r as Me}from"./venue-placement-aff34a48.js";let w=null,V=[],ge=[],A=[],D=new Map,E=["book","handbook","medal","result"],j="book",I=8,ae=new Map,X=[],P="",fe="kontingen",K="participants",z=new Map,F=[],q=[],B="ALL",U=[],he=Le();const Ne=["main","platinum","gold","silver","bronze"],se={all:0,main:1,platinum:2,gold:3,silver:4,bronze:5},ke=[{key:"book",label:"📘 Buku Acara"},{key:"handbook",label:"📖 Handbook"},{key:"medal",label:"🏅 Medal Tally"},{key:"result",label:"⏱️ Live Result"},{key:"venue",label:"🏟️ Venue"}],c=e=>document.getElementById(e),l=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function re(e){const t=String(e||"").trim();return/^https?:\/\//i.test(t)}function Ae(e){const t=String(e||"").trim().toLowerCase();return Object.prototype.hasOwnProperty.call(se,t)?t:"silver"}function Z(e){if(!Array.isArray(e))return[];const t=[];return e.forEach(n=>{n&&n._tier==="all"?Ne.forEach(r=>t.push({...n,_tier:r,_isAllTier:!0})):n&&t.push(n)}),t}function Ee(e){return String(e||"").trim().toUpperCase().replace(/\s+/g," ")}function de(e,t="Jadwal belum dikonfirmasi"){if(!e)return t;const n=new Date(e);return isNaN(n.getTime())?String(e):n.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}function J(e){const t=String(e.f1_id||"").trim().toUpperCase();if(t&&t!=="ESTAFET-VVIP")return`F1:${t}`;const n=String(e.nama_peserta||"").trim().toUpperCase(),r=String(e.klub_asal||"INDIVIDU").trim().toUpperCase(),i=String(e.kelompok_umur||"").trim().toUpperCase(),a=String(e.gender||"").trim().toUpperCase();return`GUEST:${n}|${r}|${i}|${a}`}function He(e){if(Array.isArray(e))return Math.max(1,e.length);if(typeof e=="string"&&e.trim()){try{const t=JSON.parse(e);if(Array.isArray(t))return Math.max(1,t.length)}catch{}return 1}return 1}function je(e){const t=String(e||"").replace(/[^a-zA-Z0-9\s]/g," ").trim().split(/\s+/).filter(Boolean);return t.length===0?"🏊":t.length===1?t[0].slice(0,2).toUpperCase():(t[0][0]+t[1][0]).toUpperCase()}function Pe(e){const t=["bg-blue-100 text-blue-800 border-blue-200","bg-emerald-100 text-emerald-800 border-emerald-200","bg-amber-100 text-amber-900 border-amber-200","bg-indigo-100 text-indigo-800 border-indigo-200","bg-cyan-100 text-cyan-800 border-cyan-200","bg-rose-100 text-rose-800 border-rose-200"];let n=0;const r=String(e||"");for(let i=0;i<r.length;i++)n=n*31+r.charCodeAt(i)>>>0;return t[n%t.length]}function te(e,t=!1,n="w-6 h-6 text-[10px]"){const r=String(e||"").trim(),i=r.toLowerCase().replace(/\s+/g," "),a=t?"":D.get(r.toLowerCase())||D.get(i)||"",u=t?"👤":je(r),m=t?"bg-purple-100 text-purple-700 border-purple-200":Pe(r),d=`<span class="w-full h-full flex items-center justify-center font-black leading-none ${m}">${l(u)}</span>`;return a?`<span class="inline-flex items-center justify-center ${n} rounded-full bg-white border border-slate-200 shadow-xs overflow-hidden shrink-0 select-none" title="${l(r)}">
            <img src="${l(a)}" alt="${l(r)}" class="w-full h-full object-contain p-0.5" loading="lazy" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
            <span style="display:none" class="w-full h-full items-center justify-center font-black leading-none ${m}">${l(u)}</span>
        </span>`:`<span class="inline-flex items-center justify-center ${n} rounded-full border shadow-xs overflow-hidden shrink-0 select-none" title="${l(r)}">${d}</span>`}function oe(e){const t=String(e||"").trim();if(!t||t==="-"||t.toLowerCase()==="null"||t.toLowerCase()==="undefined")return{key:"__INDIVIDU__",label:"Individu / Non-Klub",isIndividuGroup:!0};const n=t.toLowerCase(),r=n==="individu"||n==="perorangan"||n==="non-klub"||n==="non klub";return{key:r?"__INDIVIDU__":n,label:r?"Individu / Non-Klub":t,isIndividuGroup:r}}function ne(e){return e===1?"🥇":e===2?"🥈":e===3?"🥉":`#${e}`}function ve(e){if(!Array.isArray(e)||e.length===0)return"";const t=Z(e),n=t.filter(d=>d._tier==="main"),r=t.filter(d=>d._tier!=="main"),i=d=>{const b=d.logo_url||"/images/logo.png",s=re(d.link_url),o=s?`${d.sponsor_name} (Main Sponsor) - Kunjungi Website`:`${d.sponsor_name} (Main Sponsor)`,p=`
            <img src="${l(b)}"
                 alt="${l(d.sponsor_name)}"
                 class="h-7 sm:h-8 w-auto max-w-[84px] sm:max-w-[104px] object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[10px] font-black text-amber-900 uppercase whitespace-nowrap">${l(d.sponsor_name)}</span>
        `;return s?`<a href="${l(d.link_url)}" target="_blank" rel="noopener noreferrer" title="${l(o)}"
                       class="sponsor-item bg-white px-2.5 py-1 rounded-lg border-2 border-amber-400 shadow-2xs flex items-center justify-center shrink-0">${p}</a>`:`<div title="${l(o)}" class="sponsor-item bg-white px-2.5 py-1 rounded-lg border-2 border-amber-400 shadow-2xs flex items-center justify-center shrink-0">${p}</div>`},a=d=>{const b=d.logo_url||"/images/logo.png",s=re(d.link_url),o=s?`${d.sponsor_name} - Kunjungi Website`:d.sponsor_name,p=d._tier==="platinum"?"border-cyan-400":d._tier==="gold"?"border-yellow-300":"border-slate-200/90",f=d._tier==="platinum"?"h-7 w-auto max-w-[92px]":d._tier==="gold"?"h-6 w-auto max-w-[82px]":"h-6 w-auto max-w-[74px]",g=`
            ${d._tier==="platinum"?'<span class="text-[7px] font-black bg-cyan-100 text-cyan-800 px-1 py-0.5 rounded uppercase">PLATINUM</span>':""}
            <img src="${l(b)}"
                 alt="${l(d.sponsor_name)}"
                 class="${f} object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[10px] font-black text-slate-600 uppercase whitespace-nowrap">${l(d.sponsor_name)}</span>
        `;return s?`<a href="${l(d.link_url)}" target="_blank" rel="noopener noreferrer" title="${l(o)}"
                       class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${p} flex items-center gap-1.5 justify-center shrink-0">${g}</a>`:`<div title="${l(o)}" class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${p} flex items-center gap-1.5 justify-center shrink-0">${g}</div>`};let u="";n.length>0&&(u=`
            <div class="bg-gradient-to-r from-amber-50 via-yellow-50/90 to-amber-50/70 py-1.5 flex items-center gap-1.5 sm:gap-2 z-10 ${r.length===0?"w-full justify-center px-4":"shrink-0 px-2.5 sm:px-3.5 border-r border-amber-300/90 shadow-[4px_0_12px_-4px_rgba(0,0,0,0.08)]"}">
                <span class="text-[8px] font-black bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">👑 MAIN</span>
                <div class="flex items-center gap-1.5 sm:gap-2">
                    ${n.map(i).join("")}
                </div>
            </div>
        `);let m="";if(r.length>0){const d=Math.max(1,Math.ceil(8/r.length)),b=[];for(let p=0;p<d;p++)b.push(...r);const s=b.map(a).join("");m=`
            <div class="sponsor-marquee-viewport flex-1 min-w-0 overflow-hidden py-1.5 flex items-center">
                <div class="sponsor-marquee-track" style="animation-duration: ${Math.max(14,b.length*3.2)}s;">
                    <div class="sponsor-marquee-group">${s}</div>
                    <div class="sponsor-marquee-group" aria-hidden="true">${s}</div>
                </div>
            </div>
        `}return u+m}function Be(e,t){if(e===0)return[];const n=Math.ceil(e/t),r=Array(n).fill(t);let i=n*t-e;const a=Math.min(n,2);let u=0;for(;i>0;)r[u%a]--,i--,u++;return r}function Ie(e){const t=[],n=Math.floor((e+1)/2);let r=!0,i=n,a=n+1;t.push(n);for(let u=1;u<e;u++)r&&a<=e?(t.push(a),a++):!r&&i-1>=1?(i--,t.push(i)):a<=e?(t.push(a),a++):(i--,t.push(i)),r=!r;return t}function Re(){const e=[];V.forEach(a=>{Array.isArray(a.nomor_lomba)&&a.nomor_lomba.forEach(u=>{const m=typeof u=="object"&&u!==null?u.gaya:u,d=typeof u=="object"&&u!==null&&u.seed_time||"NT";m&&e.push({f1_id:a.f1_id,nama:a.nama_peserta,klub:a.klub_asal||"Individu",gender:a.gender,ku:a.kelompok_umur,nomor_lomba:m,seed_time:d})})});const t=[],n=new Set;ge.forEach(a=>{const u=`${a.nomor_lomba}|${a.kelompok_umur}|${a.gender}`;n.has(u)||(n.add(u),t.push({eventNumber:a.event_number,sesi:a.sesi||"Sesi Pagi",nomor:a.nomor_lomba,ku:a.kelompok_umur,gender:a.gender}))});let r=t.length>0?Math.max(...t.map(a=>Number(a.eventNumber||0)))+1:1;e.forEach(a=>{const u=`${a.nomor_lomba}|${a.ku}|${a.gender}`;n.has(u)||(n.add(u),t.push({eventNumber:r++,sesi:"Sesi Pagi",nomor:a.nomor_lomba,ku:a.ku,gender:a.gender}))});const i=Ie(I);return t.map(a=>{const u=String(a.nomor||"").toLowerCase().includes("estafet"),m=e.filter(o=>o.nomor_lomba!==a.nomor||o.ku!==a.ku?!1:!!(o.gender===a.gender||o.gender==="Regu/Tim"&&u));m.sort((o,p)=>o.seed_time==="NT"&&p.seed_time==="NT"?o.nama.localeCompare(p.nama):o.seed_time==="NT"?-1:p.seed_time==="NT"?1:p.seed_time.localeCompare(o.seed_time));const d=Be(m.length,I),b=[];let s=0;return d.forEach((o,p)=>{const f=m.slice(s,s+o);s+=o,f.sort(($,h)=>$.seed_time==="NT"&&h.seed_time==="NT"?$.nama.localeCompare(h.nama):$.seed_time==="NT"?1:h.seed_time==="NT"?-1:$.seed_time.localeCompare(h.seed_time));const x={};for(let $=0;$<o;$++)x[i[$]]=f[$];const g=[];for(let $=1;$<=I;$++)g.push({lane:$,swimmer:x[$]||null});b.push({heatNumber:p+1,totalHeats:d.length,lanes:g})}),{...a,swimmersCount:m.length,heats:b}})}function Ue(e){const t=[];return e.forEach(n=>{n.heats.forEach(r=>{t.push({event_number:n.eventNumber,sesi:n.sesi||"Sesi Pagi",nomor_lomba:n.nomor,kelompok_umur:n.ku,gender:n.gender,heat_number:r.heatNumber,total_heats:r.totalHeats,lanes_data:r.lanes.map(i=>i.swimmer?{lane:i.lane,nama:i.swimmer.nama,klub:i.swimmer.klub,seed_time:i.swimmer.seed_time,f1_id:i.swimmer.f1_id}:{lane:i.lane,nama:null})})})}),t}function ce(e,t,n,r){const i=t.length>0?`<div class="book-main-badge">
            <div class="flex flex-col items-start gap-0.5 shrink-0">
                <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
                <span class="book-pinpoint-meta book-pinpoint-mini book-pinpoint-main">1 Main</span>
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
                ${t.map(a=>`<img src="${l(a.logo_url)}" alt="${l(a.sponsor_name)}" onerror="this.style.display='none'">`).join("")}
            </div>
           </div>`:"";return`
        <div class="book-page-header">
            <div class="text-left flex-1 min-w-0">
                <h3 class="text-xs sm:text-base font-black uppercase text-black tracking-tight leading-snug break-words">${l(e)}</h3>
                <p class="text-[9px] font-bold text-slate-500 mt-0.5 uppercase">Buku Acara Resmi (Official Start List)</p>
            </div>
            <div class="book-page-header-right">
                ${i}
                <div class="text-right shrink-0">
                    <p class="text-[11px] sm:text-xs font-black text-slate-900 tracking-wide whitespace-nowrap">Halaman ${n} dari ${r}</p>
                    <p class="text-[8px] sm:text-[9px] font-mono font-bold text-slate-500 whitespace-nowrap">f1swimming.com • SCS</p>
                </div>
            </div>
        </div>
    `}function le(e,t){return`
        <div class="flex items-center justify-center">
            <img src="${l(e.logo_url)}"
                 alt="${l(e.sponsor_name)}"
                 class="${t} transition-transform hover:scale-105"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="bg-white border border-slate-200 px-2.5 py-1 rounded text-[10px] font-black text-slate-600 uppercase">${l(e.sponsor_name)}</span>
        </div>`}function Ke(e,t,n,r){const i=w.event_name||"EVENT TANPA NAMA";c("bookCoverTitle").textContent=i,c("bookCoverDate").textContent=n,c("bookCoverLocation").textContent=r,c("bookCoverLanes").textContent=`Dokumen Resmi Turnamen • ${I} Lintasan`;const a=Z(t),u=a.filter(k=>k._tier==="main"),m=a.filter(k=>["platinum","gold","silver"].includes(k._tier)),d=a.filter(k=>k._tier==="bronze"),b=c("bookCoverMainSponsor");u.length>0?(b.classList.remove("hidden"),b.innerHTML=`
            <div class="sponsor-main-banner">
                <span class="block text-[8px] font-black text-amber-800 uppercase tracking-widest mb-1.5">
                    👑 PRESENTED BY • MAIN SPONSOR
                </span>
                <div class="flex items-center justify-center gap-6 flex-wrap">
                    ${u.map(k=>le(k,"")).join("")}
                </div>
                <div class="book-pinpoint-meta mt-2.5 pt-2 border-t border-amber-300/70 flex flex-wrap items-center justify-center gap-1.5 text-amber-900">
                    <span class="book-pinpoint-pill book-pinpoint-main"><span class="book-pinpoint-num">1</span> 👑 Main Sponsor</span>
                    <span class="text-[8.5px] font-extrabold">Cover Utama &bull; Header Tiap Halaman &bull; Strip Sesi &bull; Footer Akhir</span>
                </div>
            </div>`):b.classList.add("hidden");const s=c("bookCoverSponsors"),o=c("bookCoverSpecialLabel");m.length>0?(o.classList.remove("hidden"),s.innerHTML=Xe(m)):(o.classList.add("hidden"),s.innerHTML=u.length===0&&d.length===0?'<span class="text-xs italic text-slate-300 font-bold">Tanpa Dukungan Sponsor</span>':"");const p=c("bookCoverBronzeFooter");d.length>0?(p.classList.remove("hidden"),p.classList.add("flex"),p.innerHTML=`
            <div class="book-bronze-card">
                <div class="flex flex-wrap items-center justify-center gap-1.5">
                    <span class="book-pinpoint-meta book-pinpoint-pill book-pinpoint-bronze"><span class="book-pinpoint-num">5</span> 🥉 Bronze</span>
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Supporting Partners</p>
                </div>
                <div class="sponsor-bronze-footer-logos flex items-center justify-center gap-4 flex-wrap">
                    ${d.map(k=>le(k,"")).join("")}
                </div>
                <span class="book-pinpoint-meta book-tier-slot-note text-orange-800">22px &bull; Footer Cover &amp; Footer Akhir Buku</span>
            </div>`):(p.classList.add("hidden"),p.classList.remove("flex"));const f=c("bookHeatsContainer"),x=c("bookCoverPageNum"),g=e.filter(k=>k.heats.length>0);if(g.length===0){x&&(x.textContent="Halaman 1 dari 2"),f.innerHTML=`
            <div class="a4-sheet">
                ${ce(i,u,2,2)}
                <p class="text-center text-xs text-slate-400 py-8 font-bold">Belum ada data peserta pada event ini.</p>
            </div>`;return}const $=248,h=[[]];let S=h[0],L=18;const N=(k,y)=>{S.length>0&&L+y>$&&(S=[],h.push(S),L=18),S.push(k),L+=y},T={};g.forEach(k=>{const y=k.sesi||"Sesi Pagi";T[y]||(T[y]=[]),T[y].push(k)});const W=a.filter(k=>k._tier==="main"||k._tier==="platinum"),O=W.length>0,v=O?`<div class="bg-amber-50/80 border border-amber-200 px-2.5 sm:px-3 py-1.5 mb-3 rounded-b-md flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                <span class="text-[8px] font-black text-amber-900 uppercase tracking-wider">👑 Session Presented By:</span>
                <span class="book-pinpoint-meta text-[7px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-white/80 text-amber-800 border border-amber-300">Slot Sesi: Main + Platinum</span>
            </div>
            <div class="flex items-center gap-2 sm:gap-3 flex-wrap">
                ${W.map(k=>{const y=k._tier==="main",M=y?'<span class="book-pinpoint-meta book-pinpoint-mini book-pinpoint-main">1 Main</span>':'<span class="book-pinpoint-meta book-pinpoint-mini book-pinpoint-platinum">2 Plat</span>',G=y?"h-6 sm:h-7 max-w-[96px] sm:max-w-[130px]":"h-4 max-w-[78px] sm:max-w-[110px]";return`<div class="flex flex-col items-center gap-0.5">
                            <img src="${l(k.logo_url)}" alt="${l(k.sponsor_name)}" class="${G} w-auto object-contain" onerror="this.style.display='none'">
                            ${M}
                        </div>`}).join("")}
            </div>
           </div>`:"";Object.keys(T).forEach(k=>{const y=`
            <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-xs sm:text-sm ${O?"mb-0 rounded-t-md":"mb-3 rounded-md"}">
                --- ${l(k)} ---
            </div>${v}`,M=O?23:12,G=17+Math.max(I,3)*7.2;S.length>0&&L+M+G>$&&(S=[],h.push(S),L=18),S.push(y),L+=M,T[k].forEach(H=>{H.heats.forEach(ee=>{const $e=ee.lanes.map(({lane:pe,swimmer:R})=>R?`<tr class="border-b border-slate-200 text-[10.5px] sm:text-xs text-slate-800">
                            <td class="py-1.5 px-1 sm:px-2 text-center font-bold">${pe}</td>
                            <td class="py-1.5 px-1 sm:px-2 font-bold whitespace-nowrap" title="${l(String(R.nama).toUpperCase())}">${l(String(R.nama).toUpperCase())}</td>
                            <td class="py-1.5 px-1 sm:px-2 font-medium text-slate-600 whitespace-nowrap uppercase" title="${l(R.klub)}">${l(R.klub)}</td>
                            <td class="py-1.5 px-1 sm:px-2 text-center font-mono text-[10px] sm:text-xs text-slate-500 whitespace-nowrap">${l(R.seed_time||"NT")}</td>
                        </tr>`:`<tr class="border-b border-slate-200 text-[10.5px] sm:text-xs text-slate-300">
                                <td class="py-1.5 px-1 sm:px-2 text-center">${pe}</td>
                                <td class="py-1.5 px-1 sm:px-2 italic whitespace-nowrap">--- Kosong ---</td>
                                <td class="py-1.5 px-1 sm:px-2"></td>
                                <td class="py-1.5 px-1 sm:px-2"></td>
                            </tr>`).join(""),_e=17+Math.max(I,3)*7.2,Se=`
                    <div class="book-heat-card mb-4">
                        <div class="book-heat-header">
                            <h4 class="font-extrabold text-[10.5px] sm:text-[11px] uppercase text-slate-900 leading-snug break-words min-w-0 flex-1">Event #${H.eventNumber}: ${l(H.nomor)} - ${l(H.gender)} - ${l(H.ku)}</h4>
                            <span class="book-heat-badge font-bold text-[9.5px] sm:text-[10px] text-slate-700 uppercase shrink-0">SERI/HEAT ${ee.heatNumber} of ${ee.totalHeats}</span>
                        </div>
                        <div class="w-full overflow-x-auto">
                            <table class="book-heat-table text-left">
                                <thead>
                                    <tr class="text-[8.5px] sm:text-[9px] text-slate-400 uppercase tracking-normal sm:tracking-wider border-b border-slate-200 bg-slate-50/50">
                                        <th class="book-col-lint py-1.5 px-1 sm:px-2 text-center font-bold">LINT</th>
                                        <th class="book-col-nama py-1.5 px-1 sm:px-2 font-bold">NAMA ATLET</th>
                                        <th class="book-col-klub py-1.5 px-1 sm:px-2 font-bold"><span class="book-label-short">KLUB</span><span class="book-label-full">KLUB / SEKOLAH</span></th>
                                        <th class="book-col-seed py-1.5 px-1 sm:px-2 text-center font-bold"><span class="book-label-short">SEED</span><span class="book-label-full">SEED TIME</span></th>
                                    </tr>
                                </thead>
                                <tbody>${$e}</tbody>
                            </table>
                        </div>
                    </div>`;N(Se,_e)})})});const _=Ze(a);_&&N(_.html,_.mm);const C=1+h.length;x&&(x.textContent=`Halaman 1 dari ${C}`),f.innerHTML=h.map((k,y)=>{const M=y+2;return`
                <div class="a4-sheet">
                    ${ce(i,u,M,C)}
                    <div>${k.join("")}</div>
                </div>`}).join("")}function ze(e,t=[]){const n=new Map;if(!Array.isArray(e)||e.length===0)return n;const r=[...e].sort((o,p)=>{const f=Number(o.event_number||0)-Number(p.event_number||0);return f!==0?f:Number(o.heat_number||0)-Number(p.heat_number||0)}),i=248,u=Array.isArray(t)&&t.some(o=>o._tier==="all"||o._tier==="main"||o._tier==="platinum")?23:12;let m=2,d=18,b="",s=!1;return r.forEach(o=>{const p=o.sesi||"Sesi Pagi",f=Array.isArray(o.lanes_data)?o.lanes_data:[],g=17+Math.max(f.length,3)*7.2;p!==b&&(s&&d+u+g>i&&(m+=1,d=18,s=!1),d+=u,s=!0,b=p),s&&d+g>i?(m+=1,d=18+g):d+=g,s=!0;const $=Number(o.event_number);n.has($)||n.set($,m)}),n}function De(e,t,n,r,i,a){const u=String(n||"").trim().toUpperCase(),m=String(r||"").trim().toUpperCase(),d=String(i||"").trim().toUpperCase(),b=String(a||"").trim().toUpperCase();for(const o of e){if(String(o.nomor_lomba||"").trim().toUpperCase()!==m||String(o.kelompok_umur||"").trim().toUpperCase()!==d||String(o.gender||"").trim().toUpperCase()!==b&&b!=="REGU/TIM")continue;const x=(Array.isArray(o.lanes_data)?o.lanes_data:[]).find(g=>g&&g.nama&&String(g.nama).trim().toUpperCase()===u);if(x){const g=Number(o.event_number);return{eventNumber:g,sesi:o.sesi||"Sesi Pagi",heatNumber:o.heat_number,totalHeats:o.total_heats,lane:x.lane,pageNumber:t.get(g)||"-"}}}const s=e.find(o=>String(o.nomor_lomba||"").trim().toUpperCase()===m&&String(o.kelompok_umur||"").trim().toUpperCase()===d&&String(o.gender||"").trim().toUpperCase()===b);if(s){const o=Number(s.event_number);return{eventNumber:o,sesi:s.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:s.total_heats||"-",lane:"-",pageNumber:t.get(o)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function ye(e,t,n){const r=c("simHandbookClubBadge"),i=c("simHandbookClubSelect"),a=c("simHandbookStatusInfo"),u=c("simHandbookArea"),m=new Map;e.forEach(v=>{const _=(v.klub_asal||"INDIVIDU").trim(),C=_.toUpperCase(),k=Ee(_);if(!m.has(C)){const y=D.get(_.toLowerCase())||D.get(k.toLowerCase())||v.logo_klub||v.club_logo||"";m.set(C,{key:C,name:_,logoUrl:y,rows:[]})}m.get(C).rows.push(v)});const d=Array.from(m.values()).sort((v,_)=>v.name.localeCompare(_.name,"id"));if(r.textContent=`${d.length} Klub Terdaftar`,d.length===0){i.innerHTML='<option value="">Belum ada peserta terdaftar</option>',a.textContent="",u.innerHTML='<div class="a4-sheet text-center text-xs text-slate-400 font-bold py-10">Belum ada kontingen untuk ditampilkan pada Handbook Klub.</div>';return}(!P||!m.has(P))&&(P=[...d].sort((_,C)=>{const k=new Set(_.rows.map(J)).size;return new Set(C.rows.map(J)).size-k||_.name.localeCompare(C.name,"id")})[0].key),i.innerHTML=d.map(v=>{const _=new Set(v.rows.map(J)).size;return`<option value="${l(v.key)}" ${v.key===P?"selected":""}>${l(v.name)} (${_} Atlet)</option>`}).join("");const b=m.get(P),s=Ue(t),o=ze(s,n),p=w.config||{},f=de(w.start_date||w.event_date||"","Jadwal Event"),x=[p.nama_kolam,w.kota,w.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",g=new Map;let $=0;b.rows.forEach(v=>{const _=J(v);g.has(_)||g.set(_,{nama:v.nama_peserta||"ATLET",f1_id:v.f1_id||"-",ku:v.kelompok_umur||"-",gender:v.gender||"-",events:[]});const C=g.get(_);(Array.isArray(v.nomor_lomba)?v.nomor_lomba:[]).forEach(y=>{const M=typeof y=="object"&&y!==null?y.gaya:y,G=typeof y=="object"&&y!==null&&y.seed_time||"NT";if(!M)return;$+=1;const H=De(s,o,v.nama_peserta,M,v.kelompok_umur,v.gender);C.events.push({nomor:M,seed_time:G,...H})})});const h=Array.from(g.values()).sort((v,_)=>v.nama.localeCompare(_.nama,"id"));h.forEach(v=>{v.events.sort((_,C)=>Number(_.eventNumber||9999)-Number(C.eventNumber||9999))}),a.textContent=`Handbook ${b.name}: ${h.length} Atlet • ${$} Nomor Lomba`;const S=b.logoUrl?`<img src="${l(b.logoUrl)}" alt="${l(b.name)}" onerror="this.style.display='none'" class="w-28 h-28 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:"",L=(()=>{if(!n||n.length===0)return"";const v=Z(n),_=v.filter(y=>y._tier==="main"),C=v.filter(y=>["platinum","gold","silver"].includes(y._tier)),k=v.filter(y=>y._tier==="bronze");return`
            <div class="w-full max-w-lg mx-auto space-y-2.5 pt-2">
                ${_.length>0?`
                    <div class="p-2.5 rounded-2xl bg-amber-50 border border-amber-300">
                        <span class="text-[8px] font-black text-amber-800 uppercase tracking-widest block mb-1.5">👑 Presented By • Main Sponsor</span>
                        <div class="flex items-center justify-center gap-5 flex-wrap">
                            ${_.map(y=>`<img src="${l(y.logo_url)}" alt="${l(y.sponsor_name)}" class="h-14 w-auto max-w-[160px] object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
                ${C.length>0?`
                    <div>
                        <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest block mb-1">Official Event Partners</span>
                        <div class="flex items-center justify-center gap-3 flex-wrap">
                            ${C.map(y=>`<img src="${l(y.logo_url)}" alt="${l(y.sponsor_name)}" class="${y._tier==="platinum"?"h-9":y._tier==="gold"?"h-7":"h-5"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
                ${k.length>0?`
                    <div class="pt-2 border-t border-slate-200">
                        <span class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest block mb-1">🥉 Bronze &amp; Supporting Partners</span>
                        <div class="flex items-center justify-center gap-3 flex-wrap">
                            ${k.map(y=>`<img src="${l(y.logo_url)}" alt="${l(y.sponsor_name)}" class="h-5 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
            </div>`})(),N=p.tm_data||{},T=String(N.tm_notes||"").split(`
`).map(v=>v.trim()).filter(Boolean),W=T.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${T.map(v=>`<li>${l(v.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Keputusan dan tata tertib perlombaan akan tampil di sini setelah diperbarui oleh panitia.</p>
               </div>`,O=h.map((v,_)=>{const C=v.events.map(k=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${k.eventNumber!=="-"?`#${k.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${l(k.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${l(k.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${k.heatNumber!=="-"?`Seri ${k.heatNumber}/${k.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${k.lane!=="-"?`Lint. ${k.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${l(k.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${k.pageNumber!=="-"?`Hal. ${k.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="mb-4 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${_+1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${l(v.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${l(v.ku)} • ${l(v.gender)} • ID: ${l(v.f1_id)}</span>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse min-w-[540px]">
                        <thead>
                            <tr class="bg-slate-100 text-[9px] font-black uppercase text-slate-600 border-b border-slate-300">
                                <th class="py-1.5 px-2 text-center w-14">Event</th>
                                <th class="py-1.5 px-2 w-24">Sesi</th>
                                <th class="py-1.5 px-2">Nomor Perlombaan</th>
                                <th class="py-1.5 px-2 text-center w-20">Seri</th>
                                <th class="py-1.5 px-2 text-center w-16">Lintasan</th>
                                <th class="py-1.5 px-2 text-center w-16">Seed</th>
                                <th class="py-1.5 px-2 text-center w-20 bg-amber-100 text-amber-950">Buku Acara</th>
                            </tr>
                        </thead>
                        <tbody>${C}</tbody>
                    </table>
                </div>
            </div>`}).join("");u.innerHTML=`
        <div class="a4-sheet hb-cover space-y-5">
            <div class="w-full flex justify-between items-center text-[10px] font-mono font-bold text-slate-400">
                <span>F1SWIMMING.COM</span>
                <span>OFFICIAL TEAM HANDBOOK</span>
            </div>

            <div class="space-y-5 my-auto">
                <div>
                    <span class="inline-block px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black uppercase tracking-widest mb-3">
                        Dokumen Resmi Kontingen
                    </span>
                    <h2 class="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight leading-tight">
                        ${l(w.event_name||"KEJUARAAN RENANG")}
                    </h2>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${l(f)} &nbsp;|&nbsp; 📍 ${l(x)}</p>
                </div>

                <div class="py-5 px-6 sm:px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${S}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h3 class="text-xl sm:text-2xl font-black text-slate-900 uppercase mt-0.5">${l(b.name)}</h3>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${h.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Registered</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${$}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Nomor Lomba</span>
                        </div>
                    </div>
                </div>
            </div>

            ${L}

            <div class="w-full pt-4 border-t border-slate-200 text-[10px] text-slate-400 flex justify-between gap-2 flex-wrap">
                <span>Berisi Hasil Technical Meeting &amp; Indeks Halaman Buku Acara</span>
                <span class="font-bold text-slate-600">Halaman 1</span>
            </div>
        </div>

        <div class="a4-sheet hb-page flex flex-col justify-between gap-5">
            <div class="space-y-4">
                <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3">
                    <div>
                        <h3 class="text-sm sm:text-base font-black text-slate-900 uppercase">Hasil Technical Meeting (TM)</h3>
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${l(w.event_name)} • Kontingen: ${l(b.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${l(N.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan &amp; Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${l(N.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
                    <h4 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan &amp; Tata Tertib Perlombaan
                    </h4>
                    ${W}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
                <span>${l(b.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <div class="a4-sheet hb-page">
            <div class="flex flex-wrap justify-between items-center gap-2 border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h3 class="text-sm sm:text-base font-black text-slate-900 uppercase">Daftar Atlet &amp; Indeks Buku Acara</h3>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${l(b.name)} (${h.length} Atlet • ${$} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${s.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${O}
        </div>
    `}function me(e){return z.has(e)||z.set(e,Math.random()),z.get(e)}function ue(e,t){return t.emas!==e.emas?t.emas-e.emas:t.perak!==e.perak?t.perak-e.perak:t.perunggu!==e.perunggu?t.perunggu-e.perunggu:K==="random"?me(e.key)-me(t.key):(t.athleteCount||0)!==(e.athleteCount||0)?(t.athleteCount||0)-(e.athleteCount||0):(t.entryCount||0)!==(e.entryCount||0)?(t.entryCount||0)-(e.entryCount||0):e.label.localeCompare(t.label,"id")}function be(e){let t=0;return e.map((n,r)=>{if(n.total===0)return{...n,displayRank:"-",isTied:!1};if(r===0)return t=1,{...n,displayRank:"1",isTied:!1};const i=e[r-1];return i.emas===n.emas&&i.perak===n.perak&&i.perunggu===n.perunggu?{...n,displayRank:`=${t}`,isTied:!0}:(t=r+1,{...n,displayRank:String(t),isTied:!1})})}function Oe(e,t){const n=new Map,r=new Map,i=new Set;t.forEach(m=>{const d=oe(m.klub_asal),b=String(m.nama_peserta||"Tanpa Nama").trim(),s=`${b.toLowerCase().replace(/\s+/g," ")}__${d.key}`,o=He(m.nomor_lomba);i.add(s),n.has(d.key)||n.set(d.key,{key:d.key,label:d.label,isIndividuGroup:d.isIndividuGroup,athleteSet:new Set,athleteNames:new Set,athleteCount:0,entryCount:0,emas:0,perak:0,perunggu:0,total:0,items:[]});const p=n.get(d.key);p.athleteSet.add(s),p.athleteNames.add(b),p.athleteCount=p.athleteSet.size,p.entryCount+=o;const f=`${b.toLowerCase()}__${d.key}`;r.has(f)||r.set(f,{key:f,label:b,klubLabel:d.label,kelompokUmur:m.kelompok_umur||"",gender:m.gender||"",athleteCount:1,entryCount:0,emas:0,perak:0,perunggu:0,total:0,items:[]}),r.get(f).entryCount+=o}),e.forEach(m=>{const d=oe(m.klub_asal),b=String(m.nama_peserta||"Tanpa Nama").trim();n.has(d.key)||n.set(d.key,{key:d.key,label:d.label,isIndividuGroup:d.isIndividuGroup,athleteSet:new Set([`lb_${b.toLowerCase()}`]),athleteNames:new Set([b]),athleteCount:1,entryCount:1,emas:0,perak:0,perunggu:0,total:0,items:[]});const s=n.get(d.key);m.peringkat===1?s.emas++:m.peringkat===2?s.perak++:m.peringkat===3&&s.perunggu++,s.total++,s.items.push(m);const o=`${b.toLowerCase()}__${d.key}`;r.has(o)||r.set(o,{key:o,label:b,klubLabel:d.label,kelompokUmur:m.kelompok_umur||"",gender:m.gender||"",athleteCount:1,entryCount:1,emas:0,perak:0,perunggu:0,total:0,items:[]});const p=r.get(o);m.peringkat===1?p.emas++:m.peringkat===2?p.perak++:m.peringkat===3&&p.perunggu++,p.total++,p.items.push(m)}),F=Array.from(n.values()),q=Array.from(r.values()),c("medalStatTotalGold").textContent=e.filter(m=>m.peringkat===1).length,c("medalStatTotalSilver").textContent=e.filter(m=>m.peringkat===2).length,c("medalStatTotalBronze").textContent=e.filter(m=>m.peringkat===3).length,c("medalStatTotalKontingen").textContent=F.length,c("medalStatTotalAtlet").textContent=Math.max(i.size,q.length),c("medalCountKontingen").textContent=F.length,c("medalCountIndividu").textContent=q.length;const a=c("medalIdleNoticeBanner"),u=c("medalLiveStatusPill");e.length===0?(a.classList.remove("hidden"),u.textContent="⏳ Pre-Race / Idle Lineup",u.className="inline-flex items-center gap-1.5 bg-blue-500/25 text-blue-100 border border-blue-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider"):(a.classList.add("hidden"),u.textContent=`🟢 Live Standings • ${e.length} Medali`,u.className="inline-flex items-center gap-1.5 bg-emerald-500/25 text-emerald-200 border border-emerald-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider")}function ie(){var b;const e=(((b=c("medalSearchInput"))==null?void 0:b.value)||"").trim().toLowerCase();c("medalBtnSortToolbar").textContent=K==="random"?"🎲 Urut: Posisi Acak":"👥 Urut: Peserta Terbanyak",c("medalBtnToggleIdleSort").textContent=K==="random"?"👥 Urut Peserta Terbanyak":"🎲 Acak Posisi";const t=c("medalTbodyKontingen"),r=be([...F].sort(ue)).filter(s=>!e||s.label.toLowerCase().includes(e)||Array.from(s.athleteNames||[]).some(o=>o.toLowerCase().includes(e))?!0:s.items.some(o=>String(o.nama_peserta||"").toLowerCase().includes(e)||String(o.nomor_lomba||"").toLowerCase().includes(e)));r.length===0?t.innerHTML='<tr><td colspan="7" class="py-10 px-4 text-center text-slate-400 font-bold">Belum ada data kontingen yang terdaftar pada event ini.</td></tr>':t.innerHTML=r.map((s,o)=>{const p=`prev_detail_kontingen_${o}`,f=s.total>0,x=f&&(s.displayRank==="1"||s.displayRank==="=1");let g='<span class="font-black text-slate-400">-</span>';f&&(s.displayRank==="1"||s.displayRank==="=1"?g=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-black text-xs shadow-xs">${s.displayRank}</span>`:s.displayRank==="2"||s.displayRank==="=2"?g=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-slate-200 text-slate-900 font-black text-xs">${s.displayRank}</span>`:s.displayRank==="3"||s.displayRank==="=3"?g=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-orange-200 text-orange-950 font-black text-xs">${s.displayRank}</span>`:g=`<span class="font-black text-slate-700">${s.displayRank}</span>`);let $="";if(s.items.length>0)$=s.items.sort((h,S)=>h.peringkat-S.peringkat).map(h=>`
                            <div class="flex flex-wrap items-center justify-between gap-2 py-1.5 px-3 bg-white rounded-lg border border-slate-200/80 text-xs">
                                <div class="flex items-center gap-2">
                                    <span class="text-base">${ne(h.peringkat)}</span>
                                    <span class="font-extrabold text-slate-800 uppercase">${l(h.nama_peserta)}</span>
                                    <span class="text-slate-500 font-semibold">• ${l(h.nomor_lomba)} (${l(h.kelompok_umur||"")} ${l(h.gender||"")})</span>
                                </div>
                                <span class="font-mono font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">⏱️ ${l(h.catatan_waktu||"-")}</span>
                            </div>`).join("");else{const h=Array.from(s.athleteNames||[]).sort((S,L)=>S.localeCompare(L,"id"));$=`
                        <div class="bg-white rounded-lg border border-slate-200/80 p-3 text-xs">
                            <p class="font-bold text-slate-500 mb-1.5">🏊‍♂️ Daftar Atlet Terdaftar (${h.length} Atlet • ${s.entryCount} Nomor):</p>
                            <div class="flex flex-wrap gap-1.5">
                                ${h.map(S=>`<span class="bg-slate-100 text-slate-700 font-bold px-2.5 py-1 rounded-md uppercase text-[11px]">${l(S)}</span>`).join("")}
                            </div>
                        </div>`}return`
                    <tr class="hover:bg-blue-50/40 transition cursor-pointer ${x?"bg-amber-50/50":""}" onclick="document.getElementById('${p}').classList.toggle('hidden')">
                        <td class="py-3.5 px-3 text-center">${g}</td>
                        <td class="py-3.5 px-3">
                            <div class="flex items-center gap-2 min-w-0">
                                ${te(s.label,s.isIndividuGroup,"w-6 h-6 text-[10px]")}
                                <div class="flex items-center gap-1.5 flex-wrap min-w-0">
                                    <span class="font-black text-slate-900 uppercase">${l(s.label)}</span>
                                    ${s.isIndividuGroup?'<span class="text-[9px] font-black bg-purple-100 text-purple-700 px-2 py-0.5 rounded uppercase">Individu</span>':""}
                                    <span class="text-[10px] text-blue-600 font-bold">▾</span>
                                </div>
                            </div>
                        </td>
                        <td class="py-3.5 px-2 text-center font-bold text-slate-500">${s.athleteCount}</td>
                        <td class="py-3.5 px-2 text-center font-black ${s.emas>0?"text-amber-600":"text-slate-300"}">${s.emas}</td>
                        <td class="py-3.5 px-2 text-center font-black ${s.perak>0?"text-slate-700":"text-slate-300"}">${s.perak}</td>
                        <td class="py-3.5 px-2 text-center font-black ${s.perunggu>0?"text-orange-700":"text-slate-300"}">${s.perunggu}</td>
                        <td class="py-3.5 px-3 text-center font-black ${f?"text-blue-950 bg-slate-100/80":"text-slate-400 bg-slate-50"}">${s.total}</td>
                    </tr>
                    <tr id="${p}" class="hidden bg-slate-50">
                        <td colspan="7" class="p-3"><div class="space-y-1.5">${$}</div></td>
                    </tr>`}).join("");const i=c("medalTbodyIndividu"),u=be([...q].sort(ue)).filter(s=>e?s.label.toLowerCase().includes(e)||s.klubLabel.toLowerCase().includes(e)||s.items.some(o=>String(o.nomor_lomba||"").toLowerCase().includes(e)):!0);u.length===0?i.innerHTML='<tr><td colspan="7" class="py-10 px-4 text-center text-slate-400 font-bold">Belum ada data atlet terdaftar yang sesuai filter.</td></tr>':i.innerHTML=u.map(s=>{const o=s.total>0,p=o&&(s.displayRank==="1"||s.displayRank==="=1"),f=s.items.length>0?s.items.sort((x,g)=>x.peringkat-g.peringkat).map(x=>`<span class="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-50 border border-amber-200 text-slate-800 px-2 py-0.5 rounded-md mr-1 mt-1">${ne(x.peringkat)} ${l(x.nomor_lomba)} (${l(x.catatan_waktu||"-")})</span>`).join(""):`<span class="inline-block text-[10px] font-semibold text-slate-400 mt-0.5">${l([s.kelompokUmur,s.gender].filter(Boolean).join(" • ")||"Terdaftar")}</span>`;return`
                    <tr class="hover:bg-blue-50/40 transition ${p?"bg-amber-50/50":""}">
                        <td class="py-3.5 px-3 text-center font-black ${o?"text-amber-600":"text-slate-400"}">${s.displayRank}</td>
                        <td class="py-3.5 px-3">
                            <p class="font-black text-slate-900 uppercase">${l(s.label)}</p>
                            <div class="flex items-center gap-1.5 mt-0.5">
                                ${te(s.klubLabel,s.klubLabel==="Individu / Non-Klub","w-4 h-4 text-[8px]")}
                                <p class="text-[11px] font-bold text-slate-500 truncate">${l(s.klubLabel)}</p>
                            </div>
                            <div>${f}</div>
                        </td>
                        <td class="py-3.5 px-2 text-center font-bold text-slate-500">${s.entryCount}</td>
                        <td class="py-3.5 px-2 text-center font-black ${s.emas>0?"text-amber-600":"text-slate-300"}">${s.emas}</td>
                        <td class="py-3.5 px-2 text-center font-black ${s.perak>0?"text-slate-700":"text-slate-300"}">${s.perak}</td>
                        <td class="py-3.5 px-2 text-center font-black ${s.perunggu>0?"text-orange-700":"text-slate-300"}">${s.perunggu}</td>
                        <td class="py-3.5 px-3 text-center font-black ${o?"text-blue-950 bg-slate-100/80":"text-slate-400 bg-slate-50"}">${s.total}</td>
                    </tr>`}).join("");const m=c("medalPanelRincian"),d=X.filter(s=>e?String(s.nama_peserta||"").toLowerCase().includes(e)||String(s.klub_asal||"").toLowerCase().includes(e)||String(s.nomor_lomba||"").toLowerCase().includes(e):!0);if(d.length===0)m.innerHTML=`
            <div class="bg-white rounded-2xl p-8 border border-slate-200 text-center">
                <span class="text-4xl block mb-2">⏱️</span>
                <p class="text-slate-700 font-black text-sm">Belum Ada Nomor Lomba yang Selesai</p>
                <p class="text-xs text-slate-400 mt-1">Rincian pemenang tiap nomor perlombaan akan tampil di sini setelah hasil lomba dipublish.</p>
            </div>`;else{const s=d.reduce((o,p)=>{const f=`${p.nomor_lomba} ${p.gender||""} ${p.kelompok_umur||""}`.trim();return o[f]||(o[f]=[]),o[f].push(p),o},{});m.innerHTML=Object.entries(s).map(([o,p])=>{p.sort((x,g)=>x.peringkat-g.peringkat);const f=p.map(x=>{const g=oe(x.klub_asal);return`
                            <div class="p-3.5 flex items-center justify-between gap-3">
                                <div class="flex items-center gap-3 min-w-0">
                                    <span class="text-2xl shrink-0">${ne(x.peringkat)}</span>
                                    <div class="min-w-0">
                                        <p class="font-black text-slate-800 text-xs md:text-sm uppercase truncate">${l(x.nama_peserta)}</p>
                                        <div class="flex items-center gap-1.5 mt-0.5">
                                            ${te(g.label,g.isIndividuGroup,"w-4 h-4 text-[8px]")}
                                            <p class="text-[11px] font-bold text-slate-500 truncate">${l(g.label)}</p>
                                        </div>
                                    </div>
                                </div>
                                <span class="font-mono text-xs font-black bg-sky-100 text-sky-800 px-2.5 py-1 rounded-lg shrink-0">⏱️ ${l(x.catatan_waktu||"-")}</span>
                            </div>`}).join("");return`
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div class="bg-slate-900 px-4 py-2.5 text-xs font-black text-amber-400 uppercase tracking-wide">
                            🏊‍♂️ ${l(o)}
                        </div>
                        <div class="divide-y divide-slate-100">${f}</div>
                    </div>`}).join("")}}function Q(e){fe=e;const t={kontingen:{btn:c("medalTabKontingen"),panel:c("medalPanelKontingen")},individu:{btn:c("medalTabIndividu"),panel:c("medalPanelIndividu")},rincian:{btn:c("medalTabRincian"),panel:c("medalPanelRincian")}};Object.entries(t).forEach(([n,r])=>{!r.btn||!r.panel||(n===e?(r.btn.className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-black bg-white text-blue-950 shadow-sm transition cursor-pointer",r.panel.classList.remove("hidden")):(r.btn.className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer",r.panel.classList.add("hidden")))})}function Ge(e,t){c("medalEventName").textContent=w.event_name||"EVENT";const n=[w.kota,w.provinsi].filter(Boolean).join(", "),r=w.event_date?w.end_date&&w.end_date!==w.event_date?`${w.event_date} s/d ${w.end_date}`:w.event_date:w.start_date||"";c("medalEventMeta").textContent=[n,r].filter(Boolean).join(" • ")||"Klasemen Medali Resmi";const i=c("medalNavToResult");i&&i.classList.toggle("hidden",!E.includes("result"));const a=c("medalStickySponsorBar"),u=c("medalStickySponsorContent");t.length>0?(u.innerHTML=ve(t),a.classList.remove("hidden")):(u.innerHTML="",a.classList.add("hidden")),Oe(X,e),Q(fe),ie()}function Ve(e,t){if(!t||t.length===0)return"";const n=Z(t),r=String(e.gender||"").toUpperCase(),i=String(e.ku||"").toUpperCase();let a=n.filter(h=>{let S=!1,L=!1;return!h.target_gender||h.target_gender==="ALL"?S=!0:S=r.includes(String(h.target_gender).toUpperCase()),!h.target_umur||h.target_umur==="ALL"?L=!0:h.target_umur==="KIDS"?L=["PEMULA","TAHUN","THN","SD","TK","GRUP","GROUP","KIDS","UMUR","YOUTH"].some(T=>i.includes(T)):h.target_umur==="ADULT"&&(L=["OPEN","SENIOR","DEWASA","MAHASISWA","MASTER","BEBAS"].some(T=>i.includes(T))),S&&L});a.length===0&&(a=n.filter(h=>(!h.target_gender||h.target_gender==="ALL")&&(!h.target_umur||h.target_umur==="ALL"))),a.length===0&&(a=n);const u=a.filter(h=>h._tier!=="bronze"),m=u.length>0?u:a,d=[];m.forEach(h=>{const S=h._tier==="main"?3:h._tier==="platinum"?2:1;for(let L=0;L<S;L++)d.push(h)});const b=parseInt(e.eventNumber,10)||1,s=Math.abs(b-1)%d.length,o=d[s],p=o.logo_url||"/images/logo.png",f=o.tagline||o.description||"",x=re(o.link_url),g=x?`${o.sponsor_name} - Kunjungi Website`:o.sponsor_name,$=`
        <div class="flex-1 min-w-0 text-left">
            <p class="text-xs md:text-sm font-extrabold text-slate-800 group-hover:text-blue-800 leading-snug break-words transition-colors">
                ${l(o.sponsor_name)}
            </p>
            ${f?`<p class="text-[11px] font-medium text-slate-600 leading-relaxed break-words mt-1">${l(f)}</p>`:""}
            ${x?'<span class="inline-flex items-center gap-0.5 text-[9px] font-bold text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded-full mt-1.5">Kunjungi ↗</span>':""}
        </div>
        <div class="relative bg-white p-1.5 rounded-lg border border-blue-200/80 shadow-sm flex items-center justify-center shrink-0 mt-0.5"
             style="aspect-ratio: 16/9; width: 74px;">
            <img src="${l(p)}"
                 alt="${l(o.sponsor_name)}"
                 class="w-full h-full object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[8px] font-bold text-slate-500 text-center leading-tight uppercase">${l(o.sponsor_name)}</span>
        </div>`;return x?`<a href="${l(o.link_url)}" target="_blank" rel="noopener noreferrer" title="${l(g)}"
                   class="w-full cursor-pointer flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 hover:from-blue-50/70 hover:to-blue-50/40 transition-colors border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">${$}</a>`:`<div title="${l(g)}"
                 class="w-full flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">${$}</div>`}function Fe(e){const t=c("resultSelectEvent");if(!t)return;t.innerHTML='<option value="ALL">-- Semua Nomor Lomba --</option>'+e.map(r=>`<option value="${l(r.eventNumber)}">Event #${l(r.eventNumber)}: ${l(r.nomor)} - ${l(r.gender)} - ${l(r.ku)}</option>`).join(""),B==="ALL"||e.some(r=>String(r.eventNumber)===String(B))||(B="ALL"),t.value=B}function we(e,t){const n=c("resultContainer"),r=e.filter(a=>a.heats.length>0),i=B==="ALL"?r:r.filter(a=>String(a.eventNumber)===String(B));if(i.length===0){n.innerHTML=`
            <div class="text-center py-10 bg-white rounded-2xl border border-slate-200">
                <div class="text-3xl mb-2">🏊‍♂️</div>
                <h3 class="text-sm font-bold text-slate-600">Belum ada data Seri/Heat untuk nomor lomba ini.</h3>
            </div>`;return}n.innerHTML=i.map(a=>{const u=Ve(a,t),m=a.heats.map(d=>{const b=d.lanes.filter(o=>o.swimmer);let s=`
                        <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                            <div class="w-8 text-center">LN</div>
                            <div class="flex-1 pl-2">ATLET &amp; KLUB</div>
                            <div class="w-20 text-right pr-1">WAKTU</div>
                        </div>`;return b.length===0?s+='<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>':s+=b.map(({lane:o,swimmer:p})=>{const f=ae.get(`${a.eventNumber}|${o}|${p.nama}`),x=f?f.timeStr:"NT",g=x!=="NT"&&x!=="DQ"?"text-emerald-600":x==="DQ"?"text-red-500":"text-slate-400";return`
                                    <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                                        <div class="w-8 flex justify-center shrink-0">
                                            <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${o}</div>
                                        </div>
                                        <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                                            <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${l(p.nama)}</p>
                                            <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${l(p.klub||"Individu")}</p>
                                        </div>
                                        <div class="w-20 shrink-0 text-right pr-1">
                                            <span class="font-mono text-xs font-black tracking-wider ${g}">${l(x)}</span>
                                        </div>
                                    </div>`}).join(""),`
                        <div class="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                            <div class="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 z-10"></div>
                            ${u}
                            <div class="pl-2 mb-2.5 flex items-center justify-between">
                                <span class="text-[11px] font-black text-slate-800 uppercase tracking-wider">SERI / HEAT ${d.heatNumber}</span>
                                <span class="text-[10px] font-bold text-slate-400 uppercase">Dari ${d.totalHeats} Seri</span>
                            </div>
                            <div class="bg-slate-50/50 rounded-lg p-2 border border-slate-100">
                                ${s}
                            </div>
                        </div>`}).join("");return`
                <section class="space-y-3">
                    <div class="bg-slate-900 text-white px-4 py-3.5 rounded-xl shadow-md flex items-center justify-between gap-3">
                        <div class="min-w-0">
                            <span class="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">EVENT #${l(a.eventNumber)}</span>
                            <h3 class="text-sm md:text-base font-black uppercase leading-snug">${l(a.nomor)} - ${l(a.gender)}</h3>
                            <p class="text-[11px] font-bold text-slate-300 uppercase mt-0.5">${l(a.ku)}</p>
                        </div>
                        <span class="text-[10px] font-black bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-700 shrink-0">
                            ${a.heats.length} Seri
                        </span>
                    </div>
                    <div class="space-y-3">${m}</div>
                </section>`}).join("")}function qe(e,t){c("resultHeaderEventName").textContent=w.event_name||"EVENT";const n=c("resultNavToMedal");n&&n.classList.toggle("hidden",!E.includes("medal"));const r=c("resultStickySponsorBar"),i=c("resultStickySponsorContent");t.length>0?(i.innerHTML=ve(t),r.classList.remove("hidden")):(i.innerHTML="",r.classList.add("hidden"));const a=e.filter(u=>u.heats.length>0);Fe(a),we(e,t)}function We(){const e=c("previewTabsBar"),t=ke.filter(n=>E.includes(n.key));e.innerHTML=t.map(n=>`<button type="button" data-prev-tab="${n.key}" class="prev-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-600 cursor-pointer">
                ${n.label}
            </button>`).join(""),e.querySelectorAll(".prev-view-tab").forEach(n=>{n.onclick=()=>Y(n.getAttribute("data-prev-tab"))})}function Y(e){var t;E.includes(e)||(e=E[0]||"book"),j=e,document.querySelectorAll(".prev-view-tab").forEach(n=>{const r=n.getAttribute("data-prev-tab")===j;n.className=r?"prev-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-black bg-white text-slate-900 shadow-xs cursor-pointer":"prev-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"}),c("previewPanelBook").classList.toggle("hidden",j!=="book"),c("previewPanelHandbook").classList.toggle("hidden",j!=="handbook"),c("previewPanelMedal").classList.toggle("hidden",j!=="medal"),c("previewPanelResult").classList.toggle("hidden",j!=="result"),(t=c("previewPanelVenue"))==null||t.classList.toggle("hidden",j!=="venue")}function xe(e,t){c("previewLoadingState").classList.add("hidden"),c("previewMainContent").classList.add("hidden"),c("previewErrorTitle").textContent=e,c("previewErrorDesc").textContent=t,c("previewErrorState").classList.remove("hidden")}function Je(){c("simHandbookClubSelect").onchange=t=>{P=t.target.value,ye(V,U,A)},c("medalTabKontingen").onclick=()=>Q("kontingen"),c("medalTabIndividu").onclick=()=>Q("individu"),c("medalTabRincian").onclick=()=>Q("rincian"),c("medalSearchInput").oninput=()=>ie();const e=()=>{K==="participants"?(K="random",z.clear(),F.forEach(t=>z.set(t.key,Math.random())),q.forEach(t=>z.set(t.key,Math.random()))):K="participants",ie()};c("medalBtnSortToolbar").onclick=e,c("medalBtnToggleIdleSort").onclick=e,c("medalNavToResult").onclick=()=>Y("result"),c("resultSelectEvent").onchange=t=>{B=t.target.value||"ALL",we(U,A)},c("resultNavToMedal").onclick=()=>Y("medal")}async function Qe(){const e=new URLSearchParams(window.location.search),t=(e.get("s")||e.get("token")||"").trim();if(!t||t.length<6){xe("Link Preview Tidak Valid","Parameter tautan preview tidak ditemukan atau tidak lengkap. Pastikan Anda membuka tautan lengkap yang dikirimkan oleh tim F1Swimming.");return}const{data:n,error:r}=await Ce.rpc("get_sponsor_simulation",{p_token:t});if(r||!n||!n.payload){xe("Link Preview Tidak Tersedia","Tautan preview ini mungkin sudah kedaluwarsa, dinonaktifkan, atau dihapus. Silakan hubungi tim F1Swimming untuk mendapatkan tautan terbaru.");return}const i=n.payload;w=i.event||{},V=Array.isArray(i.registrations)?i.registrations:[],ge=Array.isArray(i.heats_order)?i.heats_order:[],I=Number(i.lanes_max)||8,he=Te(i.venue||null),P=String(i.handbook_default_club||"").trim().toUpperCase(),D.clear(),i.club_logos&&typeof i.club_logos=="object"&&Object.entries(i.club_logos).forEach(([p,f])=>{p&&f&&D.set(String(p).toLowerCase(),String(f))}),A=(Array.isArray(i.sponsors)?i.sponsors:[]).map(p=>({...p,_tier:Ae(p._tier||"silver")})).sort((p,f)=>(se[p._tier]??4)-(se[f._tier]??4)),ae.clear(),X=[];const a=i.shadow||{};n.include_shadow&&a.enabled&&(a.results&&typeof a.results=="object"&&Object.entries(a.results).forEach(([p,f])=>{ae.set(p,f)}),Array.isArray(a.medals)&&(X=a.medals));const u=Array.isArray(n.enabled_tabs)?n.enabled_tabs.filter(p=>ke.some(f=>f.key===p)):[];E=u.length>0?u:["book","handbook","medal","result"];const m=E.includes(n.default_tab)?n.default_tab:E[0],d=n.title||w.event_name||"Event Preview";if(document.title=`${d} | F1Swimming Preview`,c("previewTitle").textContent=d,n.client_name){const p=c("previewClientBadge");p.textContent=`Prepared for ${n.client_name}`,p.classList.remove("hidden")}const s=[(w.config||{}).nama_kolam||"",[w.kota,w.provinsi].filter(Boolean).join(", ")].filter(Boolean).join(" - ")||"Lokasi belum dikonfirmasi",o=de(w.start_date||w.event_date||"");c("previewEventSub").textContent=[w.kota,w.start_date||w.event_date].filter(Boolean).join(" • "),U=Re(),Je(),We(),Ke(U,A,o,s),ye(V,U,A),Ge(V,A),qe(U,A),et(A),c("previewLoadingState").classList.add("hidden"),c("previewMainContent").classList.remove("hidden"),Y(m)}Qe();function Xe(e){return[{tier:"platinum",num:"2",label:"💎 Platinum",size:"44px",note:"Cover + Strip Sesi + Footer Akhir",pillCls:"book-pinpoint-platinum",cardCls:"book-tier-group-platinum",noteCls:"text-cyan-800",logoCls:"sp-tier-platinum"},{tier:"gold",num:"3",label:"🥇 Gold",size:"32px",note:"Cover + Footer Akhir",pillCls:"book-pinpoint-gold",cardCls:"book-tier-group-gold",noteCls:"text-amber-800",logoCls:"sp-tier-gold"},{tier:"silver",num:"4",label:"🥈 Silver",size:"24px",note:"Cover + Footer Akhir",pillCls:"book-pinpoint-silver",cardCls:"book-tier-group-silver",noteCls:"text-slate-600",logoCls:"sp-tier-silver"}].map(n=>{const r=e.filter(a=>a._tier===n.tier);if(r.length===0)return"";const i=r.map(a=>le(a,n.logoCls)).join("");return`<div class="book-tier-group ${n.cardCls}">
                <span class="book-pinpoint-meta book-pinpoint-pill ${n.pillCls}"><span class="book-pinpoint-num">${n.num}</span> ${n.label}</span>
                <div class="book-tier-logos">${i}</div>
                <span class="book-pinpoint-meta book-tier-slot-note ${n.noteCls}">${n.size} &bull; ${n.note}</span>
            </div>`}).join("")}function Ye(){const e=()=>{const t=c("bookCoverMainSponsor");if(!t||c("bookPinPointToggleBar"))return;const n=t.closest(".a4-sheet");if(!n||!n.parentNode)return;const r=document.createElement("div");r.id="bookPinPointToggleBar",r.className="no-print book-pinpoint-toggle-bar",r.innerHTML=`
            <label class="inline-flex items-center gap-2 cursor-pointer select-none">
                <input type="checkbox" id="chkShowBookPinPoints" class="w-4 h-4 accent-amber-600 cursor-pointer" checked>
                <span class="text-[11px] font-black text-slate-800">Tampilkan Pin Point Tier (1&ndash;5)</span>
            </label>
            <span class="text-[10px] font-bold text-slate-500">Matikan centang untuk tampilan / cetak Buku Acara resmi polos</span>
        `,n.parentNode.insertBefore(r,n);const i=r.querySelector("#chkShowBookPinPoints"),a=()=>{document.body.classList.toggle("hide-book-pinpoints",!i.checked)};i.addEventListener("change",a),a()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e):e()}Ye();function Ze(e){if(!Array.isArray(e)||e.length===0)return null;const t={main:1,platinum:2,gold:3,silver:4,bronze:5},n={main:{size:"max-height:36px;max-width:140px;",badge:"1 Main",cls:"book-pinpoint-main"},platinum:{size:"max-height:28px;max-width:108px;",badge:"2 Plat",cls:"book-pinpoint-platinum"},gold:{size:"max-height:23px;max-width:92px;",badge:"3 Gold",cls:"book-pinpoint-gold"},silver:{size:"max-height:19px;max-width:80px;",badge:"4 Silv",cls:"book-pinpoint-silver"},bronze:{size:"max-height:17px;max-width:72px;",badge:"5 Bronze",cls:"book-pinpoint-bronze"}},r=[...e].sort((x,g)=>(t[x._tier]||4)-(t[g._tier]||4)),i=r.filter(x=>x._tier==="main"),a=r.filter(x=>x._tier!=="main"),u=x=>{const g=n[x._tier]||n.silver,$=l(x.logo_url),h=l(x.sponsor_name||"Sponsor");return'<div class="flex flex-col items-center gap-0.5"><img src="'+$+'" alt="'+h+'" style="'+g.size+`width:auto;height:auto;object-fit:contain;" onerror="this.style.display='none'"><span class="book-pinpoint-meta book-pinpoint-mini `+g.cls+'">'+g.badge+"</span></div>"},m=i.length>0||a.some(x=>x._tier!=="bronze")?"Official Event Sponsors &amp; Partners":"Supporting Partners",d=i.length>0?'<div class="flex items-center justify-center gap-4 flex-wrap'+(a.length>0?" pb-2 border-b border-slate-200 w-full":"")+'">'+i.map(u).join("")+"</div>":"",b=a.length>0?'<div class="flex items-center justify-center gap-3 flex-wrap">'+a.map(u).join("")+"</div>":"",s='<div class="avoid-break mt-6 pt-3 border-t-2 border-slate-300 flex flex-col items-center gap-2" style="break-inside:avoid;page-break-inside:avoid;"><span class="text-[8px] font-black text-slate-500 uppercase tracking-widest">'+m+"</span>"+d+b+"</div>",o=i.length>0?Math.ceil(i.length/3):0,p=a.length>0?Math.ceil(a.length/5):0,f=18+o*16+p*13+(i.length>0&&a.length>0?4:0);return{html:s,mm:f}}function et(e){const t=c("previewPanelVenue");if(!t||!w)return;const r=[(w.config||{}).nama_kolam||"",[w.kota,w.provinsi].filter(Boolean).join(", ")].filter(Boolean).join(" - ")||"Lokasi belum dikonfirmasi",i=de(w.start_date||w.event_date||w.tanggal);Me({container:t,mode:"preview",eventMeta:{event_name:w.event_name||"EVENT TANPA NAMA",lokasi:r,jadwal:i},sponsors:e,venueConfig:he})}
