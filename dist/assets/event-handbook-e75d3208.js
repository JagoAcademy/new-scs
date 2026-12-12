import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as y}from"./supabase-e9059105.js";let N=null,v=null,P=[],M=[],T=[],L="",U={},I=new Map;const u=r=>document.getElementById(r);function m(r){return String(r??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function $(r,e="info"){const l=u("hbAlertBox");l&&(l.textContent=r,l.className="p-3.5 rounded-2xl text-xs font-bold border ",e==="error"?l.className+="bg-red-50 border-red-200 text-red-800":e==="success"?l.className+="bg-emerald-50 border-emerald-200 text-emerald-800":l.className+="bg-blue-50 border-blue-200 text-blue-800",l.classList.remove("hidden"),setTimeout(()=>l.classList.add("hidden"),5e3))}async function j(){const r=new URLSearchParams(window.location.search),e=r.get("id")||r.get("event");if(e)return e;const l=window.location.hostname.toLowerCase();if(l.endsWith(".f1swimming.com")){const a=l.replace(".f1swimming.com","");if(a&&a!=="www"){const{data:s}=await y.from("events").select("id").eq("subdomain",a).single();if(s!=null&&s.id)return s.id}}return null}function B(r){const e=new Map;if(!Array.isArray(r)||r.length===0)return e;const l=[...r].sort((f,p)=>{const g=Number(f.event_number||0)-Number(p.event_number||0);return g!==0?g:Number(f.heat_number||0)-Number(p.heat_number||0)}),a=250;let s=2,b=22,w="";return l.forEach(f=>{const p=f.sesi||"Sesi Pagi";p!==w&&(b+=16,w=p);const g=Array.isArray(f.lanes_data)?f.lanes_data:[],A=15+Math.max(g.length,3)*6.4;b+A>a?(s+=1,b=20+A):b+=A;const C=Number(f.event_number);e.has(C)||e.set(C,s)}),e}function D(r){const e=String(r.f1_id||"").trim().toUpperCase();if(e)return`F1:${e}`;const l=String(r.nama_peserta||"").trim().toUpperCase(),a=String(r.kelompok_umur||"").trim().toUpperCase(),s=String(r.gender||"").trim().toUpperCase();return`NAME:${l}|${a}|${s}`}document.addEventListener("DOMContentLoaded",async()=>{if(N=await j(),!N){u("hbHeaderEvent").textContent="ID Event Tidak Ditemukan",$("Gunakan tautan resmi dari panitia (?id=...).","error");return}new URLSearchParams(window.location.search),u("btnToggleTmPanel").onclick=async()=>{var s,b;const r=u("panelAdminTm");if(!r.classList.contains("hidden")){r.classList.add("hidden");return}const{data:{session:e}}=await y.auth.getSession();if(e){r.classList.remove("hidden");return}const l=String(((s=v==null?void 0:v.config)==null?void 0:s.store_pin)||((b=v==null?void 0:v.config)==null?void 0:b.admin_pin)||"1234"),a=prompt("Masukkan PIN Panitia untuk mengedit Hasil Technical Meeting:");a!==null&&a.trim()===l?r.classList.remove("hidden"):a!==null&&$("PIN Panitia tidak sesuai.","error")},u("btnCloseTmPanel").onclick=()=>u("panelAdminTm").classList.add("hidden"),u("btnPrintHandbook").onclick=()=>{if(!L){$("Pilih nama klub terlebih dahulu sebelum mencetak PDF.","error");return}window.print()},u("inpClubLogoUpload").addEventListener("change",r=>{const e=r.target.files[0];if(!e||!L)return;const l=new FileReader;l.onload=a=>{U[L]=a.target.result,E(L)},l.readAsDataURL(e)}),u("btnResetClubLogo").onclick=()=>{L&&(delete U[L],u("inpClubLogoUpload").value="",E(L))},u("formSaveTm").addEventListener("submit",O),await q()});async function q(){var r;try{const[e,l,a]=await Promise.all([y.from("events").select("*").eq("id",N).single(),y.from("event_registrations").select("*").eq("event_id",N).eq("status_pembayaran","Lunas"),y.from("event_heats").select("*").eq("event_id",N).order("event_number",{ascending:!0})]);if(e.error||!e.data)throw new Error("Data event tidak ditemukan.");v=e.data,P=Array.isArray(l.data)?l.data:[],M=Array.isArray(a.data)?a.data:[],I=B(M),u("hbHeaderEvent").textContent=v.event_name||"EVENT RENANG";const s=((r=v.config)==null?void 0:r.tm_data)||{};if(u("inpTmDate").value=s.tm_date||"",u("inpTmWarmup").value=s.tm_warmup||"",u("inpTmNotes").value=s.tm_notes||"",u("inpTmLink").value=s.tm_link||"",s.tm_file_url){const b=u("lblCurrentTmFile");b.textContent=`✓ File terlampir: ${s.tm_file_name||"Materi_TM"}`,b.classList.remove("hidden")}F()}catch(e){$("Gagal memuat data handbook: "+e.message,"error")}}function F(){const r=new Map;P.forEach(a=>{const s=(a.klub_asal||"INDIVIDU").trim(),b=s.toUpperCase();r.has(b)||r.set(b,{key:b,name:s,logoUrl:a.logo_klub||a.club_logo||"",rows:[]});const w=r.get(b);!w.logoUrl&&(a.logo_klub||a.club_logo)&&(w.logoUrl=a.logo_klub||a.club_logo),w.rows.push(a)}),T=Array.from(r.values()).sort((a,s)=>a.name.localeCompare(s.name,"id")),u("hbBadgeTotalClubs").textContent=`${T.length} Klub Terdaftar`;const e=u("selectHandbookClub");if(T.length===0){e.innerHTML='<option value="">Belum ada peserta Lunas terdaftar</option>';return}const l=new URLSearchParams(window.location.search).get("club");if(e.innerHTML='<option value="">-- Pilih Klub / Sekolah Kontingen --</option>'+T.map(a=>{const s=new Set(a.rows.map(D)).size;return`<option value="${m(a.key)}">${m(a.name)} (${s} Atlet)</option>`}).join(""),e.onchange=()=>{L=e.value,L&&E(L)},l){const a=T.find(s=>s.key===l.trim().toUpperCase());a&&(e.value=a.key,L=a.key,E(a.key))}}function G(r,e,l,a,s){const b=String(e||"").trim().toUpperCase(),w=String(l||"").trim().toUpperCase(),f=String(a||"").trim().toUpperCase(),p=String(s||"").trim().toUpperCase();for(const i of M){if(String(i.nomor_lomba||"").trim().toUpperCase()!==w||String(i.kelompok_umur||"").trim().toUpperCase()!==f||String(i.gender||"").trim().toUpperCase()!==p&&p!=="REGU/TIM")continue;const x=(Array.isArray(i.lanes_data)?i.lanes_data:[]).find(n=>n&&n.nama&&String(n.nama).trim().toUpperCase()===b);if(x){const n=Number(i.event_number);return{eventNumber:n,sesi:i.sesi||"Sesi Pagi",heatNumber:i.heat_number,totalHeats:i.total_heats,lane:x.lane,pageNumber:I.get(n)||"-"}}}const g=M.find(i=>String(i.nomor_lomba||"").trim().toUpperCase()===w&&String(i.kelompok_umur||"").trim().toUpperCase()===f&&String(i.gender||"").trim().toUpperCase()===p);if(g){const i=Number(g.event_number);return{eventNumber:i,sesi:g.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:g.total_heats||"-",lane:"-",pageNumber:I.get(i)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function E(r){const e=T.find(t=>t.key===r),l=u("handbookPrintArea");if(!e)return;const a=v.config||{},s=v.start_date||v.event_date||"";let b=s||"Jadwal Event";if(s){const t=new Date(s);isNaN(t.getTime())||(b=t.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}const w=[a.nama_kolam,v.kota,v.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",f=new Map;let p=0;e.rows.forEach(t=>{const d=D(t);f.has(d)||f.set(d,{nama:t.nama_peserta||"ATLET",f1_id:t.f1_id||"-",ku:t.kelompok_umur||"-",gender:t.gender||"-",events:[]});const _=f.get(d);(Array.isArray(t.nomor_lomba)?t.nomor_lomba:[]).forEach(S=>{const H=typeof S=="object"&&S!==null?S.gaya:S,K=typeof S=="object"&&S!==null&&S.seed_time||"NT";if(!H)return;p+=1;const R=G(e.key,t.nama_peserta,H,t.kelompok_umur,t.gender);_.events.push({nomor:H,seed_time:K,...R})})});const g=Array.from(f.values()).sort((t,d)=>t.nama.localeCompare(d.nama,"id"));g.forEach(t=>{t.events.sort((d,_)=>Number(d.eventNumber||9999)-Number(_.eventNumber||9999))}),u("hbStatusInfo").textContent=`Menampilkan Handbook ${e.name}: ${g.length} Atlet • ${p} Nomor Lomba.`;const i=U[e.key]||e.logoUrl,A=e.name.split(/\s+/).slice(0,2).map(t=>t[0]||"").join("").toUpperCase(),C=i?`<img src="${m(i)}" alt="${m(e.name)}" class="w-32 h-32 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:`<div class="w-28 h-28 mx-auto rounded-3xl bg-slate-900 text-amber-400 flex items-center justify-center text-3xl font-black tracking-wider shadow-md border-4 border-amber-400/40">${m(A||"CLUB")}</div>`,x=a.tm_data||{},n=String(x.tm_notes||"").split(`
`).map(t=>t.trim()).filter(Boolean),h=n.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${n.map(t=>`<li>${m(t.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Panitia dapat mengisi hasil TM melalui tombol <strong>"📝 Kelola Hasil TM"</strong> di bagian atas halaman ini.</p>
               </div>`,c=x.tm_link||x.tm_file_url?`<div class="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-2 text-xs">
                ${x.tm_link?`<a href="${m(x.tm_link)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold border border-blue-200">🔗 Link Materi TM: ${m(x.tm_link)}</a>`:""}
                ${x.tm_file_url?`<a href="${m(x.tm_file_url)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">📎 Lampiran Materi TM (${m(x.tm_file_name||"File")})</a>`:""}
               </div>`:"",o=g.map((t,d)=>{const _=t.events.map(k=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${k.eventNumber!=="-"?`#${k.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${m(k.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${m(k.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${k.heatNumber!=="-"?`Seri ${k.heatNumber}/${k.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${k.lane!=="-"?`Lint. ${k.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${m(k.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${k.pageNumber!=="-"?`Hal. ${k.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="avoid-break mb-5 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${d+1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${m(t.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${m(t.ku)} • ${m(t.gender)} • ID: ${m(t.f1_id)}</span>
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
                    <tbody>${_}</tbody>
                </table>
            </div>`}).join("");l.innerHTML=`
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
                        ${m(v.event_name||"KEJUARAAN RENANG")}
                    </h1>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${m(b)} &nbsp;|&nbsp; 📍 ${m(w)}</p>
                </div>

                <div class="py-6 px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${C}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h2 class="text-2xl font-black text-slate-900 uppercase mt-0.5">${m(e.name)}</h2>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${g.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Registered</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${p}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Nomor Lomba</span>
                        </div>
                    </div>
                </div>
            </div>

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
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${m(v.event_name)} • Kontingen: ${m(e.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${m(x.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan & Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${m(x.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <h3 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan & Tata Tertib Perlombaan
                    </h3>
                    ${h}
                    ${c}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
                <span>${m(e.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <!-- HALAMAN 3+: DAFTAR ATLET TERDAFTAR & HALAMAN BUKU ACARA -->
        <div class="a4-sheet hb-page">
            <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h2 class="text-base font-black text-slate-900 uppercase">Daftar Atlet & Indeks Buku Acara</h2>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${m(e.name)} (${g.length} Atlet • ${p} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${M.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${o}
        </div>
    `}async function O(r){var l;r.preventDefault();const e=u("btnSubmitTm");e.disabled=!0,e.textContent="⏳ Menyimpan Hasil TM...";try{const{data:a,error:s}=await y.from("events").select("config").eq("id",N).single();if(s)throw s;const b=((l=a==null?void 0:a.config)==null?void 0:l.tm_data)||{};let w=b.tm_file_url||"",f=b.tm_file_name||"";const p=u("inpTmFile").files[0];if(p){const A=p.name.split(".").pop()||"pdf",C=`tm_${N}_${Date.now()}.${A}`,{error:x}=await y.storage.from("bukti-transaksi").upload(C,p,{upsert:!0});if(x)throw x;const{data:n}=y.storage.from("bukti-transaksi").getPublicUrl(C);w=n.publicUrl,f=p.name}const g={...(a==null?void 0:a.config)||(v==null?void 0:v.config)||{},tm_data:{tm_date:u("inpTmDate").value.trim(),tm_warmup:u("inpTmWarmup").value.trim(),tm_notes:u("inpTmNotes").value.trim(),tm_link:u("inpTmLink").value.trim(),tm_file_url:w,tm_file_name:f,updated_at:new Date().toISOString()}},{error:i}=await y.from("events").update({config:g}).eq("id",N);if(i)throw i;v.config=g,L&&E(L),$("Hasil Technical Meeting berhasil disimpan & otomatis tampil di semua Handbook Klub!","success")}catch(a){$("Gagal menyimpan hasil TM: "+a.message,"error")}finally{e.disabled=!1,e.textContent="💾 Simpan Hasil TM ke Semua Handbook Klub"}}window.__f1ResolvedClubLogo="";window.__renderHandbookClubLogo=function(r){const e=window.__f1ResolvedClubLogo||"";if(!e)return"";const l=String(r||"Logo Klub").replace(/"/g,"&quot;");return`<div class="flex justify-center mb-4"><img src="${e}" alt="${l}" class="w-24 h-24 md:w-28 md:h-28 object-contain rounded-2xl bg-white p-2 border border-slate-200 shadow-xs mx-auto"></div>`};(function(){const e=new Map,l=new Map;let a=!1,s=!1;function b(n){return String(n||"").trim().toLowerCase().replace(/\s+/g," ")}async function w(){const n=new URLSearchParams(window.location.search),h=n.get("id")||n.get("event_id");if(h)return h;const c=window.location.hostname.toLowerCase();if(c.endsWith(".f1swimming.com")){const o=c.replace(".f1swimming.com","");if(o&&o!=="www"){const{data:t}=await y.from("events").select("id").eq("subdomain",o).maybeSingle();if(t!=null&&t.id)return t.id}}return null}async function f(){var h,c;const n=document.getElementById("btnKelolaHasilTM")||Array.from(document.querySelectorAll("button")).find(o=>/Kelola Hasil TM/i.test(o.textContent||""));n&&n.classList.add("hidden");try{const o=await w();if(!o)return;const{data:t}=await y.auth.getSession(),d=((c=(h=t==null?void 0:t.session)==null?void 0:h.user)==null?void 0:c.id)||null;if(!d)return;const{data:_}=await y.from("events").select("*").eq("id",o).maybeSingle();if(!_)return;if([_.user_id,_.creator_id,_.owner_id,_.created_by].filter(Boolean).map(S=>String(S)).includes(String(d)))a=!0;else{const{data:S}=await y.from("event_collaborators").select("id").eq("event_id",o).eq("user_id",d).maybeSingle();S&&(a=!0)}a&&n&&(n.classList.remove("hidden"),new URLSearchParams(window.location.search).get("admin")==="1"&&setTimeout(()=>n.click(),250))}catch{}}async function p(){try{const{data:n,error:h}=await y.from("clubs").select("*");if(h||!Array.isArray(n))return;e.clear(),n.forEach(o=>{const t=String(o.club_name||o.nama_klub||o.name||"").trim(),d=String(o.logo_url||o.logo||o.club_logo||o.image_url||o.avatar_url||"").trim();t&&d&&(e.set(t.toLowerCase(),d),e.set(b(t),d))});const c=document.querySelector("select");c&&c.value&&await C(c.value)}catch(n){console.warn("[SCS Handbook] Gagal load clubs:",(n==null?void 0:n.message)||n)}}async function g(n){if(!n)return"";if(n.startsWith("data:"))return n;if(l.has(n))return l.get(n);try{const h=await fetch(n,{mode:"cors"});if(!h.ok)throw new Error("HTTP "+h.status);const c=await h.blob(),o=await new Promise((t,d)=>{const _=new FileReader;_.onloadend=()=>t(String(_.result||"")),_.onerror=d,_.readAsDataURL(c)});if(o)return l.set(n,o),o}catch{}return n}function i(){const n=window.__f1ResolvedClubLogo||"";Array.from(document.querySelectorAll("p, div, span")).filter(c=>c.children.length===0&&c.textContent.trim().toUpperCase()==="KONTINGEN / KLUB").forEach(c=>{const o=c.previousElementSibling;if(n)if(o){const t=o.tagName==="IMG"?o:o.querySelector("img");if(t)t.src!==n&&(t.src=n);else{const d=document.createElement("div");d.className="flex justify-center mb-4",d.setAttribute("data-hb-club-logo","1"),d.innerHTML=`<img src="${n}" alt="Logo Klub" class="w-24 h-24 md:w-28 md:h-28 object-contain rounded-2xl bg-white p-2 border border-slate-200 shadow-xs mx-auto">`,o.replaceWith(d)}}else{const t=document.createElement("div");t.className="flex justify-center mb-4",t.setAttribute("data-hb-club-logo","1"),t.innerHTML=`<img src="${n}" alt="Logo Klub" class="w-24 h-24 md:w-28 md:h-28 object-contain rounded-2xl bg-white p-2 border border-slate-200 shadow-xs mx-auto">`,c.parentNode.insertBefore(t,c)}else if(o){const t=o.tagName==="IMG"||o.querySelector("img"),d=o.textContent.trim();(t||o.hasAttribute("data-hb-club-logo")||d.length>0&&d.length<=3)&&o.remove()}})}function A(){const n=document.querySelector("select");if(n){s=!0;try{n.dispatchEvent(new Event("change",{bubbles:!0}))}finally{s=!1}}}async function C(n){const h=String(n||"").trim();if(!h){window.__f1ResolvedClubLogo="";return}const c=e.get(h.toLowerCase())||e.get(b(h))||"";if(!c){window.__f1ResolvedClubLogo="",A(),setTimeout(i,30);return}window.__f1ResolvedClubLogo=c,A(),setTimeout(i,30);const o=await g(c);o&&window.__f1ResolvedClubLogo===c&&(window.__f1ResolvedClubLogo=o,A(),setTimeout(i,30))}function x(){f(),p();const n=document.querySelector("select");n&&n.addEventListener("change",c=>{s||C(c.target.value)}),window.addEventListener("beforeprint",i),new MutationObserver(()=>i()).observe(document.body,{childList:!0,subtree:!0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",x):x()})();
