import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as L}from"./supabase-e9059105.js";let E=null,w=null,q=[],U=[],$=[],C="",B={},j=new Map;const b=r=>document.getElementById(r);function u(r){return String(r??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function H(r,a="info"){const s=b("hbAlertBox");s&&(s.textContent=r,s.className="p-3.5 rounded-2xl text-xs font-bold border ",a==="error"?s.className+="bg-red-50 border-red-200 text-red-800":a==="success"?s.className+="bg-emerald-50 border-emerald-200 text-emerald-800":s.className+="bg-blue-50 border-blue-200 text-blue-800",s.classList.remove("hidden"),setTimeout(()=>s.classList.add("hidden"),5e3))}async function O(){const r=new URLSearchParams(window.location.search),a=r.get("id")||r.get("event");if(a)return a;const s=window.location.hostname.toLowerCase();if(s.endsWith(".f1swimming.com")){const t=s.replace(".f1swimming.com","");if(t&&t!=="www"){const{data:n}=await L.from("events").select("id").eq("subdomain",t).single();if(n!=null&&n.id)return n.id}}return null}function G(r){const a=new Map;if(!Array.isArray(r)||r.length===0)return a;const s=[...r].sort((x,h)=>{const k=Number(x.event_number||0)-Number(h.event_number||0);return k!==0?k:Number(x.heat_number||0)-Number(h.heat_number||0)}),t=250;let n=2,d=22,g="";return s.forEach(x=>{const h=x.sesi||"Sesi Pagi";h!==g&&(d+=16,g=h);const k=Array.isArray(x.lanes_data)?x.lanes_data:[],S=15+Math.max(k.length,3)*6.4;d+S>t?(n+=1,d=20+S):d+=S;const N=Number(x.event_number);a.has(N)||a.set(N,n)}),a}function F(r){const a=String(r.f1_id||"").trim().toUpperCase();if(a)return`F1:${a}`;const s=String(r.nama_peserta||"").trim().toUpperCase(),t=String(r.kelompok_umur||"").trim().toUpperCase(),n=String(r.gender||"").trim().toUpperCase();return`NAME:${s}|${t}|${n}`}document.addEventListener("DOMContentLoaded",async()=>{if(E=await O(),!E){b("hbHeaderEvent").textContent="ID Event Tidak Ditemukan",H("Gunakan tautan resmi dari panitia (?id=...).","error");return}new URLSearchParams(window.location.search),b("btnToggleTmPanel").onclick=async()=>{var n,d;const r=b("panelAdminTm");if(!r.classList.contains("hidden")){r.classList.add("hidden");return}const{data:{session:a}}=await L.auth.getSession();if(a){r.classList.remove("hidden");return}const s=String(((n=w==null?void 0:w.config)==null?void 0:n.store_pin)||((d=w==null?void 0:w.config)==null?void 0:d.admin_pin)||"1234"),t=prompt("Masukkan PIN Panitia untuk mengedit Hasil Technical Meeting:");t!==null&&t.trim()===s?r.classList.remove("hidden"):t!==null&&H("PIN Panitia tidak sesuai.","error")},b("btnCloseTmPanel").onclick=()=>b("panelAdminTm").classList.add("hidden"),b("btnPrintHandbook").onclick=()=>{if(!C){H("Pilih nama klub terlebih dahulu sebelum mencetak PDF.","error");return}window.print()},b("inpClubLogoUpload").addEventListener("change",r=>{const a=r.target.files[0];if(!a||!C)return;const s=new FileReader;s.onload=t=>{B[C]=t.target.result,I(C)},s.readAsDataURL(a)}),b("btnResetClubLogo").onclick=()=>{C&&(delete B[C],b("inpClubLogoUpload").value="",I(C))},b("formSaveTm").addEventListener("submit",J),await V()});async function V(){var r;try{const[a,s,t]=await Promise.all([L.from("events").select("*").eq("id",E).single(),L.from("event_registrations").select("*").eq("event_id",E).eq("status_pembayaran","Lunas"),L.from("event_heats").select("*").eq("event_id",E).order("event_number",{ascending:!0})]);if(a.error||!a.data)throw new Error("Data event tidak ditemukan.");w=a.data,q=Array.isArray(s.data)?s.data:[],U=Array.isArray(t.data)?t.data:[],j=G(U),b("hbHeaderEvent").textContent=w.event_name||"EVENT RENANG";const n=((r=w.config)==null?void 0:r.tm_data)||{};if(b("inpTmDate").value=n.tm_date||"",b("inpTmWarmup").value=n.tm_warmup||"",b("inpTmNotes").value=n.tm_notes||"",b("inpTmLink").value=n.tm_link||"",n.tm_file_url){const d=b("lblCurrentTmFile");d.textContent=`✓ File terlampir: ${n.tm_file_name||"Materi_TM"}`,d.classList.remove("hidden")}W()}catch(a){H("Gagal memuat data handbook: "+a.message,"error")}}function W(){const r=new Map;q.forEach(t=>{const n=(t.klub_asal||"INDIVIDU").trim(),d=n.toUpperCase();r.has(d)||r.set(d,{key:d,name:n,logoUrl:t.logo_klub||t.club_logo||"",rows:[]});const g=r.get(d);!g.logoUrl&&(t.logo_klub||t.club_logo)&&(g.logoUrl=t.logo_klub||t.club_logo),g.rows.push(t)}),$=Array.from(r.values()).sort((t,n)=>t.name.localeCompare(n.name,"id")),b("hbBadgeTotalClubs").textContent=`${$.length} Klub Terdaftar`;const a=b("selectHandbookClub");if($.length===0){a.innerHTML='<option value="">Belum ada peserta Lunas terdaftar</option>';return}const s=new URLSearchParams(window.location.search).get("club");if(a.innerHTML='<option value="">-- Pilih Klub / Sekolah Kontingen --</option>'+$.map(t=>{const n=new Set(t.rows.map(F)).size;return`<option value="${u(t.key)}">${u(t.name)} (${n} Atlet)</option>`}).join(""),a.onchange=()=>{C=a.value,C&&I(C)},s){const t=$.find(n=>n.key===s.trim().toUpperCase());t&&(a.value=t.key,C=t.key,I(t.key))}}function z(r,a,s,t,n){const d=String(a||"").trim().toUpperCase(),g=String(s||"").trim().toUpperCase(),x=String(t||"").trim().toUpperCase(),h=String(n||"").trim().toUpperCase();for(const p of U){if(String(p.nomor_lomba||"").trim().toUpperCase()!==g||String(p.kelompok_umur||"").trim().toUpperCase()!==x||String(p.gender||"").trim().toUpperCase()!==h&&h!=="REGU/TIM")continue;const v=(Array.isArray(p.lanes_data)?p.lanes_data:[]).find(y=>y&&y.nama&&String(y.nama).trim().toUpperCase()===d);if(v){const y=Number(p.event_number);return{eventNumber:y,sesi:p.sesi||"Sesi Pagi",heatNumber:p.heat_number,totalHeats:p.total_heats,lane:v.lane,pageNumber:j.get(y)||"-"}}}const k=U.find(p=>String(p.nomor_lomba||"").trim().toUpperCase()===g&&String(p.kelompok_umur||"").trim().toUpperCase()===x&&String(p.gender||"").trim().toUpperCase()===h);if(k){const p=Number(k.event_number);return{eventNumber:p,sesi:k.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:k.total_heats||"-",lane:"-",pageNumber:j.get(p)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function I(r){const a=$.find(l=>l.key===r),s=b("handbookPrintArea");if(!a)return;const t=w.config||{},n=w.start_date||w.event_date||"";let d=n||"Jadwal Event";if(n){const l=new Date(n);isNaN(l.getTime())||(d=l.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}const g=[t.nama_kolam,w.kota,w.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",x=new Map;let h=0;a.rows.forEach(l=>{const A=F(l);x.has(A)||x.set(A,{nama:l.nama_peserta||"ATLET",f1_id:l.f1_id||"-",ku:l.kelompok_umur||"-",gender:l.gender||"-",events:[]});const T=x.get(A);(Array.isArray(l.nomor_lomba)?l.nomor_lomba:[]).forEach(c=>{const m=typeof c=="object"&&c!==null?c.gaya:c,o=typeof c=="object"&&c!==null&&c.seed_time||"NT";if(!m)return;h+=1;const i=z(a.key,l.nama_peserta,m,l.kelompok_umur,l.gender);T.events.push({nomor:m,seed_time:o,...i})})});const k=Array.from(x.values()).sort((l,A)=>l.nama.localeCompare(A.nama,"id"));k.forEach(l=>{l.events.sort((A,T)=>Number(A.eventNumber||9999)-Number(T.eventNumber||9999))}),b("hbStatusInfo").textContent=`Menampilkan Handbook ${a.name}: ${k.length} Atlet • ${h} Nomor Lomba.`;const p=B[a.key]||a.logoUrl,S=a.name.split(/\s+/).slice(0,2).map(l=>l[0]||"").join("").toUpperCase(),N=p?`<img src="${u(p)}" alt="${u(a.name)}" class="w-32 h-32 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:`<div class="w-28 h-28 mx-auto rounded-3xl bg-slate-900 text-amber-400 flex items-center justify-center text-3xl font-black tracking-wider shadow-md border-4 border-amber-400/40">${u(S||"CLUB")}</div>`,v=t.tm_data||{},y=String(v.tm_notes||"").split(`
`).map(l=>l.trim()).filter(Boolean),K=y.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${y.map(l=>`<li>${u(l.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Panitia dapat mengisi hasil TM melalui tombol <strong>"📝 Kelola Hasil TM"</strong> di bagian atas halaman ini.</p>
               </div>`,M=v.tm_link||v.tm_file_url?`<div class="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-2 text-xs">
                ${v.tm_link?`<a href="${u(v.tm_link)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold border border-blue-200">🔗 Link Materi TM: ${u(v.tm_link)}</a>`:""}
                ${v.tm_file_url?`<a href="${u(v.tm_file_url)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">📎 Lampiran Materi TM (${u(v.tm_file_name||"File")})</a>`:""}
               </div>`:"",D=k.map((l,A)=>{const T=l.events.map(e=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${e.eventNumber!=="-"?`#${e.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${u(e.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${u(e.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${e.heatNumber!=="-"?`Seri ${e.heatNumber}/${e.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${e.lane!=="-"?`Lint. ${e.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${u(e.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${e.pageNumber!=="-"?`Hal. ${e.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="avoid-break mb-5 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${A+1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${u(l.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${u(l.ku)} • ${u(l.gender)} • ID: ${u(l.f1_id)}</span>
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
                        ${u(w.event_name||"KEJUARAAN RENANG")}
                    </h1>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${u(d)} &nbsp;|&nbsp; 📍 ${u(g)}</p>
                </div>

                <div class="py-6 px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${N}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h2 class="text-2xl font-black text-slate-900 uppercase mt-0.5">${u(a.name)}</h2>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${k.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Atlet Lunas</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${h}</span>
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
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${u(w.event_name)} • Kontingen: ${u(a.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${u(v.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan & Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${u(v.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <h3 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan & Tata Tertib Perlombaan
                    </h3>
                    ${K}
                    ${M}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
                <span>${u(a.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <!-- HALAMAN 3+: DAFTAR ATLET TERDAFTAR & HALAMAN BUKU ACARA -->
        <div class="a4-sheet hb-page">
            <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h2 class="text-base font-black text-slate-900 uppercase">Daftar Atlet & Indeks Buku Acara</h2>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${u(a.name)} (${k.length} Atlet • ${h} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${U.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${D}
        </div>
    `}async function J(r){var s;r.preventDefault();const a=b("btnSubmitTm");a.disabled=!0,a.textContent="⏳ Menyimpan Hasil TM...";try{const{data:t,error:n}=await L.from("events").select("config").eq("id",E).single();if(n)throw n;const d=((s=t==null?void 0:t.config)==null?void 0:s.tm_data)||{};let g=d.tm_file_url||"",x=d.tm_file_name||"";const h=b("inpTmFile").files[0];if(h){const S=h.name.split(".").pop()||"pdf",N=`tm_${E}_${Date.now()}.${S}`,{error:v}=await L.storage.from("bukti-transaksi").upload(N,h,{upsert:!0});if(v)throw v;const{data:y}=L.storage.from("bukti-transaksi").getPublicUrl(N);g=y.publicUrl,x=h.name}const k={...(t==null?void 0:t.config)||(w==null?void 0:w.config)||{},tm_data:{tm_date:b("inpTmDate").value.trim(),tm_warmup:b("inpTmWarmup").value.trim(),tm_notes:b("inpTmNotes").value.trim(),tm_link:b("inpTmLink").value.trim(),tm_file_url:g,tm_file_name:x,updated_at:new Date().toISOString()}},{error:p}=await L.from("events").update({config:k}).eq("id",E);if(p)throw p;w.config=k,C&&I(C),H("Hasil Technical Meeting berhasil disimpan & otomatis tampil di semua Handbook Klub!","success")}catch(t){H("Gagal menyimpan hasil TM: "+t.message,"error")}finally{a.disabled=!1,a.textContent="💾 Simpan Hasil TM ke Semua Handbook Klub"}}window.__f1ResolvedClubLogo="";(function(){const a="btnKelolaHasilTM",s=new Map,t=new Map;let n=!1,d=!1,g="",x=!1;function h(e){return String(e||"").trim().toLowerCase().replace(/\s+/g," ")}async function k(){const e=new URLSearchParams(window.location.search),c=e.get("id")||e.get("event_id");if(c)return c;const m=window.location.hostname.toLowerCase();if(m.endsWith(".f1swimming.com")){const o=m.replace(".f1swimming.com","");if(o&&o!=="www"){const{data:i}=await L.from("events").select("id").eq("subdomain",o).maybeSingle();if(i!=null&&i.id)return i.id}}return null}async function p(){var c,m;const e=document.getElementById(a)||Array.from(document.querySelectorAll("button")).find(o=>/Kelola Hasil TM/i.test(o.textContent||""));e&&e.classList.add("hidden");try{const o=await k();if(!o)return;const{data:i}=await L.auth.getSession(),f=((m=(c=i==null?void 0:i.session)==null?void 0:c.user)==null?void 0:m.id)||null;if(!f)return;const{data:_}=await L.from("events").select("*").eq("id",o).maybeSingle();if(!_)return;if([_.user_id,_.creator_id,_.owner_id,_.created_by].filter(Boolean).map(P=>String(P)).includes(String(f)))n=!0;else{const{data:P}=await L.from("event_collaborators").select("id").eq("event_id",o).eq("user_id",f).maybeSingle();P&&(n=!0)}n&&e&&(e.classList.remove("hidden"),new URLSearchParams(window.location.search).get("admin")==="1"&&setTimeout(()=>e.click(),250))}catch(o){console.warn("[SCS Handbook] Verifikasi maker dilewati:",(o==null?void 0:o.message)||o)}}async function S(){try{const{data:e,error:c}=await L.from("clubs").select("*");if(c||!Array.isArray(e))return;s.clear(),e.forEach(o=>{const i=String(o.club_name||o.nama_klub||o.name||"").trim(),f=String(o.logo_url||o.logo||o.club_logo||o.image_url||o.avatar_url||"").trim();i&&f&&(s.set(i.toLowerCase(),f),s.set(h(i),f))});const m=v();m&&m.value&&await A(m.value)}catch(e){console.warn("[SCS Handbook] Gagal memuat logo klub:",(e==null?void 0:e.message)||e)}}async function N(e){if(!e)return"";if(e.startsWith("data:"))return e;if(t.has(e))return t.get(e);try{const c=await fetch(e,{mode:"cors"});if(!c.ok)throw new Error("HTTP "+c.status);const m=await c.blob(),o=await new Promise((i,f)=>{const _=new FileReader;_.onloadend=()=>i(String(_.result||"")),_.onerror=f,_.readAsDataURL(m)});if(o)return t.set(e,o),o}catch{}return e}function v(){return document.querySelector("select")}function y(){return document.querySelector('input[type="file"]')}function K(){return Array.from(document.querySelectorAll("button")).find(e=>e.textContent.trim().toLowerCase()==="reset")}function M({visible:e,thumbUrl:c,title:m,subtitle:o}){const i=document.getElementById("f1ClubLogoAutoBox"),f=document.getElementById("f1ClubLogoAutoThumb"),_=document.getElementById("f1ClubLogoAutoTitle"),R=document.getElementById("f1ClubLogoAutoSub");if(i){if(!e){i.classList.add("hidden");return}i.classList.remove("hidden"),_&&(_.textContent=m||""),R&&(R.textContent=o||""),f&&(c?(f.src=c,f.classList.remove("hidden")):f.classList.add("hidden"))}}function D(e){if(!e)return;Array.from(document.querySelectorAll("p, div, span")).filter(m=>m.children.length===0&&m.textContent.trim().toUpperCase()==="KONTINGEN / KLUB").forEach(m=>{const o=m.previousElementSibling;if(!o)return;const i=o.tagName==="IMG"?o:o.querySelector("img");if(i)i.src!==e&&(i.src=e);else{const f=document.createElement("img");f.src=e,f.alt="Logo Klub",f.className="w-24 h-24 object-contain mx-auto mb-3 rounded-2xl bg-white p-1.5 border border-slate-200 shadow-xs",o.replaceWith(f)}})}function l(){const e=v();if(e){x=!0;try{e.dispatchEvent(new Event("change",{bubbles:!0}))}finally{x=!1}}}async function A(e){const c=String(e||"").trim();if(!c){g="",window.__f1ResolvedClubLogo="",M({visible:!1});return}const m=s.get(c.toLowerCase())||s.get(h(c))||"";if(!m){g="",d||(window.__f1ResolvedClubLogo="",l(),M({visible:!0,thumbUrl:"",title:"Logo klub belum terdaftar di F1Swimming",subtitle:"Menggunakan inisial default — Anda tetap bisa upload manual di atas."}));return}g=await N(m)||m,d||(window.__f1ResolvedClubLogo=g,l(),setTimeout(()=>D(g),50),M({visible:!0,thumbUrl:g,title:"✅ Logo Resmi Klub Terdaftar F1Swimming",subtitle:"Otomatis dipasang ke Cover Handbook (upload file jika ingin mengganti sementara)."}))}function T(){p(),S();const e=v();e&&e.addEventListener("change",i=>{if(x)return;d=!1;const f=y();f&&(f.value=""),A(i.target.value)});const c=y();c&&c.addEventListener("change",i=>{var f,_;((_=(f=i.target)==null?void 0:f.files)==null?void 0:_.length)>0&&(d=!0,window.__f1ResolvedClubLogo="",M({visible:!0,thumbUrl:"",title:"🖼️ Menggunakan Logo Upload Manual",subtitle:"Klik Reset untuk kembali memakai logo resmi klub dari F1Swimming."}))});const m=K();m&&m.addEventListener("click",()=>{d=!1;const i=v();i&&i.value?setTimeout(()=>A(i.value),50):(window.__f1ResolvedClubLogo="",M({visible:!1}))}),new MutationObserver(()=>{!d&&g&&D(g)}).observe(document.body,{childList:!0,subtree:!0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",T):T()})();
