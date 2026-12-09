import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as $}from"./supabase-e9059105.js";let k=[],f=null,E=[],H=[],T=[],B=[],h=new Set,R=new Map,w="book",S=8,I="ALL",M=!1,_=new Map;const i=t=>document.getElementById(t),d=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function N(t){const s=String(t.f1_id||"").trim().toUpperCase();if(s&&s!=="ESTAFET-VVIP")return`F1:${s}`;const n=String(t.nama_peserta||"").trim().toUpperCase(),r=String(t.klub_asal||"INDIVIDU").trim().toUpperCase(),p=String(t.kelompok_umur||"").trim().toUpperCase(),a=String(t.gender||"").trim().toUpperCase();return`GUEST:${n}|${r}|${p}|${a}`}function K(t){const s=String(t||"").replace(/[^a-zA-Z0-9\s]/g," ").trim().split(/\s+/).filter(Boolean);return s.length===0?"🏊":s.length===1?s[0].slice(0,2).toUpperCase():(s[0][0]+s[1][0]).toUpperCase()}function q(t){const s=String(t||"Individu").trim(),n=R.get(s.toLowerCase())||"",r=K(s);return n?`<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white border border-slate-200 overflow-hidden shrink-0">
            <img src="${d(n)}" class="w-full h-full object-contain p-0.5" onerror="this.style.display='none'">
        </span>`:`<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-800 border border-blue-200 text-[10px] font-black shrink-0">${d(r)}</span>`}function D(t,s){if(t===0)return[];const n=Math.ceil(t/s),r=Array(n).fill(s);let p=n*s-t;const a=Math.min(n,2);let e=0;for(;p>0;)r[e%a]--,p--,e++;return r}function O(t){const s=[],n=Math.floor((t+1)/2);let r=!0,p=n,a=n+1;s.push(n);for(let e=1;e<t;e++)r&&a<=t?(s.push(a),a++):!r&&p-1>=1?(p--,s.push(p)):a<=t?(s.push(a),a++):(p--,s.push(p)),r=!r;return s}async function F(){Y();const[t,s,n]=await Promise.all([$.from("events").select("*").order("created_at",{ascending:!1}).limit(40),$.from("master_sponsors").select("*").order("created_at",{ascending:!1}),$.from("clubs").select("*")]);Array.isArray(n.data)&&n.data.forEach(a=>{const e=String(a.club_name||a.nama_klub||a.name||"").trim().toLowerCase(),l=String(a.logo_url||a.logo||a.club_logo||"").trim();e&&l&&R.set(e,l)}),T=Array.isArray(s.data)?s.data:[],A(),k=Array.isArray(t.data)?t.data:[];const r=i("simEventSelect");if(k.length===0){r.innerHTML='<option value="">Tidak ada event ditemukan</option>';return}r.innerHTML='<option value="">-- Pilih Event yang Sedang Berjalan / Terdaftar --</option>'+k.map(a=>{const e=a.start_date||a.event_date||"";return`<option value="${d(a.id)}">${d(a.event_name)} ${e?`(${d(e)})`:""}</option>`}).join("");const p=new URLSearchParams(window.location.search).get("id");p&&k.some(a=>String(a.id)===String(p))?(r.value=p,await j(p)):k[0]&&(r.value=k[0].id,await j(k[0].id))}async function j(t){var a;if(f=k.find(e=>String(e.id)===String(t)),!f)return;M=!1,_.clear(),i("btnResetShadowMedals").classList.add("hidden");const[s,n,r]=await Promise.all([$.from("event_registrations").select("*").eq("event_id",t),$.from("event_heats").select("sesi, event_number, nomor_lomba, kelompok_umur, gender").eq("event_id",t).order("event_number",{ascending:!0}),$.from("event_sponsors").select("sponsor_ids").eq("event_id",t).maybeSingle()]);E=Array.isArray(s.data)?s.data:[],H=Array.isArray(n.data)?n.data:[],h.clear(),(((a=r==null?void 0:r.data)==null?void 0:a.sponsor_ids)||[]).forEach(e=>h.add(String(e))),h.size===0&&T.length>0&&T.slice(0,2).forEach(e=>h.add(String(e.id))),A(),y()}function V(){return[...B,...T].filter(s=>h.has(String(s.id)))}function A(){const t=i("simSponsorsChecklist"),s=[...B,...T];if(s.length===0){t.innerHTML='<p class="text-xs text-slate-400 col-span-full">Belum ada master sponsor. Klik "+ Brand Custom" untuk menambahkan.</p>';return}t.innerHTML=s.map(n=>{const r=h.has(String(n.id));return`<label class="flex items-center gap-2.5 p-2 rounded-xl border cursor-pointer transition ${r?"bg-blue-50/70 border-blue-400":"bg-white border-slate-200 hover:bg-slate-100"}">
                <input type="checkbox" data-sim-sp-id="${d(n.id)}" ${r?"checked":""} class="rounded text-blue-600">
                <img src="${d(n.logo_url)}" class="w-10 h-6 object-contain bg-white rounded border border-slate-100 p-0.5 shrink-0" onerror="this.style.display='none'">
                <div class="min-w-0">
                    <p class="text-[11px] font-black text-slate-900 truncate">${d(n.sponsor_name)}</p>
                    <p class="text-[10px] text-slate-500 truncate">${d(n.tagline||"Official Partner")}</p>
                </div>
            </label>`}).join(""),t.querySelectorAll("[data-sim-sp-id]").forEach(n=>{n.onchange=()=>{const r=n.getAttribute("data-sim-sp-id");n.checked?h.add(r):h.delete(r),A(),y()}})}function U(){return I==="LUNAS"?E.filter(t=>String(t.status_pembayaran||"").toLowerCase()==="lunas"):E}function P(){const t=U(),s=[];t.forEach(e=>{Array.isArray(e.nomor_lomba)&&e.nomor_lomba.forEach(l=>{const o=typeof l=="object"&&l!==null?l.gaya:l,c=typeof l=="object"&&l!==null&&l.seed_time||"NT";o&&s.push({id_pendaftaran:e.id,f1_id:e.f1_id,nama:e.nama_peserta,klub:e.klub_asal||"Individu",gender:e.gender,ku:e.kelompok_umur,nomor_lomba:o,seed_time:c,status_pembayaran:e.status_pembayaran})})});const n=[],r=new Set;H.forEach(e=>{const l=`${e.nomor_lomba}|${e.kelompok_umur}|${e.gender}`;r.has(l)||(r.add(l),n.push({eventNumber:e.event_number,sesi:e.sesi||"Sesi Pagi",nomor:e.nomor_lomba,ku:e.kelompok_umur,gender:e.gender}))});let p=n.length>0?Math.max(...n.map(e=>Number(e.eventNumber||0)))+1:1;s.forEach(e=>{const l=`${e.nomor_lomba}|${e.ku}|${e.gender}`;r.has(l)||(r.add(l),n.push({eventNumber:p++,sesi:"Sesi Pagi",nomor:e.nomor_lomba,ku:e.ku,gender:e.gender}))});const a=O(S);return n.map(e=>{const l=s.filter(m=>m.nomor_lomba===e.nomor&&m.ku===e.ku&&m.gender===e.gender);l.sort((m,g)=>m.seed_time==="NT"&&g.seed_time==="NT"?m.nama.localeCompare(g.nama):m.seed_time==="NT"?-1:g.seed_time==="NT"?1:g.seed_time.localeCompare(m.seed_time));const o=D(l.length,S),c=[];let u=0;return o.forEach((m,g)=>{const b=l.slice(u,u+m);u+=m,b.sort((x,L)=>x.seed_time==="NT"&&L.seed_time==="NT"?x.nama.localeCompare(L.nama):x.seed_time==="NT"?1:L.seed_time==="NT"?-1:x.seed_time.localeCompare(L.seed_time));const v={};for(let x=0;x<m;x++)v[a[x]]=b[x];const C=[];for(let x=1;x<=S;x++)C.push({lane:x,swimmer:v[x]||null});c.push({heatNumber:g+1,totalHeats:o.length,lanes:C})}),{...e,swimmersCount:l.length,heats:c}})}function y(){if(!f)return;const t=U(),s=new Set(E.filter(c=>String(c.status_pembayaran||"").toLowerCase()==="lunas").map(N)).size,n=new Set(E.map(N)).size,r=V();i("simStatsSummary").innerHTML=`
        <div>
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Total Atlet Terdaftar</span>
            <strong class="text-sm text-amber-300">${n} Atlet</strong> <span class="text-[11px] text-slate-300">(${s} Lunas)</span>
        </div>
        <div class="text-right">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Sponsor Disuntikkan</span>
            <strong class="text-sm text-emerald-300">${r.length} Brand</strong>
        </div>
    `;const a=[(f.config||{}).nama_kolam,f.kota,f.provinsi].filter(Boolean).join(" • "),l=[f.start_date||f.event_date||"",a].filter(Boolean).join(" | ")||"Official Swimming Championship",o=P();z(o,r,l),G(t,o,r,l),W(o,r)}function z(t,s,n){i("bookCoverTitle").textContent=f.event_name||"EVENT",i("bookCoverMeta").textContent=`${n} • ${S} Lintasan`;const r=i("bookCoverSponsors");s.length===0?r.innerHTML='<span class="text-xs italic text-slate-400">Belum ada sponsor disuntikkan</span>':r.innerHTML=s.map(l=>`
            <div class="bg-white border border-slate-200 rounded-xl px-3 py-2 flex flex-col items-center shadow-2xs">
                <img src="${d(l.logo_url)}" alt="${d(l.sponsor_name)}" class="h-10 max-w-[120px] object-contain">
                <span class="text-[9px] font-black text-slate-500 uppercase mt-1">${d(l.sponsor_name)}</span>
            </div>`).join("");const p=i("bookHeatsContainer"),a=t.filter(l=>l.heats.length>0);if(a.length===0){p.innerHTML='<p class="text-center text-xs text-slate-400 py-8">Belum ada data peserta pada event ini.</p>';return}let e=0;p.innerHTML=a.map(l=>`<div class="space-y-3">${l.heats.map(c=>{const u=s.length>0?s[e%s.length]:null;e++;const m=c.lanes.map(({lane:b,swimmer:v})=>{if(!v)return`<tr class="border-b border-slate-100 text-[11px] text-slate-300">
                                    <td class="py-1.5 px-2 text-center">${b}</td>
                                    <td class="py-1.5 px-2 italic">--- Kosong ---</td>
                                    <td class="py-1.5 px-2"></td>
                                    <td class="py-1.5 px-2 text-center"></td>
                                </tr>`;const C=String(v.status_pembayaran||"").toLowerCase()==="lunas";return`<tr class="border-b border-slate-200 text-xs text-slate-800">
                                <td class="py-1.5 px-2 text-center font-black">${b}</td>
                                <td class="py-1.5 px-2 font-bold uppercase">
                                    ${d(v.nama)}
                                    ${C?"":'<span class="ml-1 text-[9px] font-black bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded">TERDAFTAR</span>'}
                                </td>
                                <td class="py-1.5 px-2 text-slate-600 uppercase font-medium">${d(v.klub)}</td>
                                <td class="py-1.5 px-2 text-center font-mono text-slate-500">${d(v.seed_time)}</td>
                            </tr>`}).join(""),g=u?`<div class="mt-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                            <span class="text-[9px] font-black uppercase tracking-wider text-slate-400">Presented By</span>
                            <div class="flex items-center gap-2 min-w-0">
                                <img src="${d(u.logo_url)}" class="h-5 max-w-[80px] object-contain">
                                <span class="text-[10px] font-bold text-slate-700 truncate">${d(u.tagline||u.sponsor_name)}</span>
                            </div>
                        </div>`:"";return`<div class="border border-slate-200 rounded-xl p-3 bg-white">
                        <div class="flex justify-between items-center border-b-2 border-slate-800 pb-1 mb-1">
                            <h3 class="font-black text-xs uppercase text-slate-900">Event #${l.eventNumber}: ${d(l.nomor)} - ${d(l.gender)} - ${d(l.ku)}</h3>
                            <span class="text-[10px] font-black text-slate-600 uppercase">SERI/HEAT ${c.heatNumber} OF ${c.totalHeats}</span>
                        </div>
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="text-[9px] text-slate-400 uppercase border-b border-slate-200">
                                    <th class="py-1 px-2 w-10 text-center">LINT</th>
                                    <th class="py-1 px-2">NAMA ATLET</th>
                                    <th class="py-1 px-2">KLUB / SEKOLAH</th>
                                    <th class="py-1 px-2 text-center w-20">SEED</th>
                                </tr>
                            </thead>
                            <tbody>${m}</tbody>
                        </table>
                        ${g}
                    </div>`}).join("")}</div>`).join("")}function G(t,s,n,r){i("medalEventTitle").textContent=f.event_name||"EVENT",i("medalEventMeta").textContent=r;const p=i("medalPartnerWrapper");if(n.length===0)p.innerHTML="";else{const o=n.length===1?"150px":n.length===2?"115px":"90px";p.innerHTML=`
            <div class="bg-white p-4 rounded-2xl shadow-xs border border-slate-200 text-center">
                <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block">Official Event Partners</span>
                <div class="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
                    ${n.map(c=>`
                        <div class="bg-white p-2 rounded-xl border border-slate-100 shadow-2xs flex items-center justify-center shrink-0" style="aspect-ratio: 16/9; width: ${o};">
                            <img src="${d(c.logo_url)}" alt="${d(c.sponsor_name)}" class="w-full h-full object-contain">
                        </div>`).join("")}
                </div>
            </div>`}const a=new Map;t.forEach(o=>{const c=String(o.klub_asal||"").trim()||"Individu / Non-Klub",u=c.toLowerCase();a.has(u)||a.set(u,{label:c,athletes:new Set,emas:0,perak:0,perunggu:0}),a.get(u).athletes.add(N(o))}),M&&s.forEach(o=>{const c=[];o.heats.forEach(u=>{u.lanes.forEach(({lane:m,swimmer:g})=>{if(!g)return;const b=_.get(`${o.eventNumber}|${m}|${g.nama}`);b&&c.push({swimmer:g,ms:b.ms})})}),c.sort((u,m)=>u.ms-m.ms),c.slice(0,3).forEach((u,m)=>{const g=a.get(String(u.swimmer.klub||"").trim().toLowerCase());g&&(m===0?g.emas++:m===1?g.perak++:m===2&&g.perunggu++)})});const e=Array.from(a.values()).sort((o,c)=>c.emas!==o.emas?c.emas-o.emas:c.perak!==o.perak?c.perak-o.perak:c.perunggu!==o.perunggu?c.perunggu-o.perunggu:c.athletes.size-o.athletes.size);i("medalKontingenCount").textContent=`${e.length} Kontingen`;const l=i("simTbodyKontingen");if(e.length===0){l.innerHTML='<tr><td colspan="7" class="py-8 text-center text-slate-400 font-bold">Belum ada kontingen terdaftar.</td></tr>';return}l.innerHTML=e.map((o,c)=>{const u=o.emas+o.perak+o.perunggu;return`<tr class="hover:bg-slate-50">
                <td class="py-3 px-3 text-center font-black ${u>0?"text-amber-600":"text-slate-400"}">${u>0?c+1:"-"}</td>
                <td class="py-3 px-3">
                    <div class="flex items-center gap-2">
                        ${q(o.label)}
                        <span class="font-black text-slate-900 uppercase">${d(o.label)}</span>
                    </div>
                </td>
                <td class="py-3 px-2 text-center font-bold text-slate-600">${o.athletes.size}</td>
                <td class="py-3 px-2 text-center font-black ${o.emas>0?"text-amber-600":"text-slate-300"}">${o.emas}</td>
                <td class="py-3 px-2 text-center font-black ${o.perak>0?"text-slate-700":"text-slate-300"}">${o.perak}</td>
                <td class="py-3 px-2 text-center font-black ${o.perunggu>0?"text-orange-700":"text-slate-300"}">${o.perunggu}</td>
                <td class="py-3 px-3 text-center font-black text-slate-900 bg-slate-50">${u}</td>
            </tr>`}).join("")}function W(t,s){i("resultEventTitle").textContent=f.event_name||"EVENT";const n=i("resultHeatsContainer"),r=t.filter(a=>a.heats.length>0);if(r.length===0){n.innerHTML='<div class="bg-white rounded-2xl p-8 text-center text-xs text-slate-400">Belum ada seri/heat yang dapat disimulasikan.</div>';return}let p=0;n.innerHTML=r.map(a=>a.heats.map(e=>{const l=s.length>0?s[p%s.length]:null;p++;const o=l?`<div class="bg-slate-50 px-3.5 py-2 border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap">
                            <div class="flex items-center gap-2">
                                <img src="${d(l.logo_url)}" class="h-6 max-w-[90px] object-contain bg-white px-1.5 py-0.5 rounded border border-slate-200">
                                <span class="text-[11px] font-black text-slate-800">${d(l.sponsor_name)}</span>
                            </div>
                            <span class="text-[10px] font-bold text-blue-700">${d(l.tagline||"Official Heat Partner")}</span>
                        </div>`:"",c=e.lanes.filter(u=>u.swimmer).map(({lane:u,swimmer:m})=>{const g=_.get(`${a.eventNumber}|${u}|${m.nama}`),b=g?g.timeStr:"READY / STARTLIST";return`<div class="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                                <div class="flex items-center gap-2.5 min-w-0">
                                    <span class="w-6 h-6 rounded-lg bg-slate-900 text-white font-black text-[11px] flex items-center justify-center shrink-0">${u}</span>
                                    <div class="min-w-0">
                                        <p class="font-black text-slate-900 uppercase truncate">${d(m.nama)}</p>
                                        <p class="text-[11px] font-bold text-slate-500 uppercase truncate">${d(m.klub)}</p>
                                    </div>
                                </div>
                                <span class="font-mono font-black px-2.5 py-1 rounded-lg shrink-0 ${g?"bg-emerald-100 text-emerald-900":"bg-slate-100 text-slate-500 text-[10px]"}">${d(b)}</span>
                            </div>`}).join("");return`<div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                        <div class="bg-slate-900 text-white px-3.5 py-2.5 flex items-center justify-between gap-2">
                            <span class="text-xs font-black uppercase text-amber-400">Event #${a.eventNumber} • ${d(a.nomor)} (${d(a.ku)} ${d(a.gender)})</span>
                            <span class="text-[10px] font-black bg-white/10 px-2 py-0.5 rounded">SERI/HEAT ${e.heatNumber}/${e.totalHeats}</span>
                        </div>
                        ${o}
                        <div class="divide-y divide-slate-100">${c}</div>
                    </div>`}).join("")).join("")}function Y(){i("simEventSelect").onchange=t=>{t.target.value&&j(t.target.value)},i("simLanesSelect").onchange=t=>{S=parseInt(t.target.value,10)||8,y()},i("simRegScopeSelect").onchange=t=>{I=t.target.value||"ALL",y()},i("btnToggleCustomBrandForm").onclick=()=>{i("customBrandFormBox").classList.toggle("hidden")},i("btnAddCustomBrand").onclick=()=>{const t=i("inpCustomBrandName").value.trim(),s=i("inpCustomBrandTagline").value.trim(),n=i("inpCustomBrandLogo").value.trim();if(!t)return alert("Isi nama brand terlebih dahulu.");const r="SIM-"+Date.now().toString(36).toUpperCase();B.unshift({id:r,sponsor_name:t,tagline:s||"Official Event Partner",logo_url:n||`https://placehold.co/320x120/0f172a/fbbf24?text=${encodeURIComponent(t)}`}),h.add(r),i("inpCustomBrandName").value="",i("inpCustomBrandTagline").value="",i("inpCustomBrandLogo").value="",i("customBrandFormBox").classList.add("hidden"),A(),y()},document.querySelectorAll(".sim-view-tab").forEach(t=>{t.onclick=()=>{w=t.getAttribute("data-sim-tab"),document.querySelectorAll(".sim-view-tab").forEach(s=>{const n=s.getAttribute("data-sim-tab")===w;s.className=n?"sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-black bg-white text-slate-900 shadow-xs":"sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-600"}),i("simPanelBook").classList.toggle("hidden",w!=="book"),i("simPanelMedal").classList.toggle("hidden",w!=="medal"),i("simPanelResult").classList.toggle("hidden",w!=="result")}}),i("btnGenerateShadowMedals").onclick=()=>{const t=P();_.clear(),t.forEach(s=>{s.heats.forEach(n=>{n.lanes.forEach(({lane:r,swimmer:p})=>{if(!p)return;const a=Math.floor(26e3+Math.random()*24e3),e=Math.floor(a/1e3),l=Math.floor(a%1e3/10).toString().padStart(2,"0");_.set(`${s.eventNumber}|${r}|${p.nama}`,{ms:a,timeStr:`00:${String(e).padStart(2,"0")}.${l}`})})})}),M=!0,i("btnResetShadowMedals").classList.remove("hidden"),y()},i("btnResetShadowMedals").onclick=()=>{M=!1,_.clear(),i("btnResetShadowMedals").classList.add("hidden"),y()}}F();
