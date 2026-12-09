import{s as v}from"./supabase-e9059105.js";let h=null,E=[],_=[],S="",d=0;const C={cover:"Cover Proposal (Hero)",problem_solution:"Problem & Solusi Ad-Tech",audience_stats:"Statistik & Target Audiens",sponsorship_tiers:"Paket Sponsorship (3 Tier)",ad_placement:"Simulasi Penempatan Brand",image_showcase:"Visual / Foto Event",closing_cta:"Closing & CTA WhatsApp"};function n(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function P(e=0,s="Partner Brand",o="F1 Swimming Championship"){return e===0?{id:"slide_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),layout:"cover",theme:"navy",badge:"EXCLUSIVE SPONSORSHIP PROPOSAL",title:`${o} x ${s}`,subtitle:"Kolaborasi strategis menjangkau ribuan atlet muda, orang tua, dan komunitas renang aktif secara terukur.",imageUrl:"",items:[{tag:"LOKASI",heading:"Surabaya & Jawa Timur",desc:"Kompetisi Aquatik Berstandar Digital"},{tag:"AUDIENS",heading:"1.500+ Atlet & Keluarga",desc:"Engagement Tinggi Sepanjang Event"},{tag:"TEKNOLOGI",heading:"Live Result & Ad-Tech",desc:"Eksposur Real-Time di Smartphone"}]}:{id:"slide_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),layout:"audience_stats",theme:"navy",badge:`CANVAS ${e+1}`,title:"Mengapa Bermitra di Event Ini?",subtitle:"Paparan brand langsung di momen paling emosional dan krusial bagi orang tua & atlet.",imageUrl:"",items:[{tag:"500+",heading:"Atlet Kompetisi",desc:"Kelompok Umur 6–18 Tahun"},{tag:"2.000+",heading:"Pengunjung & Orang Tua",desc:"Decision Maker Pembelian Keluarga"},{tag:"35.000+",heading:"Pageview Live Result",desc:"Di-refresh berkali-kali saat lomba"}]}}function M(e="Partner Brand",s="F1 Swimming Championship"){const o=r[d]&&r[d].theme||"navy";return[{...P(0,e,s),theme:o},{id:"s2_"+Date.now(),layout:"problem_solution",theme:o,badge:"THE OPPORTUNITY",title:"Bukan Sekadar Spanduk di Pinggir Kolam",subtitle:"Kami menggabungkan branding fisik di venue dengan injeksi iklan digital presisi di sistem Live Result.",imageUrl:"",items:[{tag:"MASALAH UMUM",heading:"Sponsorship Konvensional Sulit Diukur",desc:"Logo hanya tercetak di backdrop tanpa interaksi langsung ke smartphone audiens."},{tag:"SOLUSI F1 SWIMMING",heading:"On-Venue + Real-Time Digital Ads",desc:"Brand tampil di setiap nomor lomba, sertifikat digital, dan area start/finish kolam."}]},{id:"s3_"+Date.now(),layout:"audience_stats",theme:o,badge:"AUDIENCE INSIGHT",title:"Profil & Jangkauan Audiens Kompetisi",subtitle:"Segmen keluarga aktif peduli kesehatan, nutrisi, pendidikan, dan gaya hidup olahraga.",imageUrl:"",items:[{tag:"72%",heading:"Orang Tua & Keluarga",desc:"Hadir mendampingi penuh dari pagi hingga sore"},{tag:"30+ Klub",heading:"Kontingen Peserta",desc:"Jaringan pelatih dan komunitas se-Jawa Timur"},{tag:"100% Digital",heading:"Startlist & Live Timing",desc:"Akses wajib via HP seluruh peserta & penonton"}]},{id:"s4_"+Date.now(),layout:"sponsorship_tiers",theme:o,badge:"INVESTMENT PACKAGES",title:`Pilihan Paket Kemitraan ${e}`,subtitle:"Skema fleksibel yang dapat disesuaikan dengan target KPI kampanye brand Anda.",imageUrl:"",items:[{tag:"SILVER PARTNER",heading:"Rp 3.500.000",desc:"Logo di Live Result 5 Nomor Lomba, Adlibs MC 4x, Booth/Umbul-umbul Venue."},{tag:"GOLD PARTNER",heading:"Rp 7.500.000",desc:"Logo di Semua Nomor Lomba, Banner Pop-Up Digital, Booth Strategis 3x3m, Adlibs 10x."},{tag:"TITLE SPONSOR",heading:"Rp 15.000.000",desc:"Nama Brand di Judul Event, Eksklusif Kategori Produk, Branding Podium & E-Sertifikat."}]},{id:"s5_"+Date.now(),layout:"closing_cta",theme:o,badge:"LET’S COLLABORATE",title:`Siap Mengamankan Slot Eksklusif untuk ${e}?`,subtitle:"Slot per kategori industri dibatasi agar brand Anda tampil dominan tanpa kompetitor langsung.",imageUrl:"",items:[{tag:"STEP 1",heading:"Pilih Paket / Custom Benefit",desc:"Sesuaikan kebutuhan aktivasi produk & target audiens"},{tag:"STEP 2",heading:"Kirim Aset Logo & Link CTA",desc:"Tim kami siapkan integrasi digital & produksi venue"},{tag:"STEP 3",heading:"Laporan Performa Pasca-Event",desc:"Data impresi, klik digital, dan dokumentasi lengkap"}]}]}let r=[P(0)];async function U(e,s=1280,o=.8){return new Promise(p=>{const t=new Image,l=new FileReader;l.onload=a=>{t.src=a.target.result},t.onload=()=>{const a=Math.min(1,s/t.width),i=document.createElement("canvas");i.width=Math.round(t.width*a),i.height=Math.round(t.height*a),i.getContext("2d").drawImage(t,0,0,i.width,i.height),i.toBlob(y=>p(y||e),"image/jpeg",o)},t.onerror=()=>p(e),l.readAsDataURL(e)})}async function T(e,s="pitch_asset"){const o=await U(e),t=`event_pitches/${`${s}_${Date.now()}_${Math.random().toString(36).slice(2,6)}.jpg`}`,{error:l}=await v.storage.from("sponsor-ads").upload(t,o,{contentType:"image/jpeg",upsert:!0});if(l)throw l;const{data:a}=v.storage.from("sponsor-ads").getPublicUrl(t);return a.publicUrl}document.addEventListener("DOMContentLoaded",async()=>{const e=localStorage.getItem("wfh_user")||sessionStorage.getItem("wfh_user"),{data:{session:s}}=await v.auth.getSession();if(e)h=JSON.parse(e),h.id=h.admin_id;else if(s)h=s.user;else{alert("Akses ditolak. Wajib Login terlebih dahulu!"),window.location.href="/auth.html";return}await O(),H(),b()});async function O(){try{const[{data:e},{data:s}]=await Promise.all([v.from("events").select("id, event_name, event_date, kota, provinsi").order("id",{ascending:!1}).limit(50),v.from("sponsor_pitches").select("*").order("created_at",{ascending:!1}).limit(100)]);E=e||[];const o=document.getElementById("selectRefEvent");E.forEach(t=>{o.innerHTML+=`<option value="${t.id}">${n(t.event_name)} (${n(t.kota||"Indonesia")})</option>`}),_=(s||[]).filter(t=>!!(t.target_type==="event_deck"||Array.isArray(t.slides_data)&&t.slides_data.length>0||typeof t.approach_message=="string"&&t.approach_message.includes('"__is_event_deck":true')));const p=document.getElementById("selectPitchHistory");_.forEach(t=>{p.innerHTML+=`<option value="${t.id}">${n(t.company_name)} (/event-pitch/${n(t.pitch_slug)})</option>`})}catch(e){console.error("Gagal memuat data awal:",e)}}function H(){const e=document.getElementById("inputBrandName"),s=document.getElementById("inputPitchSlug");document.getElementById("btnToggleMeta").addEventListener("click",()=>{document.getElementById("metaDrawer").classList.toggle("hidden")}),e.addEventListener("input",()=>{const t=e.value.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)+/g,"");s.value=t,L(),g()}),s.addEventListener("input",L),document.getElementById("selectRefEvent").addEventListener("change",t=>{const l=E.find(i=>String(i.id)===String(t.target.value));if(!l)return;const a=e.value.trim()||"Partner Brand";r[0].title=`${l.event_name} x ${a}`,r[0].items&&r[0].items[0]&&(r[0].items[0].heading=[l.kota,l.provinsi].filter(Boolean).join(", ")||"Indonesia",l.event_date&&(r[0].items[0].desc=`Tanggal Pelaksanaan: ${l.event_date}`)),b()}),document.getElementById("selectPitchHistory").addEventListener("change",t=>{const l=_.find(i=>String(i.id)===String(t.target.value));if(!l)return;e.value=l.company_name||"",s.value=l.pitch_slug||"",document.getElementById("inputPicName").value=l.cp_name||"",document.getElementById("inputPicWa").value=l.cp_wa||"",S=l.corporate_logo||"";let a=null;if(Array.isArray(l.slides_data)&&l.slides_data.length>0)a=l.slides_data;else if(typeof l.approach_message=="string")try{const i=JSON.parse(l.approach_message);i&&Array.isArray(i.slides)&&(a=i.slides)}catch{}a&&a.length>0&&(r=a,d=0),L(),N(l.pitch_slug),b()}),document.getElementById("inputBrandLogo").addEventListener("change",async t=>{var a;const l=(a=t.target.files)==null?void 0:a[0];if(l)try{S=await T(l,"brand_logo"),g()}catch(i){alert("Gagal upload logo: "+i.message)}}),document.getElementById("btnAddCanvas").addEventListener("click",()=>{const t=e.value.trim()||"Partner Brand";r.push(P(r.length,t)),d=r.length-1,b()}),document.getElementById("btnAutoTemplate5").addEventListener("click",()=>{if(!confirm("Isi workspace dengan 5 Canvas Template Proposal lengkap? (Canvas saat ini akan diganti)"))return;const t=e.value.trim()||"Partner Brand",l=document.getElementById("selectRefEvent").value,a=E.find(i=>String(i.id)===String(l));r=M(t,a?a.event_name:"F1 Swimming Championship"),d=0,b()}),document.getElementById("btnDuplicateSlide").addEventListener("click",()=>{const t=JSON.parse(JSON.stringify(r[d]));t.id="slide_"+Date.now(),r.splice(d+1,0,t),d++,b()}),document.getElementById("btnDeleteSlide").addEventListener("click",()=>{if(r.length<=1)return alert("Minimal harus ada 1 Canvas!");r.splice(d,1),d=Math.max(0,d-1),b()}),document.getElementById("btnMoveSlidePrev").addEventListener("click",()=>{d<=0||([r[d-1],r[d]]=[r[d],r[d-1]],d--,b())}),document.getElementById("btnMoveSlideNext").addEventListener("click",()=>{d>=r.length-1||([r[d+1],r[d]]=[r[d],r[d+1]],d++,b())}),document.getElementById("propLayout").addEventListener("change",t=>{r[d].layout=t.target.value,k(),g()});const o=document.getElementById("themeSelectorGrid");o&&o.addEventListener("click",t=>{const l=t.target.closest(".theme-btn");if(!l)return;const a=l.dataset.theme;r[d].theme=a,j(a),k(),g()});const p=document.getElementById("btnApplyThemeAll");p&&p.addEventListener("click",()=>{const t=r[d].theme||"navy";r.forEach(l=>{l.theme=t}),k(),g()}),document.getElementById("propBadge").addEventListener("input",t=>{r[d].badge=t.target.value,g()}),document.getElementById("propTitle").addEventListener("input",t=>{r[d].title=t.target.value,k(),g()}),document.getElementById("propSubtitle").addEventListener("input",t=>{r[d].subtitle=t.target.value,g()}),document.getElementById("btnAddSlideItem").addEventListener("click",()=>{const t=r[d];Array.isArray(t.items)||(t.items=[]),t.items.push({tag:"HIGHLIGHT",heading:"Poin Keunggulan Baru",desc:"Deskripsi singkat benefit untuk brand."}),A(),g()}),document.getElementById("propSlideImage").addEventListener("change",async t=>{var a;const l=(a=t.target.files)==null?void 0:a[0];if(l)try{const i=await T(l,"slide_visual");r[d].imageUrl=i,document.getElementById("btnClearSlideImage").classList.remove("hidden"),g()}catch(i){alert("Gagal upload gambar slide: "+i.message)}}),document.getElementById("btnClearSlideImage").addEventListener("click",()=>{r[d].imageUrl="",document.getElementById("propSlideImage").value="",document.getElementById("btnClearSlideImage").classList.add("hidden"),g()}),document.getElementById("btnSaveDeck").addEventListener("click",K),document.getElementById("btnCopyLink").addEventListener("click",()=>{const l=`https://f1swimming.com/event-pitch/${document.getElementById("inputPitchSlug").value.trim()}`;navigator.clipboard.writeText(l),alert(`Link Proposal Slide disalin:
${l}`)}),document.getElementById("btnSendWaDeck").addEventListener("click",()=>{const t=document.getElementById("inputBrandName").value.trim()||"Partner Brand",l=document.getElementById("inputPicName").value.trim()||"Bpk/Ibu",a=document.getElementById("inputPicWa").value.trim(),i=document.getElementById("inputPitchSlug").value.trim();if(!i)return alert("Isi Custom URL slug terlebih dahulu!");const u=`https://f1swimming.com/event-pitch/${i}`,y=`Halo ${l},

Berikut kami kirimkan Deck Proposal Sponsorship eksklusif untuk *${t}* dari F1 Swimming.

Silakan buka slide presentasinya di sini:
👉 ${u}

Terima kasih!`;a?window.open(`https://wa.me/${a.replace(/^0/,"62")}?text=${encodeURIComponent(y)}`,"_blank"):(navigator.clipboard.writeText(y),alert("Nomor WA kosong, pesan outreach + link slide sudah disalin ke clipboard!"))})}function L(){const e=document.getElementById("inputPitchSlug").value.trim()||"brand";document.getElementById("headerSlugPreview").innerText=`f1swimming.com/event-pitch/${e}`}function N(e){const s=document.getElementById("btnPreviewClient"),o=document.getElementById("btnCopyLink");s.href=`/event-pitch-client.html?brand=${encodeURIComponent(e)}`,s.classList.remove("hidden"),o.classList.remove("hidden")}async function K(){const e=document.getElementById("inputBrandName").value.trim(),s=document.getElementById("inputPitchSlug").value.trim().toLowerCase().replace(/[^a-z0-9-]/g,""),o=document.getElementById("inputPicName").value.trim()||"Tim Brand",p=document.getElementById("inputPicWa").value.trim();if(!e||!s){alert("Nama Brand dan Custom URL Slug wajib diisi!");return}const t=document.getElementById("btnSaveDeck");t.disabled=!0,t.innerText="⏳ Menyimpan...";const a={target_type:"event_deck",company_name:e,brand_ids:[],cp_name:o,cp_wa:p,cp_email:"",pitch_slug:s,corporate_logo:S||null,approach_message:JSON.stringify({__is_event_deck:!0,brandName:e,brandLogoUrl:S,slides:r}),created_by:(h==null?void 0:h.id)||null};try{let{error:i}=await v.from("sponsor_pitches").upsert({...a,slides_data:r},{onConflict:"pitch_slug"});if(i&&String(i.message||"").includes("slides_data")&&(i=(await v.from("sponsor_pitches").upsert(a,{onConflict:"pitch_slug"})).error),i)throw i;N(s);const u=document.getElementById("saveBanner");u.className="max-w-7xl mx-auto mt-3 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex flex-wrap items-center justify-between gap-2",u.innerHTML=`<span>✅ Proposal Slide berhasil dipublikasikan! URL Brand: <strong class="font-mono text-white">https://f1swimming.com/event-pitch/${n(s)}</strong></span>
            <a href="/event-pitch-client.html?brand=${encodeURIComponent(s)}" target="_blank" class="px-3 py-1 bg-emerald-600 text-white rounded-lg font-black">Buka Output Brand &raquo;</a>`}catch(i){alert("Gagal menyimpan deck: "+i.message)}finally{t.disabled=!1,t.innerText="💾 Simpan Deck"}}function b(){k(),F(),g()}function k(){const e=document.getElementById("canvasListContainer");e.innerHTML=r.map((s,o)=>{const p=o===d;return`
            <button type="button" data-idx="${o}" class="canvas-thumb min-w-[130px] md:min-w-0 md:w-full text-left p-2 rounded-xl border transition shrink-0 ${p?"bg-slate-800 border-cyan-400 ring-2 ring-cyan-400/30":"bg-slate-950 border-slate-800 hover:border-slate-600"}">
                <div class="flex items-center justify-between mb-1">
                    <span class="text-[10px] font-black uppercase ${p?"text-cyan-300":"text-slate-400"}">Canvas ${o+1}</span>
                    <span class="text-[9px] font-mono text-slate-500">${n(s.theme)}</span>
                </div>
                <div class="aspect-video rounded-lg bg-slate-900 border border-slate-800 p-2 flex flex-col justify-between overflow-hidden">
                    <p class="text-[9px] font-black text-white line-clamp-2 leading-tight">${n(s.title||"Untitled Canvas")}</p>
                    <span class="text-[8px] text-slate-400 truncate">${n(C[s.layout]||s.layout)}</span>
                </div>
            </button>
        `}).join(""),e.querySelectorAll(".canvas-thumb").forEach(s=>{s.addEventListener("click",()=>{d=Number(s.dataset.idx),b()})})}function F(){const e=r[d];document.getElementById("activeCanvasLabel").innerText=`Canvas ${d+1} / ${r.length}`,document.getElementById("activeLayoutTag").innerText=C[e.layout]||e.layout,document.getElementById("propLayout").value=e.layout||"cover",document.getElementById("propBadge").value=e.badge||"",document.getElementById("propTitle").value=e.title||"",document.getElementById("propSubtitle").value=e.subtitle||"",j(e.theme||"navy");const s=document.getElementById("btnClearSlideImage");e.imageUrl?s.classList.remove("hidden"):s.classList.add("hidden"),A()}function A(){const e=r[d],s=document.getElementById("propItemsContainer"),o=Array.isArray(e.items)?e.items:[];s.innerHTML=o.map((p,t)=>`
        <div class="p-2.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
            <div class="flex items-center justify-between gap-1">
                <input type="text" data-i="${t}" data-field="tag" value="${n(p.tag)}" placeholder="Label / Harga" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] font-black text-cyan-300">
                <button type="button" data-i="${t}" class="btn-del-item px-2 py-1 text-red-400 hover:text-red-300 text-xs font-black">&times;</button>
            </div>
            <input type="text" data-i="${t}" data-field="heading" value="${n(p.heading)}" placeholder="Judul Kartu" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[11px] font-bold text-white">
            <textarea rows="2" data-i="${t}" data-field="desc" placeholder="Keterangan" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] text-slate-300">${n(p.desc)}</textarea>
        </div>
    `).join(""),s.querySelectorAll(".item-input").forEach(p=>{p.addEventListener("input",t=>{const l=Number(t.target.dataset.i),a=t.target.dataset.field;r[d].items[l][a]=t.target.value,g()})}),s.querySelectorAll(".btn-del-item").forEach(p=>{p.addEventListener("click",()=>{const t=Number(p.dataset.i);r[d].items.splice(t,1),A(),g()})})}function G(e,s="Partner Brand",o="",p=1,t=1){const l={navy:{bgStyle:"background: linear-gradient(135deg, #0f172a 0%, #172554 55%, #0f172a 100%); color: #ffffff;",accentStyle:"color: #22d3ee;",pillStyle:"background: rgba(6, 182, 212, 0.18); border-color: rgba(34, 211, 238, 0.45); color: #67e8f9;",cardStyle:"background: rgba(255, 255, 255, 0.06); border-color: rgba(255, 255, 255, 0.16); color: #ffffff;",featuredCardStyle:"background: rgba(6, 182, 212, 0.18); border-color: rgba(34, 211, 238, 0.65); color: #ffffff;",featuredAccentStyle:"color: #67e8f9;",subStyle:"color: #cbd5e1;",featuredSubStyle:"color: #e2e8f0;"},emerald:{bgStyle:"background: linear-gradient(135deg, #022c22 0%, #064e3b 55%, #021f18 100%); color: #ffffff;",accentStyle:"color: #34d399;",pillStyle:"background: rgba(16, 185, 129, 0.2); border-color: rgba(52, 211, 153, 0.45); color: #6ee7b7;",cardStyle:"background: rgba(255, 255, 255, 0.06); border-color: rgba(52, 211, 153, 0.25); color: #ffffff;",featuredCardStyle:"background: rgba(16, 185, 129, 0.2); border-color: rgba(52, 211, 153, 0.65); color: #ffffff;",featuredAccentStyle:"color: #6ee7b7;",subStyle:"color: #d1fae5;",featuredSubStyle:"color: #ecfdf5;"},gold:{bgStyle:"background: linear-gradient(135deg, #18120b 0%, #5c330a 55%, #1c1308 100%); color: #ffffff;",accentStyle:"color: #fbbf24;",pillStyle:"background: rgba(245, 158, 11, 0.22); border-color: rgba(251, 191, 36, 0.5); color: #fde68a;",cardStyle:"background: rgba(255, 255, 255, 0.06); border-color: rgba(251, 191, 36, 0.28); color: #ffffff;",featuredCardStyle:"background: rgba(245, 158, 11, 0.22); border-color: rgba(251, 191, 36, 0.7); color: #ffffff;",featuredAccentStyle:"color: #fde68a;",subStyle:"color: #fef3c7;",featuredSubStyle:"color: #fffbeb;"},light:{bgStyle:"background: linear-gradient(135deg, #ffffff 0%, #f8fafc 55%, #dbeafe 100%); color: #0f172a;",accentStyle:"color: #1d4ed8;",pillStyle:"background: rgba(37, 99, 235, 0.1); border-color: rgba(37, 99, 235, 0.35); color: #1d4ed8;",cardStyle:"background: #ffffff; border-color: #cbd5e1; color: #0f172a; box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);",featuredCardStyle:"background: #eff6ff; border-color: #2563eb; color: #0f172a; box-shadow: 0 8px 20px rgba(37, 99, 235, 0.14);",featuredAccentStyle:"color: #1d4ed8;",subStyle:"color: #475569;",featuredSubStyle:"color: #334155;"},burgundy:{bgStyle:"background: linear-gradient(135deg, #2a0813 0%, #6b1530 55%, #230610 100%); color: #ffffff;",accentStyle:"color: #fda4af;",pillStyle:"background: rgba(251, 113, 133, 0.2); border-color: rgba(253, 164, 175, 0.45); color: #fecdd3;",cardStyle:"background: rgba(255, 255, 255, 0.08); border-color: rgba(253, 164, 175, 0.28); color: #ffffff;",featuredCardStyle:"background: rgba(251, 113, 133, 0.22); border-color: rgba(253, 164, 175, 0.7); color: #ffffff;",featuredAccentStyle:"color: #fecdd3;",subStyle:"color: #ffe4e6;",featuredSubStyle:"color: #fff1f2;"},livin:{bgStyle:"background: linear-gradient(135deg, #ffd400 0%, #ffb700 55%, #f59e0b 100%); color: #002b5b;",accentStyle:"color: #003d79;",pillStyle:"background: #002b5b; border-color: #001f42; color: #ffd400;",cardStyle:"background: rgba(255, 255, 255, 0.92); border-color: rgba(0, 43, 91, 0.22); color: #002b5b; box-shadow: 0 6px 18px rgba(0, 43, 91, 0.1);",featuredCardStyle:"background: #002b5b; border-color: #001f42; color: #ffffff; box-shadow: 0 10px 24px rgba(0, 43, 91, 0.25);",featuredAccentStyle:"color: #ffd400;",subStyle:"color: rgba(0, 43, 91, 0.85);",featuredSubStyle:"color: #e2e8f0;"}},a=l[e.theme]||l.navy,i=Array.isArray(e.items)?e.items:[],u=e.layout||"cover",y=o?`<img src="${n(o)}" class="h-7 sm:h-9 w-auto object-contain bg-white rounded-lg px-2 py-1 shadow">`:`<span style="${a.pillStyle}" class="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase border">${n(s)}</span>`,D=`
        <div class="flex items-center justify-between gap-2 mb-2 sm:mb-4 shrink-0">
            <span style="${a.pillStyle}" class="px-2.5 py-0.5 rounded-full border text-[9px] sm:text-[10px] font-black uppercase tracking-widest">${n(e.badge||"F1 SWIMMING")}</span>
            <div class="flex items-center gap-2">
                ${y}
                <span class="text-[9px] font-mono opacity-70 hidden sm:inline">F1SWIMMING.COM</span>
            </div>
        </div>
    `,R=`
        <div class="flex items-center justify-between text-[9px] opacity-70 pt-2 border-t border-current/15 mt-2 shrink-0">
            <span class="font-bold uppercase tracking-widest">PT Teknologi Prestasi Indonesia • Event Partnership Deck</span>
            <span class="font-mono font-bold">${p} / ${t}</span>
        </div>
    `,$=i.length===1?"grid-cols-1":i.length===2?"grid-cols-1 sm:grid-cols-2":"grid-cols-1 sm:grid-cols-3";let f="";if(u==="cover"){const c=o?`<img src="${n(o)}" class="max-h-14 md:max-h-20 xl:max-h-24 w-auto object-contain bg-white rounded-xl p-2.5 shadow-lg mx-auto">`:`<div class="px-4 py-3 rounded-2xl border-2 border-dashed border-current/25 text-center">
                <p class="text-[9px] font-black uppercase tracking-widest opacity-65">OFFICIAL PARTNER</p>
                <p style="${a.accentStyle}" class="text-base md:text-xl xl:text-2xl font-black mt-0.5">${n(s)}</p>
               </div>`;f=`
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 xl:gap-6 items-center my-auto min-h-0">
                <div class="md:col-span-7 space-y-2 md:space-y-2.5 xl:space-y-3.5">
                    <h2 class="text-lg md:text-2xl xl:text-4xl font-black leading-tight tracking-tight">${n(e.title)}</h2>
                    <p style="${a.subStyle}" class="text-[11px] md:text-xs xl:text-sm leading-relaxed line-clamp-3">${n(e.subtitle)}</p>
                    ${i.length>0?`
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 md:gap-2 pt-0.5">
                            ${i.slice(0,3).map(m=>`
                                <div style="${a.cardStyle}" class="rounded-xl border px-2.5 py-1.5 md:py-2">
                                    <p style="${a.accentStyle}" class="text-[7px] md:text-[8px] font-black uppercase tracking-wider truncate">${n(m.tag)}</p>
                                    <p class="text-[10px] md:text-[11px] xl:text-xs font-black mt-0.5 leading-tight line-clamp-2">${n(m.heading)}</p>
                                </div>
                            `).join("")}
                        </div>
                    `:""}
                </div>
                <div class="md:col-span-5">
                    <div style="${a.cardStyle}" class="rounded-2xl border p-3 md:p-4 xl:p-5 flex flex-col items-center justify-center text-center gap-2">
                        ${e.imageUrl?`<img src="${n(e.imageUrl)}" class="w-full h-24 md:h-28 xl:h-36 object-cover rounded-xl shadow">`:c}
                        <div>
                            <p class="text-[8px] font-black uppercase tracking-widest opacity-70">PREPARED EXCLUSIVELY FOR</p>
                            <p class="text-[11px] md:text-xs xl:text-sm font-black uppercase mt-0.5">${n(s)}</p>
                        </div>
                    </div>
                </div>
            </div>
        `}else if(u==="problem_solution")f=`
            <div class="space-y-3 sm:space-y-4 my-auto">
                <div>
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${n(e.title)}</h2>
                    <p style="${a.subStyle}" class="text-xs sm:text-sm mt-1 max-w-3xl">${n(e.subtitle)}</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                    ${i.map((c,m)=>{const x=m===1,w=x?a.featuredCardStyle:a.cardStyle,I=x?a.featuredAccentStyle:a.accentStyle,B=x?a.featuredSubStyle:a.subStyle;return`
                            <div style="${w}" class="rounded-2xl border p-4 sm:p-5 flex flex-col justify-between">
                                <div>
                                    <span style="${I}" class="text-[9px] font-black uppercase tracking-widest">${x?"✅":"⚠️"} ${n(c.tag)}</span>
                                    <h4 class="text-sm sm:text-lg font-black leading-snug mt-1.5">${n(c.heading)}</h4>
                                </div>
                                <p style="${B}" class="text-[11px] sm:text-xs mt-2 leading-relaxed">${n(c.desc)}</p>
                            </div>
                        `}).join("")}
                </div>
            </div>
        `;else if(u==="audience_stats")f=`
            <div class="space-y-3 sm:space-y-5 my-auto">
                <div>
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${n(e.title)}</h2>
                    <p style="${a.subStyle}" class="text-xs sm:text-sm mt-1 max-w-3xl">${n(e.subtitle)}</p>
                </div>
                <div class="grid ${$} gap-3 sm:gap-4">
                    ${i.map(c=>`
                        <div style="${a.cardStyle}" class="rounded-2xl border p-4 sm:p-5 flex flex-col justify-between">
                            <div>
                                <p style="${a.accentStyle}" class="text-2xl sm:text-4xl font-black tracking-tight">${n(c.tag)}</p>
                                <h4 class="text-xs sm:text-base font-black mt-1.5">${n(c.heading)}</h4>
                            </div>
                            <p style="${a.subStyle}" class="text-[10px] sm:text-xs mt-1.5 leading-relaxed">${n(c.desc)}</p>
                        </div>
                    `).join("")}
                </div>
            </div>
        `;else if(u==="sponsorship_tiers")f=`
            <div class="space-y-3 sm:space-y-4 my-auto">
                <div>
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${n(e.title)}</h2>
                    <p style="${a.subStyle}" class="text-xs sm:text-sm mt-1">${n(e.subtitle)}</p>
                </div>
                <div class="grid ${$} gap-3 sm:gap-4 items-stretch">
                    ${i.map((c,m)=>{const x=i.length>=2&&m===1,w=x?a.featuredCardStyle:a.cardStyle,I=x?a.featuredAccentStyle:a.accentStyle,B=x?a.featuredSubStyle:a.subStyle;return`
                            <div style="${w}" class="rounded-2xl border p-3.5 sm:p-5 flex flex-col justify-between relative">
                                <div>
                                    <div class="flex items-center justify-between gap-1">
                                        <span style="${I}" class="text-[9px] font-black uppercase tracking-widest">${n(c.tag)}</span>
                                        ${x?'<span style="background:#fbbf24;color:#0f172a;" class="px-2 py-0.5 rounded-full text-[8px] font-black uppercase">RECOMMENDED</span>':""}
                                    </div>
                                    <h4 class="text-base sm:text-xl font-black mt-1 pb-2 border-b border-current/15">${n(c.heading)}</h4>
                                    <p style="${B}" class="text-[10px] sm:text-xs mt-2.5 leading-relaxed">${n(c.desc)}</p>
                                </div>
                            </div>
                        `}).join("")}
                </div>
            </div>
        `;else if(u==="ad_placement"){const c=o?`<img src="${n(o)}" class="h-5 w-auto object-contain">`:`<span class="text-[8px] font-black text-amber-700 uppercase">${n(s)}</span>`;f=`
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 xl:gap-6 items-center my-auto">
                <div class="md:col-span-7 space-y-2 xl:space-y-3">
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${n(e.title)}</h2>
                    <p style="${a.subStyle}" class="text-xs sm:text-sm leading-relaxed">${n(e.subtitle)}</p>
                    <div class="space-y-2 pt-1">
                        ${i.map(m=>`
                            <div style="${a.cardStyle}" class="rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5">
                                <span style="${a.accentStyle}" class="text-xs font-black shrink-0">●</span>
                                <div>
                                    <p class="text-xs font-black">${n(m.heading)} <span class="text-[9px] font-bold opacity-70">(${n(m.tag)})</span></p>
                                    <p style="${a.subStyle}" class="text-[10px] sm:text-xs">${n(m.desc)}</p>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                </div>
                <div class="md:col-span-5 flex justify-center">
                    <div class="w-full max-w-[260px] rounded-[1.75rem] bg-slate-900 border-4 border-slate-700 p-2.5 shadow-2xl text-slate-900">
                        <div class="bg-red-600 text-white text-center py-1.5 rounded-t-xl">
                            <p class="text-[9px] font-black tracking-widest uppercase">🔴 LIVE RESULT SCS</p>
                        </div>
                        <div class="bg-slate-100 p-2 rounded-b-xl space-y-2">
                            <div class="bg-white rounded-lg border border-amber-300 overflow-hidden shadow-sm">
                                <div class="bg-amber-50 border-b border-amber-200 px-2.5 py-1.5 flex items-center justify-between">
                                    <span class="text-[7px] font-black text-amber-700 uppercase">Supported By:</span>
                                    <div class="bg-white px-1.5 py-0.5 rounded border border-slate-200">${c}</div>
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
                                <span class="text-[7px] font-black px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">${n(s)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `}else if(u==="image_showcase"){const c=e.imageUrl?`<img src="${n(e.imageUrl)}" class="w-full h-44 sm:h-60 object-cover rounded-2xl shadow-lg border border-current/15">`:`<div class="w-full h-44 sm:h-60 rounded-2xl border-2 border-dashed border-current/25 flex flex-col items-center justify-center text-center p-4">
                <span class="text-3xl mb-1">🏊‍♂️</span>
                <p class="text-xs font-black uppercase">Area Foto / Dokumentasi Venue</p>
                <p class="text-[10px] opacity-75 mt-0.5">Upload gambar di panel editor kanan untuk menampilkan visual event.</p>
               </div>`;f=`
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 xl:gap-6 items-center my-auto">
                <div class="md:col-span-5 space-y-2">
                    <h2 class="text-lg sm:text-2xl font-black leading-tight">${n(e.title)}</h2>
                    <p style="${a.subStyle}" class="text-xs sm:text-sm leading-relaxed">${n(e.subtitle)}</p>
                    <div class="space-y-1.5 pt-1">
                        ${i.map(m=>`
                            <div style="${a.cardStyle}" class="rounded-xl border px-3 py-2">
                                <p style="${a.accentStyle}" class="text-[9px] font-black uppercase">${n(m.tag)}</p>
                                <p class="text-xs font-bold">${n(m.heading)}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
                <div class="md:col-span-7">
                    ${c}
                </div>
            </div>
        `}else u==="closing_cta"?f=`
            <div class="space-y-3 sm:space-y-5 my-auto text-center">
                <div class="max-w-3xl mx-auto">
                    <h2 class="text-xl sm:text-3xl font-black leading-tight">${n(e.title)}</h2>
                    <p style="${a.subStyle}" class="text-xs sm:text-sm mt-1.5 leading-relaxed">${n(e.subtitle)}</p>
                </div>
                <div class="grid ${$} gap-3 sm:gap-4 text-left">
                    ${i.map(c=>`
                        <div style="${a.cardStyle}" class="rounded-2xl border p-3.5 sm:p-4">
                            <span style="${a.accentStyle}" class="text-[9px] font-black uppercase tracking-widest">${n(c.tag)}</span>
                            <h4 class="text-xs sm:text-sm font-black mt-1">${n(c.heading)}</h4>
                            <p style="${a.subStyle}" class="text-[10px] sm:text-xs mt-1 leading-relaxed">${n(c.desc)}</p>
                        </div>
                    `).join("")}
                </div>
                <div class="pt-1">
                    <span style="${a.pillStyle}" class="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[10px] sm:text-xs font-black uppercase tracking-wider">
                        🤝 Eksklusif untuk ${n(s)} • Klik Tombol Diskusi Partnership
                    </span>
                </div>
            </div>
        `:f=`
            <div class="my-auto space-y-2 sm:space-y-3">
                <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight tracking-tight">${n(e.title)}</h2>
                <p style="${a.subStyle}" class="text-xs sm:text-sm max-w-3xl leading-relaxed">${n(e.subtitle)}</p>
            </div>
            ${i.length>0?`
                <div class="grid ${$} gap-2.5 sm:gap-4 my-auto">
                    ${i.map(c=>`
                        <div style="${a.cardStyle}" class="rounded-xl sm:rounded-2xl border p-3 sm:p-4 flex flex-col justify-between">
                            <div>
                                <span style="${a.accentStyle}" class="text-[9px] font-black uppercase tracking-widest">${n(c.tag)}</span>
                                <h4 class="text-xs sm:text-base font-black mt-1 leading-snug">${n(c.heading)}</h4>
                            </div>
                            <p style="${a.subStyle}" class="text-[10px] sm:text-xs mt-1.5 leading-relaxed">${n(c.desc)}</p>
                        </div>
                    `).join("")}
                </div>
            `:""}
        `;return`
        <div style="${a.bgStyle}" class="w-full h-full p-4 md:p-5 xl:p-9 flex flex-col justify-between relative overflow-hidden">
            ${D}
            ${f}
            ${R}
        </div>
    `}function j(e){document.querySelectorAll(".theme-btn").forEach(s=>{const o=s.dataset.theme===e;s.style.outline=o?"2px solid #ffffff":"none",s.style.outlineOffset=o?"1px":"0px",s.style.transform=o?"scale(1.04)":"scale(1)"})}function g(){const e=document.getElementById("canvasStage"),s=document.getElementById("inputBrandName").value.trim()||"Partner Brand";e.innerHTML=G(r[d],s,S,d+1,r.length)}export{G as r};
