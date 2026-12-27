import"./modulepreload-polyfill-3cfb730f.js";import{w as O,e as t,d as P,m as K,s as S,v as q,x as V,t as u,y as G,k as W,p as z,q as Q,l as B,n as N,f as I,o as R,j}from"./event-audiensi-common-623e0814.js";import{s as y}from"./supabase-d7f51e06.js";const k=document.getElementById("client-root"),Y=document.getElementById("client-nav"),e={deck:null,slides:[],slideIdx:0,items:[],attendance:[],activeTab:"slides",venuePin:"",venuePinOk:!1,venueEditing:null,venuePad:null};function X(){document.documentElement.classList.remove("force-desktop"),document.body.classList.remove("force-desktop");let a=document.querySelector('meta[name="viewport"]');a&&a.setAttribute("content","width=device-width, initial-scale=1.0")}async function Z(){X();const a=O();if(!a)return document.body.classList.remove("venue-mode"),ee();const{data:n,error:s}=await y.from("event_audiensi_decks").select("*").eq("slug",a).eq("is_published",!0).maybeSingle();if(s||!n){document.body.classList.remove("venue-mode"),k.innerHTML=`<div class="card empty">Deck dengan slug <strong>${t(a)}</strong> tidak ditemukan atau belum dipublikasikan.</div>`;return}e.deck=n,e.slides=Array.isArray(n.slides_json)?n.slides_json:[];const i=P(n)==="venue_terms";document.title=`${n.title} | F1Swimming`,document.body.classList.toggle("venue-mode",i);const d=document.querySelector(".brand");if(d&&i&&(d.innerHTML='<span class="brand-dot" style="background:#a855f7;box-shadow:0 0 10px #a855f7;"></span>F1SWIMMING — Portal Venue'),Y.innerHTML=`
    <a class="btn btn-primary btn-sm" style="grid-column:1 / -1;" href="/event-audiensi-print.html?slug=${encodeURIComponent(n.slug)}">${i?"Cetak T&C (2 TTD)":"Berita Acara / PDF"}</a>
  `,i&&(e.activeTab="terms",e.venuePin=sessionStorage.getItem(`venue_pin_${n.id}`)||"",e.venuePinOk=!n.venue_pin_required,n.venue_pin_required&&e.venuePin)){const{data:b}=await y.rpc("verify_venue_pin",{p_slug:n.slug,p_pin:e.venuePin});e.venuePinOk=!!b}await x(),v()}async function ee(){const{data:a,error:n}=await y.from("event_audiensi_decks").select("slug,title,event_name,deck_mode,stage,meeting_at,venue,instansi_tujuan").eq("is_published",!0).order("meeting_at",{ascending:!1});if(n||!(a!=null&&a.length)){k.innerHTML='<div class="card empty">Belum ada deck Audiensi, Technical Meeting, atau Venue Terms yang dipublikasikan.</div>';return}k.innerHTML=`
    <div class="card">
      <h2>Daftar Audiensi, Technical Meeting &amp; Portal Venue</h2>
      <div class="grid-2">
        ${a.map(s=>{const l=P(s);return`
            <a class="deck-item" href="/event-audiensi-client.html?slug=${encodeURIComponent(s.slug)}" style="text-decoration:none;">
              <div style="font-weight:700;margin-bottom:4px;">${t(s.title)}</div>
              <div class="row" style="margin-bottom:6px;gap:6px;">
                ${l==="venue_terms"?K("venue_terms"):S(s.stage,l)}
              </div>
              <div class="small muted">${t(s.venue||"-")} · ${t(q(s.meeting_at))}</div>
            </a>
          `}).join("")}
      </div>
    </div>
  `}async function x(){const a=e.deck.id;if(P(e.deck)==="venue_terms"){const[i,d]=await Promise.all([y.from("event_audiensi_decks").select("*").eq("id",a).maybeSingle(),y.from("event_audiensi_items").select("id,item_type,kategori,judul,penanya_nama,penanya_klub,pertanyaan,isi_semula,isi_menjadi,pic,status,is_highlighted,sort_order,created_at,nominal_awal,venue_response_type,venue_proposed_nominal,venue_response_note,venue_responded_by,venue_responded_at").eq("deck_id",a).order("sort_order",{ascending:!0}).order("created_at",{ascending:!0})]);i.data&&(e.deck=i.data,e.slides=Array.isArray(i.data.slides_json)?i.data.slides_json:[]),e.items=d.data||[],e.attendance=[];return}const[s,l]=await Promise.all([y.from("event_audiensi_items").select("id,item_type,kategori,judul,penanya_nama,penanya_klub,pertanyaan,isi_semula,isi_menjadi,pic,status,is_highlighted,sort_order,created_at").eq("deck_id",a).order("sort_order",{ascending:!0}).order("created_at",{ascending:!0}),y.from("v_audiensi_attendance_public").select("id,deck_id,phase,nama,klub_instansi,jabatan,checkin_at").eq("deck_id",a).order("checkin_at",{ascending:!1})]);e.items=s.data||[],e.attendance=l.data||[]}function v(){return P(e.deck)==="venue_terms"?te():ae()}function F(){const a=document.getElementById("cl-prev"),n=document.getElementById("cl-next"),s=document.getElementById("cl-fs");a&&a.addEventListener("click",()=>{e.slideIdx=Math.max(0,e.slideIdx-1),v()}),n&&n.addEventListener("click",()=>{e.slideIdx=Math.min(e.slides.length-1,e.slideIdx+1),v()}),s&&s.addEventListener("click",()=>{var i,d;const l=document.getElementById("cl-slide-stage");document.fullscreenElement?(i=document.exitFullscreen)==null||i.call(document):(d=l==null?void 0:l.requestFullscreen)==null||d.call(l)})}function ae(){const a=e.deck,n=V(a,"attendance_open"),s=V(a,"qa_open"),l=e.items.filter(m=>m.item_type==="decision"),i=e.items.filter(m=>m.item_type==="action_item"),d=e.items.filter(m=>m.item_type==="qa"),b=Array.isArray(a.attachments_json)?a.attachments_json:[];k.innerHTML=`
    <div class="card">
      <div class="row" style="margin-bottom:6px;">${S(a.stage)} ${a.no_berita_acara?`<span class="badge">${t(a.no_berita_acara)}</span>`:""}</div>
      <h2 style="margin:4px 0 6px;">${t(a.title)}</h2>
      <div class="small muted">${t(a.event_name||"")}${a.event_name&&a.venue?" · ":""}${t(a.venue||"")}</div>
      <div class="small muted">${t(q(a.meeting_at))}${a.instansi_tujuan?` · Tujuan: ${t(a.instansi_tujuan)}`:""}</div>
      ${a.ringkasan?`<p style="margin:10px 0 0;font-size:.94rem;">${t(a.ringkasan)}</p>`:""}
    </div>

    <div class="tabs" id="client-tabs">
      <button type="button" class="tab-btn ${e.activeTab==="slides"?"active":""}" data-tab="slides">Materi (${e.slides.length})</button>
      <button type="button" class="tab-btn ${e.activeTab==="absen"?"active":""}" data-tab="absen">Absen Hadir (${e.attendance.length})</button>
      <button type="button" class="tab-btn ${e.activeTab==="qa"?"active":""}" data-tab="qa">Tanya Jawab (${d.length})</button>
      <button type="button" class="tab-btn ${e.activeTab==="keputusan"?"active":""}" data-tab="keputusan">Keputusan (${l.length})</button>
      <button type="button" class="tab-btn ${e.activeTab==="tindak"?"active":""}" data-tab="tindak">Tindak Lanjut &amp; File</button>
    </div>

    <div id="client-panel-slides" class="${e.activeTab==="slides"?"":"hidden"}">${H("Materi")}</div>
    <div id="client-panel-absen" class="${e.activeTab==="absen"?"":"hidden"}">${se(n)}</div>
    <div id="client-panel-qa" class="${e.activeTab==="qa"?"":"hidden"}">${de(d,s)}</div>
    <div id="client-panel-keputusan" class="${e.activeTab==="keputusan"?"":"hidden"}">${le(l)}</div>
    <div id="client-panel-tindak" class="${e.activeTab==="tindak"?"":"hidden"}">${J(i,b)}</div>
  `,k.querySelector("#client-tabs").addEventListener("click",m=>{const _=m.target.closest(".tab-btn");_&&(e.activeTab=_.dataset.tab,v())}),F();const r=document.getElementById("att-form");r&&r.addEventListener("submit",async m=>{m.preventDefault();const _=r.querySelector('button[type="submit"]');_.disabled=!0;const f={deck_id:a.id,phase:a.stage==="audiensi"?"audiensi":"tm",nama:document.getElementById("att-nama").value.trim(),klub_instansi:document.getElementById("att-klub").value.trim(),jabatan:document.getElementById("att-jabatan").value.trim()||"Pelatih / Official",no_wa:document.getElementById("att-wa").value.trim(),signature_url:""},{error:$}=await y.from("event_audiensi_attendance").insert(f);if(_.disabled=!1,$)return u(`Absen gagal: ${$.message}`,!0);u("Kehadiran berhasil dicatat!"),localStorage.setItem(`audiensi_att_${a.id}`,f.nama),await x(),v()});const g=document.getElementById("qa-form");g&&g.addEventListener("submit",async m=>{m.preventDefault();const _=g.querySelector('button[type="submit"]');_.disabled=!0;const f={deck_id:a.id,item_type:"qa",kategori:document.getElementById("qa-kat").value.trim()||"Umum",judul:"",penanya_nama:document.getElementById("qa-nama").value.trim(),penanya_klub:document.getElementById("qa-klub").value.trim(),pertanyaan:document.getElementById("qa-tanya").value.trim(),isi_semula:"",isi_menjadi:"",pic:"",status:"pending",is_public:!0,is_highlighted:!1,sort_order:100},{error:$}=await y.from("event_audiensi_items").insert(f);if(_.disabled=!1,$)return u(`Kirim pertanyaan gagal: ${$.message}`,!0);u("Pertanyaan terkirim ke panitia!"),await x(),v()});const T=document.getElementById("cl-refresh");T&&T.addEventListener("click",async()=>{await x(),v(),u("Data diperbarui")})}function te(){var m,_,f,$;const a=e.deck,n=G(a),s=e.items.filter(o=>o.item_type==="venue_term"),l=e.items.filter(o=>o.item_type==="action_item"),i=Array.isArray(a.attachments_json)?a.attachments_json:[],d=W(e.items);["terms","slides","sign","files"].includes(e.activeTab)||(e.activeTab="terms"),k.innerHTML=`
    <div class="card venue-hero">
      <div class="row venue-badge-row">
        ${K("venue_terms")}
        ${S(a.stage,"venue_terms")}
        ${a.no_berita_acara?`<span class="badge">${t(a.no_berita_acara)}</span>`:""}
      </div>
      <h2 class="venue-hero-title">${t(a.title)}</h2>
      <div class="small muted venue-meta-line">${t(a.event_name||"")}${a.event_name&&a.venue?" · ":""}${t(a.venue||"")}</div>
      <div class="small muted venue-meta-line">${t(q(a.meeting_at))}${a.instansi_tujuan?` · Pihak Venue: ${t(a.instansi_tujuan)}`:""}</div>
      ${a.ringkasan?`<p class="venue-summary">${t(a.ringkasan)}</p>`:""}
    </div>

    ${d.total?`
      <div class="kpi-strip venue-kpi">
        <div class="kpi-card">
          <div class="kpi-lbl">Progress Respon</div>
          <div class="kpi-val">${d.total-d.waiting} / ${d.total}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-lbl">Setuju</div>
          <div class="kpi-val" style="color:#6ee7b7;">${d.agreed}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-lbl">Ubah Biaya</div>
          <div class="kpi-val" style="color:#fcd34d;">${d.revised}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-lbl">Jawaban Lain</div>
          <div class="kpi-val" style="color:#d8b4fe;">${d.other}</div>
        </div>
      </div>
    `:""}

    <div class="tabs venue-tabs" id="venue-tabs">
      <button type="button" class="tab-btn ${e.activeTab==="terms"?"active":""}" data-tab="terms">Respon &amp; Biaya (${s.length})</button>
      <button type="button" class="tab-btn ${e.activeTab==="slides"?"active":""}" data-tab="slides">Slide T&amp;C (${e.slides.length})</button>
      <button type="button" class="tab-btn ${e.activeTab==="sign"?"active":""}" data-tab="sign">Tanda Tangan (2 Pihak)</button>
      <button type="button" class="tab-btn ${e.activeTab==="files"?"active":""}" data-tab="files">File &amp; Tindak Lanjut</button>
    </div>

    <div id="v-panel-terms" class="${e.activeTab==="terms"?"":"hidden"}">${ne(s,n)}</div>
    <div id="v-panel-slides" class="${e.activeTab==="slides"?"":"hidden"}">${H("Terms & Conditions")}</div>
    <div id="v-panel-sign" class="${e.activeTab==="sign"?"":"hidden"}">${ie(n)}</div>
    <div id="v-panel-files" class="${e.activeTab==="files"?"":"hidden"}">${J(l,i)}</div>
  `,k.querySelector("#venue-tabs").addEventListener("click",o=>{const c=o.target.closest(".tab-btn");c&&(e.activeTab=c.dataset.tab,e.venueEditing=null,v())}),F();const b=document.getElementById("venue-pin-form");b&&b.addEventListener("submit",async o=>{o.preventDefault();const c=document.getElementById("venue-pin-input").value.trim(),{data:p,error:h}=await y.rpc("verify_venue_pin",{p_slug:a.slug,p_pin:c});if(h)return u(`Gagal cek PIN: ${h.message}`,!0);if(!p)return u("PIN akses tidak sesuai",!0);e.venuePin=c,e.venuePinOk=!0,sessionStorage.setItem(`venue_pin_${a.id}`,c),u("Akses Portal Venue terbuka!"),v()}),(m=document.getElementById("v-refresh"))==null||m.addEventListener("click",async()=>{await x(),v(),u("Data diperbarui")});const r=document.getElementById("v-pic-global");r&&r.addEventListener("input",()=>{localStorage.setItem(`venue_pic_${a.id}`,r.value)}),k.querySelectorAll(".v-choose-btn").forEach(o=>{o.addEventListener("click",()=>{var h,w;const c=o.dataset.id,p=o.dataset.mode;e.venueEditing=((h=e.venueEditing)==null?void 0:h.id)===c&&((w=e.venueEditing)==null?void 0:w.mode)===p?null:{id:c,mode:p},v()})}),(_=document.getElementById("v-cancel-edit"))==null||_.addEventListener("click",()=>{e.venueEditing=null,v()});const g=document.getElementById("v-term-form");g&&g.addEventListener("submit",async o=>{var C,M;o.preventDefault();const{id:c,mode:p}=e.venueEditing||{};if(!c||!p)return;const h=g.querySelector('button[type="submit"]');h.disabled=!0;const w=(((C=document.getElementById("v-resp-by"))==null?void 0:C.value)||localStorage.getItem(`venue_pic_${a.id}`)||"").trim(),A=((M=document.getElementById("v-resp-note"))==null?void 0:M.value.trim())||"",E=document.getElementById("v-resp-nominal"),L=p==="ubah_biaya"?z(E==null?void 0:E.value):null;if(p==="ubah_biaya"&&L===null)return h.disabled=!1,u("Masukkan nominal biaya baru dari pihak venue",!0);if(p==="lainnya"&&!A)return h.disabled=!1,u("Tulis jawaban atau syarat alternatif dari pihak venue",!0);w&&localStorage.setItem(`venue_pic_${a.id}`,w);const{error:D}=await y.rpc("submit_venue_term_response",{p_slug:a.slug,p_item_id:c,p_pin:e.venuePin||"",p_response_type:p,p_proposed_nominal:L,p_note:A,p_responded_by:w});if(h.disabled=!1,D)return u(`Gagal menyimpan respon: ${D.message}`,!0);u("Respon venue tersimpan!"),e.venueEditing=null,await x(),v()});const T=document.getElementById("venue-sig-canvas");T?(e.venuePad=Q(T),(f=document.getElementById("v-sig-clear"))==null||f.addEventListener("click",()=>e.venuePad.clear()),($=document.getElementById("v-sig-form"))==null||$.addEventListener("submit",async o=>{if(o.preventDefault(),e.venuePad.isEmpty())return u("Silakan goreskan tanda tangan di kotak putih terlebih dahulu",!0);const c=o.target.querySelector('button[type="submit"]');c.disabled=!0;const{error:p}=await y.rpc("submit_venue_signoff",{p_slug:a.slug,p_pin:e.venuePin||"",p_name:document.getElementById("vs-name").value.trim(),p_role:document.getElementById("vs-role").value.trim(),p_org:document.getElementById("vs-org").value.trim(),p_note:document.getElementById("vs-note").value.trim(),p_sig_data:e.venuePad.toDataURL()});if(c.disabled=!1,p)return u(`Gagal menyimpan TTD: ${p.message}`,!0);u("Tanda tangan pihak venue berhasil disahkan!"),await x(),v()})):e.venuePad=null}function U(){return`
    <div class="card" style="border-color:var(--warn);">
      <h3 style="margin:0 0 6px;">Masukkan PIN Akses Venue</h3>
      <p class="muted small" style="margin:0 0 10px;">Masukkan PIN dari panitia F1Swimming untuk mengirim persetujuan, perubahan biaya, atau tanda tangan.</p>
      <form id="venue-pin-form" class="row">
        <input id="venue-pin-input" required placeholder="PIN Akses" style="flex:1;min-width:140px;margin:0;" autocomplete="off" />
        <button type="submit" class="btn-primary">Buka Akses</button>
      </form>
    </div>
  `}function ne(a,n){const s=localStorage.getItem(`venue_pic_${e.deck.id}`)||"",l=n&&e.venuePinOk;return`
    ${n&&!e.venuePinOk?U():""}
    <div class="card">
      <div class="venue-section-head">
        <div class="venue-section-title">
          <h3 style="margin:0;">Daftar Request &amp; Kesepakatan Venue</h3>
          <div class="small muted">Klik <strong>Setuju</strong>, <strong>Ubah Biaya</strong>, atau <strong>Jawaban Lain</strong> pada tiap poin.</div>
        </div>
        <div class="row venue-head-actions">
          <span class="badge ${n?"badge-tm_live":"badge-tm_final"}">${n?"Bisa Direspon":"Terkunci"}</span>
          <button type="button" id="v-refresh" class="btn-sm">Refresh</button>
        </div>
      </div>

      ${l?`
        <div class="card-soft venue-pic-box">
          <label class="field" style="margin:0;">Nama Pengisi / Perwakilan Venue (diingat otomatis)
            <input id="v-pic-global" value="${t(s)}" placeholder="Contoh: Kak Rani — Sales Banquet" />
          </label>
        </div>
      `:""}

      ${a.length?a.map((i,d)=>{var g;const b=((g=e.venueEditing)==null?void 0:g.id)===i.id,r=b?e.venueEditing.mode:"";return`
          <div class="card-soft venue-term-card ${i.is_highlighted?"is-highlighted":""}">
            <div class="venue-term-head">
              <div class="row" style="gap:6px;min-width:0;">
                <span class="badge">#${d+1} · ${t(i.kategori)}</span>
                ${B(i.status)}
                ${i.nominal_awal!==null&&i.nominal_awal!==void 0?`<span class="money-pill">Usulan Awal: ${t(N(i.nominal_awal))}</span>`:""}
              </div>
              <span class="small muted venue-pic-tag">PIC: ${t(i.pic||"-")}</span>
            </div>

            <div class="venue-term-title">${t(i.judul||"Poin Kesepakatan")}</div>
            ${i.isi_semula?`<div class="box-before" style="margin-top:8px;"><div class="box-label">Ketentuan / Usulan Panitia</div>${t(i.isi_semula)}</div>`:""}
            ${i.pertanyaan?`<div class="venue-term-q"><strong>Pertanyaan / Request:</strong> ${t(i.pertanyaan)}</div>`:""}

            ${i.venue_response_type?`
              <div class="venue-resp-box ${t(i.venue_response_type)}">
                <div class="venue-resp-head">
                  <strong>Jawaban Venue: ${t(i.venue_response_type==="setuju"?"SETUJU":i.venue_response_type==="ubah_biaya"?"UBAH BIAYA / COUNTER":"JAWABAN LAIN")}</strong>
                  <span class="small muted">${t(i.venue_responded_by||"-")} · ${t(I(i.venue_responded_at))}</span>
                </div>
                ${i.venue_proposed_nominal!==null&&i.venue_proposed_nominal!==void 0?`<div style="margin-top:4px;font-weight:800;font-size:1.02rem;">Nominal Baru Venue: ${t(N(i.venue_proposed_nominal))}</div>`:""}
                ${i.venue_response_note?`<div style="margin-top:4px;">${t(i.venue_response_note)}</div>`:""}
              </div>
            `:""}

            ${i.isi_menjadi?`<div class="box-after" style="margin-top:8px;"><div class="box-label">Catatan Final Panitia</div>${t(i.isi_menjadi)}</div>`:""}

            ${l?`
              <div class="venue-actions">
                <button type="button" class="btn-sm v-choose-btn ${r==="setuju"?"btn-ok active-choice":"btn-ok"}" data-id="${t(i.id)}" data-mode="setuju">✓ Setuju</button>
                <button type="button" class="btn-sm v-choose-btn ${r==="ubah_biaya"?"btn-warn active-choice":"btn-warn"}" data-id="${t(i.id)}" data-mode="ubah_biaya">Rp Ubah Biaya</button>
                <button type="button" class="btn-sm v-choose-btn ${r==="lainnya"?"btn-purple active-choice":"btn-purple"}" data-id="${t(i.id)}" data-mode="lainnya">✎ Jawaban Lain</button>
              </div>
              ${b?`
                <form id="v-term-form" class="card" style="margin:10px 0 0;border-color:var(--accent);">
                  <div style="font-weight:700;margin-bottom:8px;">
                    ${r==="setuju"?"Konfirmasi Setuju":r==="ubah_biaya"?"Ajukan Perubahan Biaya (Counter)":"Kirim Jawaban / Syarat Lain"}
                  </div>
                  <div class="grid-2">
                    <label class="field">Nama Anda
                      <input id="v-resp-by" value="${t(s)}" placeholder="Nama perwakilan venue" />
                    </label>
                    ${r==="ubah_biaya"?`
                      <label class="field">Nominal Baru dari Venue (Rp) *
                        <input id="v-resp-nominal" inputmode="numeric" required value="${t(i.venue_proposed_nominal??i.nominal_awal??"")}" placeholder="Contoh: 12000000" />
                      </label>
                    `:""}
                  </div>
                  <label class="field">${r==="lainnya"?"Jawaban / Syarat Alternatif *":"Catatan Tambahan (opsional)"}
                    <textarea id="v-resp-note" ${r==="lainnya"?"required":""} placeholder="${r==="setuju"?"Misal: Setuju dengan catatan maksimal 2 booth F&B.":r==="ubah_biaya"?"Alasan perubahan nominal atau rincian yang termasuk.":"Tulis tanggapan atau alternatif dari pihak venue..."}">${t(i.venue_response_note||"")}</textarea>
                  </label>
                  <div class="row">
                    <button type="submit" class="btn-primary btn-sm">Simpan Respon</button>
                    <button type="button" id="v-cancel-edit" class="btn-sm">Batal</button>
                  </div>
                </form>
              `:""}
            `:""}
          </div>
        `}).join(""):'<div class="empty small">Belum ada klausul atau request dari panitia.</div>'}
    </div>
  `}function ie(a){const n=e.deck,s=Array.isArray(n.signers_json)?n.signers_json:[],l=s[0]||{role:"Pihak Pertama (Panitia Penyelenggara)",name:"",org:"PT Teknologi Prestasi Indonesia"},i=s[1]||{role:"Pihak Kedua (Manajemen Venue)",name:"",org:n.venue||""},d=n.venue_sign_json&&typeof n.venue_sign_json=="object"?n.venue_sign_json:{},b=R(d.panitia_sig_data),r=R(d.venue_sig_data),g=a&&e.venuePinOk;return`
    ${a&&!e.venuePinOk?U():""}
    <div class="grid-2" style="margin-bottom:14px;">
      <div class="card" style="margin-bottom:0;">
        <div class="badge badge-audiensi" style="margin-bottom:6px;">Pihak Pertama · Panitia</div>
        <div style="font-weight:700;">${t(l.name||"(Menunggu nama panitia)")}</div>
        <div class="small muted">${t(l.role||"Panitia Penyelenggara")} · ${t(l.org||"PT Teknologi Prestasi Indonesia")}</div>
        ${b?`<img src="${t(b)}" class="sig-preview" style="margin-top:10px;" alt="TTD Panitia" />
             <div class="small muted" style="margin-top:4px;">Ditandatangani: ${t(I(d.panitia_signed_at))}</div>`:'<div class="empty small" style="margin-top:10px;">Menunggu tanda tangan panitia.</div>'}
      </div>

      <div class="card" style="margin-bottom:0;">
        <div class="badge badge-venue" style="margin-bottom:6px;">Pihak Kedua · Venue</div>
        <div style="font-weight:700;">${t(d.venue_signed_by||i.name||"(Belum ditandatangani)")}</div>
        <div class="small muted">${t(d.venue_signed_role||i.role||"Perwakilan Venue")} · ${t(d.venue_signed_org||i.org||n.venue||"")}</div>
        ${r?`<img src="${t(r)}" class="sig-preview" style="margin-top:10px;" alt="TTD Venue" />
             <div class="small muted" style="margin-top:4px;">Ditandatangani: ${t(I(d.venue_signed_at))}</div>
             ${d.venue_signed_note?`<div class="small" style="margin-top:4px;">Catatan: ${t(d.venue_signed_note)}</div>`:""}`:'<div class="empty small" style="margin-top:10px;">Belum ditandatangani pihak venue.</div>'}
      </div>
    </div>

    ${g?`
      <div class="card">
        <h3 style="margin:0 0 6px;">Form Tanda Tangan Pihak Venue</h3>
        <p class="small muted" style="margin:0 0 12px;">Dengan menandatangani, pihak venue mengonfirmasi respon pada tab <strong>Respon &amp; Biaya</strong> untuk dicetak pada dokumen Terms &amp; Conditions 2 tanda tangan.</p>
        <form id="v-sig-form">
          <div class="grid-3">
            <label class="field">Nama Lengkap *
              <input id="vs-name" required value="${t(d.venue_signed_by||localStorage.getItem(`venue_pic_${n.id}`)||"")}" placeholder="Nama lengkap penandatangan" />
            </label>
            <label class="field">Jabatan *
              <input id="vs-role" required value="${t(d.venue_signed_role||i.role||"Sales / Manajemen Venue")}" />
            </label>
            <label class="field">Instansi / Nama Venue
              <input id="vs-org" value="${t(d.venue_signed_org||i.org||n.venue||"")}" />
            </label>
          </div>
          <label class="field">Catatan Tambahan Pengesahan (opsional)
            <textarea id="vs-note" style="min-height:60px;" placeholder="Catatan akhir sebelum pengesahan...">${t(d.venue_signed_note||"")}</textarea>
          </label>
          <div class="row between" style="margin-bottom:6px;">
            <strong class="small">Tanda Tangan di Kotak Putih (pakai jari / stylus)</strong>
            <button type="button" id="v-sig-clear" class="btn-sm">Hapus Coretan</button>
          </div>
          <div class="sig-pad-wrap" style="margin-bottom:12px;">
            <canvas id="venue-sig-canvas" class="sig-pad"></canvas>
          </div>
          <div class="row">
            <button type="submit" class="btn-primary">${r?"Perbarui Tanda Tangan Venue":"Sahkan & Simpan TTD Venue"}</button>
            <a class="btn btn-ok" href="/event-audiensi-print.html?slug=${encodeURIComponent(n.slug)}">Lihat &amp; Cetak T&amp;C (2 TTD)</a>
          </div>
        </form>
      </div>
    `:`
      <div class="card row between">
        <span class="small muted">${a?"Masukkan PIN untuk menandatangani dokumen.":"Dokumen telah dikunci / sesi tanda tangan ditutup."}</span>
        <a class="btn btn-primary btn-sm" href="/event-audiensi-print.html?slug=${encodeURIComponent(n.slug)}">Cetak T&amp;C (2 TTD)</a>
      </div>
    `}
  `}function H(a="Materi"){if(!e.slides.length)return'<div class="card empty">Belum ada slide materi yang diunggah.</div>';const n=e.slides[e.slideIdx]||e.slides[0],s=(e.slideIdx+1)/e.slides.length*100;return`
    <div class="card">
      <div class="row between">
        <span class="badge ${P(e.deck)==="venue_terms"?"badge-venue":"badge-audiensi"}">${t(n.category||a)}</span>
        <div class="row">
          <span class="small muted">${e.slideIdx+1} / ${e.slides.length}</span>
          <button type="button" id="cl-fs" class="btn-sm">Layar Penuh</button>
        </div>
      </div>
      <div class="progress-bar"><span style="width:${s}%"></span></div>
      <div class="slide-stage" id="cl-slide-stage">
        <div>
          <h2>${t(n.title)}</h2>
          <ul class="slide-bullets">
            ${(Array.isArray(n.bullets)?n.bullets:[]).map(l=>`<li>${t(l)}</li>`).join("")}
          </ul>
          ${j(n.image_url)?`<img class="slide-img" src="${t(j(n.image_url))}" alt="${t(n.title)}" />`:""}
          ${n.caption?`<div class="small muted" style="margin-top:6px;">${t(n.caption)}</div>`:""}
        </div>
        <div class="row between" style="margin-top:16px;">
          <button type="button" id="cl-prev" ${e.slideIdx===0?"disabled":""}>← Sebelumnya</button>
          <button type="button" id="cl-next" class="btn-primary" ${e.slideIdx===e.slides.length-1?"disabled":""}>Berikutnya →</button>
        </div>
      </div>
    </div>
  `}function se(a){const n=localStorage.getItem(`audiensi_att_${e.deck.id}`);return`
    <div class="card">
      <div class="row between" style="margin-bottom:8px;">
        <h3 style="margin:0;">Form Daftar Hadir</h3>
        <span class="badge ${a?"badge-tm_live":"badge-tm_final"}">${a?"Sedang Dibuka":"Ditutup"}</span>
      </div>
      ${n?`<div class="card-soft small" style="margin-bottom:10px;border-color:var(--ok);">Kehadiran terakhir dari perangkat ini tercatat atas nama: <strong>${t(n)}</strong>.</div>`:""}
      ${a?`
        <form id="att-form">
          <div class="grid-2">
            <label class="field">Nama Lengkap *<input id="att-nama" required placeholder="Nama pelatih / official" /></label>
            <label class="field">Klub / Instansi *<input id="att-klub" required placeholder="Nama klub / instansi" /></label>
            <label class="field">Jabatan<input id="att-jabatan" value="Pelatih / Official" /></label>
            <label class="field">No. WhatsApp (Privat — hanya panitia)<input id="att-wa" inputmode="tel" placeholder="08xxxxxxxxxx" /></label>
          </div>
          <button type="submit" class="btn-primary">Catat Kehadiran</button>
        </form>
      `:'<div class="empty small">Daftar hadir saat ini ditutup oleh panitia.</div>'}
    </div>

    <div class="card">
      <div class="row between" style="margin-bottom:8px;">
        <h3 style="margin:0;">Peserta Tercatat (${e.attendance.length})</h3>
        <button type="button" id="cl-refresh" class="btn-sm">Refresh</button>
      </div>
      ${e.attendance.length?`
        <div class="table-wrap">
          <table class="data">
            <thead><tr><th>Waktu</th><th>Nama</th><th>Klub / Instansi</th><th>Jabatan</th></tr></thead>
            <tbody>
              ${e.attendance.map(s=>`
                <tr>
                  <td class="small muted">${t(I(s.checkin_at))}</td>
                  <td><strong>${t(s.nama)}</strong></td>
                  <td>${t(s.klub_instansi)}</td>
                  <td>${t(s.jabatan)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty small">Belum ada peserta tercatat.</div>'}
    </div>
  `}function de(a,n){return`
    <div class="card">
      <div class="row between" style="margin-bottom:8px;">
        <h3 style="margin:0;">Ajukan Pertanyaan</h3>
        <span class="badge ${n?"badge-tm_live":"badge-tm_final"}">${n?"Sesi Dibuka":"Ditutup"}</span>
      </div>
      ${n?`
        <form id="qa-form">
          <div class="grid-3">
            <label class="field">Nama Anda *<input id="qa-nama" required /></label>
            <label class="field">Klub / Instansi *<input id="qa-klub" required /></label>
            <label class="field">Topik / Kategori<input id="qa-kat" value="Teknis" placeholder="Start / Jadwal / Sertifikat" /></label>
          </div>
          <label class="field">Pertanyaan *<textarea id="qa-tanya" required placeholder="Tulis pertanyaan Anda secara jelas..."></textarea></label>
          <button type="submit" class="btn-primary">Kirim Pertanyaan</button>
        </form>
      `:'<div class="empty small">Sesi tanya jawab saat ini ditutup.</div>'}
    </div>

    <div class="card">
      <h3 style="margin-bottom:10px;">Daftar Tanya Jawab (${a.length})</h3>
      ${a.length?a.map(s=>`
        <div class="card-soft" style="margin-bottom:10px;">
          <div class="row" style="gap:6px;margin-bottom:6px;">
            <span class="badge">${t(s.kategori)}</span>
            ${B(s.status)}
          </div>
          <div><strong>${t(s.penanya_nama||"Peserta")}</strong> <span class="muted small">(${t(s.penanya_klub||"-")})</span></div>
          <p style="margin:6px 0;">${t(s.pertanyaan)}</p>
          ${s.isi_menjadi?`<div class="box-after"><div class="box-label">Jawaban Panitia</div>${t(s.isi_menjadi)}</div>`:""}
        </div>
      `).join(""):'<div class="empty small">Belum ada pertanyaan yang ditampilkan.</div>'}
    </div>
  `}function le(a){return`
    <div class="card">
      <h3 style="margin-bottom:10px;">Keputusan Final (Semula → Menjadi)</h3>
      ${a.length?a.map(n=>`
        <div class="card-soft" style="margin-bottom:10px;${n.is_highlighted?"border-color:var(--accent);":""}">
          <div class="row" style="gap:6px;margin-bottom:6px;">
            <span class="badge">${t(n.kategori)}</span>
            ${B(n.status)}
            ${n.is_highlighted?'<span class="badge badge-tm_final">Keputusan Utama</span>':""}
          </div>
          <div style="font-weight:700;font-size:1.02rem;">${t(n.judul||"Keputusan")}</div>
          <div class="compare">
            <div class="box-before"><div class="box-label">Semula</div>${t(n.isi_semula||"-")}</div>
            <div class="box-after"><div class="box-label">Menjadi</div>${t(n.isi_menjadi||"-")}</div>
          </div>
          <div class="small muted" style="margin-top:6px;">PIC: ${t(n.pic||"-")}</div>
        </div>
      `).join(""):'<div class="empty small">Belum ada keputusan final yang dicatat.</div>'}
    </div>
  `}function J(a,n){return`
    <div class="card">
      <h3 style="margin-bottom:10px;">Tindak Lanjut / Action Items (${a.length})</h3>
      ${a.length?a.map(s=>`
        <div class="card-soft" style="margin-bottom:8px;">
          <div class="row between">
            <strong>${t(s.judul||s.kategori)}</strong>
            ${B(s.status)}
          </div>
          <p style="margin:6px 0 4px;">${t(s.isi_menjadi||s.isi_semula||"-")}</p>
          <div class="small muted">PIC: ${t(s.pic||"-")}</div>
        </div>
      `).join(""):'<div class="empty small">Belum ada daftar tindak lanjut.</div>'}
    </div>

    <div class="card">
      <h3 style="margin-bottom:10px;">Lampiran Dokumen (${n.length})</h3>
      ${n.length?n.map(s=>`
        <div class="card-soft row between" style="margin-bottom:8px;">
          <strong>${t(s.name||"Dokumen")}</strong>
          ${j(s.url)?`<a class="btn btn-sm btn-primary" href="${t(j(s.url))}" target="_blank" rel="noopener">Buka / Unduh</a>`:'<span class="small muted">URL tidak valid</span>'}
        </div>
      `).join(""):'<div class="empty small">Belum ada dokumen lampiran.</div>'}
    </div>
  `}Z();
