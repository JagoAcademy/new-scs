import{s as k}from"./supabase-e9059105.js";let v=null,w=[],P=[],E="",d=0;const D={cover:"Cover Proposal (Hero)",problem_solution:"Problem & Solusi Ad-Tech",audience_stats:"Statistik & Target Audiens",sponsorship_tiers:"Paket Sponsorship (5 Tier + Diskon 50%)",ad_placement:"Simulasi Penempatan Brand",image_showcase:"Visual / Foto Event",closing_cta:"Closing & CTA WhatsApp"};function n(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function A(e=0,s="Partner Brand",o="F1 Swimming Championship"){return e===0?{id:"slide_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),layout:"cover",theme:"navy",badge:"EXCLUSIVE SPONSORSHIP PROPOSAL",title:`${o} x ${s}`,subtitle:"Kolaborasi strategis menjangkau ribuan atlet muda, orang tua, dan komunitas renang aktif secara terukur.",imageUrl:"",items:[{tag:"LOKASI",heading:"Surabaya & Jawa Timur",desc:"Kompetisi Aquatik Berstandar Digital"},{tag:"AUDIENS",heading:"1.500+ Atlet & Keluarga",desc:"Engagement Tinggi Sepanjang Event"},{tag:"TEKNOLOGI",heading:"Live Result & Ad-Tech",desc:"Eksposur Real-Time di Smartphone"}]}:{id:"slide_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),layout:"audience_stats",theme:"navy",badge:`CANVAS ${e+1}`,title:"Mengapa Bermitra di Event Ini?",subtitle:"Paparan brand langsung di momen paling emosional dan krusial bagi orang tua & atlet.",imageUrl:"",items:[{tag:"500+",heading:"Atlet Kompetisi",desc:"Kelompok Umur 6–18 Tahun"},{tag:"2.000+",heading:"Pengunjung & Orang Tua",desc:"Decision Maker Pembelian Keluarga"},{tag:"35.000+",heading:"Pageview Live Result",desc:"Di-refresh berkali-kali saat lomba"}]}}function F(e="Partner Brand",s="F1 Swimming Championship"){const o=r[d]&&r[d].theme||"navy";return[{...A(0,e,s),theme:o},{id:"s2_"+Date.now(),layout:"ad_placement",theme:o,badge:"12 TITIK BRAND PLACEMENT",title:"Dari Ribuan Perangkat Digital ke Mockup Venue Kolam",subtitle:"Integrasi menyeluruh mulai dari dokumen wajib peserta hingga titik interaksi foto & podium juara.",imageUrl:"",items:[{tag:"01 • DIGITAL & CETAK",heading:"Buku Acara Resmi",desc:"Dicetak & diakses di ribuan device atlet, pelatih, dan orang tua."},{tag:"02 • DIGITAL & CETAK",heading:"Team Handbook Klub",desc:"Dokumen resmi tiap kontingen, dicetak & dibuka di ribuan device."},{tag:"03 • DIGITAL & CETAK",heading:"Sertifikat & E-Sertifikat",desc:"Dicetak ribuan lembar sebagai dokumen prestasi resmi atlet."},{tag:"04 • HIGH TRAFFIC",heading:"Live Result Real-Time",desc:"Di-refresh puluhan ribu kali sepanjang lomba oleh orang tua & pelatih."},{tag:"05 • HIGH TRAFFIC",heading:"Live Medal Standing",desc:"Klasemen medali klub yang di-refresh puluhan ribu kali hingga penutupan."},{tag:"06 • VENUE KOLAM",heading:"Jembatan Start / Starting Block",desc:"Titik fokus utama kamera & pandangan penonton di setiap start."},{tag:"07 • VENUE KOLAM",heading:"Jersey Resmi Panitia",desc:"Eksposur bergerak sepanjang hari di seluruh area kolam & lintasan."},{tag:"08 • MERCHANDISE",heading:"Official Event Merchandise",desc:"Payung, Topi Kering, Swim Cap, Sticker, dan Tumbler Anak."},{tag:"09 • VIRAL UGC",heading:"Entrance 3D & Lomba Foto",desc:"Area cek gelang & swafoto Instagram dengan ribuan tagging brand."},{tag:"10 • PODIUM JUARA",heading:"UPP Booth (Podium)",desc:"Latar belakang wajib foto penyerahan medali seluruh juara."},{tag:"11 • JALUR MASUK",heading:"Umbul-Umbul (Parking–Entrance)",desc:"Penyambutan visual beruntun dari area parkir hingga pintu masuk."},{tag:"12 • AKTIVASI LANGSUNG",heading:"Free Booth 3×3m (Gold ke Atas)",desc:"Ruang sampling & penjualan gratis khusus Gold, Platinum, & Main."}]},{id:"s3_"+Date.now(),layout:"audience_stats",theme:o,badge:"AUDIENCE & VIRAL REACH",title:"Eksposur Terukur di Setiap Momen Perlombaan",subtitle:"Kombinasi trafik digital berulang dan aktivasi foto keluarga di area kolam.",imageUrl:"",items:[{tag:"50.000+",heading:"Refresh Live Result & Medal Standing",desc:"Dipantau terus-menerus oleh orang tua & pelatih dari HP masing-masing"},{tag:"Ribuan",heading:"Buku Acara, Handbook & Sertifikat",desc:"Dokumen resmi yang dicetak, disimpan, dan dibagikan kontingen"},{tag:"100% Tag",heading:"Lomba Foto Entrance 3D & UPP Booth",desc:"Pengecekan gelang & spot swafoto mendorong tag brand di Instagram"}]},{id:"s4_"+Date.now(),layout:"sponsorship_tiers",theme:o,badge:"EARLY BIRD PROMO • DISKON 50%",title:`Kuota Slot & Paket Kemitraan ${e}`,subtitle:"Penawaran terbatas per kategori dengan potongan investasi 50% untuk mitra awal.",imageUrl:"",items:[{tag:"MAIN SPONSOR • 2 SLOT",heading:"Rp 50 Jt (Normal 100 Jt • Diskon 50%)",desc:"Naming rights, semua 12 titik placement XL (Jembatan Start, Jersey Panitia, Merch, Entrance 3D, UPP Booth, Umbul-umbul), Free Booth 3×3m VIP."},{tag:"PLATINUM • 4 SLOT",heading:"Rp 25 Jt (Normal 50 Jt • Diskon 50%)",desc:"11 titik placement L: Buku Acara, Handbook, Sertifikat, Live Result & Medal Standing, Jembatan Start, Jersey, Entrance 3D, UPP Booth, Free Booth 3×3m."},{tag:"GOLD • 8 SLOT",heading:"Rp 10 Jt (Normal 20 Jt • Diskon 50%)",desc:"9 titik placement M: Buku Acara, Handbook, Live Result & Medal Standing, Jersey Panitia, Entrance 3D, UPP Booth, Umbul-umbul, + Free Booth 3×3m."},{tag:"SILVER • 16 SLOT",heading:"Rp 5 Jt (Normal 10 Jt • Diskon 50%)",desc:"6 titik placement S: Buku Acara, Handbook Klub, Live Result, Wall of Fame Entrance 3D, UPP Booth, Umbul-umbul Venue, & Adlibs MC 4x."},{tag:"BRONZE IN-KIND • 32 SLOT",heading:"Bebas (Produk / Konsumsi / Voucher)",desc:"Makan siang/snack panitia, voucher diskon, atau produk atlet. Dapat logo Buku Acara, Live Result, Entrance 3D, UPP Booth, & Adlibs MC 2x."}]},{id:"s5_"+Date.now(),layout:"closing_cta",theme:o,badge:"LIMITED SLOTS • SECURE NOW",title:`Amankan Slot Promo 50% untuk ${e}`,subtitle:"Kuota dibatasi ketat (2 Main • 4 Platinum • 8 Gold • 16 Silver • 32 Bronze) demi menjaga eksklusivitas tiap mitra.",imageUrl:"",items:[{tag:"STEP 1",heading:"Kunci Slot & Promo Diskon 50%",desc:"Pilih paket tunai (Main–Silver) atau kontribusi produk (Bronze)"},{tag:"STEP 2",heading:"Kirim Logo & Materi Aktivasi",desc:"Tim kami siapkan layout digital, produksi venue, & setup Booth 3×3m"},{tag:"STEP 3",heading:"Laporan Performa Pasca-Event",desc:"Rekap impresi Live Result, dokumentasi UPP Booth, & rekap foto Instagram"}]}]}let r=[A(0)];async function G(e,s=1280,o=.8){return new Promise(p=>{const a=new Image,i=new FileReader;i.onload=t=>{a.src=t.target.result},a.onload=()=>{const t=Math.min(1,s/a.width),l=document.createElement("canvas");l.width=Math.round(a.width*t),l.height=Math.round(a.height*t),l.getContext("2d").drawImage(a,0,0,l.width,l.height),l.toBlob(h=>p(h||e),"image/jpeg",o)},a.onerror=()=>p(e),i.readAsDataURL(e)})}async function C(e,s="pitch_asset"){const o=await G(e),a=`event_pitches/${`${s}_${Date.now()}_${Math.random().toString(36).slice(2,6)}.jpg`}`,{error:i}=await k.storage.from("sponsor-ads").upload(a,o,{contentType:"image/jpeg",upsert:!0});if(i)throw i;const{data:t}=k.storage.from("sponsor-ads").getPublicUrl(a);return t.publicUrl}document.addEventListener("DOMContentLoaded",async()=>{const e=localStorage.getItem("wfh_user")||sessionStorage.getItem("wfh_user"),{data:{session:s}}=await k.auth.getSession();if(e)v=JSON.parse(e),v.id=v.admin_id;else if(s)v=s.user;else{alert("Akses ditolak. Wajib Login terlebih dahulu!"),window.location.href="/auth.html";return}await V(),W(),x()});async function V(){try{const[{data:e},{data:s}]=await Promise.all([k.from("events").select("id, event_name, event_date, kota, provinsi").order("id",{ascending:!1}).limit(50),k.from("sponsor_pitches").select("*").order("created_at",{ascending:!1}).limit(100)]);w=e||[];const o=document.getElementById("selectRefEvent");w.forEach(a=>{o.innerHTML+=`<option value="${a.id}">${n(a.event_name)} (${n(a.kota||"Indonesia")})</option>`}),P=(s||[]).filter(a=>!!(a.target_type==="event_deck"||Array.isArray(a.slides_data)&&a.slides_data.length>0||typeof a.approach_message=="string"&&a.approach_message.includes('"__is_event_deck":true')));const p=document.getElementById("selectPitchHistory");P.forEach(a=>{p.innerHTML+=`<option value="${a.id}">${n(a.company_name)} (/event-pitch/${n(a.pitch_slug)})</option>`})}catch(e){console.error("Gagal memuat data awal:",e)}}function W(){const e=document.getElementById("inputBrandName"),s=document.getElementById("inputPitchSlug");document.getElementById("btnToggleMeta").addEventListener("click",()=>{document.getElementById("metaDrawer").classList.toggle("hidden")}),e.addEventListener("input",()=>{const a=e.value.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)+/g,"");s.value=a,L(),m()}),s.addEventListener("input",L),document.getElementById("selectRefEvent").addEventListener("change",a=>{const i=w.find(l=>String(l.id)===String(a.target.value));if(!i)return;const t=e.value.trim()||"Partner Brand";r[0].title=`${i.event_name} x ${t}`,r[0].items&&r[0].items[0]&&(r[0].items[0].heading=[i.kota,i.provinsi].filter(Boolean).join(", ")||"Indonesia",i.event_date&&(r[0].items[0].desc=`Tanggal Pelaksanaan: ${i.event_date}`)),x()}),document.getElementById("selectPitchHistory").addEventListener("change",a=>{const i=P.find(l=>String(l.id)===String(a.target.value));if(!i)return;e.value=i.company_name||"",s.value=i.pitch_slug||"",document.getElementById("inputPicName").value=i.cp_name||"",document.getElementById("inputPicWa").value=i.cp_wa||"",E=i.corporate_logo||"";let t=null;if(Array.isArray(i.slides_data)&&i.slides_data.length>0)t=i.slides_data;else if(typeof i.approach_message=="string")try{const l=JSON.parse(i.approach_message);l&&Array.isArray(l.slides)&&(t=l.slides)}catch{}t&&t.length>0&&(r=t,d=0),L(),M(i.pitch_slug),x()}),document.getElementById("inputBrandLogo").addEventListener("change",async a=>{var t;const i=(t=a.target.files)==null?void 0:t[0];if(i)try{E=await C(i,"brand_logo"),m()}catch(l){alert("Gagal upload logo: "+l.message)}}),document.getElementById("btnAddCanvas").addEventListener("click",()=>{const a=e.value.trim()||"Partner Brand";r.push(A(r.length,a)),d=r.length-1,x()}),document.getElementById("btnAutoTemplate5").addEventListener("click",()=>{if(!confirm("Isi workspace dengan 5 Canvas Template Proposal lengkap? (Canvas saat ini akan diganti)"))return;const a=e.value.trim()||"Partner Brand",i=document.getElementById("selectRefEvent").value,t=w.find(l=>String(l.id)===String(i));r=F(a,t?t.event_name:"F1 Swimming Championship"),d=0,x()}),document.getElementById("btnDuplicateSlide").addEventListener("click",()=>{const a=JSON.parse(JSON.stringify(r[d]));a.id="slide_"+Date.now(),r.splice(d+1,0,a),d++,x()}),document.getElementById("btnDeleteSlide").addEventListener("click",()=>{if(r.length<=1)return alert("Minimal harus ada 1 Canvas!");r.splice(d,1),d=Math.max(0,d-1),x()}),document.getElementById("btnMoveSlidePrev").addEventListener("click",()=>{d<=0||([r[d-1],r[d]]=[r[d],r[d-1]],d--,x())}),document.getElementById("btnMoveSlideNext").addEventListener("click",()=>{d>=r.length-1||([r[d+1],r[d]]=[r[d],r[d+1]],d++,x())}),document.getElementById("propLayout").addEventListener("change",a=>{r[d].layout=a.target.value,$(),m()});const o=document.getElementById("themeSelectorGrid");o&&o.addEventListener("click",a=>{const i=a.target.closest(".theme-btn");if(!i)return;const t=i.dataset.theme;r[d].theme=t,R(t),$(),m()});const p=document.getElementById("btnApplyThemeAll");p&&p.addEventListener("click",()=>{const a=r[d].theme||"navy";r.forEach(i=>{i.theme=a}),$(),m()}),document.getElementById("propBadge").addEventListener("input",a=>{r[d].badge=a.target.value,m()}),document.getElementById("propTitle").addEventListener("input",a=>{r[d].title=a.target.value,$(),m()}),document.getElementById("propSubtitle").addEventListener("input",a=>{r[d].subtitle=a.target.value,m()}),document.getElementById("btnAddSlideItem").addEventListener("click",()=>{const a=r[d];Array.isArray(a.items)||(a.items=[]),a.items.push({tag:"HIGHLIGHT",heading:"Poin Keunggulan Baru",desc:"Deskripsi singkat benefit untuk brand."}),_(),m()}),document.getElementById("propSlideImage").addEventListener("change",async a=>{var t;const i=(t=a.target.files)==null?void 0:t[0];if(i)try{const l=await C(i,"slide_visual");r[d].imageUrl=l,document.getElementById("btnClearSlideImage").classList.remove("hidden"),m()}catch(l){alert("Gagal upload gambar slide: "+l.message)}}),document.getElementById("btnClearSlideImage").addEventListener("click",()=>{r[d].imageUrl="",document.getElementById("propSlideImage").value="",document.getElementById("btnClearSlideImage").classList.add("hidden"),m()}),document.getElementById("btnSaveDeck").addEventListener("click",q),document.getElementById("btnCopyLink").addEventListener("click",()=>{const i=`https://f1swimming.com/event-pitch/${document.getElementById("inputPitchSlug").value.trim()}`;navigator.clipboard.writeText(i),alert(`Link Proposal Slide disalin:
${i}`)}),document.getElementById("btnSendWaDeck").addEventListener("click",()=>{const a=document.getElementById("inputBrandName").value.trim()||"Partner Brand",i=document.getElementById("inputPicName").value.trim()||"Bpk/Ibu",t=document.getElementById("inputPicWa").value.trim(),l=document.getElementById("inputPitchSlug").value.trim();if(!l)return alert("Isi Custom URL slug terlebih dahulu!");const b=`https://f1swimming.com/event-pitch/${l}`,h=`Halo ${i},

Berikut kami kirimkan Deck Proposal Sponsorship eksklusif untuk *${a}* dari F1 Swimming.

Silakan buka slide presentasinya di sini:
👉 ${b}

Terima kasih!`;t?window.open(`https://wa.me/${t.replace(/^0/,"62")}?text=${encodeURIComponent(h)}`,"_blank"):(navigator.clipboard.writeText(h),alert("Nomor WA kosong, pesan outreach + link slide sudah disalin ke clipboard!"))})}function L(){const e=document.getElementById("inputPitchSlug").value.trim()||"brand";document.getElementById("headerSlugPreview").innerText=`f1swimming.com/event-pitch/${e}`}function M(e){const s=document.getElementById("btnPreviewClient"),o=document.getElementById("btnCopyLink");s.href=`/event-pitch-client.html?brand=${encodeURIComponent(e)}`,s.classList.remove("hidden"),o.classList.remove("hidden")}async function q(){const e=document.getElementById("inputBrandName").value.trim(),s=document.getElementById("inputPitchSlug").value.trim().toLowerCase().replace(/[^a-z0-9-]/g,""),o=document.getElementById("inputPicName").value.trim()||"Tim Brand",p=document.getElementById("inputPicWa").value.trim();if(!e||!s){alert("Nama Brand dan Custom URL Slug wajib diisi!");return}const a=document.getElementById("btnSaveDeck");a.disabled=!0,a.innerText="⏳ Menyimpan...";const t={target_type:"event_deck",company_name:e,brand_ids:[],cp_name:o,cp_wa:p,cp_email:"",pitch_slug:s,corporate_logo:E||null,approach_message:JSON.stringify({__is_event_deck:!0,brandName:e,brandLogoUrl:E,slides:r}),created_by:(v==null?void 0:v.id)||null};try{let{error:l}=await k.from("sponsor_pitches").upsert({...t,slides_data:r},{onConflict:"pitch_slug"});if(l&&String(l.message||"").includes("slides_data")&&(l=(await k.from("sponsor_pitches").upsert(t,{onConflict:"pitch_slug"})).error),l)throw l;M(s);const b=document.getElementById("saveBanner");b.className="max-w-7xl mx-auto mt-3 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex flex-wrap items-center justify-between gap-2",b.innerHTML=`<span>✅ Proposal Slide berhasil dipublikasikan! URL Brand: <strong class="font-mono text-white">https://f1swimming.com/event-pitch/${n(s)}</strong></span>
            <a href="/event-pitch-client.html?brand=${encodeURIComponent(s)}" target="_blank" class="px-3 py-1 bg-emerald-600 text-white rounded-lg font-black">Buka Output Brand &raquo;</a>`}catch(l){alert("Gagal menyimpan deck: "+l.message)}finally{a.disabled=!1,a.innerText="💾 Simpan Deck"}}function x(){$(),z(),m()}function $(){const e=document.getElementById("canvasListContainer");e.innerHTML=r.map((s,o)=>{const p=o===d;return`
            <button type="button" data-idx="${o}" class="canvas-thumb min-w-[130px] md:min-w-0 md:w-full text-left p-2 rounded-xl border transition shrink-0 ${p?"bg-slate-800 border-cyan-400 ring-2 ring-cyan-400/30":"bg-slate-950 border-slate-800 hover:border-slate-600"}">
                <div class="flex items-center justify-between mb-1">
                    <span class="text-[10px] font-black uppercase ${p?"text-cyan-300":"text-slate-400"}">Canvas ${o+1}</span>
                    <span class="text-[9px] font-mono text-slate-500">${n(s.theme)}</span>
                </div>
                <div class="aspect-video rounded-lg bg-slate-900 border border-slate-800 p-2 flex flex-col justify-between overflow-hidden">
                    <p class="text-[9px] font-black text-white line-clamp-2 leading-tight">${n(s.title||"Untitled Canvas")}</p>
                    <span class="text-[8px] text-slate-400 truncate">${n(D[s.layout]||s.layout)}</span>
                </div>
            </button>
        `}).join(""),e.querySelectorAll(".canvas-thumb").forEach(s=>{s.addEventListener("click",()=>{d=Number(s.dataset.idx),x()})})}function z(){const e=r[d];document.getElementById("activeCanvasLabel").innerText=`Canvas ${d+1} / ${r.length}`,document.getElementById("activeLayoutTag").innerText=D[e.layout]||e.layout,document.getElementById("propLayout").value=e.layout||"cover",document.getElementById("propBadge").value=e.badge||"",document.getElementById("propTitle").value=e.title||"",document.getElementById("propSubtitle").value=e.subtitle||"",R(e.theme||"navy");const s=document.getElementById("btnClearSlideImage");e.imageUrl?s.classList.remove("hidden"):s.classList.add("hidden"),_()}function _(){const e=r[d],s=document.getElementById("propItemsContainer"),o=Array.isArray(e.items)?e.items:[];s.innerHTML=o.map((p,a)=>`
        <div class="p-2.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
            <div class="flex items-center justify-between gap-1">
                <input type="text" data-i="${a}" data-field="tag" value="${n(p.tag)}" placeholder="Label / Harga" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] font-black text-cyan-300">
                <button type="button" data-i="${a}" class="btn-del-item px-2 py-1 text-red-400 hover:text-red-300 text-xs font-black">&times;</button>
            </div>
            <input type="text" data-i="${a}" data-field="heading" value="${n(p.heading)}" placeholder="Judul Kartu" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[11px] font-bold text-white">
            <textarea rows="2" data-i="${a}" data-field="desc" placeholder="Keterangan" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] text-slate-300">${n(p.desc)}</textarea>
        </div>
    `).join(""),s.querySelectorAll(".item-input").forEach(p=>{p.addEventListener("input",a=>{const i=Number(a.target.dataset.i),t=a.target.dataset.field;r[d].items[i][t]=a.target.value,m()})}),s.querySelectorAll(".btn-del-item").forEach(p=>{p.addEventListener("click",()=>{const a=Number(p.dataset.i);r[d].items.splice(a,1),_(),m()})})}function X(e,s="Partner Brand",o="",p=1,a=1){const i={navy:{bgStyle:"background: linear-gradient(135deg, #0f172a 0%, #172554 55%, #0f172a 100%); color: #ffffff;",accentStyle:"color: #22d3ee;",pillStyle:"background: rgba(6, 182, 212, 0.18); border-color: rgba(34, 211, 238, 0.45); color: #67e8f9;",cardStyle:"background: rgba(255, 255, 255, 0.06); border-color: rgba(255, 255, 255, 0.16); color: #ffffff;",featuredCardStyle:"background: rgba(6, 182, 212, 0.18); border-color: rgba(34, 211, 238, 0.65); color: #ffffff;",featuredAccentStyle:"color: #67e8f9;",subStyle:"color: #cbd5e1;",featuredSubStyle:"color: #e2e8f0;"},emerald:{bgStyle:"background: linear-gradient(135deg, #022c22 0%, #064e3b 55%, #021f18 100%); color: #ffffff;",accentStyle:"color: #34d399;",pillStyle:"background: rgba(16, 185, 129, 0.2); border-color: rgba(52, 211, 153, 0.45); color: #6ee7b7;",cardStyle:"background: rgba(255, 255, 255, 0.06); border-color: rgba(52, 211, 153, 0.25); color: #ffffff;",featuredCardStyle:"background: rgba(16, 185, 129, 0.2); border-color: rgba(52, 211, 153, 0.65); color: #ffffff;",featuredAccentStyle:"color: #6ee7b7;",subStyle:"color: #d1fae5;",featuredSubStyle:"color: #ecfdf5;"},gold:{bgStyle:"background: linear-gradient(135deg, #18120b 0%, #5c330a 55%, #1c1308 100%); color: #ffffff;",accentStyle:"color: #fbbf24;",pillStyle:"background: rgba(245, 158, 11, 0.22); border-color: rgba(251, 191, 36, 0.5); color: #fde68a;",cardStyle:"background: rgba(255, 255, 255, 0.06); border-color: rgba(251, 191, 36, 0.28); color: #ffffff;",featuredCardStyle:"background: rgba(245, 158, 11, 0.22); border-color: rgba(251, 191, 36, 0.7); color: #ffffff;",featuredAccentStyle:"color: #fde68a;",subStyle:"color: #fef3c7;",featuredSubStyle:"color: #fffbeb;"},light:{bgStyle:"background: linear-gradient(135deg, #ffffff 0%, #f8fafc 55%, #dbeafe 100%); color: #0f172a;",accentStyle:"color: #1d4ed8;",pillStyle:"background: rgba(37, 99, 235, 0.1); border-color: rgba(37, 99, 235, 0.35); color: #1d4ed8;",cardStyle:"background: #ffffff; border-color: #cbd5e1; color: #0f172a; box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);",featuredCardStyle:"background: #eff6ff; border-color: #2563eb; color: #0f172a; box-shadow: 0 8px 20px rgba(37, 99, 235, 0.14);",featuredAccentStyle:"color: #1d4ed8;",subStyle:"color: #475569;",featuredSubStyle:"color: #334155;"},burgundy:{bgStyle:"background: linear-gradient(135deg, #2a0813 0%, #6b1530 55%, #230610 100%); color: #ffffff;",accentStyle:"color: #fda4af;",pillStyle:"background: rgba(251, 113, 133, 0.2); border-color: rgba(253, 164, 175, 0.45); color: #fecdd3;",cardStyle:"background: rgba(255, 255, 255, 0.08); border-color: rgba(253, 164, 175, 0.28); color: #ffffff;",featuredCardStyle:"background: rgba(251, 113, 133, 0.22); border-color: rgba(253, 164, 175, 0.7); color: #ffffff;",featuredAccentStyle:"color: #fecdd3;",subStyle:"color: #ffe4e6;",featuredSubStyle:"color: #fff1f2;"},livin:{bgStyle:"background: linear-gradient(135deg, #ffd400 0%, #ffb700 55%, #f59e0b 100%); color: #002b5b;",accentStyle:"color: #003d79;",pillStyle:"background: #002b5b; border-color: #001f42; color: #ffd400;",cardStyle:"background: rgba(255, 255, 255, 0.92); border-color: rgba(0, 43, 91, 0.22); color: #002b5b; box-shadow: 0 6px 18px rgba(0, 43, 91, 0.1);",featuredCardStyle:"background: #002b5b; border-color: #001f42; color: #ffffff; box-shadow: 0 10px 24px rgba(0, 43, 91, 0.25);",featuredAccentStyle:"color: #ffd400;",subStyle:"color: rgba(0, 43, 91, 0.85);",featuredSubStyle:"color: #e2e8f0;"}},t=i[e.theme]||i.navy,l=Array.isArray(e.items)?e.items:[],b=e.layout||"cover",h=o?`<img src="${n(o)}" class="h-7 sm:h-9 w-auto object-contain bg-white rounded-lg px-2 py-1 shadow">`:`<span style="${t.pillStyle}" class="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase border">${n(s)}</span>`,N=`
        <div class="flex items-center justify-between gap-2 mb-2 sm:mb-4 shrink-0">
            <span style="${t.pillStyle}" class="px-2.5 py-0.5 rounded-full border text-[9px] sm:text-[10px] font-black uppercase tracking-widest">${n(e.badge||"F1 SWIMMING")}</span>
            <div class="flex items-center gap-2">
                ${h}
                <span class="text-[9px] font-mono opacity-70 hidden sm:inline">F1SWIMMING.COM</span>
            </div>
        </div>
    `,U=`
        <div class="flex items-center justify-between text-[9px] opacity-70 pt-2 border-t border-current/15 mt-2 shrink-0">
            <span class="font-bold uppercase tracking-widest">PT Teknologi Prestasi Indonesia • Event Partnership Deck</span>
            <span class="font-mono font-bold">${p} / ${a}</span>
        </div>
    `,I=l.length===1?"grid-cols-1":l.length===2?"grid-cols-1 sm:grid-cols-2":"grid-cols-1 sm:grid-cols-3";let y="";if(b==="cover"){const c=o?`<img src="${n(o)}" class="max-h-14 md:max-h-20 xl:max-h-24 w-auto object-contain bg-white rounded-xl p-2.5 shadow-lg mx-auto">`:`<div class="px-4 py-3 rounded-2xl border-2 border-dashed border-current/25 text-center">
                <p class="text-[9px] font-black uppercase tracking-widest opacity-65">OFFICIAL PARTNER</p>
                <p style="${t.accentStyle}" class="text-base md:text-xl xl:text-2xl font-black mt-0.5">${n(s)}</p>
               </div>`;y=`
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 xl:gap-6 items-center my-auto min-h-0">
                <div class="md:col-span-7 space-y-2 md:space-y-2.5 xl:space-y-3.5">
                    <h2 class="text-lg md:text-2xl xl:text-4xl font-black leading-tight tracking-tight">${n(e.title)}</h2>
                    <p style="${t.subStyle}" class="text-[11px] md:text-xs xl:text-sm leading-relaxed line-clamp-3">${n(e.subtitle)}</p>
                    ${l.length>0?`
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 md:gap-2 pt-0.5">
                            ${l.slice(0,3).map(f=>`
                                <div style="${t.cardStyle}" class="rounded-xl border px-2.5 py-1.5 md:py-2">
                                    <p style="${t.accentStyle}" class="text-[7px] md:text-[8px] font-black uppercase tracking-wider truncate">${n(f.tag)}</p>
                                    <p class="text-[10px] md:text-[11px] xl:text-xs font-black mt-0.5 leading-tight line-clamp-2">${n(f.heading)}</p>
                                </div>
                            `).join("")}
                        </div>
                    `:""}
                </div>
                <div class="md:col-span-5">
                    <div style="${t.cardStyle}" class="rounded-2xl border p-3 md:p-4 xl:p-5 flex flex-col items-center justify-center text-center gap-2">
                        ${e.imageUrl?`<img src="${n(e.imageUrl)}" class="w-full h-24 md:h-28 xl:h-36 object-cover rounded-xl shadow">`:c}
                        <div>
                            <p class="text-[8px] font-black uppercase tracking-widest opacity-70">PREPARED EXCLUSIVELY FOR</p>
                            <p class="text-[11px] md:text-xs xl:text-sm font-black uppercase mt-0.5">${n(s)}</p>
                        </div>
                    </div>
                </div>
            </div>
        `}else if(b==="problem_solution")y=`
            <div class="space-y-3 sm:space-y-4 my-auto">
                <div>
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${n(e.title)}</h2>
                    <p style="${t.subStyle}" class="text-xs sm:text-sm mt-1 max-w-3xl">${n(e.subtitle)}</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                    ${l.map((c,f)=>{const g=f===1,u=g?t.featuredCardStyle:t.cardStyle,B=g?t.featuredAccentStyle:t.accentStyle,S=g?t.featuredSubStyle:t.subStyle;return`
                            <div style="${u}" class="rounded-2xl border p-4 sm:p-5 flex flex-col justify-between">
                                <div>
                                    <span style="${B}" class="text-[9px] font-black uppercase tracking-widest">${g?"✅":"⚠️"} ${n(c.tag)}</span>
                                    <h4 class="text-sm sm:text-lg font-black leading-snug mt-1.5">${n(c.heading)}</h4>
                                </div>
                                <p style="${S}" class="text-[11px] sm:text-xs mt-2 leading-relaxed">${n(c.desc)}</p>
                            </div>
                        `}).join("")}
                </div>
            </div>
        `;else if(b==="audience_stats")y=`
            <div class="space-y-3 sm:space-y-5 my-auto">
                <div>
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${n(e.title)}</h2>
                    <p style="${t.subStyle}" class="text-xs sm:text-sm mt-1 max-w-3xl">${n(e.subtitle)}</p>
                </div>
                <div class="grid ${I} gap-3 sm:gap-4">
                    ${l.map(c=>`
                        <div style="${t.cardStyle}" class="rounded-2xl border p-4 sm:p-5 flex flex-col justify-between">
                            <div>
                                <p style="${t.accentStyle}" class="text-2xl sm:text-4xl font-black tracking-tight">${n(c.tag)}</p>
                                <h4 class="text-xs sm:text-base font-black mt-1.5">${n(c.heading)}</h4>
                            </div>
                            <p style="${t.subStyle}" class="text-[10px] sm:text-xs mt-1.5 leading-relaxed">${n(c.desc)}</p>
                        </div>
                    `).join("")}
                </div>
            </div>
        `;else if(b==="sponsorship_tiers"){const c=(g,u,B="LIMITED",S=!1)=>{const T=u?t.featuredCardStyle:t.cardStyle,j=u?t.featuredAccentStyle:t.accentStyle,O=u?t.featuredSubStyle:t.subStyle,K=S?"p-2 sm:p-2.5 xl:p-3 rounded-xl":"p-3.5 sm:p-5 rounded-2xl",H=S?"text-[11px] sm:text-xs xl:text-sm mt-0.5 pb-1":"text-base sm:text-xl mt-1 pb-2",J=S?"text-[8.5px] sm:text-[9.5px] xl:text-[10.5px] mt-1 leading-snug":"text-[10px] sm:text-xs mt-2.5 leading-relaxed";return`
                <div style="${T}" class="${K} border flex flex-col justify-between relative">
                    <div>
                        <div class="flex items-center justify-between gap-1">
                            <span style="${j}" class="text-[8px] sm:text-[9px] font-black uppercase tracking-wider truncate">${n(g.tag)}</span>
                            ${u?`<span style="background:#fbbf24;color:#0f172a;" class="px-1.5 py-0.5 rounded-full text-[7px] font-black uppercase shrink-0">${B}</span>`:""}
                        </div>
                        <h4 class="${H} font-black border-b border-current/15">${n(g.heading)}</h4>
                        <p style="${O}" class="${J}">${n(g.desc)}</p>
                    </div>
                </div>
            `},f=l.length>=4?`<div class="space-y-1.5 xl:space-y-2">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 xl:gap-2 items-stretch">
                    ${l.slice(0,2).map((g,u)=>c(g,u===0,"DISKON 50%",!0)).join("")}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 xl:gap-2 items-stretch">
                    ${l.slice(2).map((g,u)=>c(g,u===0,"FREE BOOTH 3×3",!0)).join("")}
                </div>
               </div>`:`<div class="grid ${I} gap-3 sm:gap-4 items-stretch">
                ${l.map((g,u)=>c(g,l.length>=2&&u===1,"RECOMMENDED",!1)).join("")}
               </div>`;y=`
            <div class="space-y-1.5 sm:space-y-2.5 my-auto">
                <div>
                    <h2 class="text-base sm:text-xl lg:text-2xl font-black leading-tight">${n(e.title)}</h2>
                    <p style="${t.subStyle}" class="text-[10px] sm:text-xs mt-0.5">${n(e.subtitle)}</p>
                </div>
                ${f}
            </div>
        `}else if(b==="ad_placement"){const c=o?`<img src="${n(o)}" class="h-4 w-auto object-contain">`:`<span class="text-[8px] font-black text-amber-700 uppercase">${n(s)}</span>`,g=l.length>4?`<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                ${l.map(u=>`
                    <div style="${t.cardStyle}" class="rounded-lg border px-2 py-1 flex items-start gap-1.5">
                        <span style="${t.accentStyle}" class="text-[8px] font-black shrink-0 mt-0.5">●</span>
                        <div class="min-w-0">
                            <p class="text-[9.5px] xl:text-[10.5px] font-black leading-tight truncate">${n(u.heading)}</p>
                            <p style="${t.subStyle}" class="text-[8px] xl:text-[9px] leading-tight line-clamp-1">${n(u.desc)}</p>
                        </div>
                    </div>
                `).join("")}
               </div>`:`<div class="space-y-2 pt-1">
                ${l.map(u=>`
                    <div style="${t.cardStyle}" class="rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5">
                        <span style="${t.accentStyle}" class="text-xs font-black shrink-0">●</span>
                        <div>
                            <p class="text-xs font-black">${n(u.heading)} <span class="text-[9px] font-bold opacity-70">(${n(u.tag)})</span></p>
                            <p style="${t.subStyle}" class="text-[10px] sm:text-xs">${n(u.desc)}</p>
                        </div>
                    </div>
                `).join("")}
               </div>`;y=`
            <div class="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-3 xl:gap-5 items-center my-auto">
                <div class="md:col-span-8 space-y-1 xl:space-y-1.5">
                    <h2 class="text-base sm:text-xl lg:text-2xl font-black leading-tight">${n(e.title)}</h2>
                    <p style="${t.subStyle}" class="text-[10px] sm:text-xs leading-snug">${n(e.subtitle)}</p>
                    ${g}
                </div>
                <div class="md:col-span-4 flex justify-center">
                    <div class="w-full max-w-[235px] rounded-2xl bg-slate-900 border-2 border-slate-700 p-2 shadow-2xl text-slate-900 space-y-1.5">
                        <div class="bg-red-600 text-white text-center py-1 rounded-t-xl">
                            <p class="text-[8px] font-black tracking-widest uppercase">📱 DIGITAL LIVE RESULT & HANDBOOK</p>
                        </div>
                        <div class="bg-white rounded-lg border border-amber-300 px-2 py-1.5 flex items-center justify-between">
                            <div>
                                <p class="text-[8px] font-black text-slate-800">Live Result & Medal Standing</p>
                                <p class="text-[7px] text-slate-500">Refresh puluhan ribu kali</p>
                            </div>
                            <div class="bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200">${c}</div>
                        </div>
                        <div class="bg-emerald-950 text-white rounded-lg border border-emerald-500/40 p-2 space-y-1">
                            <p class="text-[8px] font-black text-emerald-300 uppercase">🏊‍♂️ MOCKUP VENUE KOLAM</p>
                            <div class="grid grid-cols-2 gap-1 text-[7px] font-bold">
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">🏁 Jembatan Start</span>
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">👕 Jersey Panitia</span>
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">📸 Entrance 3D</span>
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">🏆 UPP Podium</span>
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">🚩 Umbul-Umbul</span>
                                <span class="bg-amber-400 text-slate-950 font-black px-1.5 py-0.5 rounded">⛺ Booth 3×3m</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `}else if(b==="image_showcase"){const c=e.imageUrl?`<img src="${n(e.imageUrl)}" class="w-full h-44 sm:h-60 object-cover rounded-2xl shadow-lg border border-current/15">`:`<div class="w-full h-44 sm:h-60 rounded-2xl border-2 border-dashed border-current/25 flex flex-col items-center justify-center text-center p-4">
                <span class="text-3xl mb-1">🏊‍♂️</span>
                <p class="text-xs font-black uppercase">Area Foto / Dokumentasi Venue</p>
                <p class="text-[10px] opacity-75 mt-0.5">Upload gambar di panel editor kanan untuk menampilkan visual event.</p>
               </div>`;y=`
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 xl:gap-6 items-center my-auto">
                <div class="md:col-span-5 space-y-2">
                    <h2 class="text-lg sm:text-2xl font-black leading-tight">${n(e.title)}</h2>
                    <p style="${t.subStyle}" class="text-xs sm:text-sm leading-relaxed">${n(e.subtitle)}</p>
                    <div class="space-y-1.5 pt-1">
                        ${l.map(f=>`
                            <div style="${t.cardStyle}" class="rounded-xl border px-3 py-2">
                                <p style="${t.accentStyle}" class="text-[9px] font-black uppercase">${n(f.tag)}</p>
                                <p class="text-xs font-bold">${n(f.heading)}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
                <div class="md:col-span-7">
                    ${c}
                </div>
            </div>
        `}else b==="closing_cta"?y=`
            <div class="space-y-3 sm:space-y-5 my-auto text-center">
                <div class="max-w-3xl mx-auto">
                    <h2 class="text-xl sm:text-3xl font-black leading-tight">${n(e.title)}</h2>
                    <p style="${t.subStyle}" class="text-xs sm:text-sm mt-1.5 leading-relaxed">${n(e.subtitle)}</p>
                </div>
                <div class="grid ${I} gap-3 sm:gap-4 text-left">
                    ${l.map(c=>`
                        <div style="${t.cardStyle}" class="rounded-2xl border p-3.5 sm:p-4">
                            <span style="${t.accentStyle}" class="text-[9px] font-black uppercase tracking-widest">${n(c.tag)}</span>
                            <h4 class="text-xs sm:text-sm font-black mt-1">${n(c.heading)}</h4>
                            <p style="${t.subStyle}" class="text-[10px] sm:text-xs mt-1 leading-relaxed">${n(c.desc)}</p>
                        </div>
                    `).join("")}
                </div>
                <div class="pt-1">
                    <span style="${t.pillStyle}" class="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[10px] sm:text-xs font-black uppercase tracking-wider">
                        🤝 Eksklusif untuk ${n(s)} • Klik Tombol Diskusi Partnership
                    </span>
                </div>
            </div>
        `:y=`
            <div class="my-auto space-y-2 sm:space-y-3">
                <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight tracking-tight">${n(e.title)}</h2>
                <p style="${t.subStyle}" class="text-xs sm:text-sm max-w-3xl leading-relaxed">${n(e.subtitle)}</p>
            </div>
            ${l.length>0?`
                <div class="grid ${I} gap-2.5 sm:gap-4 my-auto">
                    ${l.map(c=>`
                        <div style="${t.cardStyle}" class="rounded-xl sm:rounded-2xl border p-3 sm:p-4 flex flex-col justify-between">
                            <div>
                                <span style="${t.accentStyle}" class="text-[9px] font-black uppercase tracking-widest">${n(c.tag)}</span>
                                <h4 class="text-xs sm:text-base font-black mt-1 leading-snug">${n(c.heading)}</h4>
                            </div>
                            <p style="${t.subStyle}" class="text-[10px] sm:text-xs mt-1.5 leading-relaxed">${n(c.desc)}</p>
                        </div>
                    `).join("")}
                </div>
            `:""}
        `;return`
        <div style="${t.bgStyle}" class="w-full h-full p-4 md:p-5 xl:p-9 flex flex-col justify-between relative overflow-hidden">
            ${N}
            ${y}
            ${U}
        </div>
    `}function R(e){document.querySelectorAll(".theme-btn").forEach(s=>{const o=s.dataset.theme===e;s.style.outline=o?"2px solid #ffffff":"none",s.style.outlineOffset=o?"1px":"0px",s.style.transform=o?"scale(1.04)":"scale(1)"})}function m(){const e=document.getElementById("canvasStage"),s=document.getElementById("inputBrandName").value.trim()||"Partner Brand";e.innerHTML=X(r[d],s,E,d+1,r.length)}export{X as r};
