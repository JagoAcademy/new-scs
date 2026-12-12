import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as w}from"./supabase-e9059105.js";let L=null,h=null,I=[],H=[],$=[],y="",U={},P=new Map;const m=r=>document.getElementById(r);function d(r){return String(r??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function M(r,e="info"){const o=m("hbAlertBox");o&&(o.textContent=r,o.className="p-3.5 rounded-2xl text-xs font-bold border ",e==="error"?o.className+="bg-red-50 border-red-200 text-red-800":e==="success"?o.className+="bg-emerald-50 border-emerald-200 text-emerald-800":o.className+="bg-blue-50 border-blue-200 text-blue-800",o.classList.remove("hidden"),setTimeout(()=>o.classList.add("hidden"),5e3))}async function R(){const r=new URLSearchParams(window.location.search),e=r.get("id")||r.get("event");if(e)return e;const o=window.location.hostname.toLowerCase();if(o.endsWith(".f1swimming.com")){const t=o.replace(".f1swimming.com","");if(t&&t!=="www"){const{data:s}=await w.from("events").select("id").eq("subdomain",t).single();if(s!=null&&s.id)return s.id}}return null}function j(r){const e=new Map;if(!Array.isArray(r)||r.length===0)return e;const o=[...r].sort((f,b)=>{const g=Number(f.event_number||0)-Number(b.event_number||0);return g!==0?g:Number(f.heat_number||0)-Number(b.heat_number||0)}),t=250;let s=2,i=22,_="";return o.forEach(f=>{const b=f.sesi||"Sesi Pagi";b!==_&&(i+=16,_=b);const g=Array.isArray(f.lanes_data)?f.lanes_data:[],A=15+Math.max(g.length,3)*6.4;i+A>t?(s+=1,i=20+A):i+=A;const N=Number(f.event_number);e.has(N)||e.set(N,s)}),e}function D(r){const e=String(r.f1_id||"").trim().toUpperCase();if(e)return`F1:${e}`;const o=String(r.nama_peserta||"").trim().toUpperCase(),t=String(r.kelompok_umur||"").trim().toUpperCase(),s=String(r.gender||"").trim().toUpperCase();return`NAME:${o}|${t}|${s}`}document.addEventListener("DOMContentLoaded",async()=>{if(L=await R(),!L){m("hbHeaderEvent").textContent="ID Event Tidak Ditemukan",M("Gunakan tautan resmi dari panitia (?id=...).","error");return}new URLSearchParams(window.location.search),m("btnToggleTmPanel").onclick=async()=>{var s,i;const r=m("panelAdminTm");if(!r.classList.contains("hidden")){r.classList.add("hidden");return}const{data:{session:e}}=await w.auth.getSession();if(e){r.classList.remove("hidden");return}const o=String(((s=h==null?void 0:h.config)==null?void 0:s.store_pin)||((i=h==null?void 0:h.config)==null?void 0:i.admin_pin)||"1234"),t=prompt("Masukkan PIN Panitia untuk mengedit Hasil Technical Meeting:");t!==null&&t.trim()===o?r.classList.remove("hidden"):t!==null&&M("PIN Panitia tidak sesuai.","error")},m("btnCloseTmPanel").onclick=()=>m("panelAdminTm").classList.add("hidden"),m("btnPrintHandbook").onclick=()=>{if(!y){M("Pilih nama klub terlebih dahulu sebelum mencetak PDF.","error");return}window.print()},m("inpClubLogoUpload").addEventListener("change",r=>{const e=r.target.files[0];if(!e||!y)return;const o=new FileReader;o.onload=t=>{U[y]=t.target.result,S(y)},o.readAsDataURL(e)}),m("btnResetClubLogo").onclick=()=>{y&&(delete U[y],m("inpClubLogoUpload").value="",S(y))},m("formSaveTm").addEventListener("submit",O),await q()});async function q(){var r;try{const[e,o,t]=await Promise.all([w.from("events").select("*").eq("id",L).single(),w.from("event_registrations").select("*").eq("event_id",L).eq("status_pembayaran","Lunas"),w.from("event_heats").select("*").eq("event_id",L).order("event_number",{ascending:!0})]);if(e.error||!e.data)throw new Error("Data event tidak ditemukan.");h=e.data,I=Array.isArray(o.data)?o.data:[],H=Array.isArray(t.data)?t.data:[],P=j(H),m("hbHeaderEvent").textContent=h.event_name||"EVENT RENANG";const s=((r=h.config)==null?void 0:r.tm_data)||{};if(m("inpTmDate").value=s.tm_date||"",m("inpTmWarmup").value=s.tm_warmup||"",m("inpTmNotes").value=s.tm_notes||"",m("inpTmLink").value=s.tm_link||"",s.tm_file_url){const i=m("lblCurrentTmFile");i.textContent=`✓ File terlampir: ${s.tm_file_name||"Materi_TM"}`,i.classList.remove("hidden")}F()}catch(e){M("Gagal memuat data handbook: "+e.message,"error")}}function F(){const r=new Map;I.forEach(t=>{const s=(t.klub_asal||"INDIVIDU").trim(),i=s.toUpperCase();r.has(i)||r.set(i,{key:i,name:s,logoUrl:t.logo_klub||t.club_logo||"",rows:[]});const _=r.get(i);!_.logoUrl&&(t.logo_klub||t.club_logo)&&(_.logoUrl=t.logo_klub||t.club_logo),_.rows.push(t)}),$=Array.from(r.values()).sort((t,s)=>t.name.localeCompare(s.name,"id")),m("hbBadgeTotalClubs").textContent=`${$.length} Klub Terdaftar`;const e=m("selectHandbookClub");if($.length===0){e.innerHTML='<option value="">Belum ada peserta Lunas terdaftar</option>';return}const o=new URLSearchParams(window.location.search).get("club");if(e.innerHTML='<option value="">-- Pilih Klub / Sekolah Kontingen --</option>'+$.map(t=>{const s=new Set(t.rows.map(D)).size;return`<option value="${d(t.key)}">${d(t.name)} (${s} Atlet)</option>`}).join(""),e.onchange=()=>{y=e.value,y&&S(y)},o){const t=$.find(s=>s.key===o.trim().toUpperCase());t&&(e.value=t.key,y=t.key,S(t.key))}}function G(r,e,o,t,s){const i=String(e||"").trim().toUpperCase(),_=String(o||"").trim().toUpperCase(),f=String(t||"").trim().toUpperCase(),b=String(s||"").trim().toUpperCase();for(const u of H){if(String(u.nomor_lomba||"").trim().toUpperCase()!==_||String(u.kelompok_umur||"").trim().toUpperCase()!==f||String(u.gender||"").trim().toUpperCase()!==b&&b!=="REGU/TIM")continue;const a=(Array.isArray(u.lanes_data)?u.lanes_data:[]).find(l=>l&&l.nama&&String(l.nama).trim().toUpperCase()===i);if(a){const l=Number(u.event_number);return{eventNumber:l,sesi:u.sesi||"Sesi Pagi",heatNumber:u.heat_number,totalHeats:u.total_heats,lane:a.lane,pageNumber:P.get(l)||"-"}}}const g=H.find(u=>String(u.nomor_lomba||"").trim().toUpperCase()===_&&String(u.kelompok_umur||"").trim().toUpperCase()===f&&String(u.gender||"").trim().toUpperCase()===b);if(g){const u=Number(g.event_number);return{eventNumber:u,sesi:g.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:g.total_heats||"-",lane:"-",pageNumber:P.get(u)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function S(r){const e=$.find(n=>n.key===r),o=m("handbookPrintArea");if(!e)return;const t=h.config||{},s=h.start_date||h.event_date||"";let i=s||"Jadwal Event";if(s){const n=new Date(s);isNaN(n.getTime())||(i=n.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}const _=[t.nama_kolam,h.kota,h.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",f=new Map;let b=0;e.rows.forEach(n=>{const x=D(n);f.has(x)||f.set(x,{nama:n.nama_peserta||"ATLET",f1_id:n.f1_id||"-",ku:n.kelompok_umur||"-",gender:n.gender||"-",events:[]});const T=f.get(x);(Array.isArray(n.nomor_lomba)?n.nomor_lomba:[]).forEach(C=>{const E=typeof C=="object"&&C!==null?C.gaya:C,K=typeof C=="object"&&C!==null&&C.seed_time||"NT";if(!E)return;b+=1;const B=G(e.key,n.nama_peserta,E,n.kelompok_umur,n.gender);T.events.push({nomor:E,seed_time:K,...B})})});const g=Array.from(f.values()).sort((n,x)=>n.nama.localeCompare(x.nama,"id"));g.forEach(n=>{n.events.sort((x,T)=>Number(x.eventNumber||9999)-Number(T.eventNumber||9999))}),m("hbStatusInfo").textContent=`Menampilkan Handbook ${e.name}: ${g.length} Atlet • ${b} Nomor Lomba.`;const u=U[e.key]||e.logoUrl,A=e.name.split(/\s+/).slice(0,2).map(n=>n[0]||"").join("").toUpperCase(),N=u?`<img src="${d(u)}" alt="${d(e.name)}" class="w-32 h-32 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:`<div class="w-28 h-28 mx-auto rounded-3xl bg-slate-900 text-amber-400 flex items-center justify-center text-3xl font-black tracking-wider shadow-md border-4 border-amber-400/40">${d(A||"CLUB")}</div>`,a=t.tm_data||{},l=String(a.tm_notes||"").split(`
`).map(n=>n.trim()).filter(Boolean),p=l.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${l.map(n=>`<li>${d(n.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Panitia dapat mengisi hasil TM melalui tombol <strong>"📝 Kelola Hasil TM"</strong> di bagian atas halaman ini.</p>
               </div>`,c=a.tm_link||a.tm_file_url?`<div class="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-2 text-xs">
                ${a.tm_link?`<a href="${d(a.tm_link)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold border border-blue-200">🔗 Link Materi TM: ${d(a.tm_link)}</a>`:""}
                ${a.tm_file_url?`<a href="${d(a.tm_file_url)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">📎 Lampiran Materi TM (${d(a.tm_file_name||"File")})</a>`:""}
               </div>`:"",v=g.map((n,x)=>{const T=n.events.map(k=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${k.eventNumber!=="-"?`#${k.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${d(k.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${d(k.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${k.heatNumber!=="-"?`Seri ${k.heatNumber}/${k.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${k.lane!=="-"?`Lint. ${k.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${d(k.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${k.pageNumber!=="-"?`Hal. ${k.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="avoid-break mb-5 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${x+1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${d(n.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${d(n.ku)} • ${d(n.gender)} • ID: ${d(n.f1_id)}</span>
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
                    <tbody>${T}</tbody>
                </table>
            </div>`}).join("");o.innerHTML=`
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
                        ${d(h.event_name||"KEJUARAAN RENANG")}
                    </h1>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${d(i)} &nbsp;|&nbsp; 📍 ${d(_)}</p>
                </div>

                <div class="py-6 px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${N}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h2 class="text-2xl font-black text-slate-900 uppercase mt-0.5">${d(e.name)}</h2>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${g.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Registered</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${b}</span>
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
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${d(h.event_name)} • Kontingen: ${d(e.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${d(a.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan & Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${d(a.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <h3 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan & Tata Tertib Perlombaan
                    </h3>
                    ${p}
                    ${c}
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
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${d(e.name)} (${g.length} Atlet • ${b} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${H.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${v}
        </div>
    `}async function O(r){var o;r.preventDefault();const e=m("btnSubmitTm");e.disabled=!0,e.textContent="⏳ Menyimpan Hasil TM...";try{const{data:t,error:s}=await w.from("events").select("config").eq("id",L).single();if(s)throw s;const i=((o=t==null?void 0:t.config)==null?void 0:o.tm_data)||{};let _=i.tm_file_url||"",f=i.tm_file_name||"";const b=m("inpTmFile").files[0];if(b){const A=b.name.split(".").pop()||"pdf",N=`tm_${L}_${Date.now()}.${A}`,{error:a}=await w.storage.from("bukti-transaksi").upload(N,b,{upsert:!0});if(a)throw a;const{data:l}=w.storage.from("bukti-transaksi").getPublicUrl(N);_=l.publicUrl,f=b.name}const g={...(t==null?void 0:t.config)||(h==null?void 0:h.config)||{},tm_data:{tm_date:m("inpTmDate").value.trim(),tm_warmup:m("inpTmWarmup").value.trim(),tm_notes:m("inpTmNotes").value.trim(),tm_link:m("inpTmLink").value.trim(),tm_file_url:_,tm_file_name:f,updated_at:new Date().toISOString()}},{error:u}=await w.from("events").update({config:g}).eq("id",L);if(u)throw u;h.config=g,y&&S(y),M("Hasil Technical Meeting berhasil disimpan & otomatis tampil di semua Handbook Klub!","success")}catch(t){M("Gagal menyimpan hasil TM: "+t.message,"error")}finally{e.disabled=!1,e.textContent="💾 Simpan Hasil TM ke Semua Handbook Klub"}}(function(){const e=new Map,o=new Map;let t=!1;function s(a){return String(a||"").trim().toLowerCase().replace(/\s+/g," ")}function i(a){if(typeof S=="function")try{S()}catch{}}async function _(){const a=new URLSearchParams(window.location.search),l=a.get("id")||a.get("event_id");if(l)return l;const p=window.location.hostname.toLowerCase();if(p.endsWith(".f1swimming.com")){const c=p.replace(".f1swimming.com","");if(c&&c!=="www"){const{data:v}=await w.from("events").select("id").eq("subdomain",c).maybeSingle();if(v!=null&&v.id)return v.id}}return null}async function f(){var l,p;const a=document.getElementById("btnKelolaHasilTM")||Array.from(document.querySelectorAll("button")).find(c=>/Kelola Hasil TM/i.test(c.textContent||""));a&&a.classList.add("hidden");try{const c=await _();if(!c)return;const{data:v}=await w.auth.getSession(),n=((p=(l=v==null?void 0:v.session)==null?void 0:l.user)==null?void 0:p.id)||null;if(!n)return;const{data:x}=await w.from("events").select("*").eq("id",c).maybeSingle();if(!x)return;if([x.user_id,x.creator_id,x.owner_id,x.created_by].filter(Boolean).map(k=>String(k)).includes(String(n)))t=!0;else{const{data:k}=await w.from("event_collaborators").select("id").eq("event_id",c).eq("user_id",n).maybeSingle();k&&(t=!0)}t&&a&&(a.classList.remove("hidden"),new URLSearchParams(window.location.search).get("admin")==="1"&&setTimeout(()=>a.click(),250))}catch{}}async function b(){try{const{data:a,error:l}=await w.from("clubs").select("*");if(l||!Array.isArray(a))return;e.clear(),a.forEach(c=>{const v=String(c.club_name||c.nama_klub||c.name||"").trim(),n=String(c.logo_url||c.logo||c.club_logo||c.image_url||c.avatar_url||"").trim();v&&n&&(e.set(v.toLowerCase(),n),e.set(s(v),n))});const p=document.querySelector("select");p&&p.value&&await A(p.value)}catch(a){console.warn("[SCS Handbook] Gagal load logo clubs:",(a==null?void 0:a.message)||a)}}async function g(a){if(!a)return"";if(a.startsWith("data:"))return a;if(o.has(a))return o.get(a);try{const l=await fetch(a,{mode:"cors"});if(!l.ok)throw new Error("HTTP "+l.status);const p=await l.blob(),c=await new Promise((v,n)=>{const x=new FileReader;x.onloadend=()=>v(String(x.result||"")),x.onerror=n,x.readAsDataURL(p)});if(c)return o.set(a,c),c}catch{}return a}function u(){Array.from(document.querySelectorAll("p, div, span")).filter(l=>l.children.length===0&&l.textContent.trim().toUpperCase()==="KONTINGEN / KLUB").forEach(l=>{const p=l.previousElementSibling;if(!p)return;const c=p.tagName==="IMG"||p.querySelector("img"),v=p.textContent.trim();!c&&v.length>0&&v.length<=3&&p.remove()})}async function A(a){const l=String(a||"").trim();if(!l){i();return}const p=e.get(l.toLowerCase())||e.get(s(l))||"";if(!p){i(),setTimeout(u,20);return}i(),await g(p)&&i()}function N(){f(),b();const a=document.querySelector("select");a&&a.addEventListener("change",p=>{A(p.target.value)}),new MutationObserver(()=>u()).observe(document.body,{childList:!0,subtree:!0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",N):N()})();
