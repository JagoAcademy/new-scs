import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as u}from"./supabase-e9059105.js";let m=null;document.addEventListener("DOMContentLoaded",async()=>{var o;const{data:{session:i},error:l}=await u.auth.getSession();if(l||!i){window.location.href="/auth.html";return}if(m=new URLSearchParams(window.location.search).get("id"),!m){alert("ID Event tidak ditemukan!");return}document.getElementById("btnBack").href=`/event-dashboard.html?id=${m}`;const{data:r}=await u.from("events").select("event_tier, is_pro").eq("id",m).single();r!=null&&r.is_pro||String((r==null?void 0:r.event_tier)||"").toUpperCase(),window.tutupPaywallHeat=function(){const e=document.getElementById("paywallOverlayHeat");e&&(e.classList.add("hidden"),e.classList.remove("flex"))},(o=document.getElementById("btnAcakSemuaNT"))==null||o.addEventListener("click",()=>{window.acakPosisiNT(null)}),document.getElementById("btnLoadHeat").addEventListener("click",p),document.getElementById("btnSaveFormasi").addEventListener("click",f),Sortable.create(document.getElementById("gudangKosong"),{group:{name:"shared-heats",pull:"clone",put:!1},animation:200,sort:!1}),Sortable.create(document.getElementById("gudangAtlet"),{group:{name:"shared-heats",pull:!0,put:!0},animation:200,ghostClass:"ghost-drop"})});async function p(){const i=document.getElementById("heatContainerMain"),l=document.getElementById("loadingState");l.classList.remove("hidden"),i.innerHTML="";try{const{data:s,error:r}=await u.from("event_heats").select("*").eq("event_id",m).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0});if(r)throw r;if(!s||s.length===0){i.innerHTML=`<p class="text-slate-500 p-5 text-center bg-white rounded-xl shadow-sm border border-slate-200">Belum ada seri/heat yang di-generate. Silakan 'Simpan & Kunci Start List' dari halaman Buku Acara terlebih dahulu.</p>`,l.classList.add("hidden");return}let o=8;s[0]&&s[0].lanes_data&&(o=s[0].lanes_data.length);const e={};s.forEach(t=>{e[t.event_number]||(e[t.event_number]=[]),e[t.event_number].push(t)});let n="";Object.keys(e).forEach(t=>{let a=e[t];n+=`
            <div class="event-group bg-slate-100 rounded-3xl p-4 md:p-6 border border-slate-200 shadow-inner" data-event-number="${t}">
                <div class="event-header bg-slate-900 text-white rounded-xl p-4 shadow-lg mb-6 flex flex-wrap justify-between items-center gap-2">
                    <div>
                        <h2 class="text-sm md:text-base font-black uppercase tracking-widest text-emerald-400">EVENT #${t}</h2>
                        <p class="text-xs md:text-sm font-bold text-slate-300 mt-1">${a[0].nomor_lomba} • ${a[0].gender} • ${a[0].kelompok_umur}</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <button type="button" onclick="window.acakPosisiNT('${t}')" class="bg-amber-400 hover:bg-amber-300 text-slate-950 px-3 py-1.5 rounded-lg text-xs font-black shadow transition cursor-pointer" title="Acak posisi atlet tanpa seed time (NT)">
                            🎲 Acak NT
                        </button>
                        <span class="bg-slate-700 px-3 py-1.5 rounded-lg text-xs font-bold font-mono">${a.length} Seri/Heat</span>
                    </div>
                </div>
                <div class="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
            `,a.forEach(d=>{n+=g(d.id,d.heat_number,d.lanes_data,o)}),n+="</div></div>"}),i.innerHTML=n,document.querySelectorAll(".heat-sortable-list").forEach(t=>{Sortable.create(t,{group:"shared-heats",animation:200,ghostClass:"ghost-drop",delay:150,delayOnTouchOnly:!0,onEnd:function(){b()}})}),b()}catch(s){alert("Gagal memuat formasi Seri/Heat: "+s.message)}finally{l.classList.add("hidden")}}function g(i,l,s,r){let o="";s.sort((e,n)=>e.lane-n.lane);for(let e=1;e<=r;e++){let n=s.find(t=>t.lane==e);if(n&&n.f1_id&&n.nama){let t=n.seed_time?n.seed_time:"NT",a=n.seed_time!=="NT"?"text-indigo-600 bg-indigo-50 border-indigo-200":"text-slate-400 bg-slate-100 border-slate-200";o+=`
            <div class="item bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between cursor-move hover:border-indigo-400 hover:shadow-md transition-all mb-2" 
                 data-f1="${n.f1_id}" 
                 data-idreg="${n.id_pendaftaran}" 
                 data-name="${n.nama}" 
                 data-club="${n.klub}" 
                 data-time="${n.seed_time||"NT"}">
                <div class="flex items-center gap-3 w-full">
                    <div class="text-slate-300 font-black cursor-grab">⣿</div>
                    <span class="lane-label w-7 h-7 shrink-0 bg-slate-800 text-white rounded-lg flex items-center justify-center text-[10px] font-black font-mono shadow-sm">L${e}</span>
                    <div class="overflow-hidden">
                        <p class="text-[11px] md:text-xs font-bold text-slate-800 uppercase truncate leading-tight">${n.nama}</p>
                        <p class="text-[9px] font-bold text-slate-400 uppercase truncate">${n.klub}</p>
                    </div>
                </div>
                <span class="text-[10px] font-mono font-bold px-2 py-1 rounded border shrink-0 ml-2 ${a}">${t}</span>
            </div>`}else o+=`
            <div class="item border border-dashed border-slate-300 bg-slate-50/50 rounded-xl p-3 flex items-center gap-3 cursor-move mb-2" data-f1="EMPTY">
                <div class="text-slate-300 font-black cursor-grab">⣿</div>
                <span class="lane-label w-7 h-7 shrink-0 bg-slate-300 text-slate-500 rounded-lg flex items-center justify-center text-[10px] font-black font-mono">L${e}</span>
                <span class="text-xs font-bold text-slate-400 italic">[ LINTASAN KOSONG ]</span>
            </div>`}return`
    <div class="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 md:p-5 relative" data-db-id="${i}">
        <div class="absolute -top-3 -left-3 w-8 h-8 bg-amber-400 text-white rounded-full flex items-center justify-center font-black text-sm border-2 border-white shadow-sm">${l}</div>
        <h3 class="text-xs font-black text-slate-700 border-b border-slate-100 pb-2 mb-4 pl-6 uppercase tracking-widest flex justify-between items-center">
            Seri/Heat ${l}
        </h3>
        <div class="heat-sortable-list min-h-[50px]" data-heat-number="${l}">
            ${o}
        </div>
    </div>`}function b(){document.querySelectorAll(".heat-sortable-list").forEach(l=>{l.querySelectorAll(".item").forEach((r,o)=>{const e=r.querySelector(".lane-label");e&&(e.innerText=`L${o+1}`)})})}async function f(){const i=document.getElementById("btnSaveFormasi"),l=document.querySelectorAll("#heatContainerMain > div > div > div[data-db-id]");if(l.length===0)return alert("Belum ada data yang di-load.");if(confirm("Peringatan: Aksi ini akan menimpa SELURUH formasi lomba di Database. Lanjutkan?")){i.innerHTML='<span class="animate-spin">⏳</span> Menyimpan Semua...',i.disabled=!0;try{const s=[];l.forEach(r=>{const o=r.getAttribute("data-db-id");let e=[];r.querySelectorAll(".heat-sortable-list .item").forEach((t,a)=>{let d=t.getAttribute("data-f1");d&&d!=="EMPTY"&&e.push({lane:a+1,f1_id:d,id_pendaftaran:t.getAttribute("data-idreg"),nama:t.getAttribute("data-name"),klub:t.getAttribute("data-club"),seed_time:t.getAttribute("data-time")!=="NT"?t.getAttribute("data-time"):null})}),s.push(u.from("event_heats").update({lanes_data:e}).eq("id",o))}),await Promise.all(s),alert("🔥 BOOM! Seluruh Formasi Lomba Berhasil Disimpan Massal! Siap Cetak!")}catch(s){alert("Gagal menyimpan formasi secara massal: "+s.message)}finally{i.innerHTML="<span>💾</span> Simpan Semua Formasi",i.disabled=!1}}}window.acakPosisiNT=function(i=null){const l=i?document.querySelectorAll(`.event-group[data-event-number="${i}"]`):document.querySelectorAll(".event-group");if(!l||l.length===0)return alert("Klik 'Load Semua Formasi' terlebih dahulu sebelum mengacak posisi.");let s=0;l.forEach(r=>{const o=Array.from(r.querySelectorAll(".heat-sortable-list .item")),e=[];if(o.forEach(a=>{const d=a.getAttribute("data-f1"),c=String(a.getAttribute("data-time")||"NT").trim().toUpperCase();d&&d!=="EMPTY"&&(!c||c==="NT"||c==="-"||c==="00:00.00")&&e.push(a)}),e.length<2)return;s+=e.length;const n=e.map(a=>({parent:a.parentNode,nextSibling:a.nextSibling})),t=[...e];for(let a=t.length-1;a>0;a--){const d=Math.floor(Math.random()*(a+1)),c=t[a];t[a]=t[d],t[d]=c}n.forEach((a,d)=>{const c=t[d];a.parent.insertBefore(c,a.nextSibling),c.classList.add("ring-2","ring-amber-400","bg-amber-50"),setTimeout(()=>{c.classList.remove("ring-2","ring-amber-400","bg-amber-50")},1200)})}),b(),alert(s===0?"Tidak ditemukan minimal 2 atlet tanpa seed time (NT) untuk diacak pada pilihan ini.":`🎲 Berhasil mengacak posisi ${s} atlet tanpa seed time (NT)!

Atlet yang memiliki seed time tetap aman di lintasannya. Jangan lupa klik "💾 Simpan Semua Formasi" untuk menyimpan.`)};
