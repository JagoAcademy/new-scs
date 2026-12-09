import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as w}from"./supabase-e9059105.js";let v=[],x=null,E=[],H=[],T=[],B=[],h=new Set,R=new Map,S="book",_=8,I="ALL",A=!1,$=new Map;const i=t=>document.getElementById(t),c=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function j(t){const n=String(t.f1_id||"").trim().toUpperCase();if(n&&n!=="ESTAFET-VVIP")return`F1:${n}`;const a=String(t.nama_peserta||"").trim().toUpperCase(),r=String(t.klub_asal||"INDIVIDU").trim().toUpperCase(),p=String(t.kelompok_umur||"").trim().toUpperCase(),o=String(t.gender||"").trim().toUpperCase();return`GUEST:${a}|${r}|${p}|${o}`}function P(t){const n=String(t||"").replace(/[^a-zA-Z0-9\s]/g," ").trim().split(/\s+/).filter(Boolean);return n.length===0?"🏊":n.length===1?n[0].slice(0,2).toUpperCase():(n[0][0]+n[1][0]).toUpperCase()}function D(t){const n=String(t||"Individu").trim(),a=R.get(n.toLowerCase())||"",r=P(n);return a?`<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white border border-slate-200 overflow-hidden shrink-0">
            <img src="${c(a)}" class="w-full h-full object-contain p-0.5" onerror="this.style.display='none'">
        </span>`:`<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-800 border border-blue-200 text-[10px] font-black shrink-0">${c(r)}</span>`}function K(t,n){if(t===0)return[];const a=Math.ceil(t/n),r=Array(a).fill(n);let p=a*n-t;const o=Math.min(a,2);let e=0;for(;p>0;)r[e%o]--,p--,e++;return r}function O(t){const n=[],a=Math.floor((t+1)/2);let r=!0,p=a,o=a+1;n.push(a);for(let e=1;e<t;e++)r&&o<=t?(n.push(o),o++):!r&&p-1>=1?(p--,n.push(p)):o<=t?(n.push(o),o++):(p--,n.push(p)),r=!r;return n}const q=["radityaraja@gmail.com","fajar@f1swimming.com","jagorenangakademi@gmail.com","indra@f1swimming.com","donybaktiar.me@gmail.com"];function F(t){document.body.innerHTML=`
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:5rem;margin-bottom:16px;">🛑</span>
            <h1 style="font-size:1.75rem;font-weight:900;text-transform:uppercase;margin-bottom:8px;">Akses Internal F1Swimming!</h1>
            <p style="color:#94a3b8;font-size:0.875rem;">Email (${c(t||"Guest")}) tidak memiliki izin akses Super Admin.</p>
        </div>`,setTimeout(()=>window.location.replace("/dashboard.html"),2500)}function V(){document.body.innerHTML=`
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:5rem;margin-bottom:16px;">🗿</span>
            <h1 style="font-size:2rem;font-weight:900;text-transform:uppercase;">Boss Pintunya lewat Super Admin 🤣</h1>
        </div>`,setTimeout(()=>window.location.replace("/admin.html"),2e3)}async function G(){if(sessionStorage.getItem("aztec_key")!=="buka_sesame")return V(),!1;const{data:{user:t},error:n}=await w.auth.getUser();return n||!t?(window.location.replace("/auth.html"),!1):q.includes(t.email)?!0:(F(t.email),!1)}async function W(){if(!await G())return;X();const[n,a,r]=await Promise.all([w.from("events").select("*").order("id",{ascending:!1}).limit(40),w.from("master_sponsors").select("*").order("created_at",{ascending:!1}),w.from("clubs").select("*")]);Array.isArray(r.data)&&r.data.forEach(e=>{const s=String(e.club_name||e.nama_klub||e.name||"").trim().toLowerCase(),l=String(e.logo_url||e.logo||e.club_logo||"").trim();s&&l&&R.set(s,l)}),T=Array.isArray(a.data)?a.data:[],M(),v=Array.isArray(n.data)?n.data:[];const p=i("simEventSelect");if(v.length===0){const e=n.error?"Error: "+n.error.message:"Tidak ada event ditemukan";p.innerHTML='<option value="">'+e+"</option>";return}p.innerHTML='<option value="">-- Pilih Event yang Sedang Berjalan / Terdaftar --</option>'+v.map(e=>{const s=e.start_date||e.event_date||"";return`<option value="${c(e.id)}">${c(e.event_name)} ${s?`(${c(s)})`:""}</option>`}).join("");const o=new URLSearchParams(window.location.search).get("id");o&&v.some(e=>String(e.id)===String(o))?(p.value=o,await N(o)):v[0]&&(p.value=v[0].id,await N(v[0].id))}async function N(t){var o;if(x=v.find(e=>String(e.id)===String(t)),!x)return;A=!1,$.clear(),i("btnResetShadowMedals").classList.add("hidden");const[n,a,r]=await Promise.all([w.from("event_registrations").select("*").eq("event_id",t),w.from("event_heats").select("sesi, event_number, nomor_lomba, kelompok_umur, gender").eq("event_id",t).order("event_number",{ascending:!0}),w.from("event_sponsors").select("sponsor_ids").eq("event_id",t).maybeSingle()]);E=Array.isArray(n.data)?n.data:[],H=Array.isArray(a.data)?a.data:[],h.clear(),(((o=r==null?void 0:r.data)==null?void 0:o.sponsor_ids)||[]).forEach(e=>h.add(String(e))),h.size===0&&T.length>0&&T.slice(0,2).forEach(e=>h.add(String(e.id))),M(),k()}function Y(){return[...B,...T].filter(n=>h.has(String(n.id)))}function M(){const t=i("simSponsorsChecklist"),n=[...B,...T];if(n.length===0){t.innerHTML='<p class="text-xs text-slate-400 col-span-full">Belum ada master sponsor. Klik "+ Brand Custom" untuk menambahkan.</p>';return}t.innerHTML=n.map(a=>{const r=h.has(String(a.id));return`<label class="flex items-center gap-2.5 p-2 rounded-xl border cursor-pointer transition ${r?"bg-blue-50/70 border-blue-400":"bg-white border-slate-200 hover:bg-slate-100"}">
                <input type="checkbox" data-sim-sp-id="${c(a.id)}" ${r?"checked":""} class="rounded text-blue-600">
                <img src="${c(a.logo_url)}" class="w-10 h-6 object-contain bg-white rounded border border-slate-100 p-0.5 shrink-0" onerror="this.style.display='none'">
                <div class="min-w-0">
                    <p class="text-[11px] font-black text-slate-900 truncate">${c(a.sponsor_name)}</p>
                    <p class="text-[10px] text-slate-500 truncate">${c(a.tagline||"Official Partner")}</p>
                </div>
            </label>`}).join(""),t.querySelectorAll("[data-sim-sp-id]").forEach(a=>{a.onchange=()=>{const r=a.getAttribute("data-sim-sp-id");a.checked?h.add(r):h.delete(r),M(),k()}})}function U(){return I==="LUNAS"?E.filter(t=>String(t.status_pembayaran||"").toLowerCase()==="lunas"):E}function z(){const t=U(),n=[];t.forEach(e=>{Array.isArray(e.nomor_lomba)&&e.nomor_lomba.forEach(s=>{const l=typeof s=="object"&&s!==null?s.gaya:s,d=typeof s=="object"&&s!==null&&s.seed_time||"NT";l&&n.push({id_pendaftaran:e.id,f1_id:e.f1_id,nama:e.nama_peserta,klub:e.klub_asal||"Individu",gender:e.gender,ku:e.kelompok_umur,nomor_lomba:l,seed_time:d,status_pembayaran:e.status_pembayaran})})});const a=[],r=new Set;H.forEach(e=>{const s=`${e.nomor_lomba}|${e.kelompok_umur}|${e.gender}`;r.has(s)||(r.add(s),a.push({eventNumber:e.event_number,sesi:e.sesi||"Sesi Pagi",nomor:e.nomor_lomba,ku:e.kelompok_umur,gender:e.gender}))});let p=a.length>0?Math.max(...a.map(e=>Number(e.eventNumber||0)))+1:1;n.forEach(e=>{const s=`${e.nomor_lomba}|${e.ku}|${e.gender}`;r.has(s)||(r.add(s),a.push({eventNumber:p++,sesi:"Sesi Pagi",nomor:e.nomor_lomba,ku:e.ku,gender:e.gender}))});const o=O(_);return a.map(e=>{const s=n.filter(m=>m.nomor_lomba===e.nomor&&m.ku===e.ku&&m.gender===e.gender);s.sort((m,f)=>m.seed_time==="NT"&&f.seed_time==="NT"?m.nama.localeCompare(f.nama):m.seed_time==="NT"?-1:f.seed_time==="NT"?1:f.seed_time.localeCompare(m.seed_time));const l=K(s.length,_),d=[];let u=0;return l.forEach((m,f)=>{const b=s.slice(u,u+m);u+=m,b.sort((g,L)=>g.seed_time==="NT"&&L.seed_time==="NT"?g.nama.localeCompare(L.nama):g.seed_time==="NT"?1:L.seed_time==="NT"?-1:g.seed_time.localeCompare(L.seed_time));const y={};for(let g=0;g<m;g++)y[o[g]]=b[g];const C=[];for(let g=1;g<=_;g++)C.push({lane:g,swimmer:y[g]||null});d.push({heatNumber:f+1,totalHeats:l.length,lanes:C})}),{...e,swimmersCount:s.length,heats:d}})}function k(){if(!x)return;const t=U(),n=new Set(E.filter(d=>String(d.status_pembayaran||"").toLowerCase()==="lunas").map(j)).size,a=new Set(E.map(j)).size,r=Y();i("simStatsSummary").innerHTML=`
        <div>
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Total Atlet Terdaftar</span>
            <strong class="text-sm text-amber-300">${a} Atlet</strong> <span class="text-[11px] text-slate-300">(${n} Lunas)</span>
        </div>
        <div class="text-right">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Sponsor Disuntikkan</span>
            <strong class="text-sm text-emerald-300">${r.length} Brand</strong>
        </div>
    `;const o=[(x.config||{}).nama_kolam,x.kota,x.provinsi].filter(Boolean).join(" • "),s=[x.start_date||x.event_date||"",o].filter(Boolean).join(" | ")||"Official Swimming Championship",l=z();Z(l,r,s),J(t,l,r,s),Q(l,r)}function Z(t,n,a){i("bookCoverTitle").textContent=x.event_name||"EVENT",i("bookCoverMeta").textContent=`${a} • ${_} Lintasan`;const r=i("bookCoverSponsors");n.length===0?r.innerHTML='<span class="text-xs italic text-slate-400">Belum ada sponsor disuntikkan</span>':r.innerHTML=n.map(s=>`
            <div class="bg-white border border-slate-200 rounded-xl px-3 py-2 flex flex-col items-center shadow-2xs">
                <img src="${c(s.logo_url)}" alt="${c(s.sponsor_name)}" class="h-10 max-w-[120px] object-contain">
                <span class="text-[9px] font-black text-slate-500 uppercase mt-1">${c(s.sponsor_name)}</span>
            </div>`).join("");const p=i("bookHeatsContainer"),o=t.filter(s=>s.heats.length>0);if(o.length===0){p.innerHTML='<p class="text-center text-xs text-slate-400 py-8">Belum ada data peserta pada event ini.</p>';return}let e=0;p.innerHTML=o.map(s=>`<div class="space-y-3">${s.heats.map(d=>{const u=n.length>0?n[e%n.length]:null;e++;const m=d.lanes.map(({lane:b,swimmer:y})=>{if(!y)return`<tr class="border-b border-slate-100 text-[11px] text-slate-300">
                                    <td class="py-1.5 px-2 text-center">${b}</td>
                                    <td class="py-1.5 px-2 italic">--- Kosong ---</td>
                                    <td class="py-1.5 px-2"></td>
                                    <td class="py-1.5 px-2 text-center"></td>
                                </tr>`;const C=String(y.status_pembayaran||"").toLowerCase()==="lunas";return`<tr class="border-b border-slate-200 text-xs text-slate-800">
                                <td class="py-1.5 px-2 text-center font-black">${b}</td>
                                <td class="py-1.5 px-2 font-bold uppercase">
                                    ${c(y.nama)}
                                    ${C?"":'<span class="ml-1 text-[9px] font-black bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded">TERDAFTAR</span>'}
                                </td>
                                <td class="py-1.5 px-2 text-slate-600 uppercase font-medium">${c(y.klub)}</td>
                                <td class="py-1.5 px-2 text-center font-mono text-slate-500">${c(y.seed_time)}</td>
                            </tr>`}).join(""),f=u?`<div class="mt-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                            <span class="text-[9px] font-black uppercase tracking-wider text-slate-400">Presented By</span>
                            <div class="flex items-center gap-2 min-w-0">
                                <img src="${c(u.logo_url)}" class="h-5 max-w-[80px] object-contain">
                                <span class="text-[10px] font-bold text-slate-700 truncate">${c(u.tagline||u.sponsor_name)}</span>
                            </div>
                        </div>`:"";return`<div class="border border-slate-200 rounded-xl p-3 bg-white">
                        <div class="flex justify-between items-center border-b-2 border-slate-800 pb-1 mb-1">
                            <h3 class="font-black text-xs uppercase text-slate-900">Event #${s.eventNumber}: ${c(s.nomor)} - ${c(s.gender)} - ${c(s.ku)}</h3>
                            <span class="text-[10px] font-black text-slate-600 uppercase">SERI/HEAT ${d.heatNumber} OF ${d.totalHeats}</span>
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
                        ${f}
                    </div>`}).join("")}</div>`).join("")}function J(t,n,a,r){i("medalEventTitle").textContent=x.event_name||"EVENT",i("medalEventMeta").textContent=r;const p=i("medalPartnerWrapper");if(a.length===0)p.innerHTML="";else{const l=a.length===1?"150px":a.length===2?"115px":"90px";p.innerHTML=`
            <div class="bg-white p-4 rounded-2xl shadow-xs border border-slate-200 text-center">
                <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block">Official Event Partners</span>
                <div class="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
                    ${a.map(d=>`
                        <div class="bg-white p-2 rounded-xl border border-slate-100 shadow-2xs flex items-center justify-center shrink-0" style="aspect-ratio: 16/9; width: ${l};">
                            <img src="${c(d.logo_url)}" alt="${c(d.sponsor_name)}" class="w-full h-full object-contain">
                        </div>`).join("")}
                </div>
            </div>`}const o=new Map;t.forEach(l=>{const d=String(l.klub_asal||"").trim()||"Individu / Non-Klub",u=d.toLowerCase();o.has(u)||o.set(u,{label:d,athletes:new Set,emas:0,perak:0,perunggu:0}),o.get(u).athletes.add(j(l))}),A&&n.forEach(l=>{const d=[];l.heats.forEach(u=>{u.lanes.forEach(({lane:m,swimmer:f})=>{if(!f)return;const b=$.get(`${l.eventNumber}|${m}|${f.nama}`);b&&d.push({swimmer:f,ms:b.ms})})}),d.sort((u,m)=>u.ms-m.ms),d.slice(0,3).forEach((u,m)=>{const f=o.get(String(u.swimmer.klub||"").trim().toLowerCase());f&&(m===0?f.emas++:m===1?f.perak++:m===2&&f.perunggu++)})});const e=Array.from(o.values()).sort((l,d)=>d.emas!==l.emas?d.emas-l.emas:d.perak!==l.perak?d.perak-l.perak:d.perunggu!==l.perunggu?d.perunggu-l.perunggu:d.athletes.size-l.athletes.size);i("medalKontingenCount").textContent=`${e.length} Kontingen`;const s=i("simTbodyKontingen");if(e.length===0){s.innerHTML='<tr><td colspan="7" class="py-8 text-center text-slate-400 font-bold">Belum ada kontingen terdaftar.</td></tr>';return}s.innerHTML=e.map((l,d)=>{const u=l.emas+l.perak+l.perunggu;return`<tr class="hover:bg-slate-50">
                <td class="py-3 px-3 text-center font-black ${u>0?"text-amber-600":"text-slate-400"}">${u>0?d+1:"-"}</td>
                <td class="py-3 px-3">
                    <div class="flex items-center gap-2">
                        ${D(l.label)}
                        <span class="font-black text-slate-900 uppercase">${c(l.label)}</span>
                    </div>
                </td>
                <td class="py-3 px-2 text-center font-bold text-slate-600">${l.athletes.size}</td>
                <td class="py-3 px-2 text-center font-black ${l.emas>0?"text-amber-600":"text-slate-300"}">${l.emas}</td>
                <td class="py-3 px-2 text-center font-black ${l.perak>0?"text-slate-700":"text-slate-300"}">${l.perak}</td>
                <td class="py-3 px-2 text-center font-black ${l.perunggu>0?"text-orange-700":"text-slate-300"}">${l.perunggu}</td>
                <td class="py-3 px-3 text-center font-black text-slate-900 bg-slate-50">${u}</td>
            </tr>`}).join("")}function Q(t,n){i("resultEventTitle").textContent=x.event_name||"EVENT";const a=i("resultHeatsContainer"),r=t.filter(o=>o.heats.length>0);if(r.length===0){a.innerHTML='<div class="bg-white rounded-2xl p-8 text-center text-xs text-slate-400">Belum ada seri/heat yang dapat disimulasikan.</div>';return}let p=0;a.innerHTML=r.map(o=>o.heats.map(e=>{const s=n.length>0?n[p%n.length]:null;p++;const l=s?`<div class="bg-slate-50 px-3.5 py-2 border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap">
                            <div class="flex items-center gap-2">
                                <img src="${c(s.logo_url)}" class="h-6 max-w-[90px] object-contain bg-white px-1.5 py-0.5 rounded border border-slate-200">
                                <span class="text-[11px] font-black text-slate-800">${c(s.sponsor_name)}</span>
                            </div>
                            <span class="text-[10px] font-bold text-blue-700">${c(s.tagline||"Official Heat Partner")}</span>
                        </div>`:"",d=e.lanes.filter(u=>u.swimmer).map(({lane:u,swimmer:m})=>{const f=$.get(`${o.eventNumber}|${u}|${m.nama}`),b=f?f.timeStr:"READY / STARTLIST";return`<div class="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                                <div class="flex items-center gap-2.5 min-w-0">
                                    <span class="w-6 h-6 rounded-lg bg-slate-900 text-white font-black text-[11px] flex items-center justify-center shrink-0">${u}</span>
                                    <div class="min-w-0">
                                        <p class="font-black text-slate-900 uppercase truncate">${c(m.nama)}</p>
                                        <p class="text-[11px] font-bold text-slate-500 uppercase truncate">${c(m.klub)}</p>
                                    </div>
                                </div>
                                <span class="font-mono font-black px-2.5 py-1 rounded-lg shrink-0 ${f?"bg-emerald-100 text-emerald-900":"bg-slate-100 text-slate-500 text-[10px]"}">${c(b)}</span>
                            </div>`}).join("");return`<div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                        <div class="bg-slate-900 text-white px-3.5 py-2.5 flex items-center justify-between gap-2">
                            <span class="text-xs font-black uppercase text-amber-400">Event #${o.eventNumber} • ${c(o.nomor)} (${c(o.ku)} ${c(o.gender)})</span>
                            <span class="text-[10px] font-black bg-white/10 px-2 py-0.5 rounded">SERI/HEAT ${e.heatNumber}/${e.totalHeats}</span>
                        </div>
                        ${l}
                        <div class="divide-y divide-slate-100">${d}</div>
                    </div>`}).join("")).join("")}function X(){i("simEventSelect").onchange=t=>{t.target.value&&N(t.target.value)},i("simLanesSelect").onchange=t=>{_=parseInt(t.target.value,10)||8,k()},i("simRegScopeSelect").onchange=t=>{I=t.target.value||"ALL",k()},i("btnToggleCustomBrandForm").onclick=()=>{i("customBrandFormBox").classList.toggle("hidden")},i("btnAddCustomBrand").onclick=()=>{const t=i("inpCustomBrandName").value.trim(),n=i("inpCustomBrandTagline").value.trim(),a=i("inpCustomBrandLogo").value.trim();if(!t)return alert("Isi nama brand terlebih dahulu.");const r="SIM-"+Date.now().toString(36).toUpperCase();B.unshift({id:r,sponsor_name:t,tagline:n||"Official Event Partner",logo_url:a||`https://placehold.co/320x120/0f172a/fbbf24?text=${encodeURIComponent(t)}`}),h.add(r),i("inpCustomBrandName").value="",i("inpCustomBrandTagline").value="",i("inpCustomBrandLogo").value="",i("customBrandFormBox").classList.add("hidden"),M(),k()},document.querySelectorAll(".sim-view-tab").forEach(t=>{t.onclick=()=>{S=t.getAttribute("data-sim-tab"),document.querySelectorAll(".sim-view-tab").forEach(n=>{const a=n.getAttribute("data-sim-tab")===S;n.className=a?"sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-black bg-white text-slate-900 shadow-xs":"sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-600"}),i("simPanelBook").classList.toggle("hidden",S!=="book"),i("simPanelMedal").classList.toggle("hidden",S!=="medal"),i("simPanelResult").classList.toggle("hidden",S!=="result")}}),i("btnGenerateShadowMedals").onclick=()=>{const t=z();$.clear(),t.forEach(n=>{n.heats.forEach(a=>{a.lanes.forEach(({lane:r,swimmer:p})=>{if(!p)return;const o=Math.floor(26e3+Math.random()*24e3),e=Math.floor(o/1e3),s=Math.floor(o%1e3/10).toString().padStart(2,"0");$.set(`${n.eventNumber}|${r}|${p.nama}`,{ms:o,timeStr:`00:${String(e).padStart(2,"0")}.${s}`})})})}),A=!0,i("btnResetShadowMedals").classList.remove("hidden"),k()},i("btnResetShadowMedals").onclick=()=>{A=!1,$.clear(),i("btnResetShadowMedals").classList.add("hidden"),k()}}W();
