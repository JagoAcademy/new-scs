import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as y}from"./supabase-d7f51e06.js";let b=null,L=[],k="ALL",x=[],B={},h=null,A=30,S=A;function i(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function N(n){if(!n||!n.nama)return!1;if(!h)return!0;if(h.hasIds&&n.id_pendaftaran)return h.ids.has(String(n.id_pendaftaran));if(n.f1_id&&h.f1Ids.has(String(n.f1_id).trim().toLowerCase()))return!0;const t=String(n.nama).trim().toLowerCase();return h.names.has(t)}async function U(n){let t=[];try{const{data:e,error:a}=await y.from("event_registrations").select("id, f1_id, nama_peserta, klub_asal, status_pembayaran").eq("event_id",n);!a&&Array.isArray(e)&&e.length>0&&(t=e.filter(c=>String(c.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(t.length===0)try{const{data:e,error:a}=await y.rpc("get_public_event_contingents",{p_event_id:String(n)});!a&&Array.isArray(e)&&e.length>0&&(t=e.filter(c=>String(c.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(t.length===0)return null;const r=new Set,s=new Set,l=new Set,m=new Map,o=new Map,u=new Map;return t.forEach(e=>{if(e.id){const a=String(e.id);r.add(a),m.set(a,e.klub_asal||"")}if(e.f1_id){const a=String(e.f1_id).trim().toLowerCase();s.add(a),o.set(a,e.klub_asal||"")}if(e.nama_peserta){const a=String(e.nama_peserta).trim().toLowerCase();l.add(a),u.set(a,e.klub_asal||"")}}),{hasIds:r.size>0,ids:r,f1Ids:s,names:l,clubById:m,clubByF1:o,clubByName:u}}async function K(n){if(!n||n.length===0||!b)return;const t=`f1_visited_event_${b}`,r=!localStorage.getItem(t);r&&localStorage.setItem(t,"true");try{const s=n.map(l=>y.rpc("increment_impression",{p_sponsor_id:l,p_event_id:parseInt(b),p_is_new_device:r}));await Promise.all(s)}catch{}}window.trackSponsorClick=function(n,t){if(!(!b||!n))try{y.rpc("increment_click",{p_sponsor_id:n,p_event_id:parseInt(b)}).then(({error:r})=>{}),t&&t!=="#"&&window.open(t,"_blank","noopener,noreferrer")}catch{}};function $(){const n=document.getElementById("mainHeader"),t=document.getElementById("stickySponsorBar");n&&t&&(t.style.top=`${n.offsetHeight}px`)}async function j(){const n=new URLSearchParams(window.location.search),t=n.get("id")||n.get("event_id");if(t)return t;const r=window.location.hostname.toLowerCase();if(r.endsWith(".f1swimming.com")){const s=r.replace(".f1swimming.com","");if(s&&s!=="www"){const{data:l}=await y.from("events").select("id").eq("subdomain",s).maybeSingle();if(l!=null&&l.id)return l.id}}return null}function D(n){const t=document.getElementById("navLinkMedal"),r=document.getElementById("navLinkLeaderboard"),s=document.getElementById("navLinkEventHome"),l=document.getElementById("btnShareResult");if(t&&(t.href=`/event-medal.html?id=${encodeURIComponent(n)}`),r&&(r.href=`/event-leaderboard.html?id=${encodeURIComponent(n)}`),s){const m=window.location.hostname.toLowerCase(),o=m.endsWith(".f1swimming.com")&&m!=="www.f1swimming.com";s.href=o?"/":`/event-detail.html?id=${encodeURIComponent(n)}`}l&&l.addEventListener("click",async()=>{var u;const m=window.location.href,o=`Live Result - ${((u=document.getElementById("headerEventName"))==null?void 0:u.innerText)||"F1Swimming"}`;if(navigator.share)try{await navigator.share({title:o,text:"Pantau hasil lomba renang secara real-time di sini:",url:m});return}catch{}await navigator.clipboard.writeText(m),alert("✅ Link Live Result berhasil disalin!")})}document.addEventListener("DOMContentLoaded",async()=>{if(b=await j(),!b)return alert("Halaman tidak valid. ID Event tidak ditemukan!");D(b),$(),window.addEventListener("resize",$),await Promise.all([P(),q(),H(!0)]),$(),F()});async function P(){var n;try{const{data:t}=await y.from("events").select("event_name, config").eq("id",b).single();t&&(document.getElementById("headerEventName").innerText=t.event_name,document.title=`Live Result: ${t.event_name} | F1Swimming`,B=((n=t==null?void 0:t.config)==null?void 0:n.sponsor_tiers)||{},$())}catch{}}async function q(){const n=`f1_event_sponsors_${b}`;try{const t=sessionStorage.getItem(n);if(t){const r=JSON.parse(t);Array.isArray(r)&&r.length>0&&(x=r,C(),L.length>0&&E(k||"ALL"))}}catch{}try{const{data:t,error:r}=await y.from("event_sponsors").select("*").eq("event_id",b).single();if(r||!t||!t.sponsor_ids||t.sponsor_ids.length===0)return;const{data:s,error:l}=await y.from("master_sponsors").select("*").in("id",t.sponsor_ids);if(l||!s||s.length===0)return;const m={main:1,platinum:2,gold:3,silver:4,bronze:5},o={...B,...(t==null?void 0:t.sponsor_tiers)||{}};B=o;const u=new Map(t.sponsor_ids.map((e,a)=>[String(e),a]));s.forEach(e=>{e._tier=String(o[String(e.id)]||"silver").toLowerCase()}),s.sort((e,a)=>{const c=m[e._tier]??4,p=m[a._tier]??4;return c!==p?c-p:(u.get(String(e.id))??999)-(u.get(String(a.id))??999)}),x=s;try{sessionStorage.setItem(n,JSON.stringify(s))}catch{}K(s.map(e=>e.id)),C(),L.length>0&&E(k||"ALL")}catch{}}function C(){const n=document.getElementById("stickySponsorBar"),t=document.getElementById("stickySponsorContent");if(!n||!t||x.length===0)return;const r=x.filter(e=>e._tier==="main"),s=x.filter(e=>e._tier!=="main"),l=e=>{const a=e.logo_url||"/images/logo.png",c=e.link_url||"#",p=c&&c!=="#",_=p?`${e.sponsor_name} (Main Sponsor) - Kunjungi Website`:`${e.sponsor_name} (Main Sponsor)`;return`
            <a href="${i(c)}"
               ${p?'target="_blank" rel="noopener noreferrer"':""}
               onclick="event.preventDefault(); trackSponsorClick(${e.id}, '${i(c)}')"
               title="${i(_)}"
               class="sponsor-item bg-white px-2.5 py-1 rounded-lg border-2 border-amber-400 shadow-2xs flex items-center justify-center shrink-0">
                <img src="${i(a)}"
                     alt="${i(e.sponsor_name)}"
                     class="h-7 sm:h-8 w-auto max-w-[84px] sm:max-w-[104px] object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[10px] font-black text-amber-900 uppercase\\'>${i(e.sponsor_name)}</span>';">
            </a>
        `},m=e=>{const a=e.logo_url||"/images/logo.png",c=e.link_url||"#",p=c&&c!=="#",_=p?`${e.sponsor_name} - Kunjungi Website`:e.sponsor_name,f=e._tier==="platinum"?"border-cyan-400":e._tier==="gold"?"border-yellow-300":"border-slate-200/90",w=e._tier==="platinum"?"h-7 w-auto max-w-[92px]":e._tier==="gold"?"h-6 w-auto max-w-[82px]":"h-6 w-auto max-w-[74px]";return`
            <a href="${i(c)}"
               ${p?'target="_blank" rel="noopener noreferrer"':""}
               onclick="event.preventDefault(); trackSponsorClick(${e.id}, '${i(c)}')"
               title="${i(_)}"
               class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${f} flex items-center gap-1.5 justify-center shrink-0">
                ${e._tier==="platinum"?'<span class="text-[7px] font-black bg-cyan-100 text-cyan-800 px-1 py-0.5 rounded uppercase">PLATINUM</span>':""}
                <img src="${i(a)}"
                     alt="${i(e.sponsor_name)}"
                     class="${w} object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[10px] font-black text-slate-600 uppercase\\'>${i(e.sponsor_name)}</span>';">
            </a>
        `};let o="";r.length>0&&(o=`
            <div class="bg-gradient-to-r from-amber-50 via-yellow-50/90 to-amber-50/70 py-1.5 flex items-center gap-1.5 sm:gap-2 z-10 ${s.length===0?"w-full justify-center px-4":"shrink-0 px-2.5 sm:px-3.5 border-r border-amber-300/90 shadow-[4px_0_12px_-4px_rgba(0,0,0,0.08)]"}">
                <span class="text-[8px] font-black bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">👑 MAIN</span>
                <div class="flex items-center gap-1.5 sm:gap-2">
                    ${r.map(l).join("")}
                </div>
            </div>
        `);let u="";if(s.length>0){const e=Math.max(1,Math.ceil(8/s.length)),a=[];for(let _=0;_<e;_++)a.push(...s);const c=a.map(m).join("");u=`
            <div class="sponsor-marquee-viewport flex-1 min-w-0 overflow-hidden py-1.5 flex items-center">
                <div class="sponsor-marquee-track" style="animation-duration: ${Math.max(14,a.length*3.2)}s;">
                    <div class="sponsor-marquee-group">${c}</div>
                    <div class="sponsor-marquee-group" aria-hidden="true">${c}</div>
                </div>
            </div>
        `}t.innerHTML=o+u,n.classList.remove("hidden"),$()}function z(n){if(!x||x.length===0)return"";const t=String(n.gender||"").toUpperCase(),r=String(n.kelompok_umur||"").toUpperCase();let s=x.filter(d=>{let g=!1,v=!1;return!d.target_gender||d.target_gender==="ALL"?g=!0:g=t.includes(d.target_gender.toUpperCase()),!d.target_umur||d.target_umur==="ALL"?v=!0:d.target_umur==="KIDS"?v=["PEMULA","TAHUN","THN","SD","TK","GRUP","GROUP","KIDS","UMUR","YOUTH"].some(I=>r.includes(I)):d.target_umur==="ADULT"&&(v=["OPEN","SENIOR","DEWASA","MAHASISWA","MASTER","BEBAS"].some(I=>r.includes(I))),g&&v});s.length===0&&(s=x.filter(d=>(!d.target_gender||d.target_gender==="ALL")&&(!d.target_umur||d.target_umur==="ALL"))),s.length===0&&(s=x);const l=s.filter(d=>d._tier!=="bronze"),m=l.length>0?l:s,o=[];m.forEach(d=>{const g=d._tier==="main"?3:d._tier==="platinum"?2:1;for(let v=0;v<g;v++)o.push(d)});const u=parseInt(n.event_number)||1,e=Math.abs(u-1)%o.length,a=o[e],c=a.logo_url||"/images/logo.png",p=a.link_url||"#",_=a.tagline||a.description||"",f=p&&p!=="#",w=f?`${a.sponsor_name} - Kunjungi Website`:a.sponsor_name;return`
        <a href="${i(p)}"
           ${f?'target="_blank" rel="noopener noreferrer"':""}
           onclick="event.preventDefault(); trackSponsorClick(${a.id}, '${i(p)}')"
           title="${i(w)}"
           aria-label="${i(w)}"
           class="w-full outline-none focus:outline-none cursor-pointer flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 hover:from-blue-50/70 hover:to-blue-50/40 transition-colors border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">
            <div class="flex-1 min-w-0 text-left">
                <p class="text-xs md:text-sm font-extrabold text-slate-800 group-hover:text-blue-800 leading-snug break-words transition-colors">
                    ${i(a.sponsor_name)}
                </p>
                ${_?`<p class="text-[11px] font-medium text-slate-600 leading-relaxed break-words mt-1">${i(_)}</p>`:""}
                ${f?'<span class="inline-flex items-center gap-0.5 text-[9px] font-bold text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded-full mt-1.5">Kunjungi ↗</span>':""}
            </div>
            <div class="sponsor-cta-box relative bg-white p-1.5 rounded-lg border border-blue-200/80 shadow-sm flex items-center justify-center shrink-0 mt-0.5"
                 style="aspect-ratio: 16/9; width: 74px;">
                <img src="${i(c)}"
                     alt="${i(a.sponsor_name)}"
                     class="w-full h-full object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[8px] font-bold text-slate-500 text-center leading-tight uppercase\\'>${i(a.sponsor_name)}</span>';">
            </div>
        </a>
    `}async function H(n=!1){const t=document.getElementById("iconRefresh");t&&t.classList.add("spin-anim");try{const r=U(b),{data:s,error:l}=await y.from("event_heats").select("id, event_id, event_number, heat_number, total_heats, nomor_lomba, gender, kelompok_umur, lanes_data").eq("event_id",b).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0});if(l)throw l;L=s||[],n&&W(),E(k||"ALL"),r.then(m=>{m&&(h=m,E(k||"ALL"))})}catch{}finally{t&&setTimeout(()=>t.classList.remove("spin-anim"),400)}}function W(){const n=document.getElementById("selectEvent");if(!n)return;n.innerHTML='<option value="ALL">-- Semua Nomor Lomba --</option>',[...new Map(L.map(r=>[r.event_number,r])).values()].forEach(r=>{const s=`Event #${r.event_number}: ${r.nomor_lomba} - ${r.gender} - ${r.kelompok_umur}`;n.innerHTML+=`<option value="${r.event_number}">${i(s)}</option>`}),n.value=k||"ALL",n.onchange=r=>{k=r.target.value||"ALL",E(k)}}function E(n){const t=document.getElementById("resultContainer");if(!t)return;let r=[];if(!n||n==="ALL"?r=L:r=L.filter(o=>String(o.event_number)===String(n)),r.length===0){t.innerHTML=`
            <div class="text-center py-10 bg-white rounded-2xl border border-slate-200">
                <div class="text-3xl mb-2">🏊‍♂️</div>
                <h3 class="text-sm font-bold text-slate-600">Belum ada data Seri/Heat untuk nomor lomba ini.</h3>
            </div>`;return}const s=new Map;r.forEach(o=>{const u=`${o.event_number}__${o.nomor_lomba}__${o.gender}__${o.kelompok_umur}`;s.has(u)||s.set(u,{event_number:o.event_number,nomor_lomba:o.nomor_lomba,gender:o.gender,kelompok_umur:o.kelompok_umur,heats:[]}),s.get(u).heats.push(o)});const l=Array.from(s.values());let m="";l.forEach(o=>{let u="";o.heats.forEach(e=>{let a=`
                <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                    <div class="w-8 text-center">LN</div>
                    <div class="flex-1 pl-2">ATLET & KLUB</div>
                    <div class="w-20 text-right pr-1">WAKTU</div>
                </div>
            `;const p=(Array.isArray(e.lanes_data)?e.lanes_data:[]).filter(N);p.forEach(f=>{let w=f.waktu_tempuh||"NT",d="text-slate-400";w!=="NT"&&w!=="DQ"?d="text-emerald-600":w==="DQ"&&(d="text-red-500");let g=f.klub||"Individu";if(h)if(f.id_pendaftaran&&h.clubById.has(String(f.id_pendaftaran)))g=h.clubById.get(String(f.id_pendaftaran))||g;else if(f.f1_id&&h.clubByF1.has(String(f.f1_id).trim().toLowerCase()))g=h.clubByF1.get(String(f.f1_id).trim().toLowerCase())||g;else{const v=String(f.nama).trim().toLowerCase();h.clubByName.has(v)&&(g=h.clubByName.get(v)||g)}a+=`
                <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                    <div class="w-8 flex justify-center shrink-0">
                        <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${f.lane}</div>
                    </div>
                    <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                        <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${i(f.nama)}</p>
                        <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${i(g)}</p>
                    </div>
                    <div class="w-20 shrink-0 text-right pr-1">
                        <span class="font-mono text-xs font-black tracking-wider ${d}">
                            ${i(w)}
                        </span>
                    </div>
                </div>`}),p.length===0&&(a+='<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>');const _=z(e);u+=`
            <div class="heat-card-perf bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                <div class="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 z-10"></div>
                ${_}
                <div class="pl-2 mb-2.5 flex items-center justify-between">
                    <span class="text-[11px] font-black text-slate-800 uppercase tracking-wider">SERI / HEAT ${e.heat_number}</span>
                    <span class="text-[10px] font-bold text-slate-400 uppercase">Dari ${e.total_heats} Seri</span>
                </div>
                <div class="bg-slate-50/50 rounded-lg p-2 border border-slate-100">
                    ${a}
                </div>
            </div>`}),m+=`
        <section class="space-y-3">
            <div class="bg-slate-900 text-white px-4 py-3.5 rounded-xl shadow-md flex items-center justify-between gap-3">
                <div>
                    <span class="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">EVENT #${o.event_number}</span>
                    <h2 class="text-sm md:text-base font-black uppercase leading-snug">${i(o.nomor_lomba)} - ${i(o.gender)}</h2>
                    <p class="text-[11px] font-bold text-slate-300 uppercase mt-0.5">${i(o.kelompok_umur)}</p>
                </div>
                <span class="text-[10px] font-black bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-700 shrink-0">
                    ${o.heats.length} Seri
                </span>
            </div>

            <div class="space-y-3">
                ${u}
            </div>
        </section>
        `}),t.innerHTML=m}function F(){const n=document.getElementById("countdownText"),t=document.getElementById("refreshProgressBar");setInterval(()=>{S--,n&&(n.innerText=`${S}s`);const r=S/A*100;t&&(t.style.width=`${r}%`),S<=0&&M()},1e3)}var T;(T=document.getElementById("btnRefresh"))==null||T.addEventListener("click",()=>{M()});function M(){H(!1),S=A;const n=document.getElementById("countdownText"),t=document.getElementById("refreshProgressBar");n&&(n.innerText=`${S}s`),t&&(t.style.width="100%")}
