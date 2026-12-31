import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as we}from"./supabase-d7f51e06.js";let $=null,G=[],me=[],A=[],K=new Map,M=["book","handbook","medal","result"],B="book",j=8,ne=new Map,J=[],E="",be="kontingen",R="participants",U=new Map,V=[],q=[],H="ALL",P=[];const ae={main:1,platinum:2,gold:3,silver:4,bronze:5},xe=[{key:"book",label:"📘 Buku Acara"},{key:"handbook",label:"📖 Handbook"},{key:"medal",label:"🏅 Medal Tally"},{key:"result",label:"⏱️ Live Result"}],c=e=>document.getElementById(e),s=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function se(e){const t=String(e||"").trim();return/^https?:\/\//i.test(t)}function $e(e){const t=String(e||"").trim().toLowerCase();return ae[t]?t:"silver"}function _e(e){return String(e||"").trim().toUpperCase().replace(/\s+/g," ")}function ge(e,t="Jadwal belum dikonfirmasi"){if(!e)return t;const a=new Date(e);return isNaN(a.getTime())?String(e):a.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}function W(e){const t=String(e.f1_id||"").trim().toUpperCase();if(t&&t!=="ESTAFET-VVIP")return`F1:${t}`;const a=String(e.nama_peserta||"").trim().toUpperCase(),i=String(e.klub_asal||"INDIVIDU").trim().toUpperCase(),d=String(e.kelompok_umur||"").trim().toUpperCase(),r=String(e.gender||"").trim().toUpperCase();return`GUEST:${a}|${i}|${d}|${r}`}function Se(e){if(Array.isArray(e))return Math.max(1,e.length);if(typeof e=="string"&&e.trim()){try{const t=JSON.parse(e);if(Array.isArray(t))return Math.max(1,t.length)}catch{}return 1}return 1}function Ce(e){const t=String(e||"").replace(/[^a-zA-Z0-9\s]/g," ").trim().split(/\s+/).filter(Boolean);return t.length===0?"🏊":t.length===1?t[0].slice(0,2).toUpperCase():(t[0][0]+t[1][0]).toUpperCase()}function Le(e){const t=["bg-blue-100 text-blue-800 border-blue-200","bg-emerald-100 text-emerald-800 border-emerald-200","bg-amber-100 text-amber-900 border-amber-200","bg-indigo-100 text-indigo-800 border-indigo-200","bg-cyan-100 text-cyan-800 border-cyan-200","bg-rose-100 text-rose-800 border-rose-200"];let a=0;const i=String(e||"");for(let d=0;d<i.length;d++)a=a*31+i.charCodeAt(d)>>>0;return t[a%t.length]}function Z(e,t=!1,a="w-6 h-6 text-[10px]"){const i=String(e||"").trim(),d=i.toLowerCase().replace(/\s+/g," "),r=t?"":K.get(i.toLowerCase())||K.get(d)||"",b=t?"👤":Ce(i),o=t?"bg-purple-100 text-purple-700 border-purple-200":Le(i),u=`<span class="w-full h-full flex items-center justify-center font-black leading-none ${o}">${s(b)}</span>`;return r?`<span class="inline-flex items-center justify-center ${a} rounded-full bg-white border border-slate-200 shadow-xs overflow-hidden shrink-0 select-none" title="${s(i)}">
            <img src="${s(r)}" alt="${s(i)}" class="w-full h-full object-contain p-0.5" loading="lazy" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
            <span style="display:none" class="w-full h-full items-center justify-center font-black leading-none ${o}">${s(b)}</span>
        </span>`:`<span class="inline-flex items-center justify-center ${a} rounded-full border shadow-xs overflow-hidden shrink-0 select-none" title="${s(i)}">${u}</span>`}function re(e){const t=String(e||"").trim();if(!t||t==="-"||t.toLowerCase()==="null"||t.toLowerCase()==="undefined")return{key:"__INDIVIDU__",label:"Individu / Non-Klub",isIndividuGroup:!0};const a=t.toLowerCase(),i=a==="individu"||a==="perorangan"||a==="non-klub"||a==="non klub";return{key:i?"__INDIVIDU__":a,label:i?"Individu / Non-Klub":t,isIndividuGroup:i}}function ee(e){return e===1?"🥇":e===2?"🥈":e===3?"🥉":`#${e}`}function fe(e){if(!Array.isArray(e)||e.length===0)return"";const t=e.filter(o=>o._tier==="main"),a=e.filter(o=>o._tier!=="main"),i=o=>{const u=o.logo_url||"/images/logo.png",g=se(o.link_url),n=g?`${o.sponsor_name} (Main Sponsor) - Kunjungi Website`:`${o.sponsor_name} (Main Sponsor)`,l=`
            <img src="${s(u)}"
                 alt="${s(o.sponsor_name)}"
                 class="h-7 sm:h-8 w-auto max-w-[84px] sm:max-w-[104px] object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[10px] font-black text-amber-900 uppercase whitespace-nowrap">${s(o.sponsor_name)}</span>
        `;return g?`<a href="${s(o.link_url)}" target="_blank" rel="noopener noreferrer" title="${s(n)}"
                       class="sponsor-item bg-white px-2.5 py-1 rounded-lg border-2 border-amber-400 shadow-2xs flex items-center justify-center shrink-0">${l}</a>`:`<div title="${s(n)}" class="sponsor-item bg-white px-2.5 py-1 rounded-lg border-2 border-amber-400 shadow-2xs flex items-center justify-center shrink-0">${l}</div>`},d=o=>{const u=o.logo_url||"/images/logo.png",g=se(o.link_url),n=g?`${o.sponsor_name} - Kunjungi Website`:o.sponsor_name,l=o._tier==="platinum"?"border-cyan-400":o._tier==="gold"?"border-yellow-300":"border-slate-200/90",p=o._tier==="platinum"?"h-7 w-auto max-w-[92px]":o._tier==="gold"?"h-6 w-auto max-w-[82px]":"h-6 w-auto max-w-[74px]",y=`
            ${o._tier==="platinum"?'<span class="text-[7px] font-black bg-cyan-100 text-cyan-800 px-1 py-0.5 rounded uppercase">PLATINUM</span>':""}
            <img src="${s(u)}"
                 alt="${s(o.sponsor_name)}"
                 class="${p} object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[10px] font-black text-slate-600 uppercase whitespace-nowrap">${s(o.sponsor_name)}</span>
        `;return g?`<a href="${s(o.link_url)}" target="_blank" rel="noopener noreferrer" title="${s(n)}"
                       class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${l} flex items-center gap-1.5 justify-center shrink-0">${y}</a>`:`<div title="${s(n)}" class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${l} flex items-center gap-1.5 justify-center shrink-0">${y}</div>`};let r="";t.length>0&&(r=`
            <div class="bg-gradient-to-r from-amber-50 via-yellow-50/90 to-amber-50/70 py-1.5 flex items-center gap-1.5 sm:gap-2 z-10 ${a.length===0?"w-full justify-center px-4":"shrink-0 px-2.5 sm:px-3.5 border-r border-amber-300/90 shadow-[4px_0_12px_-4px_rgba(0,0,0,0.08)]"}">
                <span class="text-[8px] font-black bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">👑 MAIN</span>
                <div class="flex items-center gap-1.5 sm:gap-2">
                    ${t.map(i).join("")}
                </div>
            </div>
        `);let b="";if(a.length>0){const o=Math.max(1,Math.ceil(8/a.length)),u=[];for(let l=0;l<o;l++)u.push(...a);const g=u.map(d).join("");b=`
            <div class="sponsor-marquee-viewport flex-1 min-w-0 overflow-hidden py-1.5 flex items-center">
                <div class="sponsor-marquee-track" style="animation-duration: ${Math.max(14,u.length*3.2)}s;">
                    <div class="sponsor-marquee-group">${g}</div>
                    <div class="sponsor-marquee-group" aria-hidden="true">${g}</div>
                </div>
            </div>
        `}return r+b}function Te(e,t){if(e===0)return[];const a=Math.ceil(e/t),i=Array(a).fill(t);let d=a*t-e;const r=Math.min(a,2);let b=0;for(;d>0;)i[b%r]--,d--,b++;return i}function Ne(e){const t=[],a=Math.floor((e+1)/2);let i=!0,d=a,r=a+1;t.push(a);for(let b=1;b<e;b++)i&&r<=e?(t.push(r),r++):!i&&d-1>=1?(d--,t.push(d)):r<=e?(t.push(r),r++):(d--,t.push(d)),i=!i;return t}function Me(){const e=[];G.forEach(r=>{Array.isArray(r.nomor_lomba)&&r.nomor_lomba.forEach(b=>{const o=typeof b=="object"&&b!==null?b.gaya:b,u=typeof b=="object"&&b!==null&&b.seed_time||"NT";o&&e.push({f1_id:r.f1_id,nama:r.nama_peserta,klub:r.klub_asal||"Individu",gender:r.gender,ku:r.kelompok_umur,nomor_lomba:o,seed_time:u})})});const t=[],a=new Set;me.forEach(r=>{const b=`${r.nomor_lomba}|${r.kelompok_umur}|${r.gender}`;a.has(b)||(a.add(b),t.push({eventNumber:r.event_number,sesi:r.sesi||"Sesi Pagi",nomor:r.nomor_lomba,ku:r.kelompok_umur,gender:r.gender}))});let i=t.length>0?Math.max(...t.map(r=>Number(r.eventNumber||0)))+1:1;e.forEach(r=>{const b=`${r.nomor_lomba}|${r.ku}|${r.gender}`;a.has(b)||(a.add(b),t.push({eventNumber:i++,sesi:"Sesi Pagi",nomor:r.nomor_lomba,ku:r.ku,gender:r.gender}))});const d=Ne(j);return t.map(r=>{const b=String(r.nomor||"").toLowerCase().includes("estafet"),o=e.filter(l=>l.nomor_lomba!==r.nomor||l.ku!==r.ku?!1:!!(l.gender===r.gender||l.gender==="Regu/Tim"&&b));o.sort((l,p)=>l.seed_time==="NT"&&p.seed_time==="NT"?l.nama.localeCompare(p.nama):l.seed_time==="NT"?-1:p.seed_time==="NT"?1:p.seed_time.localeCompare(l.seed_time));const u=Te(o.length,j),g=[];let n=0;return u.forEach((l,p)=>{const f=o.slice(n,n+l);n+=l,f.sort((x,w)=>x.seed_time==="NT"&&w.seed_time==="NT"?x.nama.localeCompare(w.nama):x.seed_time==="NT"?1:w.seed_time==="NT"?-1:x.seed_time.localeCompare(w.seed_time));const y={};for(let x=0;x<l;x++)y[d[x]]=f[x];const k=[];for(let x=1;x<=j;x++)k.push({lane:x,swimmer:y[x]||null});g.push({heatNumber:p+1,totalHeats:u.length,lanes:k})}),{...r,swimmersCount:o.length,heats:g}})}function Ae(e){const t=[];return e.forEach(a=>{a.heats.forEach(i=>{t.push({event_number:a.eventNumber,sesi:a.sesi||"Sesi Pagi",nomor_lomba:a.nomor,kelompok_umur:a.ku,gender:a.gender,heat_number:i.heatNumber,total_heats:i.totalHeats,lanes_data:i.lanes.map(d=>d.swimmer?{lane:d.lane,nama:d.swimmer.nama,klub:d.swimmer.klub,seed_time:d.swimmer.seed_time,f1_id:d.swimmer.f1_id}:{lane:d.lane,nama:null})})})}),t}function ie(e,t,a,i){const d=t.length>0?`<div class="flex items-center gap-2 border-r border-slate-300 pr-3">
            <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
            ${t.map(r=>`<img src="${s(r.logo_url)}" alt="${s(r.sponsor_name)}" class="h-8 w-auto max-w-[115px] object-contain" onerror="this.style.display='none'">`).join("")}
           </div>`:"";return`
        <div class="flex justify-between items-center gap-4 border-b-2 border-black pb-2.5 mb-4 px-1">
            <div class="text-left flex-1 min-w-0">
                <h3 class="text-sm sm:text-base font-black uppercase text-black tracking-tight truncate">${s(e)}</h3>
                <p class="text-[9px] font-bold text-slate-500 mt-0.5 uppercase">Buku Acara Resmi (Official Start List)</p>
            </div>
            <div class="flex items-center gap-3 shrink-0">
                ${d}
                <div class="text-right pr-1">
                    <p class="text-xs font-black text-slate-900 tracking-wide">Halaman ${a} dari ${i}</p>
                    <p class="text-[9px] font-mono font-bold text-slate-500">f1swimming.com • SCS</p>
                </div>
            </div>
        </div>
    `}function te(e,t){return`
        <div class="flex items-center justify-center">
            <img src="${s(e.logo_url)}"
                 alt="${s(e.sponsor_name)}"
                 class="${t} transition-transform hover:scale-105"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="bg-white border border-slate-200 px-2.5 py-1 rounded text-[10px] font-black text-slate-600 uppercase">${s(e.sponsor_name)}</span>
        </div>`}function Ee(e,t,a,i){const d=$.event_name||"EVENT TANPA NAMA";c("bookCoverTitle").textContent=d,c("bookCoverDate").textContent=a,c("bookCoverLocation").textContent=i,c("bookCoverLanes").textContent=`Dokumen Resmi Turnamen • ${j} Lintasan`;const r=t.filter(m=>m._tier==="main"),b=t.filter(m=>["platinum","gold","silver"].includes(m._tier)),o=t.filter(m=>m._tier==="bronze"),u=c("bookCoverMainSponsor");r.length>0?(u.classList.remove("hidden"),u.innerHTML=`
            <div class="sponsor-main-banner">
                <span class="block text-[8px] font-black text-amber-800 uppercase tracking-widest mb-1.5">
                    👑 PRESENTED BY • MAIN SPONSOR
                </span>
                <div class="flex items-center justify-center gap-6 flex-wrap">
                    ${r.map(m=>te(m,"")).join("")}
                </div>
            </div>`):u.classList.add("hidden");const g=c("bookCoverSponsors"),n=c("bookCoverSpecialLabel");b.length>0?(n.classList.remove("hidden"),g.innerHTML=b.map(m=>{const _=m._tier==="platinum"?"sp-tier-platinum":m._tier==="gold"?"sp-tier-gold":"sp-tier-silver";return te(m,_)}).join("")):(n.classList.add("hidden"),g.innerHTML=r.length===0&&o.length===0?'<span class="text-xs italic text-slate-300 font-bold">Tanpa Dukungan Sponsor</span>':"");const l=c("bookCoverBronzeFooter");o.length>0?(l.classList.remove("hidden"),l.classList.add("flex"),l.innerHTML=`
            <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Supporting Partners</p>
            <div class="sponsor-bronze-footer-logos flex items-center justify-center gap-4 flex-wrap">
                ${o.map(m=>te(m,"")).join("")}
            </div>`):(l.classList.add("hidden"),l.classList.remove("flex"));const p=c("bookHeatsContainer"),f=c("bookCoverPageNum"),y=e.filter(m=>m.heats.length>0);if(y.length===0){f&&(f.textContent="Halaman 1 dari 2"),p.innerHTML=`
            <div class="a4-sheet">
                ${ie(d,r,2,2)}
                <p class="text-center text-xs text-slate-400 py-8 font-bold">Belum ada data peserta pada event ini.</p>
            </div>`;return}const k=248,x=[[]];let w=x[0],S=18;const N=(m,_)=>{w.length>0&&S+_>k&&(w=[],x.push(w),S=18),w.push(m),S+=_},C={};y.forEach(m=>{const _=m.sesi||"Sesi Pagi";C[_]||(C[_]=[]),C[_].push(m)});const D=t.filter(m=>m._tier==="main"||m._tier==="platinum"),z=D.length>0,X=z?`<div class="bg-amber-50/80 border border-amber-200 px-3 py-1.5 mb-3 rounded-b-md flex items-center justify-between gap-2">
            <span class="text-[8px] font-black text-amber-900 uppercase tracking-widest">👑 Session Presented By:</span>
            <div class="flex items-center gap-3 flex-wrap">
                ${D.map(m=>`<img src="${s(m.logo_url)}" alt="${s(m.sponsor_name)}" class="${m._tier==="main"?"h-7":"h-4"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
            </div>
           </div>`:"";Object.keys(C).forEach(m=>{const _=`
            <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-xs sm:text-sm ${z?"mb-0 rounded-t-md":"mb-3 rounded-md"}">
                --- ${s(m)} ---
            </div>${X}`,v=z?23:12,L=17+Math.max(j,3)*7.2;w.length>0&&S+v+L>k&&(w=[],x.push(w),S=18),w.push(_),S+=v,C[m].forEach(T=>{T.heats.forEach(O=>{const Y=O.lanes.map(({lane:oe,swimmer:I})=>I?`<tr class="border-b border-slate-200 text-xs text-slate-800">
                            <td class="py-1.5 px-2 text-center font-bold">${oe}</td>
                            <td class="py-1.5 px-2 font-bold truncate max-w-0" title="${s(String(I.nama).toUpperCase())}">${s(String(I.nama).toUpperCase())}</td>
                            <td class="py-1.5 px-2 font-medium text-slate-600 truncate max-w-0 uppercase" title="${s(I.klub)}">${s(I.klub)}</td>
                            <td class="py-1.5 px-2 text-center font-mono text-slate-500">${s(I.seed_time||"NT")}</td>
                        </tr>`:`<tr class="border-b border-slate-200 text-xs text-slate-300">
                                <td class="py-1.5 px-2 text-center">${oe}</td>
                                <td class="py-1.5 px-2 italic truncate max-w-0">--- Kosong ---</td>
                                <td class="py-1.5 px-2 truncate max-w-0"></td>
                                <td class="py-1.5 px-2"></td>
                            </tr>`).join(""),ve=17+Math.max(j,3)*7.2,ye=`
                    <div class="mb-4">
                        <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                            <h4 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${T.eventNumber}: ${s(T.nomor)} - ${s(T.gender)} - ${s(T.ku)}</h4>
                            <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${O.heatNumber} of ${O.totalHeats}</span>
                        </div>
                        <table class="w-full text-left border-collapse table-fixed">
                            <thead>
                                <tr class="text-[9px] text-slate-400 uppercase tracking-widest border-b border-slate-200 bg-slate-50/50">
                                    <th class="py-1.5 px-2 w-10 text-center font-bold">LINT</th>
                                    <th class="py-1.5 px-2 w-1/2 font-bold">NAMA ATLET</th>
                                    <th class="py-1.5 px-2 w-1/3 font-bold">KLUB / SEKOLAH</th>
                                    <th class="py-1.5 px-2 text-center font-bold">SEED TIME</th>
                                </tr>
                            </thead>
                            <tbody>${Y}</tbody>
                        </table>
                    </div>`;N(ye,ve)})})}),o.length>0&&N(`<div class="mt-6 pt-3 border-t-2 border-slate-300 flex flex-col items-center gap-1.5">
                <span class="text-[8px] font-black text-slate-500 uppercase tracking-widest">Supporting Partners</span>
                <div class="flex items-center justify-center gap-4 flex-wrap">
                    ${o.map(m=>`<img src="${s(m.logo_url)}" alt="${s(m.sponsor_name)}" class="h-6 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                </div>
            </div>`,18);const h=1+x.length;f&&(f.textContent=`Halaman 1 dari ${h}`),p.innerHTML=x.map((m,_)=>{const v=_+2;return`
                <div class="a4-sheet">
                    ${ie(d,r,v,h)}
                    <div>${m.join("")}</div>
                </div>`}).join("")}function He(e,t=[]){const a=new Map;if(!Array.isArray(e)||e.length===0)return a;const i=[...e].sort((l,p)=>{const f=Number(l.event_number||0)-Number(p.event_number||0);return f!==0?f:Number(l.heat_number||0)-Number(p.heat_number||0)}),d=248,b=Array.isArray(t)&&t.some(l=>l._tier==="main"||l._tier==="platinum")?23:12;let o=2,u=18,g="",n=!1;return i.forEach(l=>{const p=l.sesi||"Sesi Pagi",f=Array.isArray(l.lanes_data)?l.lanes_data:[],k=17+Math.max(f.length,3)*7.2;p!==g&&(n&&u+b+k>d&&(o+=1,u=18,n=!1),u+=b,n=!0,g=p),n&&u+k>d?(o+=1,u=18+k):u+=k,n=!0;const x=Number(l.event_number);a.has(x)||a.set(x,o)}),a}function je(e,t,a,i,d,r){const b=String(a||"").trim().toUpperCase(),o=String(i||"").trim().toUpperCase(),u=String(d||"").trim().toUpperCase(),g=String(r||"").trim().toUpperCase();for(const l of e){if(String(l.nomor_lomba||"").trim().toUpperCase()!==o||String(l.kelompok_umur||"").trim().toUpperCase()!==u||String(l.gender||"").trim().toUpperCase()!==g&&g!=="REGU/TIM")continue;const y=(Array.isArray(l.lanes_data)?l.lanes_data:[]).find(k=>k&&k.nama&&String(k.nama).trim().toUpperCase()===b);if(y){const k=Number(l.event_number);return{eventNumber:k,sesi:l.sesi||"Sesi Pagi",heatNumber:l.heat_number,totalHeats:l.total_heats,lane:y.lane,pageNumber:t.get(k)||"-"}}}const n=e.find(l=>String(l.nomor_lomba||"").trim().toUpperCase()===o&&String(l.kelompok_umur||"").trim().toUpperCase()===u&&String(l.gender||"").trim().toUpperCase()===g);if(n){const l=Number(n.event_number);return{eventNumber:l,sesi:n.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:n.total_heats||"-",lane:"-",pageNumber:t.get(l)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function he(e,t,a){const i=c("simHandbookClubBadge"),d=c("simHandbookClubSelect"),r=c("simHandbookStatusInfo"),b=c("simHandbookArea"),o=new Map;e.forEach(h=>{const m=(h.klub_asal||"INDIVIDU").trim(),_=m.toUpperCase(),v=_e(m);if(!o.has(_)){const L=K.get(m.toLowerCase())||K.get(v.toLowerCase())||h.logo_klub||h.club_logo||"";o.set(_,{key:_,name:m,logoUrl:L,rows:[]})}o.get(_).rows.push(h)});const u=Array.from(o.values()).sort((h,m)=>h.name.localeCompare(m.name,"id"));if(i.textContent=`${u.length} Klub Terdaftar`,u.length===0){d.innerHTML='<option value="">Belum ada peserta terdaftar</option>',r.textContent="",b.innerHTML='<div class="a4-sheet text-center text-xs text-slate-400 font-bold py-10">Belum ada kontingen untuk ditampilkan pada Handbook Klub.</div>';return}(!E||!o.has(E))&&(E=[...u].sort((m,_)=>{const v=new Set(m.rows.map(W)).size;return new Set(_.rows.map(W)).size-v||m.name.localeCompare(_.name,"id")})[0].key),d.innerHTML=u.map(h=>{const m=new Set(h.rows.map(W)).size;return`<option value="${s(h.key)}" ${h.key===E?"selected":""}>${s(h.name)} (${m} Atlet)</option>`}).join("");const g=o.get(E),n=Ae(t),l=He(n,a),p=$.config||{},f=ge($.start_date||$.event_date||"","Jadwal Event"),y=[p.nama_kolam,$.kota,$.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",k=new Map;let x=0;g.rows.forEach(h=>{const m=W(h);k.has(m)||k.set(m,{nama:h.nama_peserta||"ATLET",f1_id:h.f1_id||"-",ku:h.kelompok_umur||"-",gender:h.gender||"-",events:[]});const _=k.get(m);(Array.isArray(h.nomor_lomba)?h.nomor_lomba:[]).forEach(L=>{const T=typeof L=="object"&&L!==null?L.gaya:L,O=typeof L=="object"&&L!==null&&L.seed_time||"NT";if(!T)return;x+=1;const Y=je(n,l,h.nama_peserta,T,h.kelompok_umur,h.gender);_.events.push({nomor:T,seed_time:O,...Y})})});const w=Array.from(k.values()).sort((h,m)=>h.nama.localeCompare(m.nama,"id"));w.forEach(h=>{h.events.sort((m,_)=>Number(m.eventNumber||9999)-Number(_.eventNumber||9999))}),r.textContent=`Handbook ${g.name}: ${w.length} Atlet • ${x} Nomor Lomba`;const S=g.logoUrl?`<img src="${s(g.logoUrl)}" alt="${s(g.name)}" onerror="this.style.display='none'" class="w-28 h-28 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:"",N=(()=>{if(!a||a.length===0)return"";const h=a.filter(v=>v._tier==="main"),m=a.filter(v=>["platinum","gold","silver"].includes(v._tier)),_=a.filter(v=>v._tier==="bronze");return`
            <div class="w-full max-w-lg mx-auto space-y-2.5 pt-2">
                ${h.length>0?`
                    <div class="p-2.5 rounded-2xl bg-amber-50 border border-amber-300">
                        <span class="text-[8px] font-black text-amber-800 uppercase tracking-widest block mb-1.5">👑 Presented By • Main Sponsor</span>
                        <div class="flex items-center justify-center gap-5 flex-wrap">
                            ${h.map(v=>`<img src="${s(v.logo_url)}" alt="${s(v.sponsor_name)}" class="h-14 w-auto max-w-[160px] object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
                ${m.length>0?`
                    <div>
                        <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest block mb-1">Official Event Partners</span>
                        <div class="flex items-center justify-center gap-3 flex-wrap">
                            ${m.map(v=>`<img src="${s(v.logo_url)}" alt="${s(v.sponsor_name)}" class="${v._tier==="platinum"?"h-9":v._tier==="gold"?"h-7":"h-5"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
                ${_.length>0?`
                    <div class="pt-2 border-t border-slate-200">
                        <span class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest block mb-1">🥉 Bronze &amp; Supporting Partners</span>
                        <div class="flex items-center justify-center gap-3 flex-wrap">
                            ${_.map(v=>`<img src="${s(v.logo_url)}" alt="${s(v.sponsor_name)}" class="h-5 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
            </div>`})(),C=p.tm_data||{},D=String(C.tm_notes||"").split(`
`).map(h=>h.trim()).filter(Boolean),z=D.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${D.map(h=>`<li>${s(h.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Keputusan dan tata tertib perlombaan akan tampil di sini setelah diperbarui oleh panitia.</p>
               </div>`,X=w.map((h,m)=>{const _=h.events.map(v=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${v.eventNumber!=="-"?`#${v.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${s(v.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${s(v.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${v.heatNumber!=="-"?`Seri ${v.heatNumber}/${v.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${v.lane!=="-"?`Lint. ${v.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${s(v.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${v.pageNumber!=="-"?`Hal. ${v.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="mb-4 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${m+1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${s(h.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${s(h.ku)} • ${s(h.gender)} • ID: ${s(h.f1_id)}</span>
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
                        <tbody>${_}</tbody>
                    </table>
                </div>
            </div>`}).join("");b.innerHTML=`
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
                        ${s($.event_name||"KEJUARAAN RENANG")}
                    </h2>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${s(f)} &nbsp;|&nbsp; 📍 ${s(y)}</p>
                </div>

                <div class="py-5 px-6 sm:px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${S}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h3 class="text-xl sm:text-2xl font-black text-slate-900 uppercase mt-0.5">${s(g.name)}</h3>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${w.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Registered</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${x}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Nomor Lomba</span>
                        </div>
                    </div>
                </div>
            </div>

            ${N}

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
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${s($.event_name)} • Kontingen: ${s(g.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${s(C.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan &amp; Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${s(C.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
                    <h4 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan &amp; Tata Tertib Perlombaan
                    </h4>
                    ${z}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
                <span>${s(g.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <div class="a4-sheet hb-page">
            <div class="flex flex-wrap justify-between items-center gap-2 border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h3 class="text-sm sm:text-base font-black text-slate-900 uppercase">Daftar Atlet &amp; Indeks Buku Acara</h3>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${s(g.name)} (${w.length} Atlet • ${x} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${n.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${X}
        </div>
    `}function de(e){return U.has(e)||U.set(e,Math.random()),U.get(e)}function ce(e,t){return t.emas!==e.emas?t.emas-e.emas:t.perak!==e.perak?t.perak-e.perak:t.perunggu!==e.perunggu?t.perunggu-e.perunggu:R==="random"?de(e.key)-de(t.key):(t.athleteCount||0)!==(e.athleteCount||0)?(t.athleteCount||0)-(e.athleteCount||0):(t.entryCount||0)!==(e.entryCount||0)?(t.entryCount||0)-(e.entryCount||0):e.label.localeCompare(t.label,"id")}function pe(e){let t=0;return e.map((a,i)=>{if(a.total===0)return{...a,displayRank:"-",isTied:!1};if(i===0)return t=1,{...a,displayRank:"1",isTied:!1};const d=e[i-1];return d.emas===a.emas&&d.perak===a.perak&&d.perunggu===a.perunggu?{...a,displayRank:`=${t}`,isTied:!0}:(t=i+1,{...a,displayRank:String(t),isTied:!1})})}function Ie(e,t){const a=new Map,i=new Map,d=new Set;t.forEach(o=>{const u=re(o.klub_asal),g=String(o.nama_peserta||"Tanpa Nama").trim(),n=`${g.toLowerCase().replace(/\s+/g," ")}__${u.key}`,l=Se(o.nomor_lomba);d.add(n),a.has(u.key)||a.set(u.key,{key:u.key,label:u.label,isIndividuGroup:u.isIndividuGroup,athleteSet:new Set,athleteNames:new Set,athleteCount:0,entryCount:0,emas:0,perak:0,perunggu:0,total:0,items:[]});const p=a.get(u.key);p.athleteSet.add(n),p.athleteNames.add(g),p.athleteCount=p.athleteSet.size,p.entryCount+=l;const f=`${g.toLowerCase()}__${u.key}`;i.has(f)||i.set(f,{key:f,label:g,klubLabel:u.label,kelompokUmur:o.kelompok_umur||"",gender:o.gender||"",athleteCount:1,entryCount:0,emas:0,perak:0,perunggu:0,total:0,items:[]}),i.get(f).entryCount+=l}),e.forEach(o=>{const u=re(o.klub_asal),g=String(o.nama_peserta||"Tanpa Nama").trim();a.has(u.key)||a.set(u.key,{key:u.key,label:u.label,isIndividuGroup:u.isIndividuGroup,athleteSet:new Set([`lb_${g.toLowerCase()}`]),athleteNames:new Set([g]),athleteCount:1,entryCount:1,emas:0,perak:0,perunggu:0,total:0,items:[]});const n=a.get(u.key);o.peringkat===1?n.emas++:o.peringkat===2?n.perak++:o.peringkat===3&&n.perunggu++,n.total++,n.items.push(o);const l=`${g.toLowerCase()}__${u.key}`;i.has(l)||i.set(l,{key:l,label:g,klubLabel:u.label,kelompokUmur:o.kelompok_umur||"",gender:o.gender||"",athleteCount:1,entryCount:1,emas:0,perak:0,perunggu:0,total:0,items:[]});const p=i.get(l);o.peringkat===1?p.emas++:o.peringkat===2?p.perak++:o.peringkat===3&&p.perunggu++,p.total++,p.items.push(o)}),V=Array.from(a.values()),q=Array.from(i.values()),c("medalStatTotalGold").textContent=e.filter(o=>o.peringkat===1).length,c("medalStatTotalSilver").textContent=e.filter(o=>o.peringkat===2).length,c("medalStatTotalBronze").textContent=e.filter(o=>o.peringkat===3).length,c("medalStatTotalKontingen").textContent=V.length,c("medalStatTotalAtlet").textContent=Math.max(d.size,q.length),c("medalCountKontingen").textContent=V.length,c("medalCountIndividu").textContent=q.length;const r=c("medalIdleNoticeBanner"),b=c("medalLiveStatusPill");e.length===0?(r.classList.remove("hidden"),b.textContent="⏳ Pre-Race / Idle Lineup",b.className="inline-flex items-center gap-1.5 bg-blue-500/25 text-blue-100 border border-blue-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider"):(r.classList.add("hidden"),b.textContent=`🟢 Live Standings • ${e.length} Medali`,b.className="inline-flex items-center gap-1.5 bg-emerald-500/25 text-emerald-200 border border-emerald-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider")}function le(){var g;const e=(((g=c("medalSearchInput"))==null?void 0:g.value)||"").trim().toLowerCase();c("medalBtnSortToolbar").textContent=R==="random"?"🎲 Urut: Posisi Acak":"👥 Urut: Peserta Terbanyak",c("medalBtnToggleIdleSort").textContent=R==="random"?"👥 Urut Peserta Terbanyak":"🎲 Acak Posisi";const t=c("medalTbodyKontingen"),i=pe([...V].sort(ce)).filter(n=>!e||n.label.toLowerCase().includes(e)||Array.from(n.athleteNames||[]).some(l=>l.toLowerCase().includes(e))?!0:n.items.some(l=>String(l.nama_peserta||"").toLowerCase().includes(e)||String(l.nomor_lomba||"").toLowerCase().includes(e)));i.length===0?t.innerHTML='<tr><td colspan="7" class="py-10 px-4 text-center text-slate-400 font-bold">Belum ada data kontingen yang terdaftar pada event ini.</td></tr>':t.innerHTML=i.map((n,l)=>{const p=`prev_detail_kontingen_${l}`,f=n.total>0,y=f&&(n.displayRank==="1"||n.displayRank==="=1");let k='<span class="font-black text-slate-400">-</span>';f&&(n.displayRank==="1"||n.displayRank==="=1"?k=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-black text-xs shadow-xs">${n.displayRank}</span>`:n.displayRank==="2"||n.displayRank==="=2"?k=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-slate-200 text-slate-900 font-black text-xs">${n.displayRank}</span>`:n.displayRank==="3"||n.displayRank==="=3"?k=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-orange-200 text-orange-950 font-black text-xs">${n.displayRank}</span>`:k=`<span class="font-black text-slate-700">${n.displayRank}</span>`);let x="";if(n.items.length>0)x=n.items.sort((w,S)=>w.peringkat-S.peringkat).map(w=>`
                            <div class="flex flex-wrap items-center justify-between gap-2 py-1.5 px-3 bg-white rounded-lg border border-slate-200/80 text-xs">
                                <div class="flex items-center gap-2">
                                    <span class="text-base">${ee(w.peringkat)}</span>
                                    <span class="font-extrabold text-slate-800 uppercase">${s(w.nama_peserta)}</span>
                                    <span class="text-slate-500 font-semibold">• ${s(w.nomor_lomba)} (${s(w.kelompok_umur||"")} ${s(w.gender||"")})</span>
                                </div>
                                <span class="font-mono font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">⏱️ ${s(w.catatan_waktu||"-")}</span>
                            </div>`).join("");else{const w=Array.from(n.athleteNames||[]).sort((S,N)=>S.localeCompare(N,"id"));x=`
                        <div class="bg-white rounded-lg border border-slate-200/80 p-3 text-xs">
                            <p class="font-bold text-slate-500 mb-1.5">🏊‍♂️ Daftar Atlet Terdaftar (${w.length} Atlet • ${n.entryCount} Nomor):</p>
                            <div class="flex flex-wrap gap-1.5">
                                ${w.map(S=>`<span class="bg-slate-100 text-slate-700 font-bold px-2.5 py-1 rounded-md uppercase text-[11px]">${s(S)}</span>`).join("")}
                            </div>
                        </div>`}return`
                    <tr class="hover:bg-blue-50/40 transition cursor-pointer ${y?"bg-amber-50/50":""}" onclick="document.getElementById('${p}').classList.toggle('hidden')">
                        <td class="py-3.5 px-3 text-center">${k}</td>
                        <td class="py-3.5 px-3">
                            <div class="flex items-center gap-2 min-w-0">
                                ${Z(n.label,n.isIndividuGroup,"w-6 h-6 text-[10px]")}
                                <div class="flex items-center gap-1.5 flex-wrap min-w-0">
                                    <span class="font-black text-slate-900 uppercase">${s(n.label)}</span>
                                    ${n.isIndividuGroup?'<span class="text-[9px] font-black bg-purple-100 text-purple-700 px-2 py-0.5 rounded uppercase">Individu</span>':""}
                                    <span class="text-[10px] text-blue-600 font-bold">▾</span>
                                </div>
                            </div>
                        </td>
                        <td class="py-3.5 px-2 text-center font-bold text-slate-500">${n.athleteCount}</td>
                        <td class="py-3.5 px-2 text-center font-black ${n.emas>0?"text-amber-600":"text-slate-300"}">${n.emas}</td>
                        <td class="py-3.5 px-2 text-center font-black ${n.perak>0?"text-slate-700":"text-slate-300"}">${n.perak}</td>
                        <td class="py-3.5 px-2 text-center font-black ${n.perunggu>0?"text-orange-700":"text-slate-300"}">${n.perunggu}</td>
                        <td class="py-3.5 px-3 text-center font-black ${f?"text-blue-950 bg-slate-100/80":"text-slate-400 bg-slate-50"}">${n.total}</td>
                    </tr>
                    <tr id="${p}" class="hidden bg-slate-50">
                        <td colspan="7" class="p-3"><div class="space-y-1.5">${x}</div></td>
                    </tr>`}).join("");const d=c("medalTbodyIndividu"),b=pe([...q].sort(ce)).filter(n=>e?n.label.toLowerCase().includes(e)||n.klubLabel.toLowerCase().includes(e)||n.items.some(l=>String(l.nomor_lomba||"").toLowerCase().includes(e)):!0);b.length===0?d.innerHTML='<tr><td colspan="7" class="py-10 px-4 text-center text-slate-400 font-bold">Belum ada data atlet terdaftar yang sesuai filter.</td></tr>':d.innerHTML=b.map(n=>{const l=n.total>0,p=l&&(n.displayRank==="1"||n.displayRank==="=1"),f=n.items.length>0?n.items.sort((y,k)=>y.peringkat-k.peringkat).map(y=>`<span class="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-50 border border-amber-200 text-slate-800 px-2 py-0.5 rounded-md mr-1 mt-1">${ee(y.peringkat)} ${s(y.nomor_lomba)} (${s(y.catatan_waktu||"-")})</span>`).join(""):`<span class="inline-block text-[10px] font-semibold text-slate-400 mt-0.5">${s([n.kelompokUmur,n.gender].filter(Boolean).join(" • ")||"Terdaftar")}</span>`;return`
                    <tr class="hover:bg-blue-50/40 transition ${p?"bg-amber-50/50":""}">
                        <td class="py-3.5 px-3 text-center font-black ${l?"text-amber-600":"text-slate-400"}">${n.displayRank}</td>
                        <td class="py-3.5 px-3">
                            <p class="font-black text-slate-900 uppercase">${s(n.label)}</p>
                            <div class="flex items-center gap-1.5 mt-0.5">
                                ${Z(n.klubLabel,n.klubLabel==="Individu / Non-Klub","w-4 h-4 text-[8px]")}
                                <p class="text-[11px] font-bold text-slate-500 truncate">${s(n.klubLabel)}</p>
                            </div>
                            <div>${f}</div>
                        </td>
                        <td class="py-3.5 px-2 text-center font-bold text-slate-500">${n.entryCount}</td>
                        <td class="py-3.5 px-2 text-center font-black ${n.emas>0?"text-amber-600":"text-slate-300"}">${n.emas}</td>
                        <td class="py-3.5 px-2 text-center font-black ${n.perak>0?"text-slate-700":"text-slate-300"}">${n.perak}</td>
                        <td class="py-3.5 px-2 text-center font-black ${n.perunggu>0?"text-orange-700":"text-slate-300"}">${n.perunggu}</td>
                        <td class="py-3.5 px-3 text-center font-black ${l?"text-blue-950 bg-slate-100/80":"text-slate-400 bg-slate-50"}">${n.total}</td>
                    </tr>`}).join("");const o=c("medalPanelRincian"),u=J.filter(n=>e?String(n.nama_peserta||"").toLowerCase().includes(e)||String(n.klub_asal||"").toLowerCase().includes(e)||String(n.nomor_lomba||"").toLowerCase().includes(e):!0);if(u.length===0)o.innerHTML=`
            <div class="bg-white rounded-2xl p-8 border border-slate-200 text-center">
                <span class="text-4xl block mb-2">⏱️</span>
                <p class="text-slate-700 font-black text-sm">Belum Ada Nomor Lomba yang Selesai</p>
                <p class="text-xs text-slate-400 mt-1">Rincian pemenang tiap nomor perlombaan akan tampil di sini setelah hasil lomba dipublish.</p>
            </div>`;else{const n=u.reduce((l,p)=>{const f=`${p.nomor_lomba} ${p.gender||""} ${p.kelompok_umur||""}`.trim();return l[f]||(l[f]=[]),l[f].push(p),l},{});o.innerHTML=Object.entries(n).map(([l,p])=>{p.sort((y,k)=>y.peringkat-k.peringkat);const f=p.map(y=>{const k=re(y.klub_asal);return`
                            <div class="p-3.5 flex items-center justify-between gap-3">
                                <div class="flex items-center gap-3 min-w-0">
                                    <span class="text-2xl shrink-0">${ee(y.peringkat)}</span>
                                    <div class="min-w-0">
                                        <p class="font-black text-slate-800 text-xs md:text-sm uppercase truncate">${s(y.nama_peserta)}</p>
                                        <div class="flex items-center gap-1.5 mt-0.5">
                                            ${Z(k.label,k.isIndividuGroup,"w-4 h-4 text-[8px]")}
                                            <p class="text-[11px] font-bold text-slate-500 truncate">${s(k.label)}</p>
                                        </div>
                                    </div>
                                </div>
                                <span class="font-mono text-xs font-black bg-sky-100 text-sky-800 px-2.5 py-1 rounded-lg shrink-0">⏱️ ${s(y.catatan_waktu||"-")}</span>
                            </div>`}).join("");return`
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div class="bg-slate-900 px-4 py-2.5 text-xs font-black text-amber-400 uppercase tracking-wide">
                            🏊‍♂️ ${s(l)}
                        </div>
                        <div class="divide-y divide-slate-100">${f}</div>
                    </div>`}).join("")}}function F(e){be=e;const t={kontingen:{btn:c("medalTabKontingen"),panel:c("medalPanelKontingen")},individu:{btn:c("medalTabIndividu"),panel:c("medalPanelIndividu")},rincian:{btn:c("medalTabRincian"),panel:c("medalPanelRincian")}};Object.entries(t).forEach(([a,i])=>{!i.btn||!i.panel||(a===e?(i.btn.className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-black bg-white text-blue-950 shadow-sm transition cursor-pointer",i.panel.classList.remove("hidden")):(i.btn.className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer",i.panel.classList.add("hidden")))})}function Be(e,t){c("medalEventName").textContent=$.event_name||"EVENT";const a=[$.kota,$.provinsi].filter(Boolean).join(", "),i=$.event_date?$.end_date&&$.end_date!==$.event_date?`${$.event_date} s/d ${$.end_date}`:$.event_date:$.start_date||"";c("medalEventMeta").textContent=[a,i].filter(Boolean).join(" • ")||"Klasemen Medali Resmi";const d=c("medalNavToResult");d&&d.classList.toggle("hidden",!M.includes("result"));const r=c("medalStickySponsorBar"),b=c("medalStickySponsorContent");t.length>0?(b.innerHTML=fe(t),r.classList.remove("hidden")):(b.innerHTML="",r.classList.add("hidden")),Ie(J,e),F(be),le()}function Pe(e,t){if(!t||t.length===0)return"";const a=String(e.gender||"").toUpperCase(),i=String(e.ku||"").toUpperCase();let d=t.filter(x=>{let w=!1,S=!1;return!x.target_gender||x.target_gender==="ALL"?w=!0:w=a.includes(String(x.target_gender).toUpperCase()),!x.target_umur||x.target_umur==="ALL"?S=!0:x.target_umur==="KIDS"?S=["PEMULA","TAHUN","THN","SD","TK","GRUP","GROUP","KIDS","UMUR","YOUTH"].some(C=>i.includes(C)):x.target_umur==="ADULT"&&(S=["OPEN","SENIOR","DEWASA","MAHASISWA","MASTER","BEBAS"].some(C=>i.includes(C))),w&&S});d.length===0&&(d=t.filter(x=>(!x.target_gender||x.target_gender==="ALL")&&(!x.target_umur||x.target_umur==="ALL"))),d.length===0&&(d=t);const r=d.filter(x=>x._tier!=="bronze"),b=r.length>0?r:d,o=[];b.forEach(x=>{const w=x._tier==="main"?3:x._tier==="platinum"?2:1;for(let S=0;S<w;S++)o.push(x)});const u=parseInt(e.eventNumber,10)||1,g=Math.abs(u-1)%o.length,n=o[g],l=n.logo_url||"/images/logo.png",p=n.tagline||n.description||"",f=se(n.link_url),y=f?`${n.sponsor_name} - Kunjungi Website`:n.sponsor_name,k=`
        <div class="flex-1 min-w-0 text-left">
            <p class="text-xs md:text-sm font-extrabold text-slate-800 group-hover:text-blue-800 leading-snug break-words transition-colors">
                ${s(n.sponsor_name)}
            </p>
            ${p?`<p class="text-[11px] font-medium text-slate-600 leading-relaxed break-words mt-1">${s(p)}</p>`:""}
            ${f?'<span class="inline-flex items-center gap-0.5 text-[9px] font-bold text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded-full mt-1.5">Kunjungi ↗</span>':""}
        </div>
        <div class="relative bg-white p-1.5 rounded-lg border border-blue-200/80 shadow-sm flex items-center justify-center shrink-0 mt-0.5"
             style="aspect-ratio: 16/9; width: 74px;">
            <img src="${s(l)}"
                 alt="${s(n.sponsor_name)}"
                 class="w-full h-full object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[8px] font-bold text-slate-500 text-center leading-tight uppercase">${s(n.sponsor_name)}</span>
        </div>`;return f?`<a href="${s(n.link_url)}" target="_blank" rel="noopener noreferrer" title="${s(y)}"
                   class="w-full cursor-pointer flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 hover:from-blue-50/70 hover:to-blue-50/40 transition-colors border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">${k}</a>`:`<div title="${s(y)}"
                 class="w-full flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">${k}</div>`}function Re(e){const t=c("resultSelectEvent");if(!t)return;t.innerHTML='<option value="ALL">-- Semua Nomor Lomba --</option>'+e.map(i=>`<option value="${s(i.eventNumber)}">Event #${s(i.eventNumber)}: ${s(i.nomor)} - ${s(i.gender)} - ${s(i.ku)}</option>`).join(""),H==="ALL"||e.some(i=>String(i.eventNumber)===String(H))||(H="ALL"),t.value=H}function ke(e,t){const a=c("resultContainer"),i=e.filter(r=>r.heats.length>0),d=H==="ALL"?i:i.filter(r=>String(r.eventNumber)===String(H));if(d.length===0){a.innerHTML=`
            <div class="text-center py-10 bg-white rounded-2xl border border-slate-200">
                <div class="text-3xl mb-2">🏊‍♂️</div>
                <h3 class="text-sm font-bold text-slate-600">Belum ada data Seri/Heat untuk nomor lomba ini.</h3>
            </div>`;return}a.innerHTML=d.map(r=>{const b=Pe(r,t),o=r.heats.map(u=>{const g=u.lanes.filter(l=>l.swimmer);let n=`
                        <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                            <div class="w-8 text-center">LN</div>
                            <div class="flex-1 pl-2">ATLET &amp; KLUB</div>
                            <div class="w-20 text-right pr-1">WAKTU</div>
                        </div>`;return g.length===0?n+='<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>':n+=g.map(({lane:l,swimmer:p})=>{const f=ne.get(`${r.eventNumber}|${l}|${p.nama}`),y=f?f.timeStr:"NT",k=y!=="NT"&&y!=="DQ"?"text-emerald-600":y==="DQ"?"text-red-500":"text-slate-400";return`
                                    <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                                        <div class="w-8 flex justify-center shrink-0">
                                            <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${l}</div>
                                        </div>
                                        <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                                            <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${s(p.nama)}</p>
                                            <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${s(p.klub||"Individu")}</p>
                                        </div>
                                        <div class="w-20 shrink-0 text-right pr-1">
                                            <span class="font-mono text-xs font-black tracking-wider ${k}">${s(y)}</span>
                                        </div>
                                    </div>`}).join(""),`
                        <div class="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                            <div class="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 z-10"></div>
                            ${b}
                            <div class="pl-2 mb-2.5 flex items-center justify-between">
                                <span class="text-[11px] font-black text-slate-800 uppercase tracking-wider">SERI / HEAT ${u.heatNumber}</span>
                                <span class="text-[10px] font-bold text-slate-400 uppercase">Dari ${u.totalHeats} Seri</span>
                            </div>
                            <div class="bg-slate-50/50 rounded-lg p-2 border border-slate-100">
                                ${n}
                            </div>
                        </div>`}).join("");return`
                <section class="space-y-3">
                    <div class="bg-slate-900 text-white px-4 py-3.5 rounded-xl shadow-md flex items-center justify-between gap-3">
                        <div class="min-w-0">
                            <span class="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">EVENT #${s(r.eventNumber)}</span>
                            <h3 class="text-sm md:text-base font-black uppercase leading-snug">${s(r.nomor)} - ${s(r.gender)}</h3>
                            <p class="text-[11px] font-bold text-slate-300 uppercase mt-0.5">${s(r.ku)}</p>
                        </div>
                        <span class="text-[10px] font-black bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-700 shrink-0">
                            ${r.heats.length} Seri
                        </span>
                    </div>
                    <div class="space-y-3">${o}</div>
                </section>`}).join("")}function Ue(e,t){c("resultHeaderEventName").textContent=$.event_name||"EVENT";const a=c("resultNavToMedal");a&&a.classList.toggle("hidden",!M.includes("medal"));const i=c("resultStickySponsorBar"),d=c("resultStickySponsorContent");t.length>0?(d.innerHTML=fe(t),i.classList.remove("hidden")):(d.innerHTML="",i.classList.add("hidden"));const r=e.filter(b=>b.heats.length>0);Re(r),ke(e,t)}function Ke(){const e=c("previewTabsBar"),t=xe.filter(a=>M.includes(a.key));e.innerHTML=t.map(a=>`<button type="button" data-prev-tab="${a.key}" class="prev-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-600 cursor-pointer">
                ${a.label}
            </button>`).join(""),e.querySelectorAll(".prev-view-tab").forEach(a=>{a.onclick=()=>Q(a.getAttribute("data-prev-tab"))})}function Q(e){M.includes(e)||(e=M[0]||"book"),B=e,document.querySelectorAll(".prev-view-tab").forEach(t=>{const a=t.getAttribute("data-prev-tab")===B;t.className=a?"prev-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-black bg-white text-slate-900 shadow-xs cursor-pointer":"prev-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"}),c("previewPanelBook").classList.toggle("hidden",B!=="book"),c("previewPanelHandbook").classList.toggle("hidden",B!=="handbook"),c("previewPanelMedal").classList.toggle("hidden",B!=="medal"),c("previewPanelResult").classList.toggle("hidden",B!=="result")}function ue(e,t){c("previewLoadingState").classList.add("hidden"),c("previewMainContent").classList.add("hidden"),c("previewErrorTitle").textContent=e,c("previewErrorDesc").textContent=t,c("previewErrorState").classList.remove("hidden")}function De(){c("simHandbookClubSelect").onchange=t=>{E=t.target.value,he(G,P,A)},c("medalTabKontingen").onclick=()=>F("kontingen"),c("medalTabIndividu").onclick=()=>F("individu"),c("medalTabRincian").onclick=()=>F("rincian"),c("medalSearchInput").oninput=()=>le();const e=()=>{R==="participants"?(R="random",U.clear(),V.forEach(t=>U.set(t.key,Math.random())),q.forEach(t=>U.set(t.key,Math.random()))):R="participants",le()};c("medalBtnSortToolbar").onclick=e,c("medalBtnToggleIdleSort").onclick=e,c("medalNavToResult").onclick=()=>Q("result"),c("resultSelectEvent").onchange=t=>{H=t.target.value||"ALL",ke(P,A)},c("resultNavToMedal").onclick=()=>Q("medal")}async function ze(){const e=new URLSearchParams(window.location.search),t=(e.get("s")||e.get("token")||"").trim();if(!t||t.length<6){ue("Link Preview Tidak Valid","Parameter tautan preview tidak ditemukan atau tidak lengkap. Pastikan Anda membuka tautan lengkap yang dikirimkan oleh tim F1Swimming.");return}const{data:a,error:i}=await we.rpc("get_sponsor_simulation",{p_token:t});if(i||!a||!a.payload){ue("Link Preview Tidak Tersedia","Tautan preview ini mungkin sudah kedaluwarsa, dinonaktifkan, atau dihapus. Silakan hubungi tim F1Swimming untuk mendapatkan tautan terbaru.");return}const d=a.payload;$=d.event||{},G=Array.isArray(d.registrations)?d.registrations:[],me=Array.isArray(d.heats_order)?d.heats_order:[],j=Number(d.lanes_max)||8,E=String(d.handbook_default_club||"").trim().toUpperCase(),K.clear(),d.club_logos&&typeof d.club_logos=="object"&&Object.entries(d.club_logos).forEach(([p,f])=>{p&&f&&K.set(String(p).toLowerCase(),String(f))}),A=(Array.isArray(d.sponsors)?d.sponsors:[]).map(p=>({...p,_tier:$e(p._tier||"silver")})).sort((p,f)=>(ae[p._tier]??4)-(ae[f._tier]??4)),ne.clear(),J=[];const r=d.shadow||{};a.include_shadow&&r.enabled&&(r.results&&typeof r.results=="object"&&Object.entries(r.results).forEach(([p,f])=>{ne.set(p,f)}),Array.isArray(r.medals)&&(J=r.medals));const b=Array.isArray(a.enabled_tabs)?a.enabled_tabs.filter(p=>xe.some(f=>f.key===p)):[];M=b.length>0?b:["book","handbook","medal","result"];const o=M.includes(a.default_tab)?a.default_tab:M[0],u=a.title||$.event_name||"Event Preview";if(document.title=`${u} | F1Swimming Preview`,c("previewTitle").textContent=u,a.client_name){const p=c("previewClientBadge");p.textContent=`Prepared for ${a.client_name}`,p.classList.remove("hidden")}const n=[($.config||{}).nama_kolam||"",[$.kota,$.provinsi].filter(Boolean).join(", ")].filter(Boolean).join(" - ")||"Lokasi belum dikonfirmasi",l=ge($.start_date||$.event_date||"");c("previewEventSub").textContent=[$.kota,$.start_date||$.event_date].filter(Boolean).join(" • "),P=Me(),De(),Ke(),Ee(P,A,l,n),he(G,P,A),Be(G,A),Ue(P,A),c("previewLoadingState").classList.add("hidden"),c("previewMainContent").classList.remove("hidden"),Q(o)}ze();
