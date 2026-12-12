import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as y}from"./supabase-e9059105.js";let S=[],A=null,v=null,j=[],L=[],M=[],$="",C=new Map,E=new Map,U=!1;const i=t=>document.getElementById(t);function d(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function K(t){return String(t||"").trim().toUpperCase().replace(/\s+/g," ")}function H(t,e="info"){const s=i("hbAlertBox");s&&(s.textContent=t,s.className="p-3.5 rounded-2xl text-xs font-bold border ",e==="error"?s.className+="bg-red-50 border-red-200 text-red-800":e==="success"?s.className+="bg-emerald-50 border-emerald-200 text-emerald-800":s.className+="bg-blue-50 border-blue-200 text-blue-800",s.classList.remove("hidden"),setTimeout(()=>s.classList.add("hidden"),5e3))}async function q(){const t=new URLSearchParams(window.location.search),e=t.get("id")||t.get("event")||t.get("event_id");if(e)return e;const s=window.location.hostname.toLowerCase();if(s.endsWith(".f1swimming.com")){const a=s.replace(".f1swimming.com","");if(a&&a!=="www"){const{data:n}=await y.from("events").select("id").eq("subdomain",a).maybeSingle();if(n!=null&&n.id)return n.id}}return null}async function G(t,e){var n;const s=((n=e==null?void 0:e.user)==null?void 0:n.id)||null;if(!s||!t)return!1;if([t.user_id,t.creator_id,t.owner_id,t.created_by].filter(Boolean).map(u=>String(u)).includes(String(s)))return!0;try{const{data:u}=await y.from("event_collaborators").select("id").eq("event_id",t.id).eq("user_id",s).maybeSingle();if(u)return!0}catch{}return!1}async function O(t){if(!t||t.startsWith("data:"))return t||"";try{const e=await fetch(t,{mode:"cors"});if(!e.ok)throw new Error("HTTP "+e.status);const s=await e.blob();return await new Promise((n,u)=>{const f=new FileReader;f.onloadend=()=>n(String(f.result||"")),f.onerror=u,f.readAsDataURL(s)})||t}catch{return t}}function I(t,e=[]){const s=new Map;if(!Array.isArray(t)||t.length===0)return s;const a=[...t].sort((o,p)=>{const x=Number(o.event_number||0)-Number(p.event_number||0);return x!==0?x:Number(o.heat_number||0)-Number(p.heat_number||0)}),n=248,f=Array.isArray(e)&&e.some(o=>o._tier==="main"||o._tier==="platinum")?23:12;let g=2,b=18,m="",r=!1;return a.forEach(o=>{const p=o.sesi||"Sesi Pagi",x=Array.isArray(o.lanes_data)?o.lanes_data:[],k=17+Math.max(x.length,3)*7.2;p!==m&&(r&&b+f+k>n&&(g+=1,b=18,r=!1),b+=f,r=!0,m=p),r&&b+k>n?(g+=1,b=18+k):b+=k,r=!0;const T=Number(o.event_number);s.has(T)||s.set(T,g)}),s}function B(t){const e=String(t.f1_id||"").trim().toUpperCase();if(e)return`F1:${e}`;const s=String(t.nama_peserta||"").trim().toUpperCase(),a=String(t.kelompok_umur||"").trim().toUpperCase(),n=String(t.gender||"").trim().toUpperCase();return`NAME:${s}|${a}|${n}`}document.addEventListener("DOMContentLoaded",async()=>{const t=i("btnToggleTmPanel");if(t&&t.classList.add("hidden"),A=await q(),!A){i("hbHeaderEvent")&&(i("hbHeaderEvent").textContent="ID Event Tidak Ditemukan"),H("Gunakan tautan resmi dari panitia (?id=...).","error");return}t&&(t.onclick=()=>{if(!U)return;const n=i("panelAdminTm");n&&n.classList.toggle("hidden")});const e=i("btnCloseTmPanel");e&&(e.onclick=()=>{var n;return(n=i("panelAdminTm"))==null?void 0:n.classList.add("hidden")});const s=i("btnPrintHandbook");s&&(s.onclick=()=>{if(!$){H("Pilih nama klub terlebih dahulu sebelum mencetak PDF.","error");return}window.print()});const a=i("formSaveTm");a&&a.addEventListener("submit",J),await W()});async function W(){var t,e,s;try{const[a,n,u,f,g]=await Promise.all([y.from("events").select("*").eq("id",A).single(),y.from("event_registrations").select("*").eq("event_id",A).eq("status_pembayaran","Lunas"),y.from("event_heats").select("*").eq("event_id",A).order("event_number",{ascending:!0}),y.from("clubs").select("*"),y.auth.getSession()]);if(a.error||!a.data)throw new Error("Data event tidak ditemukan.");v=a.data,j=Array.isArray(n.data)?n.data:[],L=Array.isArray(u.data)?u.data:[],E=I(L);try{const{data:o}=await y.from("event_sponsors").select("*").eq("event_id",A).maybeSingle();if(o&&Array.isArray(o.sponsor_ids)&&o.sponsor_ids.length>0){const{data:p}=await y.from("master_sponsors").select("*").in("id",o.sponsor_ids),x={...((t=v.config)==null?void 0:t.sponsor_tiers)||{},...(o==null?void 0:o.sponsor_tiers)||{}},h={main:1,platinum:2,gold:3,silver:4,bronze:5};S=(p||[]).map(k=>({...k,_tier:String(x[String(k.id)]||"silver").toLowerCase()})).sort((k,T)=>(h[k._tier]??4)-(h[T._tier]??4)),E=I(L,S)}}catch{}C.clear(),!f.error&&Array.isArray(f.data)&&f.data.forEach(o=>{const p=String(o.club_name||o.nama_klub||o.name||"").trim(),x=String(o.logo_url||o.logo||o.club_logo||o.image_url||o.avatar_url||"").trim();p&&x&&(C.set(p.toUpperCase(),x),C.set(K(p),x))}),U=await G(v,((e=g==null?void 0:g.data)==null?void 0:e.session)||null);const b=i("btnToggleTmPanel"),m=i("panelAdminTm");U?(b&&b.classList.remove("hidden"),new URLSearchParams(window.location.search).get("admin")==="1"&&m&&m.classList.remove("hidden")):(b&&b.classList.add("hidden"),m&&m.classList.add("hidden")),i("hbHeaderEvent")&&(i("hbHeaderEvent").textContent=v.event_name||"EVENT RENANG");const r=((s=v.config)==null?void 0:s.tm_data)||{};if(i("inpTmDate")&&(i("inpTmDate").value=r.tm_date||""),i("inpTmWarmup")&&(i("inpTmWarmup").value=r.tm_warmup||""),i("inpTmNotes")&&(i("inpTmNotes").value=r.tm_notes||""),i("inpTmLink")&&(i("inpTmLink").value=r.tm_link||""),r.tm_file_url&&i("lblCurrentTmFile")){const o=i("lblCurrentTmFile");o.textContent=`✓ File terlampir: ${r.tm_file_name||"Materi_TM"}`,o.classList.remove("hidden")}z()}catch(a){H("Gagal memuat data handbook: "+a.message,"error")}}function z(){const t=new Map;j.forEach(a=>{const n=(a.klub_asal||"INDIVIDU").trim(),u=n.toUpperCase(),f=K(n);if(!t.has(u)){const b=C.get(u)||C.get(f)||a.logo_klub||a.club_logo||"";t.set(u,{key:u,name:n,logoUrl:b,rows:[]})}const g=t.get(u);g.logoUrl||(g.logoUrl=C.get(u)||C.get(f)||a.logo_klub||a.club_logo||""),g.rows.push(a)}),M=Array.from(t.values()).sort((a,n)=>a.name.localeCompare(n.name,"id")),i("hbBadgeTotalClubs")&&(i("hbBadgeTotalClubs").textContent=`${M.length} Klub Terdaftar`);const e=i("selectHandbookClub");if(!e)return;if(M.length===0){e.innerHTML='<option value="">Belum ada peserta Lunas terdaftar</option>';return}const s=new URLSearchParams(window.location.search).get("club");if(e.innerHTML='<option value="">-- Pilih Klub / Sekolah Kontingen --</option>'+M.map(a=>{const n=new Set(a.rows.map(B)).size;return`<option value="${d(a.key)}">${d(a.name)} (${n} Atlet)</option>`}).join(""),e.onchange=()=>{$=e.value,$&&P($)},s){const a=M.find(n=>n.key===s.trim().toUpperCase());a&&(e.value=a.key,$=a.key,P(a.key))}}function V(t,e,s,a,n){const u=String(e||"").trim().toUpperCase(),f=String(s||"").trim().toUpperCase(),g=String(a||"").trim().toUpperCase(),b=String(n||"").trim().toUpperCase();for(const r of L){if(String(r.nomor_lomba||"").trim().toUpperCase()!==f||String(r.kelompok_umur||"").trim().toUpperCase()!==g||String(r.gender||"").trim().toUpperCase()!==b&&b!=="REGU/TIM")continue;const x=(Array.isArray(r.lanes_data)?r.lanes_data:[]).find(h=>h&&h.nama&&String(h.nama).trim().toUpperCase()===u);if(x){const h=Number(r.event_number);return{eventNumber:h,sesi:r.sesi||"Sesi Pagi",heatNumber:r.heat_number,totalHeats:r.total_heats,lane:x.lane,pageNumber:E.get(h)||"-"}}}const m=L.find(r=>String(r.nomor_lomba||"").trim().toUpperCase()===f&&String(r.kelompok_umur||"").trim().toUpperCase()===g&&String(r.gender||"").trim().toUpperCase()===b);if(m){const r=Number(m.event_number);return{eventNumber:r,sesi:m.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:m.total_heats||"-",lane:"-",pageNumber:E.get(r)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function P(t){const e=M.find(l=>l.key===t),s=i("handbookPrintArea");if(!e||!s)return;const a=v.config||{},n=v.start_date||v.event_date||"";let u=n||"Jadwal Event";if(n){const l=new Date(n);isNaN(l.getTime())||(u=l.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}const f=[a.nama_kolam,v.kota,v.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",g=new Map;let b=0;e.rows.forEach(l=>{const _=B(l);g.has(_)||g.set(_,{nama:l.nama_peserta||"ATLET",f1_id:l.f1_id||"-",ku:l.kelompok_umur||"-",gender:l.gender||"-",events:[]});const w=g.get(_);(Array.isArray(l.nomor_lomba)?l.nomor_lomba:[]).forEach(N=>{const D=typeof N=="object"&&N!==null?N.gaya:N,R=typeof N=="object"&&N!==null&&N.seed_time||"NT";if(!D)return;b+=1;const F=V(e.key,l.nama_peserta,D,l.kelompok_umur,l.gender);w.events.push({nomor:D,seed_time:R,...F})})});const m=Array.from(g.values()).sort((l,_)=>l.nama.localeCompare(_.nama,"id"));m.forEach(l=>{l.events.sort((_,w)=>Number(_.eventNumber||9999)-Number(w.eventNumber||9999))}),i("hbStatusInfo")&&(i("hbStatusInfo").textContent=`Menampilkan Handbook ${e.name}: ${m.length} Atlet • ${b} Nomor Lomba.`);const r=e.logoUrl||"",o=r?`<img src="${d(r)}" alt="${d(e.name)}" onerror="this.style.display='none'" class="w-32 h-32 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:"";r&&!r.startsWith("data:")&&O(r).then(l=>{l&&l!==r&&e.logoUrl===r&&(e.logoUrl=l,$===e.key&&P(e.key))});const p=a.tm_data||{},x=String(p.tm_notes||"").split(`
`).map(l=>l.trim()).filter(Boolean),h=x.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${x.map(l=>`<li>${d(l.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Keputusan dan tata tertib perlombaan akan tampil di sini setelah diperbarui oleh panitia.</p>
               </div>`,k=p.tm_link||p.tm_file_url?`<div class="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-2 text-xs">
                ${p.tm_link?`<a href="${d(p.tm_link)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold border border-blue-200">🔗 Link Materi TM: ${d(p.tm_link)}</a>`:""}
                ${p.tm_file_url?`<a href="${d(p.tm_file_url)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">📎 Lampiran Materi TM (${d(p.tm_file_name||"File")})</a>`:""}
               </div>`:"",T=m.map((l,_)=>{const w=l.events.map(c=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${c.eventNumber!=="-"?`#${c.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${d(c.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${d(c.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${c.heatNumber!=="-"?`Seri ${c.heatNumber}/${c.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${c.lane!=="-"?`Lint. ${c.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${d(c.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${c.pageNumber!=="-"?`Hal. ${c.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="avoid-break mb-5 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${_+1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${d(l.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${d(l.ku)} • ${d(l.gender)} • ID: ${d(l.f1_id)}</span>
                </div>
                <table class="w-full text-left border-collapse">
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
                    <tbody>${w}</tbody>
                </table>
            </div>`}).join("");s.innerHTML=`
        <!-- HALAMAN 1: COVER EVENT HANDBOOK KLUB -->
        <div class="a4-sheet hb-cover">
            <div class="w-full flex justify-between items-center text-[10px] font-mono font-bold text-slate-400">
                <span>F1SWIMMING.COM</span>
                <span>OFFICIAL TEAM HANDBOOK</span>
            </div>

            <div class="space-y-6 my-auto">
                <div>
                    <span class="inline-block px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black uppercase tracking-widest mb-3">
                        Dokumen Resmi Kontingen
                    </span>
                    <h1 class="text-3xl font-black text-slate-900 uppercase tracking-tight leading-tight">
                        ${d(v.event_name||"KEJUARAAN RENANG")}
                    </h1>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${d(u)} &nbsp;|&nbsp; 📍 ${d(f)}</p>
                </div>

                <div class="py-6 px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${o}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h2 class="text-2xl font-black text-slate-900 uppercase mt-0.5">${d(e.name)}</h2>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${m.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Registered</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${b}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Nomor Lomba</span>
                        </div>
                    </div>
                </div>
            </div>

            ${(()=>{if(!S||S.length===0)return"";const l=S.filter(c=>c._tier==="main"),_=S.filter(c=>["platinum","gold","silver"].includes(c._tier)),w=S.filter(c=>c._tier==="bronze");return`
                    <div class="w-full max-w-lg mx-auto space-y-2.5 pt-2">
                        ${l.length>0?`
                            <div class="p-2.5 rounded-2xl bg-amber-50 border border-amber-300">
                                <span class="text-[8px] font-black text-amber-800 uppercase tracking-widest block mb-1.5">👑 Presented By • Main Sponsor</span>
                                <div class="flex items-center justify-center gap-5 flex-wrap">
                                    ${l.map(c=>`<img src="${d(c.logo_url)}" alt="${d(c.sponsor_name)}" class="h-14 w-auto max-w-[160px] object-contain" onerror="this.style.display='none'">`).join("")}
                                </div>
                            </div>`:""}
                        ${_.length>0?`
                            <div>
                                <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest block mb-1">Official Event Partners</span>
                                <div class="flex items-center justify-center gap-3 flex-wrap">
                                    ${_.map(c=>`<img src="${d(c.logo_url)}" alt="${d(c.sponsor_name)}" class="${c._tier==="platinum"?"h-9":c._tier==="gold"?"h-7":"h-5"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                                </div>
                            </div>`:""}
                        ${w.length>0?`
                            <div class="pt-2 border-t border-slate-200">
                                <span class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest block mb-1">🥉 Bronze &amp; Supporting Partners</span>
                                <div class="flex items-center justify-center gap-3 flex-wrap">
                                    ${w.map(c=>`<img src="${d(c.logo_url)}" alt="${d(c.sponsor_name)}" class="h-5 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                                </div>
                            </div>`:""}
                    </div>`})()}
            <div class="w-full pt-4 border-t border-slate-200 text-[10px] text-slate-400 flex justify-between">
                <span>Berisi Hasil Technical Meeting & Indeks Halaman Buku Acara</span>
                <span class="font-bold text-slate-600">Halaman 1</span>
            </div>
        </div>

        <!-- HALAMAN 2: HASIL TECHNICAL MEETING (TM) -->
        <div class="a4-sheet hb-page flex flex-col justify-between">
            <div class="space-y-5">
                <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3">
                    <div>
                        <h2 class="text-base font-black text-slate-900 uppercase">Hasil Technical Meeting (TM)</h2>
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${d(v.event_name)} • Kontingen: ${d(e.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${d(p.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan & Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${d(p.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <h3 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan & Tata Tertib Perlombaan
                    </h3>
                    ${h}
                    ${k}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
                <span>${d(e.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <!-- HALAMAN 3+: DAFTAR ATLET TERDAFTAR & HALAMAN BUKU ACARA -->
        <div class="a4-sheet hb-page">
            <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h2 class="text-base font-black text-slate-900 uppercase">Daftar Atlet & Indeks Buku Acara</h2>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${d(e.name)} (${m.length} Atlet • ${b} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${L.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${T}
        </div>
    `}async function J(t){var s,a,n,u,f,g,b;if(t.preventDefault(),!U){H("Hanya Maker Event yang dapat menyimpan Hasil Technical Meeting.","error");return}const e=i("btnSubmitTm");e&&(e.disabled=!0,e.textContent="⏳ Menyimpan Hasil TM...");try{const{data:m,error:r}=await y.from("events").select("config").eq("id",A).single();if(r)throw r;const o=((s=m==null?void 0:m.config)==null?void 0:s.tm_data)||{};let p=o.tm_file_url||"",x=o.tm_file_name||"";const h=(n=(a=i("inpTmFile"))==null?void 0:a.files)==null?void 0:n[0];if(h){const l=h.name.split(".").pop()||"pdf",_=`tm_${A}_${Date.now()}.${l}`,{error:w}=await y.storage.from("bukti-transaksi").upload(_,h,{upsert:!0});if(w)throw w;const{data:c}=y.storage.from("bukti-transaksi").getPublicUrl(_);p=c.publicUrl,x=h.name}const k={...(m==null?void 0:m.config)||(v==null?void 0:v.config)||{},tm_data:{tm_date:(((u=i("inpTmDate"))==null?void 0:u.value)||"").trim(),tm_warmup:(((f=i("inpTmWarmup"))==null?void 0:f.value)||"").trim(),tm_notes:(((g=i("inpTmNotes"))==null?void 0:g.value)||"").trim(),tm_link:(((b=i("inpTmLink"))==null?void 0:b.value)||"").trim(),tm_file_url:p,tm_file_name:x,updated_at:new Date().toISOString()}},{error:T}=await y.from("events").update({config:k}).eq("id",A);if(T)throw T;v.config=k,$&&P($),H("Hasil Technical Meeting berhasil disimpan & otomatis tampil di semua Handbook Klub!","success")}catch(m){H("Gagal menyimpan hasil TM: "+m.message,"error")}finally{e&&(e.disabled=!1,e.textContent="💾 Simpan Hasil TM ke Semua Handbook Klub")}}
