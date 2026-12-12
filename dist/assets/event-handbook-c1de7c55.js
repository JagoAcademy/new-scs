import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as y}from"./supabase-e9059105.js";let T=null,_=null,R=[],I=[],M=[],A="",B={},K=new Map;const b=s=>document.getElementById(s);function u(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function E(s,t="info"){const r=b("hbAlertBox");r&&(r.textContent=s,r.className="p-3.5 rounded-2xl text-xs font-bold border ",t==="error"?r.className+="bg-red-50 border-red-200 text-red-800":t==="success"?r.className+="bg-emerald-50 border-emerald-200 text-emerald-800":r.className+="bg-blue-50 border-blue-200 text-blue-800",r.classList.remove("hidden"),setTimeout(()=>r.classList.add("hidden"),5e3))}async function F(){const s=new URLSearchParams(window.location.search),t=s.get("id")||s.get("event");if(t)return t;const r=window.location.hostname.toLowerCase();if(r.endsWith(".f1swimming.com")){const e=r.replace(".f1swimming.com","");if(e&&e!=="www"){const{data:n}=await y.from("events").select("id").eq("subdomain",e).single();if(n!=null&&n.id)return n.id}}return null}function q(s){const t=new Map;if(!Array.isArray(s)||s.length===0)return t;const r=[...s].sort((x,h)=>{const k=Number(x.event_number||0)-Number(h.event_number||0);return k!==0?k:Number(x.heat_number||0)-Number(h.heat_number||0)}),e=250;let n=2,c=22,g="";return r.forEach(x=>{const h=x.sesi||"Sesi Pagi";h!==g&&(c+=16,g=h);const k=Array.isArray(x.lanes_data)?x.lanes_data:[],S=15+Math.max(k.length,3)*6.4;c+S>e?(n+=1,c=20+S):c+=S;const C=Number(x.event_number);t.has(C)||t.set(C,n)}),t}function j(s){const t=String(s.f1_id||"").trim().toUpperCase();if(t)return`F1:${t}`;const r=String(s.nama_peserta||"").trim().toUpperCase(),e=String(s.kelompok_umur||"").trim().toUpperCase(),n=String(s.gender||"").trim().toUpperCase();return`NAME:${r}|${e}|${n}`}document.addEventListener("DOMContentLoaded",async()=>{if(T=await F(),!T){b("hbHeaderEvent").textContent="ID Event Tidak Ditemukan",E("Gunakan tautan resmi dari panitia (?id=...).","error");return}new URLSearchParams(window.location.search),b("btnToggleTmPanel").onclick=async()=>{var n,c;const s=b("panelAdminTm");if(!s.classList.contains("hidden")){s.classList.add("hidden");return}const{data:{session:t}}=await y.auth.getSession();if(t){s.classList.remove("hidden");return}const r=String(((n=_==null?void 0:_.config)==null?void 0:n.store_pin)||((c=_==null?void 0:_.config)==null?void 0:c.admin_pin)||"1234"),e=prompt("Masukkan PIN Panitia untuk mengedit Hasil Technical Meeting:");e!==null&&e.trim()===r?s.classList.remove("hidden"):e!==null&&E("PIN Panitia tidak sesuai.","error")},b("btnCloseTmPanel").onclick=()=>b("panelAdminTm").classList.add("hidden"),b("btnPrintHandbook").onclick=()=>{if(!A){E("Pilih nama klub terlebih dahulu sebelum mencetak PDF.","error");return}window.print()},b("inpClubLogoUpload").addEventListener("change",s=>{const t=s.target.files[0];if(!t||!A)return;const r=new FileReader;r.onload=e=>{B[A]=e.target.result,U(A)},r.readAsDataURL(t)}),b("btnResetClubLogo").onclick=()=>{A&&(delete B[A],b("inpClubLogoUpload").value="",U(A))},b("formSaveTm").addEventListener("submit",W),await O()});async function O(){var s;try{const[t,r,e]=await Promise.all([y.from("events").select("*").eq("id",T).single(),y.from("event_registrations").select("*").eq("event_id",T).eq("status_pembayaran","Lunas"),y.from("event_heats").select("*").eq("event_id",T).order("event_number",{ascending:!0})]);if(t.error||!t.data)throw new Error("Data event tidak ditemukan.");_=t.data,R=Array.isArray(r.data)?r.data:[],I=Array.isArray(e.data)?e.data:[],K=q(I),b("hbHeaderEvent").textContent=_.event_name||"EVENT RENANG";const n=((s=_.config)==null?void 0:s.tm_data)||{};if(b("inpTmDate").value=n.tm_date||"",b("inpTmWarmup").value=n.tm_warmup||"",b("inpTmNotes").value=n.tm_notes||"",b("inpTmLink").value=n.tm_link||"",n.tm_file_url){const c=b("lblCurrentTmFile");c.textContent=`✓ File terlampir: ${n.tm_file_name||"Materi_TM"}`,c.classList.remove("hidden")}G()}catch(t){E("Gagal memuat data handbook: "+t.message,"error")}}function G(){const s=new Map;R.forEach(e=>{const n=(e.klub_asal||"INDIVIDU").trim(),c=n.toUpperCase();s.has(c)||s.set(c,{key:c,name:n,logoUrl:e.logo_klub||e.club_logo||"",rows:[]});const g=s.get(c);!g.logoUrl&&(e.logo_klub||e.club_logo)&&(g.logoUrl=e.logo_klub||e.club_logo),g.rows.push(e)}),M=Array.from(s.values()).sort((e,n)=>e.name.localeCompare(n.name,"id")),b("hbBadgeTotalClubs").textContent=`${M.length} Klub Terdaftar`;const t=b("selectHandbookClub");if(M.length===0){t.innerHTML='<option value="">Belum ada peserta Lunas terdaftar</option>';return}const r=new URLSearchParams(window.location.search).get("club");if(t.innerHTML='<option value="">-- Pilih Klub / Sekolah Kontingen --</option>'+M.map(e=>{const n=new Set(e.rows.map(j)).size;return`<option value="${u(e.key)}">${u(e.name)} (${n} Atlet)</option>`}).join(""),t.onchange=()=>{A=t.value,A&&U(A)},r){const e=M.find(n=>n.key===r.trim().toUpperCase());e&&(t.value=e.key,A=e.key,U(e.key))}}function V(s,t,r,e,n){const c=String(t||"").trim().toUpperCase(),g=String(r||"").trim().toUpperCase(),x=String(e||"").trim().toUpperCase(),h=String(n||"").trim().toUpperCase();for(const p of I){if(String(p.nomor_lomba||"").trim().toUpperCase()!==g||String(p.kelompok_umur||"").trim().toUpperCase()!==x||String(p.gender||"").trim().toUpperCase()!==h&&h!=="REGU/TIM")continue;const w=(Array.isArray(p.lanes_data)?p.lanes_data:[]).find(L=>L&&L.nama&&String(L.nama).trim().toUpperCase()===c);if(w){const L=Number(p.event_number);return{eventNumber:L,sesi:p.sesi||"Sesi Pagi",heatNumber:p.heat_number,totalHeats:p.total_heats,lane:w.lane,pageNumber:K.get(L)||"-"}}}const k=I.find(p=>String(p.nomor_lomba||"").trim().toUpperCase()===g&&String(p.kelompok_umur||"").trim().toUpperCase()===x&&String(p.gender||"").trim().toUpperCase()===h);if(k){const p=Number(k.event_number);return{eventNumber:p,sesi:k.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:k.total_heats||"-",lane:"-",pageNumber:K.get(p)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function U(s){const t=M.find(l=>l.key===s),r=b("handbookPrintArea");if(!t)return;const e=_.config||{},n=_.start_date||_.event_date||"";let c=n||"Jadwal Event";if(n){const l=new Date(n);isNaN(l.getTime())||(c=l.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}const g=[e.nama_kolam,_.kota,_.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",x=new Map;let h=0;t.rows.forEach(l=>{const a=j(l);x.has(a)||x.set(a,{nama:l.nama_peserta||"ATLET",f1_id:l.f1_id||"-",ku:l.kelompok_umur||"-",gender:l.gender||"-",events:[]});const m=x.get(a);(Array.isArray(l.nomor_lomba)?l.nomor_lomba:[]).forEach(i=>{const d=typeof i=="object"&&i!==null?i.gaya:i,f=typeof i=="object"&&i!==null&&i.seed_time||"NT";if(!d)return;h+=1;const v=V(t.key,l.nama_peserta,d,l.kelompok_umur,l.gender);m.events.push({nomor:d,seed_time:f,...v})})});const k=Array.from(x.values()).sort((l,a)=>l.nama.localeCompare(a.nama,"id"));k.forEach(l=>{l.events.sort((a,m)=>Number(a.eventNumber||9999)-Number(m.eventNumber||9999))}),b("hbStatusInfo").textContent=`Menampilkan Handbook ${t.name}: ${k.length} Atlet • ${h} Nomor Lomba.`;const p=B[t.key]||t.logoUrl,S=t.name.split(/\s+/).slice(0,2).map(l=>l[0]||"").join("").toUpperCase(),C=p?`<img src="${u(p)}" alt="${u(t.name)}" class="w-32 h-32 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:`<div class="w-28 h-28 mx-auto rounded-3xl bg-slate-900 text-amber-400 flex items-center justify-center text-3xl font-black tracking-wider shadow-md border-4 border-amber-400/40">${u(S||"CLUB")}</div>`,w=e.tm_data||{},L=String(w.tm_notes||"").split(`
`).map(l=>l.trim()).filter(Boolean),N=L.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${L.map(l=>`<li>${u(l.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Panitia dapat mengisi hasil TM melalui tombol <strong>"📝 Kelola Hasil TM"</strong> di bagian atas halaman ini.</p>
               </div>`,D=w.tm_link||w.tm_file_url?`<div class="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-2 text-xs">
                ${w.tm_link?`<a href="${u(w.tm_link)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold border border-blue-200">🔗 Link Materi TM: ${u(w.tm_link)}</a>`:""}
                ${w.tm_file_url?`<a href="${u(w.tm_file_url)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">📎 Lampiran Materi TM (${u(w.tm_file_name||"File")})</a>`:""}
               </div>`:"",H=k.map((l,a)=>{const m=l.events.map(o=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${o.eventNumber!=="-"?`#${o.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${u(o.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${u(o.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${o.heatNumber!=="-"?`Seri ${o.heatNumber}/${o.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${o.lane!=="-"?`Lint. ${o.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${u(o.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${o.pageNumber!=="-"?`Hal. ${o.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="avoid-break mb-5 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${a+1}</span>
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
                    <tbody>${m}</tbody>
                </table>
            </div>`}).join("");r.innerHTML=`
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
                        ${u(_.event_name||"KEJUARAAN RENANG")}
                    </h1>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${u(c)} &nbsp;|&nbsp; 📍 ${u(g)}</p>
                </div>

                <div class="py-6 px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${C}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h2 class="text-2xl font-black text-slate-900 uppercase mt-0.5">${u(t.name)}</h2>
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
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${u(_.event_name)} • Kontingen: ${u(t.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${u(w.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan & Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${u(w.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <h3 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan & Tata Tertib Perlombaan
                    </h3>
                    ${N}
                    ${D}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
                <span>${u(t.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <!-- HALAMAN 3+: DAFTAR ATLET TERDAFTAR & HALAMAN BUKU ACARA -->
        <div class="a4-sheet hb-page">
            <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h2 class="text-base font-black text-slate-900 uppercase">Daftar Atlet & Indeks Buku Acara</h2>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${u(t.name)} (${k.length} Atlet • ${h} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${I.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${H}
        </div>
    `}async function W(s){var r;s.preventDefault();const t=b("btnSubmitTm");t.disabled=!0,t.textContent="⏳ Menyimpan Hasil TM...";try{const{data:e,error:n}=await y.from("events").select("config").eq("id",T).single();if(n)throw n;const c=((r=e==null?void 0:e.config)==null?void 0:r.tm_data)||{};let g=c.tm_file_url||"",x=c.tm_file_name||"";const h=b("inpTmFile").files[0];if(h){const S=h.name.split(".").pop()||"pdf",C=`tm_${T}_${Date.now()}.${S}`,{error:w}=await y.storage.from("bukti-transaksi").upload(C,h,{upsert:!0});if(w)throw w;const{data:L}=y.storage.from("bukti-transaksi").getPublicUrl(C);g=L.publicUrl,x=h.name}const k={...(e==null?void 0:e.config)||(_==null?void 0:_.config)||{},tm_data:{tm_date:b("inpTmDate").value.trim(),tm_warmup:b("inpTmWarmup").value.trim(),tm_notes:b("inpTmNotes").value.trim(),tm_link:b("inpTmLink").value.trim(),tm_file_url:g,tm_file_name:x,updated_at:new Date().toISOString()}},{error:p}=await y.from("events").update({config:k}).eq("id",T);if(p)throw p;_.config=k,A&&U(A),E("Hasil Technical Meeting berhasil disimpan & otomatis tampil di semua Handbook Klub!","success")}catch(e){E("Gagal menyimpan hasil TM: "+e.message,"error")}finally{t.disabled=!1,t.textContent="💾 Simpan Hasil TM ke Semua Handbook Klub"}}window.__hbInternalBridge={setLogoDataUrl(s){},reRender(){try{U()}catch{}}};(function(){const t="btnToggleTmPanel",r=new Map,e=new Map;let n=!1,c=!1,g="";function x(a){return String(a||"").trim().toLowerCase().replace(/\s+/g," ")}async function h(){const a=new URLSearchParams(window.location.search),m=a.get("id")||a.get("event_id");if(m)return m;const o=window.location.hostname.toLowerCase();if(o.endsWith(".f1swimming.com")){const i=o.replace(".f1swimming.com","");if(i&&i!=="www"){const{data:d}=await y.from("events").select("id").eq("subdomain",i).maybeSingle();if(d!=null&&d.id)return d.id}}return null}async function k(){var m,o;const a=document.getElementById(t);a&&a.classList.add("hidden");try{const i=await h();if(!i)return;const{data:d}=await y.auth.getSession(),f=((o=(m=d==null?void 0:d.session)==null?void 0:m.user)==null?void 0:o.id)||null;if(!f)return;const{data:v}=await y.from("events").select("*").eq("id",i).maybeSingle();if(!v)return;if([v.user_id,v.creator_id,v.owner_id,v.created_by].filter(Boolean).map(P=>String(P)).includes(String(f)))n=!0;else{const{data:P}=await y.from("event_collaborators").select("id").eq("event_id",i).eq("user_id",f).maybeSingle();P&&(n=!0)}n&&a&&(a.classList.remove("hidden"),new URLSearchParams(window.location.search).get("admin")==="1"&&setTimeout(()=>a.click(),250))}catch(i){console.warn("[SCS Handbook] Verifikasi maker dilewati:",(i==null?void 0:i.message)||i)}}async function p(){try{const{data:a,error:m}=await y.from("clubs").select("*");if(m||!Array.isArray(a))return;r.clear(),a.forEach(i=>{const d=String(i.club_name||i.nama_klub||i.name||"").trim(),f=String(i.logo_url||i.logo||i.club_logo||i.image_url||i.avatar_url||"").trim();d&&f&&(r.set(d.toLowerCase(),f),r.set(x(d),f))});const o=C();o&&o.value&&await H(o.value)}catch(a){console.warn("[SCS Handbook] Gagal memuat logo klub:",(a==null?void 0:a.message)||a)}}async function S(a){if(!a)return"";if(a.startsWith("data:"))return a;if(e.has(a))return e.get(a);try{const m=await fetch(a,{mode:"cors"});if(!m.ok)throw new Error("HTTP "+m.status);const o=await m.blob(),i=await new Promise((d,f)=>{const v=new FileReader;v.onloadend=()=>d(String(v.result||"")),v.onerror=f,v.readAsDataURL(o)});if(i)return e.set(a,i),i}catch{}return a}function C(){return document.querySelector("select")}function w(){return document.querySelector('input[type="file"]')}function L(){return Array.from(document.querySelectorAll("button")).find(a=>a.textContent.trim().toLowerCase()==="reset")}function N({visible:a,thumbUrl:m,title:o,subtitle:i}){const d=document.getElementById("f1ClubLogoAutoBox"),f=document.getElementById("f1ClubLogoAutoThumb"),v=document.getElementById("f1ClubLogoAutoTitle"),$=document.getElementById("f1ClubLogoAutoSub");if(d){if(!a){d.classList.add("hidden");return}d.classList.remove("hidden"),v&&(v.textContent=o||""),$&&($.textContent=i||""),f&&(m?(f.src=m,f.classList.remove("hidden")):f.classList.add("hidden"))}}function D(a){if(!a)return;document.querySelectorAll('#coverClubLogo, #handbookCoverLogo, img[alt*="Logo Klub" i], img[alt*="Cover" i]').forEach(o=>{o.id!=="f1ClubLogoAutoThumb"&&(o.src=a,o.classList.remove("hidden"))})}async function H(a){var d,f,v,$;const m=String(a||"").trim();if(!m){g="",N({visible:!1});return}const o=r.get(m.toLowerCase())||r.get(x(m))||"";if(!o){g="",c||((d=window.__hbInternalBridge)==null||d.setLogoDataUrl(""),(f=window.__hbInternalBridge)==null||f.reRender(),N({visible:!0,thumbUrl:"",title:"Logo klub belum terdaftar di F1Swimming",subtitle:"Menggunakan emblem default — Anda tetap bisa upload manual di atas."}));return}g=await S(o)||o,c||((v=window.__hbInternalBridge)==null||v.setLogoDataUrl(g),($=window.__hbInternalBridge)==null||$.reRender(),setTimeout(()=>D(g),60),N({visible:!0,thumbUrl:g,title:"✅ Logo Resmi Klub Terdaftar F1Swimming",subtitle:"Otomatis dipasang ke Cover Handbook (upload file jika ingin mengganti sementara)."}))}function l(){k(),p();const a=C();a&&a.addEventListener("change",d=>{c=!1;const f=w();f&&(f.value=""),H(d.target.value)});const m=w();m&&m.addEventListener("change",d=>{var f,v;((v=(f=d.target)==null?void 0:f.files)==null?void 0:v.length)>0&&(c=!0,N({visible:!0,thumbUrl:"",title:"🖼️ Menggunakan Logo Upload Manual",subtitle:"Klik Reset untuk kembali memakai logo resmi klub dari F1Swimming."}))});const o=L();o&&o.addEventListener("click",()=>{c=!1;const d=C();d&&d.value?setTimeout(()=>H(d.value),50):N({visible:!1})}),new MutationObserver(()=>{!c&&g&&D(g)}).observe(document.body,{childList:!0,subtree:!0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",l):l()})();
