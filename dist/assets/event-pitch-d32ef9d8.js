import{s as S}from"./supabase-e9059105.js";let E=null,_=[],D=[],A=[],B="",T="Partner Brand",y="",o=0;const O={cover:"Cover Proposal (Hero)",problem_solution:"Problem & Solusi Ad-Tech",audience_stats:"Statistik & Target Audiens",sponsorship_tiers:"Paket Sponsorship (5 Tier + Diskon 50%)",ad_placement:"Simulasi Penempatan Brand",image_showcase:"Visual / Foto Event",closing_cta:"Closing & CTA WhatsApp"};function n(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function M(t=0,s="Partner Brand",i="F1 Swimming Championship"){return t===0?{id:"slide_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),layout:"cover",theme:"navy",badge:"EXCLUSIVE SPONSORSHIP PROPOSAL",title:`${i} x ${s}`,subtitle:"Kolaborasi strategis menjangkau ribuan atlet muda, orang tua, dan komunitas renang aktif secara terukur.",imageUrl:"",items:[{tag:"LOKASI",heading:"Surabaya & Jawa Timur",desc:"Kompetisi Aquatik Berstandar Digital"},{tag:"AUDIENS",heading:"1.500+ Atlet & Keluarga",desc:"Engagement Tinggi Sepanjang Event"},{tag:"TEKNOLOGI",heading:"Live Result & Ad-Tech",desc:"Eksposur Real-Time di Smartphone"}]}:{id:"slide_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),layout:"audience_stats",theme:"navy",badge:`CANVAS ${t+1}`,title:"Mengapa Bermitra di Event Ini?",subtitle:"Paparan brand langsung di momen paling emosional dan krusial bagi orang tua & atlet.",imageUrl:"",items:[{tag:"500+",heading:"Atlet Kompetisi",desc:"Kelompok Umur 6–18 Tahun"},{tag:"2.000+",heading:"Pengunjung & Orang Tua",desc:"Decision Maker Pembelian Keluarga"},{tag:"35.000+",heading:"Pageview Live Result",desc:"Di-refresh berkali-kali saat lomba"}]}}function z(t="Partner Brand",s="F1 Swimming Championship"){const i=r[o]&&r[o].theme||"navy";return[{...M(0,t,s),theme:i},{id:"s2_"+Date.now(),layout:"ad_placement",theme:i,badge:"12 TITIK BRAND PLACEMENT",title:"Dari Ribuan Perangkat Digital ke Mockup Venue Kolam",subtitle:"Integrasi menyeluruh mulai dari dokumen wajib peserta hingga titik interaksi foto & podium juara.",imageUrl:"",items:[{tag:"01 • DIGITAL & CETAK",heading:"Buku Acara Resmi",desc:"Dicetak & diakses di ribuan device atlet, pelatih, dan orang tua."},{tag:"02 • DIGITAL & CETAK",heading:"Team Handbook Klub",desc:"Dokumen resmi tiap kontingen, dicetak & dibuka di ribuan device."},{tag:"03 • DIGITAL & CETAK",heading:"Sertifikat & E-Sertifikat",desc:"Dicetak ribuan lembar sebagai dokumen prestasi resmi atlet."},{tag:"04 • HIGH TRAFFIC",heading:"Live Result Real-Time",desc:"Di-refresh puluhan ribu kali sepanjang lomba oleh orang tua & pelatih."},{tag:"05 • HIGH TRAFFIC",heading:"Live Medal Standing",desc:"Klasemen medali klub yang di-refresh puluhan ribu kali hingga penutupan."},{tag:"06 • VENUE KOLAM",heading:"Jembatan Start / Starting Block",desc:"Titik fokus utama kamera & pandangan penonton di setiap start."},{tag:"07 • VENUE KOLAM",heading:"Jersey Resmi Panitia",desc:"Eksposur bergerak sepanjang hari di seluruh area kolam & lintasan."},{tag:"08 • MERCHANDISE",heading:"Official Event Merchandise",desc:"Payung, Topi Kering, Swim Cap, Sticker, dan Tumbler Anak."},{tag:"09 • VIRAL UGC",heading:"Entrance 3D & Lomba Foto",desc:"Area cek gelang & swafoto Instagram dengan ribuan tagging brand."},{tag:"10 • PODIUM JUARA",heading:"UPP Booth (Podium)",desc:"Latar belakang wajib foto penyerahan medali seluruh juara."},{tag:"11 • JALUR MASUK",heading:"Umbul-Umbul (Parking–Entrance)",desc:"Penyambutan visual beruntun dari area parkir hingga pintu masuk."},{tag:"12 • AKTIVASI LANGSUNG",heading:"Free Booth 3×3m (Gold ke Atas)",desc:"Ruang sampling & penjualan gratis khusus Gold, Platinum, & Main."}]},{id:"s3_"+Date.now(),layout:"audience_stats",theme:i,badge:"AUDIENCE & VIRAL REACH",title:"Eksposur Terukur di Setiap Momen Perlombaan",subtitle:"Kombinasi trafik digital berulang dan aktivasi foto keluarga di area kolam.",imageUrl:"",items:[{tag:"50.000+",heading:"Refresh Live Result & Medal Standing",desc:"Dipantau terus-menerus oleh orang tua & pelatih dari HP masing-masing"},{tag:"Ribuan",heading:"Buku Acara, Handbook & Sertifikat",desc:"Dokumen resmi yang dicetak, disimpan, dan dibagikan kontingen"},{tag:"100% Tag",heading:"Lomba Foto Entrance 3D & UPP Booth",desc:"Pengecekan gelang & spot swafoto mendorong tag brand di Instagram"}]},{id:"s4_"+Date.now(),layout:"sponsorship_tiers",theme:i,badge:"EARLY BIRD PROMO • DISKON 50%",title:`Kuota Slot & Paket Kemitraan ${t}`,subtitle:"Penawaran terbatas per kategori dengan potongan investasi 50% untuk mitra awal.",imageUrl:"",items:[{tag:"MAIN SPONSOR • 2 SLOT",heading:"Rp 50 Jt (Normal 100 Jt • Diskon 50%)",desc:"Naming rights, semua 12 titik placement XL (Jembatan Start, Jersey Panitia, Merch, Entrance 3D, UPP Booth, Umbul-umbul), Free Booth 3×3m VIP."},{tag:"PLATINUM • 4 SLOT",heading:"Rp 25 Jt (Normal 50 Jt • Diskon 50%)",desc:"11 titik placement L: Buku Acara, Handbook, Sertifikat, Live Result & Medal Standing, Jembatan Start, Jersey, Entrance 3D, UPP Booth, Free Booth 3×3m."},{tag:"GOLD • 8 SLOT",heading:"Rp 10 Jt (Normal 20 Jt • Diskon 50%)",desc:"9 titik placement M: Buku Acara, Handbook, Live Result & Medal Standing, Jersey Panitia, Entrance 3D, UPP Booth, Umbul-umbul, + Free Booth 3×3m."},{tag:"SILVER • 16 SLOT",heading:"Rp 5 Jt (Normal 10 Jt • Diskon 50%)",desc:"6 titik placement S: Buku Acara, Handbook Klub, Live Result, Wall of Fame Entrance 3D, UPP Booth, Umbul-umbul Venue, & Adlibs MC 4x."},{tag:"BRONZE IN-KIND • 32 SLOT",heading:"Bebas (Produk / Konsumsi / Voucher)",desc:"Makan siang/snack panitia, voucher diskon, atau produk atlet. Dapat logo Buku Acara, Live Result, Entrance 3D, UPP Booth, & Adlibs MC 2x."}]},{id:"s5_"+Date.now(),layout:"closing_cta",theme:i,badge:"LIMITED SLOTS • SECURE NOW",title:`Amankan Slot Promo 50% untuk ${t}`,subtitle:"Kuota dibatasi ketat (2 Main • 4 Platinum • 8 Gold • 16 Silver • 32 Bronze) demi menjaga eksklusivitas tiap mitra.",imageUrl:"",items:[{tag:"STEP 1",heading:"Kunci Slot & Promo Diskon 50%",desc:"Pilih paket tunai (Main–Silver) atau kontribusi produk (Bronze)"},{tag:"STEP 2",heading:"Kirim Logo & Materi Aktivasi",desc:"Tim kami siapkan layout digital, produksi venue, & setup Booth 3×3m"},{tag:"STEP 3",heading:"Laporan Performa Pasca-Event",desc:"Rekap impresi Live Result, dokumentasi UPP Booth, & rekap foto Instagram"}]}]}let r=[M(0)];function $(t=""){const s=document.getElementById("brandLogoSourceInfo");s&&(t?(s.innerText=t,s.classList.remove("hidden")):(s.innerText="",s.classList.add("hidden")))}function U(t){const s=String(t||"").trim()||"Partner Brand",i=Array.from(new Set([T,"Partner Brand"].filter(Boolean)));r.forEach(p=>{if(!(!p||typeof p.title!="string")){for(const d of i)if(d!==s&&p.title.includes(d)){p.title=p.title.split(d).join(s);break}}}),T=s}async function X(t,s=1280,i=.8){return new Promise(p=>{const d=new Image,l=new FileReader;l.onload=e=>{d.src=e.target.result},d.onload=()=>{const e=Math.min(1,s/d.width),a=document.createElement("canvas");a.width=Math.round(d.width*e),a.height=Math.round(d.height*e),a.getContext("2d").drawImage(d,0,0,a.width,a.height),a.toBlob(u=>p(u||t),"image/jpeg",i)},d.onerror=()=>p(t),l.readAsDataURL(t)})}async function j(t,s="pitch_asset"){const i=await X(t),d=`event_pitches/${`${s}_${Date.now()}_${Math.random().toString(36).slice(2,6)}.jpg`}`,{error:l}=await S.storage.from("sponsor-ads").upload(d,i,{contentType:"image/jpeg",upsert:!0});if(l)throw l;const{data:e}=S.storage.from("sponsor-ads").getPublicUrl(d);return e.publicUrl}document.addEventListener("DOMContentLoaded",async()=>{const t=localStorage.getItem("wfh_user")||sessionStorage.getItem("wfh_user"),{data:{session:s}}=await S.auth.getSession();if(t)E=JSON.parse(t),E.id=E.admin_id;else if(s)E=s.user;else{alert("Akses ditolak. Wajib Login terlebih dahulu!"),window.location.href="/auth.html";return}await Y(),Z(),x()});async function Y(){try{const[{data:t},{data:s},{data:i}]=await Promise.all([S.from("events").select("id, event_name, event_date, kota, provinsi").order("id",{ascending:!1}).limit(50),S.from("sponsor_pitches").select("*").order("created_at",{ascending:!1}).limit(100),S.from("master_sponsors").select("*").order("sponsor_name",{ascending:!0})]);_=t||[];const p=document.getElementById("selectRefEvent");_.forEach(e=>{p.innerHTML+=`<option value="${e.id}">${n(e.event_name)} (${n(e.kota||"Indonesia")})</option>`}),A=i||[];const d=document.getElementById("selectMasterSponsor");d&&A.forEach(e=>{const a=e.kategori?` (${n(e.kategori)})`:"";d.innerHTML+=`<option value="${n(e.id)}">${n(e.sponsor_name)}${a}</option>`}),D=(s||[]).filter(e=>!!(e.target_type==="event_deck"||Array.isArray(e.slides_data)&&e.slides_data.length>0||typeof e.approach_message=="string"&&e.approach_message.includes('"__is_event_deck":true')));const l=document.getElementById("selectPitchHistory");D.forEach(e=>{l.innerHTML+=`<option value="${e.id}">${n(e.company_name)} (/event-pitch/${n(e.pitch_slug)})</option>`})}catch(t){console.error("Gagal memuat data awal:",t)}}function Z(){const t=document.getElementById("inputBrandName"),s=document.getElementById("inputPitchSlug"),i=document.getElementById("selectMasterSponsor");document.getElementById("btnToggleMeta").addEventListener("click",()=>{document.getElementById("metaDrawer").classList.toggle("hidden")}),i&&i.addEventListener("change",l=>{const e=l.target.value;if(!e){B="",$("");return}const a=A.find(k=>String(k.id)===String(e));if(!a)return;B=String(a.id);const c=a.sponsor_name||"";t.value=c;const u=c.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)+/g,"");s.value=u,P(),y=a.logo_url||"",document.getElementById("inputBrandLogo").value="",$(y?`✓ Logo aktif dari Bank Sponsor: ${c}`:""),U(c||"Partner Brand"),x()}),t.addEventListener("input",()=>{const l=t.value.trim(),e=l.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)+/g,"");s.value=e,P(),U(l||"Partner Brand"),x()}),s.addEventListener("input",P),document.getElementById("selectRefEvent").addEventListener("change",l=>{const e=_.find(c=>String(c.id)===String(l.target.value));if(!e)return;const a=t.value.trim()||"Partner Brand";r[0].title=`${e.event_name} x ${a}`,r[0].items&&r[0].items[0]&&(r[0].items[0].heading=[e.kota,e.provinsi].filter(Boolean).join(", ")||"Indonesia",e.event_date&&(r[0].items[0].desc=`Tanggal Pelaksanaan: ${e.event_date}`)),x()}),document.getElementById("selectPitchHistory").addEventListener("change",l=>{const e=D.find(u=>String(u.id)===String(l.target.value));if(!e)return;t.value=e.company_name||"",T=e.company_name||"Partner Brand",s.value=e.pitch_slug||"",document.getElementById("inputPicName").value=e.cp_name||"",document.getElementById("inputPicWa").value=e.cp_wa||"";const a=A.find(u=>Array.isArray(e.brand_ids)&&e.brand_ids.some(k=>String(k)===String(u.id))||String(u.sponsor_name||"").trim().toLowerCase()===String(e.company_name||"").trim().toLowerCase());i&&(i.value=a?String(a.id):""),B=a?String(a.id):"",y=e.corporate_logo||a&&a.logo_url||"",y&&a&&!e.corporate_logo?$(`✓ Logo aktif dari Bank Sponsor: ${a.sponsor_name}`):$(y?"✓ Logo brand tersimpan aktif":"");let c=null;if(Array.isArray(e.slides_data)&&e.slides_data.length>0)c=e.slides_data;else if(typeof e.approach_message=="string")try{const u=JSON.parse(e.approach_message);u&&Array.isArray(u.slides)&&(c=u.slides,!y&&u.brandLogoUrl&&(y=u.brandLogoUrl))}catch{}c&&c.length>0&&(r=c,o=0),P(),K(e.pitch_slug),x()}),document.getElementById("inputBrandLogo").addEventListener("change",async l=>{var a;const e=(a=l.target.files)==null?void 0:a[0];if(e)try{y=await j(e,"brand_logo"),$("✓ Menggunakan logo custom yang diupload"),f()}catch(c){alert("Gagal upload logo: "+c.message)}}),document.getElementById("btnAddCanvas").addEventListener("click",()=>{const l=t.value.trim()||"Partner Brand";r.push(M(r.length,l)),o=r.length-1,x()}),document.getElementById("btnAutoTemplate5").addEventListener("click",()=>{if(!confirm("Isi workspace dengan 5 Canvas Template Proposal lengkap? (Canvas saat ini akan diganti)"))return;const l=t.value.trim()||"Partner Brand";T=l;const e=document.getElementById("selectRefEvent").value,a=_.find(c=>String(c.id)===String(e));r=z(l,a?a.event_name:"F1 Swimming Championship"),o=0,x()}),document.getElementById("btnDuplicateSlide").addEventListener("click",()=>{const l=JSON.parse(JSON.stringify(r[o]));l.id="slide_"+Date.now(),r.splice(o+1,0,l),o++,x()}),document.getElementById("btnDeleteSlide").addEventListener("click",()=>{if(r.length<=1)return alert("Minimal harus ada 1 Canvas!");r.splice(o,1),o=Math.max(0,o-1),x()}),document.getElementById("btnMoveSlidePrev").addEventListener("click",()=>{o<=0||([r[o-1],r[o]]=[r[o],r[o-1]],o--,x())}),document.getElementById("btnMoveSlideNext").addEventListener("click",()=>{o>=r.length-1||([r[o+1],r[o]]=[r[o],r[o+1]],o++,x())}),document.getElementById("propLayout").addEventListener("change",l=>{r[o].layout=l.target.value,w(),f()});const p=document.getElementById("themeSelectorGrid");p&&p.addEventListener("click",l=>{const e=l.target.closest(".theme-btn");if(!e)return;const a=e.dataset.theme;r[o].theme=a,H(a),w(),f()});const d=document.getElementById("btnApplyThemeAll");d&&d.addEventListener("click",()=>{const l=r[o].theme||"navy";r.forEach(e=>{e.theme=l}),w(),f()}),document.getElementById("propBadge").addEventListener("input",l=>{r[o].badge=l.target.value,f()}),document.getElementById("propTitle").addEventListener("input",l=>{r[o].title=l.target.value,w(),f()}),document.getElementById("propSubtitle").addEventListener("input",l=>{r[o].subtitle=l.target.value,f()}),document.getElementById("btnAddSlideItem").addEventListener("click",()=>{const l=r[o];Array.isArray(l.items)||(l.items=[]),l.items.push({tag:"HIGHLIGHT",heading:"Poin Keunggulan Baru",desc:"Deskripsi singkat benefit untuk brand."}),R(),f()}),document.getElementById("propSlideImage").addEventListener("change",async l=>{var a;const e=(a=l.target.files)==null?void 0:a[0];if(e)try{const c=await j(e,"slide_visual");r[o].imageUrl=c,document.getElementById("btnClearSlideImage").classList.remove("hidden"),f()}catch(c){alert("Gagal upload gambar slide: "+c.message)}}),document.getElementById("btnClearSlideImage").addEventListener("click",()=>{r[o].imageUrl="",document.getElementById("propSlideImage").value="",document.getElementById("btnClearSlideImage").classList.add("hidden"),f()}),document.getElementById("btnSaveDeck").addEventListener("click",Q),document.getElementById("btnCopyLink").addEventListener("click",()=>{const e=`https://f1swimming.com/event-pitch/${document.getElementById("inputPitchSlug").value.trim()}`;navigator.clipboard.writeText(e),alert(`Link Proposal Slide disalin:
${e}`)}),document.getElementById("btnSendWaDeck").addEventListener("click",()=>{const l=document.getElementById("inputBrandName").value.trim()||"Partner Brand",e=document.getElementById("inputPicName").value.trim()||"Bpk/Ibu",a=document.getElementById("inputPicWa").value.trim(),c=document.getElementById("inputPitchSlug").value.trim();if(!c)return alert("Isi Custom URL slug terlebih dahulu!");const u=`https://f1swimming.com/event-pitch/${c}`,k=`Halo ${e},

Berikut kami kirimkan Deck Proposal Sponsorship eksklusif untuk *${l}* dari F1 Swimming.

Silakan buka slide presentasinya di sini:
👉 ${u}

Terima kasih!`;a?window.open(`https://wa.me/${a.replace(/^0/,"62")}?text=${encodeURIComponent(k)}`,"_blank"):(navigator.clipboard.writeText(k),alert("Nomor WA kosong, pesan outreach + link slide sudah disalin ke clipboard!"))})}function P(){const t=document.getElementById("inputPitchSlug").value.trim()||"brand";document.getElementById("headerSlugPreview").innerText=`f1swimming.com/event-pitch/${t}`}function K(t){const s=document.getElementById("btnPreviewClient"),i=document.getElementById("btnCopyLink");s.href=`/event-pitch-client.html?brand=${encodeURIComponent(t)}`,s.classList.remove("hidden"),i.classList.remove("hidden")}async function Q(){const t=document.getElementById("inputBrandName").value.trim(),s=document.getElementById("inputPitchSlug").value.trim().toLowerCase().replace(/[^a-z0-9-]/g,""),i=document.getElementById("inputPicName").value.trim()||"Tim Brand",p=document.getElementById("inputPicWa").value.trim();if(!t||!s){alert("Nama Brand dan Custom URL Slug wajib diisi!");return}const d=document.getElementById("btnSaveDeck");d.disabled=!0,d.innerText="⏳ Menyimpan...";const e={target_type:"event_deck",company_name:t,brand_ids:B?[B]:[],cp_name:i,cp_wa:p,cp_email:"",pitch_slug:s,corporate_logo:y||null,approach_message:JSON.stringify({__is_event_deck:!0,brandName:t,brandLogoUrl:y,slides:r}),created_by:(E==null?void 0:E.id)||null};try{let{error:a}=await S.from("sponsor_pitches").upsert({...e,slides_data:r},{onConflict:"pitch_slug"});if(a&&String(a.message||"").includes("slides_data")&&(a=(await S.from("sponsor_pitches").upsert(e,{onConflict:"pitch_slug"})).error),a)throw a;K(s);const c=document.getElementById("saveBanner");c.className="max-w-7xl mx-auto mt-3 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex flex-wrap items-center justify-between gap-2",c.innerHTML=`<span>✅ Proposal Slide berhasil dipublikasikan! URL Brand: <strong class="font-mono text-white">https://f1swimming.com/event-pitch/${n(s)}</strong></span>
            <a href="/event-pitch-client.html?brand=${encodeURIComponent(s)}" target="_blank" class="px-3 py-1 bg-emerald-600 text-white rounded-lg font-black">Buka Output Brand &raquo;</a>`}catch(a){alert("Gagal menyimpan deck: "+a.message)}finally{d.disabled=!1,d.innerText="💾 Simpan Deck"}}function x(){w(),ee(),f()}function w(){const t=document.getElementById("canvasListContainer");t.innerHTML=r.map((s,i)=>{const p=i===o;return`
            <button type="button" data-idx="${i}" class="canvas-thumb min-w-[130px] md:min-w-0 md:w-full text-left p-2 rounded-xl border transition shrink-0 ${p?"bg-slate-800 border-cyan-400 ring-2 ring-cyan-400/30":"bg-slate-950 border-slate-800 hover:border-slate-600"}">
                <div class="flex items-center justify-between mb-1">
                    <span class="text-[10px] font-black uppercase ${p?"text-cyan-300":"text-slate-400"}">Canvas ${i+1}</span>
                    <span class="text-[9px] font-mono text-slate-500">${n(s.theme)}</span>
                </div>
                <div class="aspect-video rounded-lg bg-slate-900 border border-slate-800 p-2 flex flex-col justify-between overflow-hidden">
                    <p class="text-[9px] font-black text-white line-clamp-2 leading-tight">${n(s.title||"Untitled Canvas")}</p>
                    <span class="text-[8px] text-slate-400 truncate">${n(O[s.layout]||s.layout)}</span>
                </div>
            </button>
        `}).join(""),t.querySelectorAll(".canvas-thumb").forEach(s=>{s.addEventListener("click",()=>{o=Number(s.dataset.idx),x()})})}function ee(){const t=r[o];document.getElementById("activeCanvasLabel").innerText=`Canvas ${o+1} / ${r.length}`,document.getElementById("activeLayoutTag").innerText=O[t.layout]||t.layout,document.getElementById("propLayout").value=t.layout||"cover",document.getElementById("propBadge").value=t.badge||"",document.getElementById("propTitle").value=t.title||"",document.getElementById("propSubtitle").value=t.subtitle||"",H(t.theme||"navy");const s=document.getElementById("btnClearSlideImage");t.imageUrl?s.classList.remove("hidden"):s.classList.add("hidden"),R()}function R(){const t=r[o],s=document.getElementById("propItemsContainer"),i=Array.isArray(t.items)?t.items:[];s.innerHTML=i.map((p,d)=>`
        <div class="p-2.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
            <div class="flex items-center justify-between gap-1">
                <input type="text" data-i="${d}" data-field="tag" value="${n(p.tag)}" placeholder="Label / Harga" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] font-black text-cyan-300">
                <button type="button" data-i="${d}" class="btn-del-item px-2 py-1 text-red-400 hover:text-red-300 text-xs font-black">&times;</button>
            </div>
            <input type="text" data-i="${d}" data-field="heading" value="${n(p.heading)}" placeholder="Judul Kartu" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[11px] font-bold text-white">
            <textarea rows="2" data-i="${d}" data-field="desc" placeholder="Keterangan" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] text-slate-300">${n(p.desc)}</textarea>
        </div>
    `).join(""),s.querySelectorAll(".item-input").forEach(p=>{p.addEventListener("input",d=>{const l=Number(d.target.dataset.i),e=d.target.dataset.field;r[o].items[l][e]=d.target.value,f()})}),s.querySelectorAll(".btn-del-item").forEach(p=>{p.addEventListener("click",()=>{const d=Number(p.dataset.i);r[o].items.splice(d,1),R(),f()})})}function te(t,s="Partner Brand",i="",p=1,d=1){const l={navy:{bgStyle:"background: linear-gradient(135deg, #0f172a 0%, #172554 55%, #0f172a 100%); color: #ffffff;",accentStyle:"color: #22d3ee;",pillStyle:"background: rgba(6, 182, 212, 0.18); border-color: rgba(34, 211, 238, 0.45); color: #67e8f9;",cardStyle:"background: rgba(255, 255, 255, 0.06); border-color: rgba(255, 255, 255, 0.16); color: #ffffff;",featuredCardStyle:"background: rgba(6, 182, 212, 0.18); border-color: rgba(34, 211, 238, 0.65); color: #ffffff;",featuredAccentStyle:"color: #67e8f9;",subStyle:"color: #cbd5e1;",featuredSubStyle:"color: #e2e8f0;"},emerald:{bgStyle:"background: linear-gradient(135deg, #022c22 0%, #064e3b 55%, #021f18 100%); color: #ffffff;",accentStyle:"color: #34d399;",pillStyle:"background: rgba(16, 185, 129, 0.2); border-color: rgba(52, 211, 153, 0.45); color: #6ee7b7;",cardStyle:"background: rgba(255, 255, 255, 0.06); border-color: rgba(52, 211, 153, 0.25); color: #ffffff;",featuredCardStyle:"background: rgba(16, 185, 129, 0.2); border-color: rgba(52, 211, 153, 0.65); color: #ffffff;",featuredAccentStyle:"color: #6ee7b7;",subStyle:"color: #d1fae5;",featuredSubStyle:"color: #ecfdf5;"},gold:{bgStyle:"background: linear-gradient(135deg, #18120b 0%, #5c330a 55%, #1c1308 100%); color: #ffffff;",accentStyle:"color: #fbbf24;",pillStyle:"background: rgba(245, 158, 11, 0.22); border-color: rgba(251, 191, 36, 0.5); color: #fde68a;",cardStyle:"background: rgba(255, 255, 255, 0.06); border-color: rgba(251, 191, 36, 0.28); color: #ffffff;",featuredCardStyle:"background: rgba(245, 158, 11, 0.22); border-color: rgba(251, 191, 36, 0.7); color: #ffffff;",featuredAccentStyle:"color: #fde68a;",subStyle:"color: #fef3c7;",featuredSubStyle:"color: #fffbeb;"},light:{bgStyle:"background: linear-gradient(135deg, #ffffff 0%, #f8fafc 55%, #dbeafe 100%); color: #0f172a;",accentStyle:"color: #1d4ed8;",pillStyle:"background: rgba(37, 99, 235, 0.1); border-color: rgba(37, 99, 235, 0.35); color: #1d4ed8;",cardStyle:"background: #ffffff; border-color: #cbd5e1; color: #0f172a; box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);",featuredCardStyle:"background: #eff6ff; border-color: #2563eb; color: #0f172a; box-shadow: 0 8px 20px rgba(37, 99, 235, 0.14);",featuredAccentStyle:"color: #1d4ed8;",subStyle:"color: #475569;",featuredSubStyle:"color: #334155;"},burgundy:{bgStyle:"background: linear-gradient(135deg, #2a0813 0%, #6b1530 55%, #230610 100%); color: #ffffff;",accentStyle:"color: #fda4af;",pillStyle:"background: rgba(251, 113, 133, 0.2); border-color: rgba(253, 164, 175, 0.45); color: #fecdd3;",cardStyle:"background: rgba(255, 255, 255, 0.08); border-color: rgba(253, 164, 175, 0.28); color: #ffffff;",featuredCardStyle:"background: rgba(251, 113, 133, 0.22); border-color: rgba(253, 164, 175, 0.7); color: #ffffff;",featuredAccentStyle:"color: #fecdd3;",subStyle:"color: #ffe4e6;",featuredSubStyle:"color: #fff1f2;"},livin:{bgStyle:"background: linear-gradient(135deg, #ffd400 0%, #ffb700 55%, #f59e0b 100%); color: #002b5b;",accentStyle:"color: #003d79;",pillStyle:"background: #002b5b; border-color: #001f42; color: #ffd400;",cardStyle:"background: rgba(255, 255, 255, 0.92); border-color: rgba(0, 43, 91, 0.22); color: #002b5b; box-shadow: 0 6px 18px rgba(0, 43, 91, 0.1);",featuredCardStyle:"background: #002b5b; border-color: #001f42; color: #ffffff; box-shadow: 0 10px 24px rgba(0, 43, 91, 0.25);",featuredAccentStyle:"color: #ffd400;",subStyle:"color: rgba(0, 43, 91, 0.85);",featuredSubStyle:"color: #e2e8f0;"}},e=l[t.theme]||l.navy,a=Array.isArray(t.items)?t.items:[],c=t.layout||"cover",u=i?`<img src="${n(i)}" class="h-7 sm:h-9 w-auto object-contain bg-white rounded-lg px-2 py-1 shadow">`:`<span style="${e.pillStyle}" class="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase border">${n(s)}</span>`,k=`
        <div class="flex items-center justify-between gap-2 mb-2 sm:mb-4 shrink-0">
            <span style="${e.pillStyle}" class="px-2.5 py-0.5 rounded-full border text-[9px] sm:text-[10px] font-black uppercase tracking-widest">${n(t.badge||"F1 SWIMMING")}</span>
            <div class="flex items-center gap-2">
                ${u}
                <span class="text-[9px] font-mono opacity-70 hidden sm:inline">F1SWIMMING.COM</span>
            </div>
        </div>
    `,J=`
        <div class="flex items-center justify-between text-[9px] opacity-70 pt-2 border-t border-current/15 mt-2 shrink-0">
            <span class="font-bold uppercase tracking-widest">PT Teknologi Prestasi Indonesia • Event Partnership Deck</span>
            <span class="font-mono font-bold">${p} / ${d}</span>
        </div>
    `,L=a.length===1?"grid-cols-1":a.length===2?"grid-cols-1 sm:grid-cols-2":"grid-cols-1 sm:grid-cols-3";let v="";if(c==="cover"){const g=i?`<img src="${n(i)}" class="max-h-14 md:max-h-20 xl:max-h-24 w-auto object-contain bg-white rounded-xl p-2.5 shadow-lg mx-auto">`:`<div class="px-4 py-3 rounded-2xl border-2 border-dashed border-current/25 text-center">
                <p class="text-[9px] font-black uppercase tracking-widest opacity-65">OFFICIAL PARTNER</p>
                <p style="${e.accentStyle}" class="text-base md:text-xl xl:text-2xl font-black mt-0.5">${n(s)}</p>
               </div>`;v=`
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 xl:gap-6 items-center my-auto min-h-0">
                <div class="md:col-span-7 space-y-2 md:space-y-2.5 xl:space-y-3.5">
                    <h2 class="text-lg md:text-2xl xl:text-4xl font-black leading-tight tracking-tight">${n(t.title)}</h2>
                    <p style="${e.subStyle}" class="text-[11px] md:text-xs xl:text-sm leading-relaxed line-clamp-3">${n(t.subtitle)}</p>
                    ${a.length>0?`
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 md:gap-2 pt-0.5">
                            ${a.slice(0,3).map(h=>`
                                <div style="${e.cardStyle}" class="rounded-xl border px-2.5 py-1.5 md:py-2">
                                    <p style="${e.accentStyle}" class="text-[7px] md:text-[8px] font-black uppercase tracking-wider truncate">${n(h.tag)}</p>
                                    <p class="text-[10px] md:text-[11px] xl:text-xs font-black mt-0.5 leading-tight line-clamp-2">${n(h.heading)}</p>
                                </div>
                            `).join("")}
                        </div>
                    `:""}
                </div>
                <div class="md:col-span-5">
                    <div style="${e.cardStyle}" class="rounded-2xl border p-3 md:p-4 xl:p-5 flex flex-col items-center justify-center text-center gap-2">
                        ${t.imageUrl?`<img src="${n(t.imageUrl)}" class="w-full h-24 md:h-28 xl:h-36 object-cover rounded-xl shadow">`:g}
                        <div>
                            <p class="text-[8px] font-black uppercase tracking-widest opacity-70">PREPARED EXCLUSIVELY FOR</p>
                            <p class="text-[11px] md:text-xs xl:text-sm font-black uppercase mt-0.5">${n(s)}</p>
                        </div>
                    </div>
                </div>
            </div>
        `}else if(c==="problem_solution")v=`
            <div class="space-y-3 sm:space-y-4 my-auto">
                <div>
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${n(t.title)}</h2>
                    <p style="${e.subStyle}" class="text-xs sm:text-sm mt-1 max-w-3xl">${n(t.subtitle)}</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                    ${a.map((g,h)=>{const b=h===1,m=b?e.featuredCardStyle:e.cardStyle,C=b?e.featuredAccentStyle:e.accentStyle,I=b?e.featuredSubStyle:e.subStyle;return`
                            <div style="${m}" class="rounded-2xl border p-4 sm:p-5 flex flex-col justify-between">
                                <div>
                                    <span style="${C}" class="text-[9px] font-black uppercase tracking-widest">${b?"✅":"⚠️"} ${n(g.tag)}</span>
                                    <h4 class="text-sm sm:text-lg font-black leading-snug mt-1.5">${n(g.heading)}</h4>
                                </div>
                                <p style="${I}" class="text-[11px] sm:text-xs mt-2 leading-relaxed">${n(g.desc)}</p>
                            </div>
                        `}).join("")}
                </div>
            </div>
        `;else if(c==="audience_stats")v=`
            <div class="space-y-3 sm:space-y-5 my-auto">
                <div>
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${n(t.title)}</h2>
                    <p style="${e.subStyle}" class="text-xs sm:text-sm mt-1 max-w-3xl">${n(t.subtitle)}</p>
                </div>
                <div class="grid ${L} gap-3 sm:gap-4">
                    ${a.map(g=>`
                        <div style="${e.cardStyle}" class="rounded-2xl border p-4 sm:p-5 flex flex-col justify-between">
                            <div>
                                <p style="${e.accentStyle}" class="text-2xl sm:text-4xl font-black tracking-tight">${n(g.tag)}</p>
                                <h4 class="text-xs sm:text-base font-black mt-1.5">${n(g.heading)}</h4>
                            </div>
                            <p style="${e.subStyle}" class="text-[10px] sm:text-xs mt-1.5 leading-relaxed">${n(g.desc)}</p>
                        </div>
                    `).join("")}
                </div>
            </div>
        `;else if(c==="sponsorship_tiers"){const g=(b,m,C="LIMITED",I=!1)=>{const N=m?e.featuredCardStyle:e.cardStyle,F=m?e.featuredAccentStyle:e.accentStyle,G=m?e.featuredSubStyle:e.subStyle,V=I?"p-2 sm:p-2.5 xl:p-3 rounded-xl":"p-3.5 sm:p-5 rounded-2xl",W=I?"text-[11px] sm:text-xs xl:text-sm mt-0.5 pb-1":"text-base sm:text-xl mt-1 pb-2",q=I?"text-[8.5px] sm:text-[9.5px] xl:text-[10.5px] mt-1 leading-snug":"text-[10px] sm:text-xs mt-2.5 leading-relaxed";return`
                <div style="${N}" class="${V} border flex flex-col justify-between relative">
                    <div>
                        <div class="flex items-center justify-between gap-1">
                            <span style="${F}" class="text-[8px] sm:text-[9px] font-black uppercase tracking-wider truncate">${n(b.tag)}</span>
                            ${m?`<span style="background:#fbbf24;color:#0f172a;" class="px-1.5 py-0.5 rounded-full text-[7px] font-black uppercase shrink-0">${C}</span>`:""}
                        </div>
                        <h4 class="${W} font-black border-b border-current/15">${n(b.heading)}</h4>
                        <p style="${G}" class="${q}">${n(b.desc)}</p>
                    </div>
                </div>
            `},h=a.length>=4?`<div class="space-y-1.5 xl:space-y-2">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 xl:gap-2 items-stretch">
                    ${a.slice(0,2).map((b,m)=>g(b,m===0,"DISKON 50%",!0)).join("")}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 xl:gap-2 items-stretch">
                    ${a.slice(2).map((b,m)=>g(b,m===0,"FREE BOOTH 3×3",!0)).join("")}
                </div>
               </div>`:`<div class="grid ${L} gap-3 sm:gap-4 items-stretch">
                ${a.map((b,m)=>g(b,a.length>=2&&m===1,"RECOMMENDED",!1)).join("")}
               </div>`;v=`
            <div class="space-y-1.5 sm:space-y-2.5 my-auto">
                <div>
                    <h2 class="text-base sm:text-xl lg:text-2xl font-black leading-tight">${n(t.title)}</h2>
                    <p style="${e.subStyle}" class="text-[10px] sm:text-xs mt-0.5">${n(t.subtitle)}</p>
                </div>
                ${h}
            </div>
        `}else if(c==="ad_placement"){const g=i?`<img src="${n(i)}" class="h-4 w-auto object-contain">`:`<span class="text-[8px] font-black text-amber-700 uppercase">${n(s)}</span>`,b=a.length>4?`<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                ${a.map(m=>`
                    <div style="${e.cardStyle}" class="rounded-lg border px-2 py-1 flex items-start gap-1.5">
                        <span style="${e.accentStyle}" class="text-[8px] font-black shrink-0 mt-0.5">●</span>
                        <div class="min-w-0">
                            <p class="text-[9.5px] xl:text-[10.5px] font-black leading-tight truncate">${n(m.heading)}</p>
                            <p style="${e.subStyle}" class="text-[8px] xl:text-[9] leading-tight line-clamp-1">${n(m.desc)}</p>
                        </div>
                    </div>
                `).join("")}
               </div>`:`<div class="space-y-2 pt-1">
                ${a.map(m=>`
                    <div style="${e.cardStyle}" class="rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5">
                        <span style="${e.accentStyle}" class="text-xs font-black shrink-0">●</span>
                        <div>
                            <p class="text-xs font-black">${n(m.heading)} <span class="text-[9px] font-bold opacity-70">(${n(m.tag)})</span></p>
                            <p style="${e.subStyle}" class="text-[10px] sm:text-xs">${n(m.desc)}</p>
                        </div>
                    </div>
                `).join("")}
               </div>`;v=`
            <div class="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-3 xl:gap-5 items-center my-auto">
                <div class="md:col-span-8 space-y-1 xl:space-y-1.5">
                    <h2 class="text-base sm:text-xl lg:text-2xl font-black leading-tight">${n(t.title)}</h2>
                    <p style="${e.subStyle}" class="text-[10px] sm:text-xs leading-snug">${n(t.subtitle)}</p>
                    ${b}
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
                            <div class="bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200">${g}</div>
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
        `}else if(c==="image_showcase"){const g=t.imageUrl?`<img src="${n(t.imageUrl)}" class="w-full h-44 sm:h-60 object-cover rounded-2xl shadow-lg border border-current/15">`:`<div class="w-full h-44 sm:h-60 rounded-2xl border-2 border-dashed border-current/25 flex flex-col items-center justify-center text-center p-4">
                <span class="text-3xl mb-1">🏊‍♂️</span>
                <p class="text-xs font-black uppercase">Area Foto / Dokumentasi Venue</p>
                <p class="text-[10px] opacity-75 mt-0.5">Upload gambar di panel editor kanan untuk menampilkan visual event.</p>
               </div>`;v=`
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 xl:gap-6 items-center my-auto">
                <div class="md:col-span-5 space-y-2">
                    <h2 class="text-lg sm:text-2xl font-black leading-tight">${n(t.title)}</h2>
                    <p style="${e.subStyle}" class="text-xs sm:text-sm leading-relaxed">${n(t.subtitle)}</p>
                    <div class="space-y-1.5 pt-1">
                        ${a.map(h=>`
                            <div style="${e.cardStyle}" class="rounded-xl border px-3 py-2">
                                <p style="${e.accentStyle}" class="text-[9px] font-black uppercase">${n(h.tag)}</p>
                                <p class="text-xs font-bold">${n(h.heading)}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
                <div class="md:col-span-7">
                    ${g}
                </div>
            </div>
        `}else c==="closing_cta"?v=`
            <div class="space-y-3 sm:space-y-5 my-auto text-center">
                <div class="max-w-3xl mx-auto">
                    <h2 class="text-xl sm:text-3xl font-black leading-tight">${n(t.title)}</h2>
                    <p style="${e.subStyle}" class="text-xs sm:text-sm mt-1.5 leading-relaxed">${n(t.subtitle)}</p>
                </div>
                <div class="grid ${L} gap-3 sm:gap-4 text-left">
                    ${a.map(g=>`
                        <div style="${e.cardStyle}" class="rounded-2xl border p-3.5 sm:p-4">
                            <span style="${e.accentStyle}" class="text-[9px] font-black uppercase tracking-widest">${n(g.tag)}</span>
                            <h4 class="text-xs sm:text-sm font-black mt-1">${n(g.heading)}</h4>
                            <p style="${e.subStyle}" class="text-[10px] sm:text-xs mt-1 leading-relaxed">${n(g.desc)}</p>
                        </div>
                    `).join("")}
                </div>
                <div class="pt-1">
                    <span style="${e.pillStyle}" class="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[10px] sm:text-xs font-black uppercase tracking-wider">
                        🤝 Eksklusif untuk ${n(s)} • Klik Tombol Diskusi Partnership
                    </span>
                </div>
            </div>
        `:v=`
            <div class="my-auto space-y-2 sm:space-y-3">
                <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight tracking-tight">${n(t.title)}</h2>
                <p style="${e.subStyle}" class="text-xs sm:text-sm max-w-3xl leading-relaxed">${n(t.subtitle)}</p>
            </div>
            ${a.length>0?`
                <div class="grid ${L} gap-2.5 sm:gap-4 my-auto">
                    ${a.map(g=>`
                        <div style="${e.cardStyle}" class="rounded-xl sm:rounded-2xl border p-3 sm:p-4 flex flex-col justify-between">
                            <div>
                                <span style="${e.accentStyle}" class="text-[9px] font-black uppercase tracking-widest">${n(g.tag)}</span>
                                <h4 class="text-xs sm:text-base font-black mt-1 leading-snug">${n(g.heading)}</h4>
                            </div>
                            <p style="${e.subStyle}" class="text-[10px] sm:text-xs mt-1.5 leading-relaxed">${n(g.desc)}</p>
                        </div>
                    `).join("")}
                </div>
            `:""}
        `;return`
        <div style="${e.bgStyle}" class="w-full h-full p-4 md:p-5 xl:p-9 flex flex-col justify-between relative overflow-hidden">
            ${k}
            ${v}
            ${J}
        </div>
    `}function H(t){document.querySelectorAll(".theme-btn").forEach(s=>{const i=s.dataset.theme===t;s.style.outline=i?"2px solid #ffffff":"none",s.style.outlineOffset=i?"1px":"0px",s.style.transform=i?"scale(1.04)":"scale(1)"})}function f(){const t=document.getElementById("canvasStage"),s=document.getElementById("inputBrandName").value.trim()||"Partner Brand";t.innerHTML=te(r[o],s,y,o+1,r.length)}export{te as r};
