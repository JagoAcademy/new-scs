import{s as f}from"./supabase-e9059105.js";let v=null,B=[],L=[],y="",d=0;const A={cover:"Cover Proposal (Hero)",problem_solution:"Problem & Solusi Ad-Tech",audience_stats:"Statistik & Target Audiens",sponsorship_tiers:"Paket Sponsorship (3 Tier)",ad_placement:"Simulasi Penempatan Brand",image_showcase:"Visual / Foto Event",closing_cta:"Closing & CTA WhatsApp"};function a(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function _(e=0,l="Partner Brand",s="F1 Swimming Championship"){return e===0?{id:"slide_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),layout:"cover",theme:"navy",badge:"EXCLUSIVE SPONSORSHIP PROPOSAL",title:`${s} x ${l}`,subtitle:"Kolaborasi strategis menjangkau ribuan atlet muda, orang tua, dan komunitas renang aktif secara terukur.",imageUrl:"",items:[{tag:"LOKASI",heading:"Surabaya & Jawa Timur",desc:"Kompetisi Aquatik Berstandar Digital"},{tag:"AUDIENS",heading:"1.500+ Atlet & Keluarga",desc:"Engagement Tinggi Sepanjang Event"},{tag:"TEKNOLOGI",heading:"Live Result & Ad-Tech",desc:"Eksposur Real-Time di Smartphone"}]}:{id:"slide_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),layout:"audience_stats",theme:"navy",badge:`CANVAS ${e+1}`,title:"Mengapa Bermitra di Event Ini?",subtitle:"Paparan brand langsung di momen paling emosional dan krusial bagi orang tua & atlet.",imageUrl:"",items:[{tag:"500+",heading:"Atlet Kompetisi",desc:"Kelompok Umur 6–18 Tahun"},{tag:"2.000+",heading:"Pengunjung & Orang Tua",desc:"Decision Maker Pembelian Keluarga"},{tag:"35.000+",heading:"Pageview Live Result",desc:"Di-refresh berkali-kali saat lomba"}]}}function N(e="Partner Brand",l="F1 Swimming Championship"){return[_(0,e,l),{id:"s2_"+Date.now(),layout:"problem_solution",theme:"navy",badge:"THE OPPORTUNITY",title:"Bukan Sekadar Spanduk di Pinggir Kolam",subtitle:"Kami menggabungkan branding fisik di venue dengan injeksi iklan digital presisi di sistem Live Result.",imageUrl:"",items:[{tag:"MASALAH UMUM",heading:"Sponsorship Konvensional Sulit Diukur",desc:"Logo hanya tercetak di backdrop tanpa interaksi langsung ke smartphone audiens."},{tag:"SOLUSI F1 SWIMMING",heading:"On-Venue + Real-Time Digital Ads",desc:"Brand tampil di setiap nomor lomba, sertifikat digital, dan area start/finish kolam."}]},{id:"s3_"+Date.now(),layout:"audience_stats",theme:"emerald",badge:"AUDIENCE INSIGHT",title:"Profil & Jangkauan Audiens Kompetisi",subtitle:"Segmen keluarga aktif peduli kesehatan, nutrisi, pendidikan, dan gaya hidup olahraga.",imageUrl:"",items:[{tag:"72%",heading:"Orang Tua & Keluarga",desc:"Hadir mendampingi penuh dari pagi hingga sore"},{tag:"30+ Klub",heading:"Kontingen Peserta",desc:"Jaringan pelatih dan komunitas se-Jawa Timur"},{tag:"100% Digital",heading:"Startlist & Live Timing",desc:"Akses wajib via HP seluruh peserta & penonton"}]},{id:"s4_"+Date.now(),layout:"sponsorship_tiers",theme:"gold",badge:"INVESTMENT PACKAGES",title:`Pilihan Paket Kemitraan ${e}`,subtitle:"Skema fleksibel yang dapat disesuaikan dengan target KPI kampanye brand Anda.",imageUrl:"",items:[{tag:"SILVER PARTNER",heading:"Rp 3.500.000",desc:"Logo di Live Result 5 Nomor Lomba, Adlibs MC 4x, Booth/Umbul-umbul Venue."},{tag:"GOLD PARTNER",heading:"Rp 7.500.000",desc:"Logo di Semua Nomor Lomba, Banner Pop-Up Digital, Booth Strategis 3x3m, Adlibs 10x."},{tag:"TITLE SPONSOR",heading:"Rp 15.000.000",desc:"Nama Brand di Judul Event, Eksklusif Kategori Produk, Branding Podium & E-Sertifikat."}]},{id:"s5_"+Date.now(),layout:"closing_cta",theme:"navy",badge:"LET’S COLLABORATE",title:`Siap Mengamankan Slot Eksklusif untuk ${e}?`,subtitle:"Slot per kategori industri dibatasi agar brand Anda tampil dominan tanpa kompetitor langsung.",imageUrl:"",items:[{tag:"STEP 1",heading:"Pilih Paket / Custom Benefit",desc:"Sesuaikan kebutuhan aktivasi produk & target audiens"},{tag:"STEP 2",heading:"Kirim Aset Logo & Link CTA",desc:"Tim kami siapkan integrasi digital & produksi venue"},{tag:"STEP 3",heading:"Laporan Performa Pasca-Event",desc:"Data impresi, klik digital, dan dokumentasi lengkap"}]}]}let r=[_(0)];async function R(e,l=1280,s=.8){return new Promise(n=>{const t=new Image,o=new FileReader;o.onload=i=>{t.src=i.target.result},t.onload=()=>{const i=Math.min(1,l/t.width),c=document.createElement("canvas");c.width=Math.round(t.width*i),c.height=Math.round(t.height*i),c.getContext("2d").drawImage(t,0,0,c.width,c.height),c.toBlob(k=>n(k||e),"image/jpeg",s)},t.onerror=()=>n(e),o.readAsDataURL(e)})}async function T(e,l="pitch_asset"){const s=await R(e),t=`event_pitches/${`${l}_${Date.now()}_${Math.random().toString(36).slice(2,6)}.jpg`}`,{error:o}=await f.storage.from("sponsor-ads").upload(t,s,{contentType:"image/jpeg",upsert:!0});if(o)throw o;const{data:i}=f.storage.from("sponsor-ads").getPublicUrl(t);return i.publicUrl}document.addEventListener("DOMContentLoaded",async()=>{const e=localStorage.getItem("wfh_user")||sessionStorage.getItem("wfh_user"),{data:{session:l}}=await f.auth.getSession();if(e)v=JSON.parse(e),v.id=v.admin_id;else if(l)v=l.user;else{alert("Akses ditolak. Wajib Login terlebih dahulu!"),window.location.href="/auth.html";return}await M(),U(),x()});async function M(){try{const[{data:e},{data:l}]=await Promise.all([f.from("events").select("id, event_name, event_date, kota, provinsi").order("id",{ascending:!1}).limit(50),f.from("sponsor_pitches").select("*").order("created_at",{ascending:!1}).limit(100)]);B=e||[];const s=document.getElementById("selectRefEvent");B.forEach(t=>{s.innerHTML+=`<option value="${t.id}">${a(t.event_name)} (${a(t.kota||"Indonesia")})</option>`}),L=(l||[]).filter(t=>!!(t.target_type==="event_deck"||Array.isArray(t.slides_data)&&t.slides_data.length>0||typeof t.approach_message=="string"&&t.approach_message.includes('"__is_event_deck":true')));const n=document.getElementById("selectPitchHistory");L.forEach(t=>{n.innerHTML+=`<option value="${t.id}">${a(t.company_name)} (/event-pitch/${a(t.pitch_slug)})</option>`})}catch(e){console.error("Gagal memuat data awal:",e)}}function U(){const e=document.getElementById("inputBrandName"),l=document.getElementById("inputPitchSlug");document.getElementById("btnToggleMeta").addEventListener("click",()=>{document.getElementById("metaDrawer").classList.toggle("hidden")}),e.addEventListener("input",()=>{const s=e.value.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)+/g,"");l.value=s,I(),g()}),l.addEventListener("input",I),document.getElementById("selectRefEvent").addEventListener("change",s=>{const n=B.find(o=>String(o.id)===String(s.target.value));if(!n)return;const t=e.value.trim()||"Partner Brand";r[0].title=`${n.event_name} x ${t}`,r[0].items&&r[0].items[0]&&(r[0].items[0].heading=[n.kota,n.provinsi].filter(Boolean).join(", ")||"Indonesia",n.event_date&&(r[0].items[0].desc=`Tanggal Pelaksanaan: ${n.event_date}`)),x()}),document.getElementById("selectPitchHistory").addEventListener("change",s=>{const n=L.find(o=>String(o.id)===String(s.target.value));if(!n)return;e.value=n.company_name||"",l.value=n.pitch_slug||"",document.getElementById("inputPicName").value=n.cp_name||"",document.getElementById("inputPicWa").value=n.cp_wa||"",y=n.corporate_logo||"";let t=null;if(Array.isArray(n.slides_data)&&n.slides_data.length>0)t=n.slides_data;else if(typeof n.approach_message=="string")try{const o=JSON.parse(n.approach_message);o&&Array.isArray(o.slides)&&(t=o.slides)}catch{}t&&t.length>0&&(r=t,d=0),I(),C(n.pitch_slug),x()}),document.getElementById("inputBrandLogo").addEventListener("change",async s=>{var t;const n=(t=s.target.files)==null?void 0:t[0];if(n)try{y=await T(n,"brand_logo"),g()}catch(o){alert("Gagal upload logo: "+o.message)}}),document.getElementById("btnAddCanvas").addEventListener("click",()=>{const s=e.value.trim()||"Partner Brand";r.push(_(r.length,s)),d=r.length-1,x()}),document.getElementById("btnAutoTemplate5").addEventListener("click",()=>{if(!confirm("Isi workspace dengan 5 Canvas Template Proposal lengkap? (Canvas saat ini akan diganti)"))return;const s=e.value.trim()||"Partner Brand",n=document.getElementById("selectRefEvent").value,t=B.find(o=>String(o.id)===String(n));r=N(s,t?t.event_name:"F1 Swimming Championship"),d=0,x()}),document.getElementById("btnDuplicateSlide").addEventListener("click",()=>{const s=JSON.parse(JSON.stringify(r[d]));s.id="slide_"+Date.now(),r.splice(d+1,0,s),d++,x()}),document.getElementById("btnDeleteSlide").addEventListener("click",()=>{if(r.length<=1)return alert("Minimal harus ada 1 Canvas!");r.splice(d,1),d=Math.max(0,d-1),x()}),document.getElementById("btnMoveSlidePrev").addEventListener("click",()=>{d<=0||([r[d-1],r[d]]=[r[d],r[d-1]],d--,x())}),document.getElementById("btnMoveSlideNext").addEventListener("click",()=>{d>=r.length-1||([r[d+1],r[d]]=[r[d],r[d+1]],d++,x())}),document.getElementById("propLayout").addEventListener("change",s=>{r[d].layout=s.target.value,E(),g()}),document.querySelectorAll(".theme-btn").forEach(s=>{s.addEventListener("click",()=>{r[d].theme=s.dataset.theme,updateThemeButtonsUI(s.dataset.theme),E(),g()})}),document.getElementById("propBadge").addEventListener("input",s=>{r[d].badge=s.target.value,g()}),document.getElementById("propTitle").addEventListener("input",s=>{r[d].title=s.target.value,E(),g()}),document.getElementById("propSubtitle").addEventListener("input",s=>{r[d].subtitle=s.target.value,g()}),document.getElementById("btnAddSlideItem").addEventListener("click",()=>{const s=r[d];Array.isArray(s.items)||(s.items=[]),s.items.push({tag:"HIGHLIGHT",heading:"Poin Keunggulan Baru",desc:"Deskripsi singkat benefit untuk brand."}),P(),g()}),document.getElementById("propSlideImage").addEventListener("change",async s=>{var t;const n=(t=s.target.files)==null?void 0:t[0];if(n)try{const o=await T(n,"slide_visual");r[d].imageUrl=o,document.getElementById("btnClearSlideImage").classList.remove("hidden"),g()}catch(o){alert("Gagal upload gambar slide: "+o.message)}}),document.getElementById("btnClearSlideImage").addEventListener("click",()=>{r[d].imageUrl="",document.getElementById("propSlideImage").value="",document.getElementById("btnClearSlideImage").classList.add("hidden"),g()}),document.getElementById("btnSaveDeck").addEventListener("click",O),document.getElementById("btnCopyLink").addEventListener("click",()=>{const n=`https://f1swimming.com/event-pitch/${document.getElementById("inputPitchSlug").value.trim()}`;navigator.clipboard.writeText(n),alert(`Link Proposal Slide disalin:
${n}`)}),document.getElementById("btnSendWaDeck").addEventListener("click",()=>{const s=document.getElementById("inputBrandName").value.trim()||"Partner Brand",n=document.getElementById("inputPicName").value.trim()||"Bpk/Ibu",t=document.getElementById("inputPicWa").value.trim(),o=document.getElementById("inputPitchSlug").value.trim();if(!o)return alert("Isi Custom URL slug terlebih dahulu!");const i=`https://f1swimming.com/event-pitch/${o}`,c=`Halo ${n},

Berikut kami kirimkan Deck Proposal Sponsorship eksklusif untuk *${s}* dari F1 Swimming.

Silakan buka slide presentasinya di sini:
👉 ${i}

Terima kasih!`;t?window.open(`https://wa.me/${t.replace(/^0/,"62")}?text=${encodeURIComponent(c)}`,"_blank"):(navigator.clipboard.writeText(c),alert("Nomor WA kosong, pesan outreach + link slide sudah disalin ke clipboard!"))})}function I(){const e=document.getElementById("inputPitchSlug").value.trim()||"brand";document.getElementById("headerSlugPreview").innerText=`f1swimming.com/event-pitch/${e}`}function C(e){const l=document.getElementById("btnPreviewClient"),s=document.getElementById("btnCopyLink");l.href=`/event-pitch-client.html?brand=${encodeURIComponent(e)}`,l.classList.remove("hidden"),s.classList.remove("hidden")}async function O(){const e=document.getElementById("inputBrandName").value.trim(),l=document.getElementById("inputPitchSlug").value.trim().toLowerCase().replace(/[^a-z0-9-]/g,""),s=document.getElementById("inputPicName").value.trim()||"Tim Brand",n=document.getElementById("inputPicWa").value.trim();if(!e||!l){alert("Nama Brand dan Custom URL Slug wajib diisi!");return}const t=document.getElementById("btnSaveDeck");t.disabled=!0,t.innerText="⏳ Menyimpan...";const i={target_type:"event_deck",company_name:e,brand_ids:[],cp_name:s,cp_wa:n,cp_email:"",pitch_slug:l,corporate_logo:y||null,approach_message:JSON.stringify({__is_event_deck:!0,brandName:e,brandLogoUrl:y,slides:r}),created_by:(v==null?void 0:v.id)||null};try{let{error:c}=await f.from("sponsor_pitches").upsert({...i,slides_data:r},{onConflict:"pitch_slug"});if(c&&String(c.message||"").includes("slides_data")&&(c=(await f.from("sponsor_pitches").upsert(i,{onConflict:"pitch_slug"})).error),c)throw c;C(l);const u=document.getElementById("saveBanner");u.className="max-w-7xl mx-auto mt-3 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex flex-wrap items-center justify-between gap-2",u.innerHTML=`<span>✅ Proposal Slide berhasil dipublikasikan! URL Brand: <strong class="font-mono text-white">https://f1swimming.com/event-pitch/${a(l)}</strong></span>
            <a href="/event-pitch-client.html?brand=${encodeURIComponent(l)}" target="_blank" class="px-3 py-1 bg-emerald-600 text-white rounded-lg font-black">Buka Output Brand &raquo;</a>`}catch(c){alert("Gagal menyimpan deck: "+c.message)}finally{t.disabled=!1,t.innerText="💾 Simpan Deck"}}function x(){E(),F(),g()}function E(){const e=document.getElementById("canvasListContainer");e.innerHTML=r.map((l,s)=>{const n=s===d;return`
            <button type="button" data-idx="${s}" class="canvas-thumb min-w-[130px] lg:w-full text-left p-2 rounded-xl border transition shrink-0 ${n?"bg-slate-800 border-cyan-400 ring-2 ring-cyan-400/30":"bg-slate-950 border-slate-800 hover:border-slate-600"}">
                <div class="flex items-center justify-between mb-1">
                    <span class="text-[10px] font-black uppercase ${n?"text-cyan-300":"text-slate-400"}">Canvas ${s+1}</span>
                    <span class="text-[9px] font-mono text-slate-500">${a(l.theme)}</span>
                </div>
                <div class="aspect-video rounded-lg bg-slate-900 border border-slate-800 p-2 flex flex-col justify-between overflow-hidden">
                    <p class="text-[9px] font-black text-white line-clamp-2 leading-tight">${a(l.title||"Untitled Canvas")}</p>
                    <span class="text-[8px] text-slate-400 truncate">${a(A[l.layout]||l.layout)}</span>
                </div>
            </button>
        `}).join(""),e.querySelectorAll(".canvas-thumb").forEach(l=>{l.addEventListener("click",()=>{d=Number(l.dataset.idx),x()})})}function F(){const e=r[d];document.getElementById("activeCanvasLabel").innerText=`Canvas ${d+1} / ${r.length}`,document.getElementById("activeLayoutTag").innerText=A[e.layout]||e.layout,document.getElementById("propLayout").value=e.layout||"cover",document.getElementById("propBadge").value=e.badge||"",document.getElementById("propTitle").value=e.title||"",document.getElementById("propSubtitle").value=e.subtitle||"",updateThemeButtonsUI(e.theme||"navy");const l=document.getElementById("btnClearSlideImage");e.imageUrl?l.classList.remove("hidden"):l.classList.add("hidden"),P()}function P(){const e=r[d],l=document.getElementById("propItemsContainer"),s=Array.isArray(e.items)?e.items:[];l.innerHTML=s.map((n,t)=>`
        <div class="p-2.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
            <div class="flex items-center justify-between gap-1">
                <input type="text" data-i="${t}" data-field="tag" value="${a(n.tag)}" placeholder="Label / Harga" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] font-black text-cyan-300">
                <button type="button" data-i="${t}" class="btn-del-item px-2 py-1 text-red-400 hover:text-red-300 text-xs font-black">&times;</button>
            </div>
            <input type="text" data-i="${t}" data-field="heading" value="${a(n.heading)}" placeholder="Judul Kartu" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[11px] font-bold text-white">
            <textarea rows="2" data-i="${t}" data-field="desc" placeholder="Keterangan" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] text-slate-300">${a(n.desc)}</textarea>
        </div>
    `).join(""),l.querySelectorAll(".item-input").forEach(n=>{n.addEventListener("input",t=>{const o=Number(t.target.dataset.i),i=t.target.dataset.field;r[d].items[o][i]=t.target.value,g()})}),l.querySelectorAll(".btn-del-item").forEach(n=>{n.addEventListener("click",()=>{const t=Number(n.dataset.i);r[d].items.splice(t,1),P(),g()})})}function H(e,l="Partner Brand",s="",n=1,t=1){const o={navy:{isBright:!1,bg:"bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white",accent:"text-cyan-400",pill:"bg-cyan-500/20 border-cyan-400/40 text-cyan-300",card:"bg-white/5 border-white/15 text-white",featuredCard:"bg-cyan-500/15 border-cyan-400/60 ring-1 ring-cyan-400/40 text-white",sub:"text-slate-300"},emerald:{isBright:!1,bg:"bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white",accent:"text-emerald-400",pill:"bg-emerald-500/20 border-emerald-400/40 text-emerald-300",card:"bg-white/5 border-emerald-400/20 text-white",featuredCard:"bg-emerald-500/15 border-emerald-400/60 ring-1 ring-emerald-400/40 text-white",sub:"text-slate-300"},gold:{isBright:!1,bg:"bg-gradient-to-br from-slate-950 via-amber-950/85 to-slate-900 text-white",accent:"text-amber-400",pill:"bg-amber-500/20 border-amber-400/40 text-amber-300",card:"bg-white/5 border-amber-400/25 text-white",featuredCard:"bg-amber-500/15 border-amber-400/60 ring-1 ring-amber-400/40 text-white",sub:"text-slate-300"},light:{isBright:!0,bg:"bg-gradient-to-br from-white via-slate-50 to-blue-50 text-slate-900",accent:"text-blue-600",pill:"bg-blue-600/10 border-blue-600/30 text-blue-700",card:"bg-white border-slate-200 shadow-sm text-slate-900",featuredCard:"bg-blue-50/90 border-blue-500 ring-1 ring-blue-500/30 shadow-md text-slate-900",sub:"text-slate-600"},burgundy:{isBright:!1,bg:"bg-gradient-to-br from-[#2A0813] via-[#5B1228] to-[#230610] text-white",accent:"text-rose-300",pill:"bg-rose-400/20 border-rose-300/40 text-rose-200",card:"bg-white/10 border-rose-300/25 text-white",featuredCard:"bg-rose-400/20 border-rose-300/60 ring-1 ring-rose-300/40 text-white",sub:"text-rose-100/85"},livin:{isBright:!0,bg:"bg-gradient-to-br from-[#FFD400] via-[#FFB700] to-[#F59E0B] text-[#002B5B]",accent:"text-[#003D79]",pill:"bg-[#003D79] border-[#002B5B] text-[#FFD400]",card:"bg-white/90 border-[#003D79]/20 shadow-md text-[#002B5B]",featuredCard:"bg-[#002B5B] border-[#002B5B] shadow-xl text-white",sub:"text-[#002B5B]/85"}},i=o[e.theme]||o.navy,c=Array.isArray(e.items)?e.items:[],u=e.layout||"cover",k=s?`<img src="${a(s)}" class="h-7 sm:h-9 w-auto object-contain bg-white rounded-lg px-2 py-1 shadow">`:`<span class="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase border ${i.pill}">${a(l)}</span>`,D=`
        <div class="flex items-center justify-between gap-2 mb-2 sm:mb-4 shrink-0">
            <span class="px-2.5 py-0.5 rounded-full border text-[9px] sm:text-[10px] font-black uppercase tracking-widest ${i.pill}">${a(e.badge||"F1 SWIMMING")}</span>
            <div class="flex items-center gap-2">
                ${k}
                <span class="text-[9px] font-mono opacity-65 hidden sm:inline">F1SWIMMING.COM</span>
            </div>
        </div>
    `,j=`
        <div class="flex items-center justify-between text-[9px] opacity-65 pt-2 border-t border-current/15 mt-2 shrink-0">
            <span class="font-bold uppercase tracking-widest">PT Teknologi Prestasi Indonesia • Event Partnership Deck</span>
            <span class="font-mono font-bold">${n} / ${t}</span>
        </div>
    `,$=c.length===1?"grid-cols-1":c.length===2?"grid-cols-1 sm:grid-cols-2":"grid-cols-1 sm:grid-cols-3";let b="";if(u==="cover"){const p=s?`<img src="${a(s)}" class="max-h-20 sm:max-h-28 w-auto object-contain bg-white rounded-2xl p-3 shadow-xl mx-auto">`:`<div class="px-5 py-4 rounded-2xl border-2 border-dashed border-current/25 text-center">
                <p class="text-[10px] font-black uppercase tracking-widest opacity-60">OFFICIAL PARTNER</p>
                <p class="text-lg sm:text-2xl font-black mt-1 ${i.accent}">${a(l)}</p>
               </div>`;b=`
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center my-auto">
                <div class="lg:col-span-7 space-y-2.5 sm:space-y-4">
                    <h2 class="text-xl sm:text-3xl lg:text-4xl font-black leading-tight tracking-tight">${a(e.title)}</h2>
                    <p class="text-xs sm:text-sm ${i.sub} leading-relaxed">${a(e.subtitle)}</p>
                    ${c.length>0?`
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                            ${c.slice(0,3).map(m=>`
                                <div class="rounded-xl border px-3 py-2 ${i.card}">
                                    <p class="text-[8px] font-black uppercase tracking-wider ${i.accent}">${a(m.tag)}</p>
                                    <p class="text-[11px] sm:text-xs font-black mt-0.5 leading-tight">${a(m.heading)}</p>
                                </div>
                            `).join("")}
                        </div>
                    `:""}
                </div>
                <div class="lg:col-span-5">
                    <div class="rounded-2xl sm:rounded-3xl border p-4 sm:p-6 ${i.card} flex flex-col items-center justify-center text-center gap-3">
                        ${e.imageUrl?`<img src="${a(e.imageUrl)}" class="w-full h-32 sm:h-40 object-cover rounded-xl shadow">`:p}
                        <div class="pt-1">
                            <p class="text-[9px] font-black uppercase tracking-widest opacity-65">PREPARED EXCLUSIVELY FOR</p>
                            <p class="text-xs sm:text-sm font-black uppercase mt-0.5">${a(l)}</p>
                        </div>
                    </div>
                </div>
            </div>
        `}else if(u==="problem_solution")b=`
            <div class="space-y-3 sm:space-y-4 my-auto">
                <div>
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${a(e.title)}</h2>
                    <p class="text-xs sm:text-sm ${i.sub} mt-1 max-w-3xl">${a(e.subtitle)}</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                    ${c.map((p,m)=>{const h=m===1,S=h?i.featuredCard:i.card,w=h?"✅":"⚠️";return`
                            <div class="rounded-2xl border p-4 sm:p-5 ${S} flex flex-col justify-between">
                                <div>
                                    <div class="flex items-center justify-between mb-1.5">
                                        <span class="text-[9px] font-black uppercase tracking-widest ${h&&e.theme==="livin"?"text-[#FFD400]":i.accent}">${w} ${a(p.tag)}</span>
                                    </div>
                                    <h4 class="text-sm sm:text-lg font-black leading-snug">${a(p.heading)}</h4>
                                </div>
                                <p class="text-[11px] sm:text-xs ${h&&e.theme==="livin"?"text-slate-200":i.sub} mt-2 leading-relaxed">${a(p.desc)}</p>
                            </div>
                        `}).join("")}
                </div>
            </div>
        `;else if(u==="audience_stats")b=`
            <div class="space-y-3 sm:space-y-5 my-auto">
                <div>
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${a(e.title)}</h2>
                    <p class="text-xs sm:text-sm ${i.sub} mt-1 max-w-3xl">${a(e.subtitle)}</p>
                </div>
                <div class="grid ${$} gap-3 sm:gap-4">
                    ${c.map(p=>`
                        <div class="rounded-2xl border p-4 sm:p-5 ${i.card} flex flex-col justify-between">
                            <div>
                                <p class="text-2xl sm:text-4xl font-black tracking-tight ${i.accent}">${a(p.tag)}</p>
                                <h4 class="text-xs sm:text-base font-black mt-1.5">${a(p.heading)}</h4>
                            </div>
                            <p class="text-[10px] sm:text-xs ${i.sub} mt-1.5 leading-relaxed">${a(p.desc)}</p>
                        </div>
                    `).join("")}
                </div>
            </div>
        `;else if(u==="sponsorship_tiers")b=`
            <div class="space-y-3 sm:space-y-4 my-auto">
                <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div>
                        <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${a(e.title)}</h2>
                        <p class="text-xs sm:text-sm ${i.sub} mt-1">${a(e.subtitle)}</p>
                    </div>
                </div>
                <div class="grid ${$} gap-3 sm:gap-4 items-stretch">
                    ${c.map((p,m)=>{const h=c.length>=2&&m===1,S=h?i.featuredCard:i.card,w=h&&e.theme==="livin";return`
                            <div class="rounded-2xl border p-3.5 sm:p-5 ${S} flex flex-col justify-between relative">
                                <div>
                                    <div class="flex items-center justify-between gap-1">
                                        <span class="text-[9px] font-black uppercase tracking-widest ${w?"text-[#FFD400]":i.accent}">${a(p.tag)}</span>
                                        ${h?'<span class="px-2 py-0.5 rounded-full text-[8px] font-black uppercase bg-amber-400 text-slate-950">RECOMMENDED</span>':""}
                                    </div>
                                    <h4 class="text-base sm:text-xl font-black mt-1 pb-2 border-b border-current/15">${a(p.heading)}</h4>
                                    <p class="text-[10px] sm:text-xs ${w?"text-slate-200":i.sub} mt-2.5 leading-relaxed">${a(p.desc)}</p>
                                </div>
                            </div>
                        `}).join("")}
                </div>
            </div>
        `;else if(u==="ad_placement"){const p=s?`<img src="${a(s)}" class="h-5 w-auto object-contain">`:`<span class="text-[8px] font-black text-amber-700 uppercase">${a(l)}</span>`;b=`
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center my-auto">
                <div class="lg:col-span-7 space-y-2.5 sm:space-y-3.5">
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${a(e.title)}</h2>
                    <p class="text-xs sm:text-sm ${i.sub} leading-relaxed">${a(e.subtitle)}</p>
                    <div class="space-y-2 pt-1">
                        ${c.map(m=>`
                            <div class="rounded-xl border px-3.5 py-2.5 ${i.card} flex items-start gap-2.5">
                                <span class="text-xs font-black ${i.accent} shrink-0">●</span>
                                <div>
                                    <p class="text-xs font-black">${a(m.heading)} <span class="text-[9px] font-bold opacity-70">(${a(m.tag)})</span></p>
                                    <p class="text-[10px] sm:text-xs ${i.sub}">${a(m.desc)}</p>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                </div>
                <div class="lg:col-span-5 flex justify-center">
                    <div class="w-full max-w-[260px] rounded-[1.75rem] bg-slate-900 border-4 border-slate-700 p-2.5 shadow-2xl text-slate-900">
                        <div class="bg-red-600 text-white text-center py-1.5 rounded-t-xl">
                            <p class="text-[9px] font-black tracking-widest uppercase">🔴 LIVE RESULT SCS</p>
                        </div>
                        <div class="bg-slate-100 p-2 rounded-b-xl space-y-2">
                            <div class="bg-white rounded-lg border border-amber-300 overflow-hidden shadow-sm">
                                <div class="bg-amber-50 border-b border-amber-200 px-2.5 py-1.5 flex items-center justify-between">
                                    <span class="text-[7px] font-black text-amber-700 uppercase">Supported By:</span>
                                    <div class="bg-white px-1.5 py-0.5 rounded border border-slate-200">${p}</div>
                                </div>
                                <div class="p-2">
                                    <p class="text-[9px] font-black text-slate-800 uppercase">Event #1: 50m Gaya Bebas Putra</p>
                                    <p class="text-[7px] text-slate-400 font-bold mb-1">SERI/HEAT 1 • FINAL</p>
                                    <div class="text-[8px] space-y-1 border-t border-slate-100 pt-1">
                                        <div class="flex justify-between font-bold"><span>LN 4 • Atlet Juara 1</span><span class="text-emerald-600 font-mono">27.84</span></div>
                                        <div class="flex justify-between text-slate-500"><span>LN 3 • Atlet Finalis 2</span><span class="font-mono">28.19</span></div>
                                    </div>
                                </div>
                            </div>
                            <div class="bg-white rounded-lg border border-amber-300 px-2.5 py-1.5 flex items-center justify-between">
                                <span class="text-[8px] font-black text-slate-700">Event #2: 50m Gaya Dada</span>
                                <span class="text-[7px] font-black px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">${a(l)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `}else if(u==="image_showcase"){const p=e.imageUrl?`<img src="${a(e.imageUrl)}" class="w-full h-44 sm:h-60 object-cover rounded-2xl shadow-lg border border-current/15">`:`<div class="w-full h-44 sm:h-60 rounded-2xl border-2 border-dashed border-current/25 flex flex-col items-center justify-center text-center p-4">
                <span class="text-3xl mb-1">🏊‍♂️</span>
                <p class="text-xs font-black uppercase">Area Foto / Dokumentasi Venue</p>
                <p class="text-[10px] opacity-70 mt-0.5">Upload gambar di panel editor kanan untuk menampilkan visual event.</p>
               </div>`;b=`
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center my-auto">
                <div class="lg:col-span-5 space-y-2.5">
                    <h2 class="text-lg sm:text-2xl font-black leading-tight">${a(e.title)}</h2>
                    <p class="text-xs sm:text-sm ${i.sub} leading-relaxed">${a(e.subtitle)}</p>
                    <div class="space-y-1.5 pt-1">
                        ${c.map(m=>`
                            <div class="rounded-xl border px-3 py-2 ${i.card}">
                                <p class="text-[9px] font-black uppercase ${i.accent}">${a(m.tag)}</p>
                                <p class="text-xs font-bold">${a(m.heading)}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
                <div class="lg:col-span-7">
                    ${p}
                </div>
            </div>
        `}else u==="closing_cta"?b=`
            <div class="space-y-3 sm:space-y-5 my-auto text-center">
                <div class="max-w-3xl mx-auto">
                    <h2 class="text-xl sm:text-3xl font-black leading-tight">${a(e.title)}</h2>
                    <p class="text-xs sm:text-sm ${i.sub} mt-1.5 leading-relaxed">${a(e.subtitle)}</p>
                </div>
                <div class="grid ${$} gap-3 sm:gap-4 text-left">
                    ${c.map(p=>`
                        <div class="rounded-2xl border p-3.5 sm:p-4 ${i.card}">
                            <span class="text-[9px] font-black uppercase tracking-widest ${i.accent}">${a(p.tag)}</span>
                            <h4 class="text-xs sm:text-sm font-black mt-1">${a(p.heading)}</h4>
                            <p class="text-[10px] sm:text-xs ${i.sub} mt-1 leading-relaxed">${a(p.desc)}</p>
                        </div>
                    `).join("")}
                </div>
                <div class="pt-1">
                    <span class="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[10px] sm:text-xs font-black uppercase tracking-wider ${i.pill}">
                        🤝 Eksklusif untuk ${a(l)} • Klik Tombol Diskusi Partnership
                    </span>
                </div>
            </div>
        `:b=`
            <div class="my-auto space-y-2 sm:space-y-3">
                <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight tracking-tight">${a(e.title)}</h2>
                <p class="text-xs sm:text-sm ${i.sub} max-w-3xl leading-relaxed">${a(e.subtitle)}</p>
            </div>
            ${c.length>0?`
                <div class="grid ${$} gap-2.5 sm:gap-4 my-auto">
                    ${c.map(p=>`
                        <div class="rounded-xl sm:rounded-2xl border p-3 sm:p-4 ${i.card} flex flex-col justify-between">
                            <div>
                                <span class="text-[9px] font-black uppercase tracking-widest ${i.accent}">${a(p.tag)}</span>
                                <h4 class="text-xs sm:text-base font-black mt-1 leading-snug">${a(p.heading)}</h4>
                            </div>
                            <p class="text-[10px] sm:text-xs ${i.sub} mt-1.5 leading-relaxed">${a(p.desc)}</p>
                        </div>
                    `).join("")}
                </div>
            `:""}
        `;return`
        <div class="w-full h-full p-5 sm:p-8 lg:p-10 flex flex-col justify-between ${i.bg} relative overflow-hidden">
            ${D}
            ${b}
            ${j}
        </div>
    `}function g(){const e=document.getElementById("canvasStage"),l=document.getElementById("inputBrandName").value.trim()||"Partner Brand";e.innerHTML=H(r[d],l,y,d+1,r.length)}export{H as r};
