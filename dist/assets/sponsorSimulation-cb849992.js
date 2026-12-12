import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as T}from"./supabase-e9059105.js";let S=[],v=null,H=[],J=[],P=[],V=[],$=new Set,w={},Q=new Map,N="book",M=8,ee="ALL",U=!1,C=new Map;const q={main:1,platinum:2,gold:3,silver:4,bronze:5},X={main:"👑 Main",platinum:"💎 Platinum",gold:"🥇 Gold",silver:"🥈 Silver",bronze:"🥉 Bronze"},m=s=>document.getElementById(s),i=s=>String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function R(s){const e=String(s||"").trim().toLowerCase();return q[e]?e:"silver"}function K(s){const e=String(s.f1_id||"").trim().toUpperCase();if(e&&e!=="ESTAFET-VVIP")return`F1:${e}`;const n=String(s.nama_peserta||"").trim().toUpperCase(),r=String(s.klub_asal||"INDIVIDU").trim().toUpperCase(),l=String(s.kelompok_umur||"").trim().toUpperCase(),d=String(s.gender||"").trim().toUpperCase();return`GUEST:${n}|${r}|${l}|${d}`}function ce(s){const e=String(s||"").replace(/[^a-zA-Z0-9\s]/g," ").trim().split(/\s+/).filter(Boolean);return e.length===0?"🏊":e.length===1?e[0].slice(0,2).toUpperCase():(e[0][0]+e[1][0]).toUpperCase()}function de(s){const e=String(s||"Individu").trim(),n=Q.get(e.toLowerCase())||"",r=ce(e);return n?`<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white border border-slate-200 overflow-hidden shrink-0">
            <img src="${i(n)}" class="w-full h-full object-contain p-0.5" onerror="this.style.display='none'">
        </span>`:`<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-800 border border-blue-200 text-[10px] font-black shrink-0">${i(r)}</span>`}function pe(s,e){if(s===0)return[];const n=Math.ceil(s/e),r=Array(n).fill(e);let l=n*e-s;const d=Math.min(n,2);let t=0;for(;l>0;)r[t%d]--,l--,t++;return r}function me(s){const e=[],n=Math.floor((s+1)/2);let r=!0,l=n,d=n+1;e.push(n);for(let t=1;t<s;t++)r&&d<=s?(e.push(d),d++):!r&&l-1>=1?(l--,e.push(l)):d<=s?(e.push(d),d++):(l--,e.push(l)),r=!r;return e}const ue=["radityaraja@gmail.com","fajar@f1swimming.com","jagorenangakademi@gmail.com","indra@f1swimming.com","donybaktiar.me@gmail.com"];function ge(s){document.body.innerHTML=`
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:5rem;margin-bottom:16px;">🛑</span>
            <h1 style="font-size:1.75rem;font-weight:900;text-transform:uppercase;margin-bottom:8px;">Akses Internal F1Swimming!</h1>
            <p style="color:#94a3b8;font-size:0.875rem;">Email (${i(s||"Guest")}) tidak memiliki izin akses Super Admin.</p>
        </div>`,setTimeout(()=>window.location.replace("/dashboard.html"),2500)}function fe(){document.body.innerHTML=`
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:5rem;margin-bottom:16px;">🗿</span>
            <h1 style="font-size:2rem;font-weight:900;text-transform:uppercase;">Boss Pintunya lewat Super Admin 🤣</h1>
        </div>`,setTimeout(()=>window.location.replace("/admin.html"),2e3)}async function xe(){if(sessionStorage.getItem("aztec_key")!=="buka_sesame")return fe(),!1;const{data:{user:s},error:e}=await T.auth.getUser();return e||!s?(window.location.replace("/auth.html"),!1):ue.includes(s.email)?!0:(ge(s.email),!1)}async function be(){if(!await xe())return;we();const[e,n,r]=await Promise.all([T.from("events").select("*").order("id",{ascending:!1}).limit(40),T.from("master_sponsors").select("*").order("created_at",{ascending:!1}),T.from("clubs").select("*")]);Array.isArray(r.data)&&r.data.forEach(t=>{const c=String(t.club_name||t.nama_klub||t.name||"").trim().toLowerCase(),o=String(t.logo_url||t.logo||t.club_logo||"").trim();c&&o&&Q.set(c,o)}),P=Array.isArray(n.data)?n.data:[],I(),S=Array.isArray(e.data)?e.data:[];const l=m("simEventSelect");if(S.length===0){const t=e.error?"Error: "+e.error.message:"Tidak ada event ditemukan";l.innerHTML='<option value="">'+t+"</option>";return}l.innerHTML='<option value="">-- Pilih Event yang Sedang Berjalan / Terdaftar --</option>'+S.map(t=>{const c=t.start_date||t.event_date||"";return`<option value="${i(t.id)}">${i(t.event_name)} ${c?`(${i(c)})`:""}</option>`}).join("");const d=new URLSearchParams(window.location.search).get("id");d&&S.some(t=>String(t.id)===String(d))?(l.value=d,await F(d)):S[0]&&(l.value=S[0].id,await F(S[0].id))}async function F(s){var t,c,o;if(v=S.find(a=>String(a.id)===String(s)),!v)return;U=!1,C.clear(),m("btnResetShadowMedals").classList.add("hidden");const[e,n,r]=await Promise.all([T.from("event_registrations").select("*").eq("event_id",s),T.from("event_heats").select("sesi, event_number, nomor_lomba, kelompok_umur, gender").eq("event_id",s).order("event_number",{ascending:!0}),T.from("event_sponsors").select("*").eq("event_id",s).maybeSingle()]);H=Array.isArray(e.data)?e.data:[],J=Array.isArray(n.data)?n.data:[],$.clear(),w={};const l={...((t=v==null?void 0:v.config)==null?void 0:t.sponsor_tiers)||{},...((c=r==null?void 0:r.data)==null?void 0:c.sponsor_tiers)||{}};Object.keys(l).forEach(a=>{w[String(a)]=R(l[a])}),(((o=r==null?void 0:r.data)==null?void 0:o.sponsor_ids)||[]).forEach(a=>{const u=String(a);$.add(u),w[u]||(w[u]="silver")}),$.size===0&&P.length>0&&P.slice(0,2).forEach((a,u)=>{const p=String(a.id);$.add(p),w[p]||(w[p]=u===0?"main":"platinum")}),I(),L()}function he(){return[...V,...P].filter(e=>$.has(String(e.id))).map(e=>({...e,_tier:R(w[String(e.id)]||e._tier||"silver")})).sort((e,n)=>(q[e._tier]??4)-(q[n._tier]??4))}function I(){const s=m("simSponsorsChecklist"),e=[...V,...P];if(e.length===0){s.innerHTML='<p class="text-xs text-slate-400 col-span-full">Belum ada master sponsor. Klik "+ Brand Custom" untuk menambahkan.</p>';return}s.innerHTML=e.map(n=>{const r=String(n.id),l=$.has(r),d=R(w[r]||n._tier||"silver"),t=Object.keys(X).map(c=>`<option value="${c}" ${d===c?"selected":""}>${X[c]}</option>`).join("");return`<div class="flex items-center justify-between gap-2 p-2 rounded-xl border transition ${l?"bg-blue-50/70 border-blue-400":"bg-white border-slate-200 hover:bg-slate-100"}">
                <label class="flex items-center gap-2 min-w-0 flex-1 cursor-pointer">
                    <input type="checkbox" data-sim-sp-id="${i(r)}" ${l?"checked":""} class="rounded text-blue-600 shrink-0">
                    <img src="${i(n.logo_url)}" class="w-9 h-6 object-contain bg-white rounded border border-slate-100 p-0.5 shrink-0" onerror="this.style.display='none'">
                    <div class="min-w-0">
                        <p class="text-[11px] font-black text-slate-900 truncate">${i(n.sponsor_name)}</p>
                        <p class="text-[9px] text-slate-500 truncate">${i(n.tagline||"Official Partner")}</p>
                    </div>
                </label>
                <select data-sim-tier-id="${i(r)}" class="px-1.5 py-1 rounded-lg border border-slate-300 bg-white text-[10px] font-black text-slate-800 shrink-0 cursor-pointer">
                    ${t}
                </select>
            </div>`}).join(""),s.querySelectorAll("[data-sim-sp-id]").forEach(n=>{n.onchange=()=>{const r=n.getAttribute("data-sim-sp-id");n.checked?($.add(r),w[r]||(w[r]="silver")):$.delete(r),I(),L()}}),s.querySelectorAll("[data-sim-tier-id]").forEach(n=>{n.onchange=()=>{const r=n.getAttribute("data-sim-tier-id");w[r]=R(n.value),$.add(r),I(),L()}})}function te(){return ee==="LUNAS"?H.filter(s=>String(s.status_pembayaran||"").toLowerCase()==="lunas"):H}function se(){const s=te(),e=[];s.forEach(t=>{Array.isArray(t.nomor_lomba)&&t.nomor_lomba.forEach(c=>{const o=typeof c=="object"&&c!==null?c.gaya:c,a=typeof c=="object"&&c!==null&&c.seed_time||"NT";o&&e.push({id_pendaftaran:t.id,f1_id:t.f1_id,nama:t.nama_peserta,klub:t.klub_asal||"Individu",gender:t.gender,ku:t.kelompok_umur,nomor_lomba:o,seed_time:a,status_pembayaran:t.status_pembayaran})})});const n=[],r=new Set;J.forEach(t=>{const c=`${t.nomor_lomba}|${t.kelompok_umur}|${t.gender}`;r.has(c)||(r.add(c),n.push({eventNumber:t.event_number,sesi:t.sesi||"Sesi Pagi",nomor:t.nomor_lomba,ku:t.kelompok_umur,gender:t.gender}))});let l=n.length>0?Math.max(...n.map(t=>Number(t.eventNumber||0)))+1:1;e.forEach(t=>{const c=`${t.nomor_lomba}|${t.ku}|${t.gender}`;r.has(c)||(r.add(c),n.push({eventNumber:l++,sesi:"Sesi Pagi",nomor:t.nomor_lomba,ku:t.ku,gender:t.gender}))});const d=me(M);return n.map(t=>{const c=String(t.nomor||"").toLowerCase().includes("estafet"),o=e.filter(f=>f.nomor_lomba!==t.nomor||f.ku!==t.ku?!1:!!(f.gender===t.gender||f.gender==="Regu/Tim"&&c));o.sort((f,h)=>f.seed_time==="NT"&&h.seed_time==="NT"?f.nama.localeCompare(h.nama):f.seed_time==="NT"?-1:h.seed_time==="NT"?1:h.seed_time.localeCompare(f.seed_time));const a=pe(o.length,M),u=[];let p=0;return a.forEach((f,h)=>{const E=o.slice(p,p+f);p+=f,E.sort((x,_)=>x.seed_time==="NT"&&_.seed_time==="NT"?x.nama.localeCompare(_.nama):x.seed_time==="NT"?1:_.seed_time==="NT"?-1:x.seed_time.localeCompare(_.seed_time));const y={};for(let x=0;x<f;x++)y[d[x]]=E[x];const b=[];for(let x=1;x<=M;x++)b.push({lane:x,swimmer:y[x]||null});u.push({heatNumber:h+1,totalHeats:a.length,lanes:b})}),{...t,swimmersCount:o.length,heats:u}})}function L(){if(!v)return;const s=te(),e=new Set(H.filter(a=>String(a.status_pembayaran||"").toLowerCase()==="lunas").map(K)).size,n=new Set(H.map(K)).size,r=he();m("simStatsSummary").innerHTML=`
        <div>
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Total Atlet Terdaftar</span>
            <strong class="text-sm text-amber-300">${n} Atlet</strong> <span class="text-[11px] text-slate-300">(${e} Lunas)</span>
        </div>
        <div class="text-right">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Sponsor Disuntikkan</span>
            <strong class="text-sm text-emerald-300">${r.length} Brand</strong>
        </div>
    `;const d=[(v.config||{}).nama_kolam,v.kota,v.provinsi].filter(Boolean).join(" • "),c=[v.start_date||v.event_date||"",d].filter(Boolean).join(" | ")||"Official Swimming Championship",o=se();ve(o,r,c),ye(s,o,r,c),ke(o,r)}function Z(s,e,n,r){const l=e.length>0?`<div class="flex items-center gap-2 border-r border-slate-300 pr-3">
            <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
            ${e.map(d=>`<img src="${i(d.logo_url)}" alt="${i(d.sponsor_name)}" class="h-8 w-auto max-w-[115px] object-contain" onerror="this.style.display='none'">`).join("")}
           </div>`:"";return`
        <div class="flex justify-between items-center gap-4 border-b-2 border-black pb-2.5 mb-4 px-1">
            <div class="text-left flex-1 min-w-0">
                <h3 class="text-sm sm:text-base font-black uppercase text-black tracking-tight truncate">${i(s)}</h3>
                <p class="text-[9px] font-bold text-slate-500 mt-0.5 uppercase">Buku Acara Resmi (Official Start List)</p>
            </div>
            <div class="flex items-center gap-3 shrink-0">
                ${l}
                <div class="text-right pr-1">
                    <p class="text-xs font-black text-slate-900 tracking-wide">Halaman ${n} dari ${r}</p>
                    <p class="text-[9px] font-mono font-bold text-slate-500">f1swimming.com • SCS</p>
                </div>
            </div>
        </div>
    `}function ve(s,e,n){const r=v.event_name||"EVENT";m("bookCoverTitle").textContent=r,m("bookCoverMeta").textContent=`${n} • ${M} Lintasan`;const l=e.filter(g=>g._tier==="main"),d=e.filter(g=>["platinum","gold","silver"].includes(g._tier)),t=e.filter(g=>g._tier==="bronze"),c=m("bookCoverMainSponsor");l.length>0?(c.classList.remove("hidden"),c.innerHTML=`
            <div class="border-2 border-amber-400 bg-gradient-to-br from-amber-50 via-white to-amber-100/70 rounded-2xl px-5 py-3 shadow-sm">
                <span class="block text-[9px] font-black text-amber-800 uppercase tracking-widest mb-2">
                    👑 PRESENTED BY • MAIN SPONSOR
                </span>
                <div class="flex items-center justify-center gap-6 flex-wrap">
                    ${l.map(g=>`<img src="${i(g.logo_url)}" alt="${i(g.sponsor_name)}" class="max-h-20 max-w-[220px] object-contain" onerror="this.style.display='none'">`).join("")}
                </div>
            </div>`):c.classList.add("hidden");const o=m("bookCoverSponsors"),a=m("bookCoverSpecialLabel");d.length>0?(a.classList.remove("hidden"),o.innerHTML=d.map(g=>{const k=g._tier==="platinum"?"max-h-10 max-w-[125px]":g._tier==="gold"?"max-h-8 max-w-[105px]":"max-h-6 max-w-[85px]";return`<img src="${i(g.logo_url)}" alt="${i(g.sponsor_name)}" class="${k} object-contain" onerror="this.style.display='none'">`}).join("")):(a.classList.add("hidden"),o.innerHTML=l.length===0&&t.length===0?'<span class="text-xs italic text-slate-400">Belum ada sponsor disuntikkan</span>':"");const u=m("bookCoverBronzeFooter");t.length>0?(u.classList.remove("hidden"),u.classList.add("flex"),u.innerHTML=`
            <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Supporting Partners</p>
            <div class="flex items-center justify-center gap-4 flex-wrap">
                ${t.map(g=>`<img src="${i(g.logo_url)}" alt="${i(g.sponsor_name)}" class="max-h-6 max-w-[80px] object-contain" onerror="this.style.display='none'">`).join("")}
            </div>`):u.classList.add("hidden");const p=m("bookHeatsContainer"),f=m("bookCoverPageNum"),h=s.filter(g=>g.heats.length>0);if(h.length===0){f&&(f.textContent="Halaman 1 dari 2"),p.innerHTML=`
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-8">
                ${Z(r,l,2,2)}
                <p class="text-center text-xs text-slate-400 py-8">Belum ada data peserta pada event ini.</p>
            </div>`;return}const E=248,y=[[]];let b=y[0],x=18;const _=(g,k)=>{b.length>0&&x+k>E&&(b=[],y.push(b),x=18),b.push(g),x+=k},A={};h.forEach(g=>{const k=g.sesi||"Sesi Pagi";A[k]||(A[k]=[]),A[k].push(g)});const G=e.filter(g=>g._tier==="main"||g._tier==="platinum"),O=G.length>0,ne=O?`<div class="bg-amber-50/80 border border-amber-200 px-3 py-1.5 mb-3 rounded-b-md flex items-center justify-between gap-2">
            <span class="text-[8px] font-black text-amber-900 uppercase tracking-widest">👑 Session Presented By:</span>
            <div class="flex items-center gap-3 flex-wrap">
                ${G.map(g=>`<img src="${i(g.logo_url)}" alt="${i(g.sponsor_name)}" class="${g._tier==="main"?"h-7":"h-4"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
            </div>
           </div>`:"";Object.keys(A).forEach(g=>{const k=`
            <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-xs sm:text-sm ${O?"mb-0 rounded-t-md":"mb-3 rounded-md"}">
                --- ${i(g)} ---
            </div>${ne}`,z=O?23:12,ae=17+Math.max(M,3)*7.2;b.length>0&&x+z+ae>E&&(b=[],y.push(b),x=18),b.push(k),x+=z,A[g].forEach(j=>{j.heats.forEach(D=>{const re=D.lanes.map(({lane:Y,swimmer:B})=>{if(!B)return`<tr class="border-b border-slate-100 text-[11px] text-slate-300">
                                <td class="py-1.5 px-2 text-center">${Y}</td>
                                <td class="py-1.5 px-2 italic">--- Kosong ---</td>
                                <td class="py-1.5 px-2"></td>
                                <td class="py-1.5 px-2 text-center"></td>
                            </tr>`;const le=String(B.status_pembayaran||"").toLowerCase()==="lunas";return`<tr class="border-b border-slate-200 text-xs text-slate-800">
                            <td class="py-1.5 px-2 text-center font-black">${Y}</td>
                            <td class="py-1.5 px-2 font-bold uppercase">
                                ${i(B.nama)}
                                ${le?"":'<span class="ml-1 text-[9px] font-black bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded">TERDAFTAR</span>'}
                            </td>
                            <td class="py-1.5 px-2 text-slate-600 uppercase font-medium">${i(B.klub)}</td>
                            <td class="py-1.5 px-2 text-center font-mono text-slate-500">${i(B.seed_time)}</td>
                        </tr>`}).join(""),oe=17+Math.max(M,3)*7.2,ie=`
                    <div class="mb-4">
                        <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                            <h4 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${j.eventNumber}: ${i(j.nomor)} - ${i(j.gender)} - ${i(j.ku)}</h4>
                            <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${D.heatNumber} of ${D.totalHeats}</span>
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
                            <tbody>${re}</tbody>
                        </table>
                    </div>`;_(ie,oe)})})}),t.length>0&&_(`<div class="mt-6 pt-3 border-t-2 border-slate-300 flex flex-col items-center gap-1.5">
                <span class="text-[8px] font-black text-slate-500 uppercase tracking-widest">Supporting Partners</span>
                <div class="flex items-center justify-center gap-4 flex-wrap">
                    ${t.map(g=>`<img src="${i(g.logo_url)}" alt="${i(g.sponsor_name)}" class="h-6 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                </div>
            </div>`,18);const W=1+y.length;f&&(f.textContent=`Halaman 1 dari ${W}`),p.innerHTML=y.map((g,k)=>{const z=k+2;return`
                <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-8">
                    ${Z(r,l,z,W)}
                    <div>${g.join("")}</div>
                </div>`}).join("")}function ye(s,e,n,r){m("medalEventTitle").textContent=v.event_name||"EVENT",m("medalEventMeta").textContent=r;const l=m("medalPartnerWrapper");if(n.length===0)l.innerHTML="";else{const o=n.filter(p=>p._tier==="main"),a=n.filter(p=>p._tier!=="main");let u='<div class="space-y-3">';o.length>0&&(u+=`
                <div class="bg-gradient-to-r from-amber-50 via-white to-amber-50 p-4 rounded-2xl shadow-xs border-2 border-amber-400 text-center">
                    <span class="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-2.5 block">👑 Presented By • Main Sponsor</span>
                    <div class="flex items-center justify-center gap-5 flex-wrap">
                        ${o.map(p=>`
                            <div class="bg-white px-4 py-2 rounded-xl border border-amber-200 shadow-2xs flex items-center justify-center">
                                <img src="${i(p.logo_url)}" alt="${i(p.sponsor_name)}" class="h-14 max-w-[180px] object-contain">
                            </div>`).join("")}
                    </div>
                </div>`),a.length>0&&(u+=`
                <div class="bg-white p-4 rounded-2xl shadow-xs border border-slate-200 text-center">
                    <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block">Official Event Partners</span>
                    <div class="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
                        ${a.map(p=>{const f=p._tier==="platinum"?"h-10 max-w-[130px]":p._tier==="gold"?"h-8 max-w-[110px]":"h-6 max-w-[90px]";return`
                                <div class="bg-white px-3 py-2 rounded-xl border border-slate-100 shadow-2xs flex items-center justify-center shrink-0">
                                    <img src="${i(p.logo_url)}" alt="${i(p.sponsor_name)}" class="${f} object-contain">
                                </div>`}).join("")}
                    </div>
                </div>`),u+="</div>",l.innerHTML=u}const d=new Map;s.forEach(o=>{const a=String(o.klub_asal||"").trim()||"Individu / Non-Klub",u=a.toLowerCase();d.has(u)||d.set(u,{label:a,athletes:new Set,emas:0,perak:0,perunggu:0}),d.get(u).athletes.add(K(o))}),U&&e.forEach(o=>{const a=[];o.heats.forEach(u=>{u.lanes.forEach(({lane:p,swimmer:f})=>{if(!f)return;const h=C.get(`${o.eventNumber}|${p}|${f.nama}`);h&&a.push({swimmer:f,ms:h.ms})})}),a.sort((u,p)=>u.ms-p.ms),a.slice(0,3).forEach((u,p)=>{const f=d.get(String(u.swimmer.klub||"").trim().toLowerCase());f&&(p===0?f.emas++:p===1?f.perak++:p===2&&f.perunggu++)})});const t=Array.from(d.values()).sort((o,a)=>a.emas!==o.emas?a.emas-o.emas:a.perak!==o.perak?a.perak-o.perak:a.perunggu!==o.perunggu?a.perunggu-o.perunggu:a.athletes.size-o.athletes.size);m("medalKontingenCount").textContent=`${t.length} Kontingen`;const c=m("simTbodyKontingen");if(t.length===0){c.innerHTML='<tr><td colspan="7" class="py-8 text-center text-slate-400 font-bold">Belum ada kontingen terdaftar.</td></tr>';return}c.innerHTML=t.map((o,a)=>{const u=o.emas+o.perak+o.perunggu;return`<tr class="hover:bg-slate-50">
                <td class="py-3 px-3 text-center font-black ${u>0?"text-amber-600":"text-slate-400"}">${u>0?a+1:"-"}</td>
                <td class="py-3 px-3">
                    <div class="flex items-center gap-2">
                        ${de(o.label)}
                        <span class="font-black text-slate-900 uppercase">${i(o.label)}</span>
                    </div>
                </td>
                <td class="py-3 px-2 text-center font-bold text-slate-600">${o.athletes.size}</td>
                <td class="py-3 px-2 text-center font-black ${o.emas>0?"text-amber-600":"text-slate-300"}">${o.emas}</td>
                <td class="py-3 px-2 text-center font-black ${o.perak>0?"text-slate-700":"text-slate-300"}">${o.perak}</td>
                <td class="py-3 px-2 text-center font-black ${o.perunggu>0?"text-orange-700":"text-slate-300"}">${o.perunggu}</td>
                <td class="py-3 px-3 text-center font-black text-slate-900 bg-slate-50">${u}</td>
            </tr>`}).join("")}function ke(s,e){m("resultEventTitle").textContent=v.event_name||"EVENT";const n=m("resultStickySponsorBar");e.length===0?n.classList.add("hidden"):(n.classList.remove("hidden"),n.innerHTML='<span class="text-[9px] font-black text-slate-400 uppercase tracking-widest shrink-0">Supported by:</span>'+e.map(a=>{const u=a._tier==="main"?"border-amber-400 ring-1 ring-amber-400":a._tier==="platinum"?"border-cyan-400":"border-slate-200",p=a._tier==="main"?'<span class="text-[8px] font-black bg-amber-400 text-slate-950 px-1 py-0.5 rounded uppercase">MAIN</span>':a._tier==="platinum"?'<span class="text-[8px] font-black bg-cyan-100 text-cyan-800 px-1 py-0.5 rounded uppercase">PLATINUM</span>':"";return`<div class="bg-white px-2.5 py-1 rounded-lg border ${u} flex items-center gap-1.5 shrink-0">
                        ${p}
                        <img src="${i(a.logo_url)}" alt="${i(a.sponsor_name)}" class="h-7 w-auto max-w-[90px] object-contain">
                    </div>`}).join(""));const r=m("resultHeatsContainer"),l=s.filter(a=>a.heats.length>0);if(l.length===0){r.innerHTML='<div class="bg-white rounded-2xl p-8 text-center text-xs text-slate-400">Belum ada seri/heat yang dapat disimulasikan.</div>';return}const d=e.filter(a=>a._tier!=="bronze"),t=d.length>0?d:e,c=[];t.forEach(a=>{const u=a._tier==="main"?3:a._tier==="platinum"?2:1;for(let p=0;p<u;p++)c.push(a)});const o={main:'<span class="text-[8px] font-black bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded uppercase">👑 MAIN SPONSOR</span>',platinum:'<span class="text-[8px] font-black bg-cyan-100 text-cyan-900 px-1.5 py-0.5 rounded uppercase">💎 PLATINUM</span>',gold:'<span class="text-[8px] font-black bg-yellow-100 text-yellow-900 px-1.5 py-0.5 rounded uppercase">🥇 GOLD</span>',silver:'<span class="text-[8px] font-black bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded uppercase">🥈 SILVER</span>'};r.innerHTML=l.map(a=>{const u=parseInt(a.eventNumber,10)||1,p=c.length>0?c[Math.abs(u-1)%c.length]:null;return a.heats.map(f=>{const h=p?`<div class="bg-gradient-to-r from-slate-50 to-blue-50/40 px-3.5 py-2.5 border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap">
                            <div class="flex items-center gap-2 min-w-0">
                                ${o[p._tier]||""}
                                <span class="text-xs font-extrabold text-slate-900 truncate">${i(p.sponsor_name)}</span>
                                ${p.tagline?`<span class="text-[11px] text-slate-500 hidden sm:inline truncate">• ${i(p.tagline)}</span>`:""}
                            </div>
                            <div class="bg-white px-2 py-1 rounded-lg border border-blue-200 shrink-0">
                                <img src="${i(p.logo_url)}" class="h-6 max-w-[85px] object-contain">
                            </div>
                        </div>`:"",E=f.lanes.filter(y=>y.swimmer).map(({lane:y,swimmer:b})=>{const x=C.get(`${a.eventNumber}|${y}|${b.nama}`),_=x?x.timeStr:"READY / STARTLIST";return`<div class="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                                <div class="flex items-center gap-2.5 min-w-0">
                                    <span class="w-6 h-6 rounded-lg bg-slate-900 text-white font-black text-[11px] flex items-center justify-center shrink-0">${y}</span>
                                    <div class="min-w-0">
                                        <p class="font-black text-slate-900 uppercase truncate">${i(b.nama)}</p>
                                        <p class="text-[11px] font-bold text-slate-500 uppercase truncate">${i(b.klub)}</p>
                                    </div>
                                </div>
                                <span class="font-mono font-black px-2.5 py-1 rounded-lg shrink-0 ${x?"bg-emerald-100 text-emerald-900":"bg-slate-100 text-slate-500 text-[10px]"}">${i(_)}</span>
                            </div>`}).join("");return`<div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                        <div class="bg-slate-900 text-white px-3.5 py-2.5 flex items-center justify-between gap-2">
                            <span class="text-xs font-black uppercase text-amber-400">Event #${a.eventNumber} • ${i(a.nomor)} (${i(a.ku)} ${i(a.gender)})</span>
                            <span class="text-[10px] font-black bg-white/10 px-2 py-0.5 rounded">SERI/HEAT ${f.heatNumber}/${f.totalHeats}</span>
                        </div>
                        ${h}
                        <div class="divide-y divide-slate-100">${E}</div>
                    </div>`}).join("")}).join("")}function we(){m("simEventSelect").onchange=s=>{s.target.value&&F(s.target.value)},m("simLanesSelect").onchange=s=>{M=parseInt(s.target.value,10)||8,L()},m("simRegScopeSelect").onchange=s=>{ee=s.target.value||"ALL",L()},m("btnToggleCustomBrandForm").onclick=()=>{m("customBrandFormBox").classList.toggle("hidden")},m("btnAddCustomBrand").onclick=()=>{var d;const s=m("inpCustomBrandName").value.trim(),e=m("inpCustomBrandTagline").value.trim(),n=R(((d=m("inpCustomBrandTier"))==null?void 0:d.value)||"silver"),r=m("inpCustomBrandLogo").value.trim();if(!s)return alert("Isi nama brand terlebih dahulu.");const l="SIM-"+Date.now().toString(36).toUpperCase();V.unshift({id:l,sponsor_name:s,tagline:e||"Official Event Partner",_tier:n,logo_url:r||`https://placehold.co/320x120/0f172a/fbbf24?text=${encodeURIComponent(s)}`}),$.add(l),w[l]=n,m("inpCustomBrandName").value="",m("inpCustomBrandTagline").value="",m("inpCustomBrandLogo").value="",m("customBrandFormBox").classList.add("hidden"),I(),L()},document.querySelectorAll(".sim-view-tab").forEach(s=>{s.onclick=()=>{N=s.getAttribute("data-sim-tab"),document.querySelectorAll(".sim-view-tab").forEach(e=>{const n=e.getAttribute("data-sim-tab")===N;e.className=n?"sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-black bg-white text-slate-900 shadow-xs cursor-pointer":"sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-600 cursor-pointer"}),m("simPanelBook").classList.toggle("hidden",N!=="book"),m("simPanelMedal").classList.toggle("hidden",N!=="medal"),m("simPanelResult").classList.toggle("hidden",N!=="result")}}),m("btnGenerateShadowMedals").onclick=()=>{const s=se();C.clear(),s.forEach(e=>{e.heats.forEach(n=>{n.lanes.forEach(({lane:r,swimmer:l})=>{if(!l)return;const d=Math.floor(26e3+Math.random()*24e3),t=Math.floor(d/1e3),c=Math.floor(d%1e3/10).toString().padStart(2,"0");C.set(`${e.eventNumber}|${r}|${l.nama}`,{ms:d,timeStr:`00:${String(t).padStart(2,"0")}.${c}`})})})}),U=!0,m("btnResetShadowMedals").classList.remove("hidden"),L()},m("btnResetShadowMedals").onclick=()=>{U=!1,C.clear(),m("btnResetShadowMedals").classList.add("hidden"),L()}}be();
