import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as I}from"./supabase-d7f51e06.js";let E=[],w=null,X=[],Le=[],Y=[],ke=[],M=new Set,A={},R=new Map,D="book",U=8,Ce="ALL",F=new Map,G=[],B="",Ae="kontingen",V="participants",q=new Map,J=[],Q=[],j="ALL",ne=[],ae=[];const be={main:1,platinum:2,gold:3,silver:4,bronze:5},ve={main:"👑 Main",platinum:"💎 Platinum",gold:"🥇 Gold",silver:"🥈 Silver",bronze:"🥉 Bronze"},c=t=>document.getElementById(t),l=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function re(t){const e=String(t||"").trim();return/^https?:\/\//i.test(e)}function Z(t){const e=String(t||"").trim().toLowerCase();return be[e]?e:"silver"}function He(t){return String(t||"").trim().toUpperCase().replace(/\s+/g," ")}function Te(t,e="Jadwal belum dikonfirmasi"){if(!t)return e;const a=new Date(t);return isNaN(a.getTime())?String(t):a.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}function O(t){const e=String(t.f1_id||"").trim().toUpperCase();if(e&&e!=="ESTAFET-VVIP")return`F1:${e}`;const a=String(t.nama_peserta||"").trim().toUpperCase(),s=String(t.klub_asal||"INDIVIDU").trim().toUpperCase(),i=String(t.kelompok_umur||"").trim().toUpperCase(),p=String(t.gender||"").trim().toUpperCase();return`GUEST:${a}|${s}|${i}|${p}`}function je(t){if(Array.isArray(t))return Math.max(1,t.length);if(typeof t=="string"&&t.trim()){try{const e=JSON.parse(t);if(Array.isArray(e))return Math.max(1,e.length)}catch{}return 1}return 1}function Be(t){const e=String(t||"").replace(/[^a-zA-Z0-9\s]/g," ").trim().split(/\s+/).filter(Boolean);return e.length===0?"🏊":e.length===1?e[0].slice(0,2).toUpperCase():(e[0][0]+e[1][0]).toUpperCase()}function Ie(t){const e=["bg-blue-100 text-blue-800 border-blue-200","bg-emerald-100 text-emerald-800 border-emerald-200","bg-amber-100 text-amber-900 border-amber-200","bg-indigo-100 text-indigo-800 border-indigo-200","bg-cyan-100 text-cyan-800 border-cyan-200","bg-rose-100 text-rose-800 border-rose-200"];let a=0;const s=String(t||"");for(let i=0;i<s.length;i++)a=a*31+s.charCodeAt(i)>>>0;return e[a%e.length]}function ce(t,e=!1,a="w-6 h-6 text-[10px]"){const s=String(t||"").trim(),i=s.toLowerCase().replace(/\s+/g," "),p=e?"":R.get(s.toLowerCase())||R.get(i)||"",o=e?"👤":Be(s),r=e?"bg-purple-100 text-purple-700 border-purple-200":Ie(s),m=`<span class="w-full h-full flex items-center justify-center font-black leading-none ${r}">${l(o)}</span>`;return p?`<span class="inline-flex items-center justify-center ${a} rounded-full bg-white border border-slate-200 shadow-xs overflow-hidden shrink-0 select-none" title="${l(s)}">
            <img src="${l(p)}" alt="${l(s)}" class="w-full h-full object-contain p-0.5" loading="lazy" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
            <span style="display:none" class="w-full h-full items-center justify-center font-black leading-none ${r}">${l(o)}</span>
        </span>`:`<span class="inline-flex items-center justify-center ${a} rounded-full border shadow-xs overflow-hidden shrink-0 select-none" title="${l(s)}">${m}</span>`}function ge(t){const e=String(t||"").trim();if(!e||e==="-"||e.toLowerCase()==="null"||e.toLowerCase()==="undefined")return{key:"__INDIVIDU__",label:"Individu / Non-Klub",isIndividuGroup:!0};const a=e.toLowerCase(),s=a==="individu"||a==="perorangan"||a==="non-klub"||a==="non klub";return{key:s?"__INDIVIDU__":a,label:s?"Individu / Non-Klub":e,isIndividuGroup:s}}function pe(t){return t===1?"🥇":t===2?"🥈":t===3?"🥉":`#${t}`}function Me(t){if(!Array.isArray(t)||t.length===0)return"";const e=t.filter(r=>r._tier==="main"),a=t.filter(r=>r._tier!=="main"),s=r=>{const m=r.logo_url||"/images/logo.png",b=re(r.link_url),n=b?`${r.sponsor_name} (Main Sponsor) - Kunjungi Website`:`${r.sponsor_name} (Main Sponsor)`,d=`
            <img src="${l(m)}"
                 alt="${l(r.sponsor_name)}"
                 class="h-7 sm:h-8 w-auto max-w-[84px] sm:max-w-[104px] object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[10px] font-black text-amber-900 uppercase whitespace-nowrap">${l(r.sponsor_name)}</span>
        `;return b?`<a href="${l(r.link_url)}" target="_blank" rel="noopener noreferrer" title="${l(n)}"
                       class="sponsor-item bg-white px-2.5 py-1 rounded-lg border-2 border-amber-400 shadow-2xs flex items-center justify-center shrink-0">${d}</a>`:`<div title="${l(n)}" class="sponsor-item bg-white px-2.5 py-1 rounded-lg border-2 border-amber-400 shadow-2xs flex items-center justify-center shrink-0">${d}</div>`},i=r=>{const m=r.logo_url||"/images/logo.png",b=re(r.link_url),n=b?`${r.sponsor_name} - Kunjungi Website`:r.sponsor_name,d=r._tier==="platinum"?"border-cyan-400":r._tier==="gold"?"border-yellow-300":"border-slate-200/90",u=r._tier==="platinum"?"h-7 w-auto max-w-[92px]":r._tier==="gold"?"h-6 w-auto max-w-[82px]":"h-6 w-auto max-w-[74px]",$=`
            ${r._tier==="platinum"?'<span class="text-[7px] font-black bg-cyan-100 text-cyan-800 px-1 py-0.5 rounded uppercase">PLATINUM</span>':""}
            <img src="${l(m)}"
                 alt="${l(r.sponsor_name)}"
                 class="${u} object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[10px] font-black text-slate-600 uppercase whitespace-nowrap">${l(r.sponsor_name)}</span>
        `;return b?`<a href="${l(r.link_url)}" target="_blank" rel="noopener noreferrer" title="${l(n)}"
                       class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${d} flex items-center gap-1.5 justify-center shrink-0">${$}</a>`:`<div title="${l(n)}" class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${d} flex items-center gap-1.5 justify-center shrink-0">${$}</div>`};let p="";e.length>0&&(p=`
            <div class="bg-gradient-to-r from-amber-50 via-yellow-50/90 to-amber-50/70 py-1.5 flex items-center gap-1.5 sm:gap-2 z-10 ${a.length===0?"w-full justify-center px-4":"shrink-0 px-2.5 sm:px-3.5 border-r border-amber-300/90 shadow-[4px_0_12px_-4px_rgba(0,0,0,0.08)]"}">
                <span class="text-[8px] font-black bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">👑 MAIN</span>
                <div class="flex items-center gap-1.5 sm:gap-2">
                    ${e.map(s).join("")}
                </div>
            </div>
        `);let o="";if(a.length>0){const r=Math.max(1,Math.ceil(8/a.length)),m=[];for(let d=0;d<r;d++)m.push(...a);const b=m.map(i).join("");o=`
            <div class="sponsor-marquee-viewport flex-1 min-w-0 overflow-hidden py-1.5 flex items-center">
                <div class="sponsor-marquee-track" style="animation-duration: ${Math.max(14,m.length*3.2)}s;">
                    <div class="sponsor-marquee-group">${b}</div>
                    <div class="sponsor-marquee-group" aria-hidden="true">${b}</div>
                </div>
            </div>
        `}return p+o}function Re(t,e){if(t===0)return[];const a=Math.ceil(t/e),s=Array(a).fill(e);let i=a*e-t;const p=Math.min(a,2);let o=0;for(;i>0;)s[o%p]--,i--,o++;return s}function Ue(t){const e=[],a=Math.floor((t+1)/2);let s=!0,i=a,p=a+1;e.push(a);for(let o=1;o<t;o++)s&&p<=t?(e.push(p),p++):!s&&i-1>=1?(i--,e.push(i)):p<=t?(e.push(p),p++):(i--,e.push(i)),s=!s;return e}const Pe=["radityaraja@gmail.com","fajar@f1swimming.com","jagorenangakademi@gmail.com","indra@f1swimming.com","donybaktiar.me@gmail.com"];function Ke(t){document.body.innerHTML=`
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:5rem;margin-bottom:16px;">🛑</span>
            <h1 style="font-size:1.75rem;font-weight:900;text-transform:uppercase;margin-bottom:8px;">Akses Internal F1Swimming!</h1>
            <p style="color:#94a3b8;font-size:0.875rem;">Email (${l(t||"Guest")}) tidak memiliki izin akses Super Admin.</p>
        </div>`,setTimeout(()=>window.location.replace("/dashboard.html"),2500)}function ze(){document.body.innerHTML=`
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:5rem;margin-bottom:16px;">🗿</span>
            <h1 style="font-size:2rem;font-weight:900;text-transform:uppercase;">Boss Pintunya lewat Super Admin 🤣</h1>
        </div>`,setTimeout(()=>window.location.replace("/admin.html"),2e3)}async function De(){if(sessionStorage.getItem("aztec_key")!=="buka_sesame")return ze(),!1;const{data:{user:t},error:e}=await I.auth.getUser();return e||!t?(window.location.replace("/auth.html"),!1):Pe.includes(t.email)?!0:(Ke(t.email),!1)}async function Oe(){if(!await De())return;et();const[e,a,s]=await Promise.all([I.from("events").select("*").order("id",{ascending:!1}).limit(40),I.from("master_sponsors").select("*").order("created_at",{ascending:!1}),I.from("clubs").select("*")]);R.clear(),Array.isArray(s.data)&&s.data.forEach(o=>{const r=String(o.club_name||o.nama_klub||o.name||"").trim(),m=String(o.logo_url||o.logo||o.club_logo||o.image_url||o.avatar_url||"").trim();r&&m&&(R.set(r.toLowerCase(),m),R.set(r.toLowerCase().replace(/\s+/g," "),m))}),Y=Array.isArray(a.data)?a.data:[],ee(),E=Array.isArray(e.data)?e.data:[];const i=c("simEventSelect");if(E.length===0){const o=e.error?"Error: "+e.error.message:"Tidak ada event ditemukan";i.innerHTML=`<option value="">${l(o)}</option>`;return}i.innerHTML='<option value="">-- Pilih Event yang Sedang Berjalan / Terdaftar --</option>'+E.map(o=>{const r=o.start_date||o.event_date||"";return`<option value="${l(o.id)}">${l(o.event_name)} ${r?`(${l(r)})`:""}</option>`}).join("");const p=new URLSearchParams(window.location.search).get("id");p&&E.some(o=>String(o.id)===String(p))?(i.value=p,await xe(p)):E[0]&&(i.value=E[0].id,await xe(E[0].id))}async function xe(t){var o,r,m;if(w=E.find(b=>String(b.id)===String(t)),!w)return;F.clear(),G=[],B="",j="ALL",c("btnResetShadowMedals").classList.add("hidden");const[e,a,s]=await Promise.all([I.from("event_registrations").select("*").eq("event_id",t),I.from("event_heats").select("sesi, event_number, nomor_lomba, kelompok_umur, gender").eq("event_id",t).order("event_number",{ascending:!0}),I.from("event_sponsors").select("*").eq("event_id",t).maybeSingle()]);X=Array.isArray(e.data)?e.data:[],Le=Array.isArray(a.data)?a.data:[],M.clear(),A={};const i={...((o=w==null?void 0:w.config)==null?void 0:o.sponsor_tiers)||{},...((r=s==null?void 0:s.data)==null?void 0:r.sponsor_tiers)||{}};Object.keys(i).forEach(b=>{A[String(b)]=Z(i[b])}),(((m=s==null?void 0:s.data)==null?void 0:m.sponsor_ids)||[]).forEach(b=>{const n=String(b);M.add(n),A[n]||(A[n]="silver")}),M.size===0&&Y.length>0&&Y.slice(0,2).forEach((b,n)=>{const d=String(b.id);M.add(d),A[d]||(A[d]=n===0?"main":"platinum")}),ee(),H()}function Ge(){return[...ke,...Y].filter(e=>M.has(String(e.id))).map(e=>({...e,_tier:Z(A[String(e.id)]||e._tier||"silver")})).sort((e,a)=>(be[e._tier]??4)-(be[a._tier]??4))}function ee(){const t=c("simSponsorsChecklist"),e=[...ke,...Y];if(e.length===0){t.innerHTML='<p class="text-xs text-slate-400 col-span-full">Belum ada master sponsor. Klik "+ Brand Custom" untuk menambahkan.</p>';return}t.innerHTML=e.map(a=>{const s=String(a.id),i=M.has(s),p=Z(A[s]||a._tier||"silver"),o=Object.keys(ve).map(r=>`<option value="${r}" ${p===r?"selected":""}>${ve[r]}</option>`).join("");return`<div class="flex items-center justify-between gap-2 p-2 rounded-xl border transition ${i?"bg-blue-50/70 border-blue-400":"bg-white border-slate-200 hover:bg-slate-100"}">
                <label class="flex items-center gap-2 min-w-0 flex-1 cursor-pointer">
                    <input type="checkbox" data-sim-sp-id="${l(s)}" ${i?"checked":""} class="rounded text-blue-600 shrink-0">
                    <img src="${l(a.logo_url)}" class="w-9 h-6 object-contain bg-white rounded border border-slate-100 p-0.5 shrink-0" onerror="this.style.display='none'">
                    <div class="min-w-0">
                        <p class="text-[11px] font-black text-slate-900 truncate">${l(a.sponsor_name)}</p>
                        <p class="text-[9px] text-slate-500 truncate">${l(a.tagline||"Official Partner")}</p>
                    </div>
                </label>
                <select data-sim-tier-id="${l(s)}" class="px-1.5 py-1 rounded-lg border border-slate-300 bg-white text-[10px] font-black text-slate-800 shrink-0 cursor-pointer">
                    ${o}
                </select>
            </div>`}).join(""),t.querySelectorAll("[data-sim-sp-id]").forEach(a=>{a.onchange=()=>{const s=a.getAttribute("data-sim-sp-id");a.checked?(M.add(s),A[s]||(A[s]="silver")):M.delete(s),ee(),H()}}),t.querySelectorAll("[data-sim-tier-id]").forEach(a=>{a.onchange=()=>{const s=a.getAttribute("data-sim-tier-id");A[s]=Z(a.value),M.add(s),ee(),H()}})}function le(){return Ce==="LUNAS"?X.filter(t=>String(t.status_pembayaran||"").toLowerCase()==="lunas"):X}function Ne(){const t=le(),e=[];t.forEach(o=>{Array.isArray(o.nomor_lomba)&&o.nomor_lomba.forEach(r=>{const m=typeof r=="object"&&r!==null?r.gaya:r,b=typeof r=="object"&&r!==null&&r.seed_time||"NT";m&&e.push({id_pendaftaran:o.id,f1_id:o.f1_id,nama:o.nama_peserta,klub:o.klub_asal||"Individu",gender:o.gender,ku:o.kelompok_umur,nomor_lomba:m,seed_time:b,status_pembayaran:o.status_pembayaran})})});const a=[],s=new Set;Le.forEach(o=>{const r=`${o.nomor_lomba}|${o.kelompok_umur}|${o.gender}`;s.has(r)||(s.add(r),a.push({eventNumber:o.event_number,sesi:o.sesi||"Sesi Pagi",nomor:o.nomor_lomba,ku:o.kelompok_umur,gender:o.gender}))});let i=a.length>0?Math.max(...a.map(o=>Number(o.eventNumber||0)))+1:1;e.forEach(o=>{const r=`${o.nomor_lomba}|${o.ku}|${o.gender}`;s.has(r)||(s.add(r),a.push({eventNumber:i++,sesi:"Sesi Pagi",nomor:o.nomor_lomba,ku:o.ku,gender:o.gender}))});const p=Ue(U);return a.map(o=>{const r=String(o.nomor||"").toLowerCase().includes("estafet"),m=e.filter(u=>u.nomor_lomba!==o.nomor||u.ku!==o.ku?!1:!!(u.gender===o.gender||u.gender==="Regu/Tim"&&r));m.sort((u,f)=>u.seed_time==="NT"&&f.seed_time==="NT"?u.nama.localeCompare(f.nama):u.seed_time==="NT"?-1:f.seed_time==="NT"?1:f.seed_time.localeCompare(u.seed_time));const b=Re(m.length,U),n=[];let d=0;return b.forEach((u,f)=>{const $=m.slice(d,d+u);d+=u,$.sort((x,_)=>x.seed_time==="NT"&&_.seed_time==="NT"?x.nama.localeCompare(_.nama):x.seed_time==="NT"?1:_.seed_time==="NT"?-1:x.seed_time.localeCompare(_.seed_time));const y={};for(let x=0;x<u;x++)y[p[x]]=$[x];const k=[];for(let x=1;x<=U;x++)k.push({lane:x,swimmer:y[x]||null});n.push({heatNumber:f+1,totalHeats:b.length,lanes:k})}),{...o,swimmersCount:m.length,heats:n}})}function Ve(t){const e=[];return t.forEach(a=>{a.heats.forEach(s=>{e.push({event_number:a.eventNumber,sesi:a.sesi||"Sesi Pagi",nomor_lomba:a.nomor,kelompok_umur:a.ku,gender:a.gender,heat_number:s.heatNumber,total_heats:s.totalHeats,lanes_data:s.lanes.map(i=>i.swimmer?{lane:i.lane,nama:i.swimmer.nama,klub:i.swimmer.klub,seed_time:i.swimmer.seed_time,f1_id:i.swimmer.f1_id}:{lane:i.lane,nama:null})})})}),e}function H(){if(!w)return;const t=le(),e=new Set(X.filter(m=>String(m.status_pembayaran||"").toLowerCase()==="lunas").map(O)).size,a=new Set(X.map(O)).size,s=Ge(),i=Ne();ne=i,ae=s,c("simStatsSummary").innerHTML=`
        <div>
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Total Atlet Terdaftar</span>
            <strong class="text-sm text-amber-300">${a} Atlet</strong> <span class="text-[11px] text-slate-300">(${e} Lunas)</span>
        </div>
        <div class="text-right">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Sponsor Disuntikkan</span>
            <strong class="text-sm text-emerald-300">${s.length} Brand</strong>
        </div>
    `;const p=w.config||{},o=[p.nama_kolam?`${p.nama_kolam}`:"",[w.kota,w.provinsi].filter(Boolean).join(", ")].filter(Boolean).join(" - ")||"Lokasi belum dikonfirmasi",r=Te(w.start_date||w.event_date||w.tanggal);qe(i,s,r,o),fe(t,i,s),Qe(t,s),Ze(i,s)}function $e(t,e,a,s){const i=e.length>0?`<div class="flex items-center gap-2 border-r border-slate-300 pr-3">
            <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
            ${e.map(p=>`<img src="${l(p.logo_url)}" alt="${l(p.sponsor_name)}" class="h-8 w-auto max-w-[115px] object-contain" onerror="this.style.display='none'">`).join("")}
           </div>`:"";return`
        <div class="flex justify-between items-center gap-4 border-b-2 border-black pb-2.5 mb-4 px-1">
            <div class="text-left flex-1 min-w-0">
                <h3 class="text-sm sm:text-base font-black uppercase text-black tracking-tight truncate">${l(t)}</h3>
                <p class="text-[9px] font-bold text-slate-500 mt-0.5 uppercase">Buku Acara Resmi (Official Start List)</p>
            </div>
            <div class="flex items-center gap-3 shrink-0">
                ${i}
                <div class="text-right pr-1">
                    <p class="text-xs font-black text-slate-900 tracking-wide">Halaman ${a} dari ${s}</p>
                    <p class="text-[9px] font-mono font-bold text-slate-500">f1swimming.com • SCS</p>
                </div>
            </div>
        </div>
    `}function me(t,e){return`
        <div class="flex items-center justify-center">
            <img src="${l(t.logo_url)}"
                 alt="${l(t.sponsor_name)}"
                 class="${e} transition-transform hover:scale-105"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="bg-white border border-slate-200 px-2.5 py-1 rounded text-[10px] font-black text-slate-600 uppercase">${l(t.sponsor_name)}</span>
        </div>`}function qe(t,e,a,s){const i=w.event_name||"EVENT TANPA NAMA";c("bookCoverTitle").textContent=i,c("bookCoverDate").textContent=a,c("bookCoverLocation").textContent=s,c("bookCoverLanes").textContent=`Dokumen Resmi Turnamen • ${U} Lintasan`;const p=e.filter(v=>v._tier==="main"),o=e.filter(v=>["platinum","gold","silver"].includes(v._tier)),r=e.filter(v=>v._tier==="bronze"),m=c("bookCoverMainSponsor");p.length>0?(m.classList.remove("hidden"),m.innerHTML=`
            <div class="sponsor-main-banner">
                <span class="block text-[8px] font-black text-amber-800 uppercase tracking-widest mb-1.5">
                    👑 PRESENTED BY • MAIN SPONSOR
                </span>
                <div class="flex items-center justify-center gap-6 flex-wrap">
                    ${p.map(v=>me(v,"")).join("")}
                </div>
            </div>`):m.classList.add("hidden");const b=c("bookCoverSponsors"),n=c("bookCoverSpecialLabel");o.length>0?(n.classList.remove("hidden"),b.innerHTML=o.map(v=>{const g=v._tier==="platinum"?"sp-tier-platinum":v._tier==="gold"?"sp-tier-gold":"sp-tier-silver";return me(v,g)}).join("")):(n.classList.add("hidden"),b.innerHTML=p.length===0&&r.length===0?'<span class="text-xs italic text-slate-300 font-bold">Tanpa Dukungan Sponsor</span>':"");const d=c("bookCoverBronzeFooter");r.length>0?(d.classList.remove("hidden"),d.classList.add("flex"),d.innerHTML=`
            <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Supporting Partners</p>
            <div class="sponsor-bronze-footer-logos flex items-center justify-center gap-4 flex-wrap">
                ${r.map(v=>me(v,"")).join("")}
            </div>`):(d.classList.add("hidden"),d.classList.remove("flex"));const u=c("bookHeatsContainer"),f=c("bookCoverPageNum"),$=t.filter(v=>v.heats.length>0);if($.length===0){f&&(f.textContent="Halaman 1 dari 2"),u.innerHTML=`
            <div class="a4-sheet">
                ${$e(i,p,2,2)}
                <p class="text-center text-xs text-slate-400 py-8 font-bold">Belum ada data peserta pada event ini.</p>
            </div>`;return}const y=248,k=[[]];let x=k[0],_=18;const N=(v,g)=>{x.length>0&&_+g>y&&(x=[],k.push(x),_=18),x.push(v),_+=g},T={};$.forEach(v=>{const g=v.sesi||"Sesi Pagi";T[g]||(T[g]=[]),T[g].push(v)});const P=e.filter(v=>v._tier==="main"||v._tier==="platinum"),K=P.length>0,oe=K?`<div class="bg-amber-50/80 border border-amber-200 px-3 py-1.5 mb-3 rounded-b-md flex items-center justify-between gap-2">
            <span class="text-[8px] font-black text-amber-900 uppercase tracking-widest">👑 Session Presented By:</span>
            <div class="flex items-center gap-3 flex-wrap">
                ${P.map(v=>`<img src="${l(v.logo_url)}" alt="${l(v.sponsor_name)}" class="${v._tier==="main"?"h-7":"h-4"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
            </div>
           </div>`:"";Object.keys(T).forEach(v=>{const g=`
            <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-xs sm:text-sm ${K?"mb-0 rounded-t-md":"mb-3 rounded-md"}">
                --- ${l(v)} ---
            </div>${oe}`,S=K?23:12,L=17+Math.max(U,3)*7.2;x.length>0&&_+S+L>y&&(x=[],k.push(x),_=18),x.push(g),_+=S,T[v].forEach(h=>{h.heats.forEach(C=>{const W=C.lanes.map(({lane:ye,swimmer:z})=>z?`<tr class="border-b border-slate-200 text-xs text-slate-800">
                            <td class="py-1.5 px-2 text-center font-bold">${ye}</td>
                            <td class="py-1.5 px-2 font-bold truncate max-w-0" title="${l(String(z.nama).toUpperCase())}">${l(String(z.nama).toUpperCase())}</td>
                            <td class="py-1.5 px-2 font-medium text-slate-600 truncate max-w-0 uppercase" title="${l(z.klub)}">${l(z.klub)}</td>
                            <td class="py-1.5 px-2 text-center font-mono text-slate-500">${l(z.seed_time||"NT")}</td>
                        </tr>`:`<tr class="border-b border-slate-200 text-xs text-slate-300">
                                <td class="py-1.5 px-2 text-center">${ye}</td>
                                <td class="py-1.5 px-2 italic truncate max-w-0">--- Kosong ---</td>
                                <td class="py-1.5 px-2 truncate max-w-0"></td>
                                <td class="py-1.5 px-2"></td>
                            </tr>`).join(""),ie=17+Math.max(U,3)*7.2,de=`
                    <div class="mb-4">
                        <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                            <h4 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${h.eventNumber}: ${l(h.nomor)} - ${l(h.gender)} - ${l(h.ku)}</h4>
                            <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${C.heatNumber} of ${C.totalHeats}</span>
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
                            <tbody>${W}</tbody>
                        </table>
                    </div>`;N(de,ie)})})}),r.length>0&&N(`<div class="mt-6 pt-3 border-t-2 border-slate-300 flex flex-col items-center gap-1.5">
                <span class="text-[8px] font-black text-slate-500 uppercase tracking-widest">Supporting Partners</span>
                <div class="flex items-center justify-center gap-4 flex-wrap">
                    ${r.map(v=>`<img src="${l(v.logo_url)}" alt="${l(v.sponsor_name)}" class="h-6 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                </div>
            </div>`,18);const te=1+k.length;f&&(f.textContent=`Halaman 1 dari ${te}`),u.innerHTML=k.map((v,g)=>{const S=g+2;return`
                <div class="a4-sheet">
                    ${$e(i,p,S,te)}
                    <div>${v.join("")}</div>
                </div>`}).join("")}function We(t,e=[]){const a=new Map;if(!Array.isArray(t)||t.length===0)return a;const s=[...t].sort((d,u)=>{const f=Number(d.event_number||0)-Number(u.event_number||0);return f!==0?f:Number(d.heat_number||0)-Number(u.heat_number||0)}),i=248,o=Array.isArray(e)&&e.some(d=>d._tier==="main"||d._tier==="platinum")?23:12;let r=2,m=18,b="",n=!1;return s.forEach(d=>{const u=d.sesi||"Sesi Pagi",f=Array.isArray(d.lanes_data)?d.lanes_data:[],y=17+Math.max(f.length,3)*7.2;u!==b&&(n&&m+o+y>i&&(r+=1,m=18,n=!1),m+=o,n=!0,b=u),n&&m+y>i?(r+=1,m=18+y):m+=y,n=!0;const k=Number(d.event_number);a.has(k)||a.set(k,r)}),a}function Fe(t,e,a,s,i,p){const o=String(a||"").trim().toUpperCase(),r=String(s||"").trim().toUpperCase(),m=String(i||"").trim().toUpperCase(),b=String(p||"").trim().toUpperCase();for(const d of t){if(String(d.nomor_lomba||"").trim().toUpperCase()!==r||String(d.kelompok_umur||"").trim().toUpperCase()!==m||String(d.gender||"").trim().toUpperCase()!==b&&b!=="REGU/TIM")continue;const $=(Array.isArray(d.lanes_data)?d.lanes_data:[]).find(y=>y&&y.nama&&String(y.nama).trim().toUpperCase()===o);if($){const y=Number(d.event_number);return{eventNumber:y,sesi:d.sesi||"Sesi Pagi",heatNumber:d.heat_number,totalHeats:d.total_heats,lane:$.lane,pageNumber:e.get(y)||"-"}}}const n=t.find(d=>String(d.nomor_lomba||"").trim().toUpperCase()===r&&String(d.kelompok_umur||"").trim().toUpperCase()===m&&String(d.gender||"").trim().toUpperCase()===b);if(n){const d=Number(n.event_number);return{eventNumber:d,sesi:n.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:n.total_heats||"-",lane:"-",pageNumber:e.get(d)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function fe(t,e,a){var v;const s=c("simHandbookClubBadge"),i=c("simHandbookClubSelect"),p=c("simHandbookStatusInfo"),o=c("simHandbookArea"),r=!!((v=c("simHandbookHideSponsor"))!=null&&v.checked),m=new Map;t.forEach(g=>{const S=(g.klub_asal||"INDIVIDU").trim(),L=S.toUpperCase(),h=He(S);if(!m.has(L)){const C=R.get(S.toLowerCase())||R.get(h.toLowerCase())||g.logo_klub||g.club_logo||"";m.set(L,{key:L,name:S,logoUrl:C,rows:[]})}m.get(L).rows.push(g)});const b=Array.from(m.values()).sort((g,S)=>g.name.localeCompare(S.name,"id"));if(s.textContent=`${b.length} Klub Terdaftar`,b.length===0){i.innerHTML='<option value="">Belum ada peserta terdaftar</option>',p.textContent="",o.innerHTML='<div class="a4-sheet text-center text-xs text-slate-400 font-bold py-10">Belum ada kontingen untuk ditampilkan pada Handbook Klub.</div>';return}(!B||!m.has(B))&&(B=[...b].sort((S,L)=>{const h=new Set(S.rows.map(O)).size;return new Set(L.rows.map(O)).size-h||S.name.localeCompare(L.name,"id")})[0].key),i.innerHTML=b.map(g=>{const S=new Set(g.rows.map(O)).size;return`<option value="${l(g.key)}" ${g.key===B?"selected":""}>${l(g.name)} (${S} Atlet)</option>`}).join("");const n=m.get(B),d=Ve(e),u=We(d,a),f=w.config||{},$=Te(w.start_date||w.event_date||"","Jadwal Event"),y=[f.nama_kolam,w.kota,w.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",k=new Map;let x=0;n.rows.forEach(g=>{const S=O(g);k.has(S)||k.set(S,{nama:g.nama_peserta||"ATLET",f1_id:g.f1_id||"-",ku:g.kelompok_umur||"-",gender:g.gender||"-",events:[]});const L=k.get(S);(Array.isArray(g.nomor_lomba)?g.nomor_lomba:[]).forEach(C=>{const W=typeof C=="object"&&C!==null?C.gaya:C,ie=typeof C=="object"&&C!==null&&C.seed_time||"NT";if(!W)return;x+=1;const de=Fe(d,u,g.nama_peserta,W,g.kelompok_umur,g.gender);L.events.push({nomor:W,seed_time:ie,...de})})});const _=Array.from(k.values()).sort((g,S)=>g.nama.localeCompare(S.nama,"id"));_.forEach(g=>{g.events.sort((S,L)=>Number(S.eventNumber||9999)-Number(L.eventNumber||9999))}),p.textContent=`Menampilkan Handbook ${n.name}: ${_.length} Atlet • ${x} Nomor Lomba.`;const N=n.logoUrl?`<img src="${l(n.logoUrl)}" alt="${l(n.name)}" onerror="this.style.display='none'" class="w-28 h-28 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:"",T=(()=>{if(r||!a||a.length===0)return"";const g=a.filter(h=>h._tier==="main"),S=a.filter(h=>["platinum","gold","silver"].includes(h._tier)),L=a.filter(h=>h._tier==="bronze");return`
            <div class="w-full max-w-lg mx-auto space-y-2.5 pt-2">
                ${g.length>0?`
                    <div class="p-2.5 rounded-2xl bg-amber-50 border border-amber-300">
                        <span class="text-[8px] font-black text-amber-800 uppercase tracking-widest block mb-1.5">👑 Presented By • Main Sponsor</span>
                        <div class="flex items-center justify-center gap-5 flex-wrap">
                            ${g.map(h=>`<img src="${l(h.logo_url)}" alt="${l(h.sponsor_name)}" class="h-14 w-auto max-w-[160px] object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
                ${S.length>0?`
                    <div>
                        <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest block mb-1">Official Event Partners</span>
                        <div class="flex items-center justify-center gap-3 flex-wrap">
                            ${S.map(h=>`<img src="${l(h.logo_url)}" alt="${l(h.sponsor_name)}" class="${h._tier==="platinum"?"h-9":h._tier==="gold"?"h-7":"h-5"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
                ${L.length>0?`
                    <div class="pt-2 border-t border-slate-200">
                        <span class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest block mb-1">🥉 Bronze &amp; Supporting Partners</span>
                        <div class="flex items-center justify-center gap-3 flex-wrap">
                            ${L.map(h=>`<img src="${l(h.logo_url)}" alt="${l(h.sponsor_name)}" class="h-5 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
            </div>`})(),P=f.tm_data||{},K=String(P.tm_notes||"").split(`
`).map(g=>g.trim()).filter(Boolean),oe=K.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${K.map(g=>`<li>${l(g.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Keputusan dan tata tertib perlombaan akan tampil di sini setelah diperbarui oleh panitia.</p>
               </div>`,te=_.map((g,S)=>{const L=g.events.map(h=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${h.eventNumber!=="-"?`#${h.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${l(h.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${l(h.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${h.heatNumber!=="-"?`Seri ${h.heatNumber}/${h.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${h.lane!=="-"?`Lint. ${h.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${l(h.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${h.pageNumber!=="-"?`Hal. ${h.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="mb-4 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${S+1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${l(g.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${l(g.ku)} • ${l(g.gender)} • ID: ${l(g.f1_id)}</span>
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
                        <tbody>${L}</tbody>
                    </table>
                </div>
            </div>`}).join("");o.innerHTML=`
        <!-- HALAMAN 1: COVER EVENT HANDBOOK KLUB -->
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
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${l($)} &nbsp;|&nbsp; 📍 ${l(y)}</p>
                </div>

                <div class="py-5 px-6 sm:px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${N}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h3 class="text-xl sm:text-2xl font-black text-slate-900 uppercase mt-0.5">${l(n.name)}</h3>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${_.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Registered</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${x}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Nomor Lomba</span>
                        </div>
                    </div>
                </div>
            </div>

            ${T}

            <div class="w-full pt-4 border-t border-slate-200 text-[10px] text-slate-400 flex justify-between gap-2 flex-wrap">
                <span>Berisi Hasil Technical Meeting &amp; Indeks Halaman Buku Acara</span>
                <span class="font-bold text-slate-600">Halaman 1</span>
            </div>
        </div>

        <!-- HALAMAN 2: HASIL TECHNICAL MEETING (TM) -->
        <div class="a4-sheet hb-page flex flex-col justify-between gap-5">
            <div class="space-y-4">
                <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3">
                    <div>
                        <h3 class="text-sm sm:text-base font-black text-slate-900 uppercase">Hasil Technical Meeting (TM)</h3>
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${l(w.event_name)} • Kontingen: ${l(n.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${l(P.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan &amp; Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${l(P.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
                    <h4 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan &amp; Tata Tertib Perlombaan
                    </h4>
                    ${oe}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
                <span>${l(n.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <!-- HALAMAN 3+: DAFTAR ATLET TERDAFTAR & HALAMAN BUKU ACARA -->
        <div class="a4-sheet hb-page">
            <div class="flex flex-wrap justify-between items-center gap-2 border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h3 class="text-sm sm:text-base font-black text-slate-900 uppercase">Daftar Atlet &amp; Indeks Buku Acara</h3>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${l(n.name)} (${_.length} Atlet • ${x} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${d.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${te}
        </div>
    `}function we(t){return q.has(t)||q.set(t,Math.random()),q.get(t)}function _e(t,e){return e.emas!==t.emas?e.emas-t.emas:e.perak!==t.perak?e.perak-t.perak:e.perunggu!==t.perunggu?e.perunggu-t.perunggu:V==="random"?we(t.key)-we(e.key):(e.athleteCount||0)!==(t.athleteCount||0)?(e.athleteCount||0)-(t.athleteCount||0):(e.entryCount||0)!==(t.entryCount||0)?(e.entryCount||0)-(t.entryCount||0):t.label.localeCompare(e.label,"id")}function Se(t){let e=0;return t.map((a,s)=>{if(a.total===0)return{...a,displayRank:"-",isTied:!1};if(s===0)return e=1,{...a,displayRank:"1",isTied:!1};const i=t[s-1];return i.emas===a.emas&&i.perak===a.perak&&i.perunggu===a.perunggu?{...a,displayRank:`=${e}`,isTied:!0}:(e=s+1,{...a,displayRank:String(e),isTied:!1})})}function Je(t,e){const a=new Map,s=new Map,i=new Set;e.forEach(r=>{const m=ge(r.klub_asal),b=String(r.nama_peserta||"Tanpa Nama").trim(),n=`${b.toLowerCase().replace(/\s+/g," ")}__${m.key}`,d=je(r.nomor_lomba);i.add(n),a.has(m.key)||a.set(m.key,{key:m.key,label:m.label,isIndividuGroup:m.isIndividuGroup,athleteSet:new Set,athleteNames:new Set,athleteCount:0,entryCount:0,emas:0,perak:0,perunggu:0,total:0,items:[]});const u=a.get(m.key);u.athleteSet.add(n),u.athleteNames.add(b),u.athleteCount=u.athleteSet.size,u.entryCount+=d;const f=`${b.toLowerCase()}__${m.key}`;s.has(f)||s.set(f,{key:f,label:b,klubLabel:m.label,kelompokUmur:r.kelompok_umur||"",gender:r.gender||"",athleteCount:1,entryCount:0,emas:0,perak:0,perunggu:0,total:0,items:[]}),s.get(f).entryCount+=d}),t.forEach(r=>{const m=ge(r.klub_asal),b=String(r.nama_peserta||"Tanpa Nama").trim();a.has(m.key)||a.set(m.key,{key:m.key,label:m.label,isIndividuGroup:m.isIndividuGroup,athleteSet:new Set([`lb_${b.toLowerCase()}`]),athleteNames:new Set([b]),athleteCount:1,entryCount:1,emas:0,perak:0,perunggu:0,total:0,items:[]});const n=a.get(m.key);r.peringkat===1?n.emas++:r.peringkat===2?n.perak++:r.peringkat===3&&n.perunggu++,n.total++,n.items.push(r);const d=`${b.toLowerCase()}__${m.key}`;s.has(d)||s.set(d,{key:d,label:b,klubLabel:m.label,kelompokUmur:r.kelompok_umur||"",gender:r.gender||"",athleteCount:1,entryCount:1,emas:0,perak:0,perunggu:0,total:0,items:[]});const u=s.get(d);r.peringkat===1?u.emas++:r.peringkat===2?u.perak++:r.peringkat===3&&u.perunggu++,u.total++,u.items.push(r)}),J=Array.from(a.values()),Q=Array.from(s.values()),c("medalStatTotalGold").textContent=t.filter(r=>r.peringkat===1).length,c("medalStatTotalSilver").textContent=t.filter(r=>r.peringkat===2).length,c("medalStatTotalBronze").textContent=t.filter(r=>r.peringkat===3).length,c("medalStatTotalKontingen").textContent=J.length,c("medalStatTotalAtlet").textContent=Math.max(i.size,Q.length),c("medalCountKontingen").textContent=J.length,c("medalCountIndividu").textContent=Q.length;const p=c("medalIdleNoticeBanner"),o=c("medalLiveStatusPill");t.length===0?(p.classList.remove("hidden"),o.textContent="⏳ Pre-Race / Idle Lineup",o.className="inline-flex items-center gap-1.5 bg-blue-500/25 text-blue-100 border border-blue-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider"):(p.classList.add("hidden"),o.textContent=`🟢 Live Standings • ${t.length} Medali`,o.className="inline-flex items-center gap-1.5 bg-emerald-500/25 text-emerald-200 border border-emerald-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider")}function he(){var b;const t=(((b=c("medalSearchInput"))==null?void 0:b.value)||"").trim().toLowerCase();c("medalBtnSortToolbar").textContent=V==="random"?"🎲 Urut: Posisi Acak":"👥 Urut: Peserta Terbanyak",c("medalBtnToggleIdleSort").textContent=V==="random"?"👥 Urut Peserta Terbanyak":"🎲 Acak Posisi";const e=c("medalTbodyKontingen"),s=Se([...J].sort(_e)).filter(n=>!t||n.label.toLowerCase().includes(t)||Array.from(n.athleteNames||[]).some(d=>d.toLowerCase().includes(t))?!0:n.items.some(d=>String(d.nama_peserta||"").toLowerCase().includes(t)||String(d.nomor_lomba||"").toLowerCase().includes(t)));s.length===0?e.innerHTML='<tr><td colspan="7" class="py-10 px-4 text-center text-slate-400 font-bold">Belum ada data kontingen yang terdaftar pada event ini.</td></tr>':e.innerHTML=s.map((n,d)=>{const u=`sim_detail_kontingen_${d}`,f=n.total>0,$=f&&(n.displayRank==="1"||n.displayRank==="=1");let y='<span class="font-black text-slate-400">-</span>';f&&(n.displayRank==="1"||n.displayRank==="=1"?y=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-black text-xs shadow-xs">${n.displayRank}</span>`:n.displayRank==="2"||n.displayRank==="=2"?y=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-slate-200 text-slate-900 font-black text-xs">${n.displayRank}</span>`:n.displayRank==="3"||n.displayRank==="=3"?y=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-orange-200 text-orange-950 font-black text-xs">${n.displayRank}</span>`:y=`<span class="font-black text-slate-700">${n.displayRank}</span>`);let k="";if(n.items.length>0)k=n.items.sort((x,_)=>x.peringkat-_.peringkat).map(x=>`
                            <div class="flex flex-wrap items-center justify-between gap-2 py-1.5 px-3 bg-white rounded-lg border border-slate-200/80 text-xs">
                                <div class="flex items-center gap-2">
                                    <span class="text-base">${pe(x.peringkat)}</span>
                                    <span class="font-extrabold text-slate-800 uppercase">${l(x.nama_peserta)}</span>
                                    <span class="text-slate-500 font-semibold">• ${l(x.nomor_lomba)} (${l(x.kelompok_umur||"")} ${l(x.gender||"")})</span>
                                </div>
                                <span class="font-mono font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">⏱️ ${l(x.catatan_waktu||"-")}</span>
                            </div>`).join("");else{const x=Array.from(n.athleteNames||[]).sort((_,N)=>_.localeCompare(N,"id"));k=`
                        <div class="bg-white rounded-lg border border-slate-200/80 p-3 text-xs">
                            <p class="font-bold text-slate-500 mb-1.5">🏊‍♂️ Daftar Atlet Terdaftar (${x.length} Atlet • ${n.entryCount} Nomor):</p>
                            <div class="flex flex-wrap gap-1.5">
                                ${x.map(_=>`<span class="bg-slate-100 text-slate-700 font-bold px-2.5 py-1 rounded-md uppercase text-[11px]">${l(_)}</span>`).join("")}
                            </div>
                        </div>`}return`
                    <tr class="hover:bg-blue-50/40 transition cursor-pointer ${$?"bg-amber-50/50":""}" onclick="document.getElementById('${u}').classList.toggle('hidden')">
                        <td class="py-3.5 px-3 text-center">${y}</td>
                        <td class="py-3.5 px-3">
                            <div class="flex items-center gap-2 min-w-0">
                                ${ce(n.label,n.isIndividuGroup,"w-6 h-6 text-[10px]")}
                                <div class="flex items-center gap-1.5 flex-wrap min-w-0">
                                    <span class="font-black text-slate-900 uppercase">${l(n.label)}</span>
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
                    <tr id="${u}" class="hidden bg-slate-50">
                        <td colspan="7" class="p-3"><div class="space-y-1.5">${k}</div></td>
                    </tr>`}).join("");const i=c("medalTbodyIndividu"),o=Se([...Q].sort(_e)).filter(n=>t?n.label.toLowerCase().includes(t)||n.klubLabel.toLowerCase().includes(t)||n.items.some(d=>String(d.nomor_lomba||"").toLowerCase().includes(t)):!0);o.length===0?i.innerHTML='<tr><td colspan="7" class="py-10 px-4 text-center text-slate-400 font-bold">Belum ada data atlet terdaftar yang sesuai filter.</td></tr>':i.innerHTML=o.map(n=>{const d=n.total>0,u=d&&(n.displayRank==="1"||n.displayRank==="=1"),f=n.items.length>0?n.items.sort(($,y)=>$.peringkat-y.peringkat).map($=>`<span class="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-50 border border-amber-200 text-slate-800 px-2 py-0.5 rounded-md mr-1 mt-1">${pe($.peringkat)} ${l($.nomor_lomba)} (${l($.catatan_waktu||"-")})</span>`).join(""):`<span class="inline-block text-[10px] font-semibold text-slate-400 mt-0.5">${l([n.kelompokUmur,n.gender].filter(Boolean).join(" • ")||"Terdaftar")}</span>`;return`
                    <tr class="hover:bg-blue-50/40 transition ${u?"bg-amber-50/50":""}">
                        <td class="py-3.5 px-3 text-center font-black ${d?"text-amber-600":"text-slate-400"}">${n.displayRank}</td>
                        <td class="py-3.5 px-3">
                            <p class="font-black text-slate-900 uppercase">${l(n.label)}</p>
                            <div class="flex items-center gap-1.5 mt-0.5">
                                ${ce(n.klubLabel,n.klubLabel==="Individu / Non-Klub","w-4 h-4 text-[8px]")}
                                <p class="text-[11px] font-bold text-slate-500 truncate">${l(n.klubLabel)}</p>
                            </div>
                            <div>${f}</div>
                        </td>
                        <td class="py-3.5 px-2 text-center font-bold text-slate-500">${n.entryCount}</td>
                        <td class="py-3.5 px-2 text-center font-black ${n.emas>0?"text-amber-600":"text-slate-300"}">${n.emas}</td>
                        <td class="py-3.5 px-2 text-center font-black ${n.perak>0?"text-slate-700":"text-slate-300"}">${n.perak}</td>
                        <td class="py-3.5 px-2 text-center font-black ${n.perunggu>0?"text-orange-700":"text-slate-300"}">${n.perunggu}</td>
                        <td class="py-3.5 px-3 text-center font-black ${d?"text-blue-950 bg-slate-100/80":"text-slate-400 bg-slate-50"}">${n.total}</td>
                    </tr>`}).join("");const r=c("medalPanelRincian"),m=G.filter(n=>t?String(n.nama_peserta||"").toLowerCase().includes(t)||String(n.klub_asal||"").toLowerCase().includes(t)||String(n.nomor_lomba||"").toLowerCase().includes(t):!0);if(m.length===0)r.innerHTML=`
            <div class="bg-white rounded-2xl p-8 border border-slate-200 text-center">
                <span class="text-4xl block mb-2">⏱️</span>
                <p class="text-slate-700 font-black text-sm">Belum Ada Nomor Lomba yang Selesai / Dipublish Wasit</p>
                <p class="text-xs text-slate-400 mt-1">Klik "🎲 Simulasi Podium &amp; Waktu Acak" di panel atas untuk melihat simulasi perolehan medali per nomor.</p>
            </div>`;else{const n=m.reduce((d,u)=>{const f=`${u.nomor_lomba} ${u.gender||""} ${u.kelompok_umur||""}`.trim();return d[f]||(d[f]=[]),d[f].push(u),d},{});r.innerHTML=Object.entries(n).map(([d,u])=>{u.sort(($,y)=>$.peringkat-y.peringkat);const f=u.map($=>{const y=ge($.klub_asal);return`
                            <div class="p-3.5 flex items-center justify-between gap-3">
                                <div class="flex items-center gap-3 min-w-0">
                                    <span class="text-2xl shrink-0">${pe($.peringkat)}</span>
                                    <div class="min-w-0">
                                        <p class="font-black text-slate-800 text-xs md:text-sm uppercase truncate">${l($.nama_peserta)}</p>
                                        <div class="flex items-center gap-1.5 mt-0.5">
                                            ${ce(y.label,y.isIndividuGroup,"w-4 h-4 text-[8px]")}
                                            <p class="text-[11px] font-bold text-slate-500 truncate">${l(y.label)}</p>
                                        </div>
                                    </div>
                                </div>
                                <span class="font-mono text-xs font-black bg-sky-100 text-sky-800 px-2.5 py-1 rounded-lg shrink-0">⏱️ ${l($.catatan_waktu||"-")}</span>
                            </div>`}).join("");return`
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div class="bg-slate-900 px-4 py-2.5 text-xs font-black text-amber-400 uppercase tracking-wide">
                            🏊‍♂️ ${l(d)}
                        </div>
                        <div class="divide-y divide-slate-100">${f}</div>
                    </div>`}).join("")}}function se(t){Ae=t;const e={kontingen:{btn:c("medalTabKontingen"),panel:c("medalPanelKontingen")},individu:{btn:c("medalTabIndividu"),panel:c("medalPanelIndividu")},rincian:{btn:c("medalTabRincian"),panel:c("medalPanelRincian")}};Object.entries(e).forEach(([a,s])=>{!s.btn||!s.panel||(a===t?(s.btn.className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-black bg-white text-blue-950 shadow-sm transition cursor-pointer",s.panel.classList.remove("hidden")):(s.btn.className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer",s.panel.classList.add("hidden")))})}function Qe(t,e){c("medalEventName").textContent=w.event_name||"EVENT";const a=[w.kota,w.provinsi].filter(Boolean).join(", "),s=w.event_date?w.end_date&&w.end_date!==w.event_date?`${w.event_date} s/d ${w.end_date}`:w.event_date:w.start_date||"";c("medalEventMeta").textContent=[a,s].filter(Boolean).join(" • ")||"Klasemen Medali Resmi";const i=c("medalStickySponsorBar"),p=c("medalStickySponsorContent");e.length>0?(p.innerHTML=Me(e),i.classList.remove("hidden")):(p.innerHTML="",i.classList.add("hidden")),Je(G,t),se(Ae),he()}function Xe(t,e){if(!e||e.length===0)return"";const a=String(t.gender||"").toUpperCase(),s=String(t.ku||"").toUpperCase();let i=e.filter(k=>{let x=!1,_=!1;return!k.target_gender||k.target_gender==="ALL"?x=!0:x=a.includes(String(k.target_gender).toUpperCase()),!k.target_umur||k.target_umur==="ALL"?_=!0:k.target_umur==="KIDS"?_=["PEMULA","TAHUN","THN","SD","TK","GRUP","GROUP","KIDS","UMUR","YOUTH"].some(T=>s.includes(T)):k.target_umur==="ADULT"&&(_=["OPEN","SENIOR","DEWASA","MAHASISWA","MASTER","BEBAS"].some(T=>s.includes(T))),x&&_});i.length===0&&(i=e.filter(k=>(!k.target_gender||k.target_gender==="ALL")&&(!k.target_umur||k.target_umur==="ALL"))),i.length===0&&(i=e);const p=i.filter(k=>k._tier!=="bronze"),o=p.length>0?p:i,r=[];o.forEach(k=>{const x=k._tier==="main"?3:k._tier==="platinum"?2:1;for(let _=0;_<x;_++)r.push(k)});const m=parseInt(t.eventNumber,10)||1,b=Math.abs(m-1)%r.length,n=r[b],d=n.logo_url||"/images/logo.png",u=n.tagline||n.description||"",f=re(n.link_url),$=f?`${n.sponsor_name} - Kunjungi Website`:n.sponsor_name,y=`
        <div class="flex-1 min-w-0 text-left">
            <p class="text-xs md:text-sm font-extrabold text-slate-800 group-hover:text-blue-800 leading-snug break-words transition-colors">
                ${l(n.sponsor_name)}
            </p>
            ${u?`<p class="text-[11px] font-medium text-slate-600 leading-relaxed break-words mt-1">${l(u)}</p>`:""}
            ${f?'<span class="inline-flex items-center gap-0.5 text-[9px] font-bold text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded-full mt-1.5">Kunjungi ↗</span>':""}
        </div>
        <div class="relative bg-white p-1.5 rounded-lg border border-blue-200/80 shadow-sm flex items-center justify-center shrink-0 mt-0.5"
             style="aspect-ratio: 16/9; width: 74px;">
            <img src="${l(d)}"
                 alt="${l(n.sponsor_name)}"
                 class="w-full h-full object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[8px] font-bold text-slate-500 text-center leading-tight uppercase">${l(n.sponsor_name)}</span>
        </div>`;return f?`<a href="${l(n.link_url)}" target="_blank" rel="noopener noreferrer" title="${l($)}"
                   class="w-full cursor-pointer flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 hover:from-blue-50/70 hover:to-blue-50/40 transition-colors border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">${y}</a>`:`<div title="${l($)}"
                 class="w-full flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">${y}</div>`}function Ye(t){const e=c("resultSelectEvent");if(!e)return;e.innerHTML='<option value="ALL">-- Semua Nomor Lomba --</option>'+t.map(s=>`<option value="${l(s.eventNumber)}">Event #${l(s.eventNumber)}: ${l(s.nomor)} - ${l(s.gender)} - ${l(s.ku)}</option>`).join(""),j==="ALL"||t.some(s=>String(s.eventNumber)===String(j))||(j="ALL"),e.value=j}function Ee(t,e){const a=c("resultContainer"),s=t.filter(p=>p.heats.length>0),i=j==="ALL"?s:s.filter(p=>String(p.eventNumber)===String(j));if(i.length===0){a.innerHTML=`
            <div class="text-center py-10 bg-white rounded-2xl border border-slate-200">
                <div class="text-3xl mb-2">🏊‍♂️</div>
                <h3 class="text-sm font-bold text-slate-600">Belum ada data Seri/Heat untuk nomor lomba ini.</h3>
            </div>`;return}a.innerHTML=i.map(p=>{const o=Xe(p,e),r=p.heats.map(m=>{const b=m.lanes.filter(d=>d.swimmer);let n=`
                        <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                            <div class="w-8 text-center">LN</div>
                            <div class="flex-1 pl-2">ATLET &amp; KLUB</div>
                            <div class="w-20 text-right pr-1">WAKTU</div>
                        </div>`;return b.length===0?n+='<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>':n+=b.map(({lane:d,swimmer:u})=>{const f=F.get(`${p.eventNumber}|${d}|${u.nama}`),$=f?f.timeStr:"NT",y=$!=="NT"&&$!=="DQ"?"text-emerald-600":$==="DQ"?"text-red-500":"text-slate-400";return`
                                    <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                                        <div class="w-8 flex justify-center shrink-0">
                                            <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${d}</div>
                                        </div>
                                        <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                                            <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${l(u.nama)}</p>
                                            <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${l(u.klub||"Individu")}</p>
                                        </div>
                                        <div class="w-20 shrink-0 text-right pr-1">
                                            <span class="font-mono text-xs font-black tracking-wider ${y}">${l($)}</span>
                                        </div>
                                    </div>`}).join(""),`
                        <div class="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                            <div class="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 z-10"></div>
                            ${o}
                            <div class="pl-2 mb-2.5 flex items-center justify-between">
                                <span class="text-[11px] font-black text-slate-800 uppercase tracking-wider">SERI / HEAT ${m.heatNumber}</span>
                                <span class="text-[10px] font-bold text-slate-400 uppercase">Dari ${m.totalHeats} Seri</span>
                            </div>
                            <div class="bg-slate-50/50 rounded-lg p-2 border border-slate-100">
                                ${n}
                            </div>
                        </div>`}).join("");return`
                <section class="space-y-3">
                    <div class="bg-slate-900 text-white px-4 py-3.5 rounded-xl shadow-md flex items-center justify-between gap-3">
                        <div class="min-w-0">
                            <span class="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">EVENT #${l(p.eventNumber)}</span>
                            <h3 class="text-sm md:text-base font-black uppercase leading-snug">${l(p.nomor)} - ${l(p.gender)}</h3>
                            <p class="text-[11px] font-bold text-slate-300 uppercase mt-0.5">${l(p.ku)}</p>
                        </div>
                        <span class="text-[10px] font-black bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-700 shrink-0">
                            ${p.heats.length} Seri
                        </span>
                    </div>
                    <div class="space-y-3">${r}</div>
                </section>`}).join("")}function Ze(t,e){c("resultHeaderEventName").textContent=w.event_name||"EVENT";const a=c("resultStickySponsorBar"),s=c("resultStickySponsorContent");e.length>0?(s.innerHTML=Me(e),a.classList.remove("hidden")):(s.innerHTML="",a.classList.add("hidden"));const i=t.filter(p=>p.heats.length>0);Ye(i),Ee(t,e)}function ue(t){D=t,document.querySelectorAll(".sim-view-tab").forEach(e=>{const a=e.getAttribute("data-sim-tab")===D;e.className=a?"sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-black bg-white text-slate-900 shadow-xs cursor-pointer":"sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-600 cursor-pointer"}),c("simPanelBook").classList.toggle("hidden",D!=="book"),c("simPanelHandbook").classList.toggle("hidden",D!=="handbook"),c("simPanelMedal").classList.toggle("hidden",D!=="medal"),c("simPanelResult").classList.toggle("hidden",D!=="result")}function et(){c("simEventSelect").onchange=e=>{e.target.value&&xe(e.target.value)},c("simLanesSelect").onchange=e=>{U=parseInt(e.target.value,10)||8,H()},c("simRegScopeSelect").onchange=e=>{Ce=e.target.value||"ALL",H()},c("simHandbookClubSelect").onchange=e=>{B=e.target.value,fe(le(),ne,ae)},c("simHandbookHideSponsor").onchange=()=>{fe(le(),ne,ae)},c("medalTabKontingen").onclick=()=>se("kontingen"),c("medalTabIndividu").onclick=()=>se("individu"),c("medalTabRincian").onclick=()=>se("rincian"),c("medalSearchInput").oninput=()=>he();const t=()=>{V==="participants"?(V="random",q.clear(),J.forEach(e=>q.set(e.key,Math.random())),Q.forEach(e=>q.set(e.key,Math.random()))):V="participants",he()};c("medalBtnSortToolbar").onclick=t,c("medalBtnToggleIdleSort").onclick=t,c("medalNavToResult").onclick=()=>ue("result"),c("resultSelectEvent").onchange=e=>{j=e.target.value||"ALL",Ee(ne,ae)},c("resultNavToMedal").onclick=()=>ue("medal"),c("btnToggleCustomBrandForm").onclick=()=>{c("customBrandFormBox").classList.toggle("hidden")},c("btnAddCustomBrand").onclick=()=>{var r;const e=c("inpCustomBrandName").value.trim(),a=c("inpCustomBrandTagline").value.trim(),s=Z(((r=c("inpCustomBrandTier"))==null?void 0:r.value)||"silver"),i=c("inpCustomBrandLogo").value.trim(),p=c("inpCustomBrandLink").value.trim();if(!e)return alert("Isi nama brand terlebih dahulu.");const o="SIM-"+Date.now().toString(36).toUpperCase();ke.unshift({id:o,sponsor_name:e,tagline:a||"Official Event Partner",_tier:s,logo_url:i||`https://placehold.co/320x120/0f172a/fbbf24?text=${encodeURIComponent(e)}`,link_url:re(p)?p:"#",target_gender:"ALL",target_umur:"ALL"}),M.add(o),A[o]=s,c("inpCustomBrandName").value="",c("inpCustomBrandTagline").value="",c("inpCustomBrandLogo").value="",c("inpCustomBrandLink").value="",c("customBrandFormBox").classList.add("hidden"),ee(),H()},document.querySelectorAll(".sim-view-tab").forEach(e=>{e.onclick=()=>ue(e.getAttribute("data-sim-tab"))}),c("btnGenerateShadowMedals").onclick=()=>{const e=Ne();F.clear(),G=[],e.forEach(a=>{const s=[];a.heats.forEach(i=>{i.lanes.forEach(({lane:p,swimmer:o})=>{if(!o)return;const r=Math.floor(26e3+Math.random()*24e3),m=Math.floor(r/1e3),b=Math.floor(r%1e3/10).toString().padStart(2,"0"),n=`00:${String(m).padStart(2,"0")}.${b}`;F.set(`${a.eventNumber}|${p}|${o.nama}`,{ms:r,timeStr:n}),s.push({swimmer:o,ms:r,timeStr:n})})}),s.sort((i,p)=>i.ms-p.ms),s.slice(0,3).forEach((i,p)=>{G.push({peringkat:p+1,nama_peserta:i.swimmer.nama,klub_asal:i.swimmer.klub,nomor_lomba:a.nomor,kelompok_umur:a.ku,gender:a.gender,catatan_waktu:i.timeStr})})}),c("btnResetShadowMedals").classList.remove("hidden"),H()},c("btnResetShadowMedals").onclick=()=>{F.clear(),G=[],c("btnResetShadowMedals").classList.add("hidden"),H()}}Oe();
