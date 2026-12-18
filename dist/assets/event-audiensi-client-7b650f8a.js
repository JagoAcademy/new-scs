import"./modulepreload-polyfill-3cfb730f.js";import{k as E,e as i,s as j,j as I,l as w,t as o,g as p,f as q,h as y}from"./event-audiensi-common-8a800d35.js";import{s as c}from"./supabase-d7f51e06.js";const u=document.getElementById("client-root"),D=document.getElementById("client-nav"),t={deck:null,slides:[],slideIdx:0,items:[],attendance:[],activeTab:"slides"};async function A(){const a=E();if(!a)return L();const{data:s,error:e}=await c.from("event_audiensi_decks").select("*").eq("slug",a).eq("is_published",!0).maybeSingle();if(e||!s){u.innerHTML=`<div class="card empty">Deck dengan slug <strong>${i(a)}</strong> tidak ditemukan atau belum dipublikasikan.</div>`;return}t.deck=s,t.slides=Array.isArray(s.slides_json)?s.slides_json:[],document.title=`${s.title} | F1Swimming`,D.innerHTML=`
    <a class="btn btn-sm" href="/event-audiensi-client.html">Daftar Event</a>
    <a class="btn btn-primary btn-sm" href="/event-audiensi-print.html?slug=${encodeURIComponent(s.slug)}">Berita Acara / PDF</a>
  `,await b(),r()}async function L(){const{data:a,error:s}=await c.from("event_audiensi_decks").select("slug,title,event_name,stage,meeting_at,venue,instansi_tujuan").eq("is_published",!0).order("meeting_at",{ascending:!1});if(s||!(a!=null&&a.length)){u.innerHTML='<div class="card empty">Belum ada deck Audiensi atau Technical Meeting yang dipublikasikan.</div>';return}u.innerHTML=`
    <div class="card">
      <h2>Daftar Audiensi &amp; Technical Meeting</h2>
      <div class="grid-2">
        ${a.map(e=>`
          <a class="deck-item" href="/event-audiensi-client.html?slug=${encodeURIComponent(e.slug)}" style="text-decoration:none;">
            <div style="font-weight:700;margin-bottom:4px;">${i(e.title)}</div>
            <div class="row" style="margin-bottom:6px;">${j(e.stage)}</div>
            <div class="small muted">${i(e.venue||"-")} · ${i(I(e.meeting_at))}</div>
          </a>
        `).join("")}
      </div>
    </div>
  `}async function b(){const a=t.deck.id,[s,e]=await Promise.all([c.from("event_audiensi_items").select("id,item_type,kategori,judul,penanya_nama,penanya_klub,pertanyaan,isi_semula,isi_menjadi,pic,status,is_highlighted,sort_order,created_at").eq("deck_id",a).order("sort_order",{ascending:!0}).order("created_at",{ascending:!0}),c.from("v_audiensi_attendance_public").select("id,deck_id,phase,nama,klub_instansi,jabatan,checkin_at").eq("deck_id",a).order("checkin_at",{ascending:!1})]);t.items=s.data||[],t.attendance=e.data||[]}function r(){const a=t.deck,s=w(a,"attendance_open"),e=w(a,"qa_open"),h=t.items.filter(n=>n.item_type==="decision"),B=t.items.filter(n=>n.item_type==="action_item"),$=t.items.filter(n=>n.item_type==="qa"),T=Array.isArray(a.attachments_json)?a.attachments_json:[];u.innerHTML=`
    <div class="card">
      <div class="row" style="margin-bottom:6px;">${j(a.stage)} ${a.no_berita_acara?`<span class="badge">${i(a.no_berita_acara)}</span>`:""}</div>
      <h2 style="margin:4px 0 6px;">${i(a.title)}</h2>
      <div class="small muted">${i(a.event_name||"")}${a.event_name&&a.venue?" · ":""}${i(a.venue||"")}</div>
      <div class="small muted">${i(I(a.meeting_at))}${a.instansi_tujuan?` · Tujuan: ${i(a.instansi_tujuan)}`:""}</div>
      ${a.ringkasan?`<p style="margin:10px 0 0;font-size:.94rem;">${i(a.ringkasan)}</p>`:""}
    </div>

    <div class="tabs" id="client-tabs">
      <button type="button" class="tab-btn ${t.activeTab==="slides"?"active":""}" data-tab="slides">Materi (${t.slides.length})</button>
      <button type="button" class="tab-btn ${t.activeTab==="absen"?"active":""}" data-tab="absen">Absen Hadir (${t.attendance.length})</button>
      <button type="button" class="tab-btn ${t.activeTab==="qa"?"active":""}" data-tab="qa">Tanya Jawab (${$.length})</button>
      <button type="button" class="tab-btn ${t.activeTab==="keputusan"?"active":""}" data-tab="keputusan">Keputusan (${h.length})</button>
      <button type="button" class="tab-btn ${t.activeTab==="tindak"?"active":""}" data-tab="tindak">Tindak Lanjut &amp; File</button>
    </div>

    <div id="client-panel-slides" class="${t.activeTab==="slides"?"":"hidden"}">${S()}</div>
    <div id="client-panel-absen" class="${t.activeTab==="absen"?"":"hidden"}">${P(s)}</div>
    <div id="client-panel-qa" class="${t.activeTab==="qa"?"":"hidden"}">${K($,e)}</div>
    <div id="client-panel-keputusan" class="${t.activeTab==="keputusan"?"":"hidden"}">${M(h)}</div>
    <div id="client-panel-tindak" class="${t.activeTab==="tindak"?"":"hidden"}">${H(B,T)}</div>
  `,u.querySelector("#client-tabs").addEventListener("click",n=>{const l=n.target.closest(".tab-btn");l&&(t.activeTab=l.dataset.tab,r())});const f=document.getElementById("cl-prev"),_=document.getElementById("cl-next"),k=document.getElementById("cl-fs");f&&f.addEventListener("click",()=>{t.slideIdx=Math.max(0,t.slideIdx-1),r()}),_&&_.addEventListener("click",()=>{t.slideIdx=Math.min(t.slides.length-1,t.slideIdx+1),r()}),k&&k.addEventListener("click",()=>{var l,d;const n=document.getElementById("cl-slide-stage");document.fullscreenElement?(l=document.exitFullscreen)==null||l.call(document):(d=n==null?void 0:n.requestFullscreen)==null||d.call(n)});const v=document.getElementById("att-form");v&&v.addEventListener("submit",async n=>{n.preventDefault();const l=v.querySelector('button[type="submit"]');l.disabled=!0;const d={deck_id:a.id,phase:a.stage==="audiensi"?"audiensi":"tm",nama:document.getElementById("att-nama").value.trim(),klub_instansi:document.getElementById("att-klub").value.trim(),jabatan:document.getElementById("att-jabatan").value.trim()||"Pelatih / Official",no_wa:document.getElementById("att-wa").value.trim(),signature_url:""},{error:m}=await c.from("event_audiensi_attendance").insert(d);if(l.disabled=!1,m)return o(`Absen gagal: ${m.message}`,!0);o("Kehadiran berhasil dicatat!"),localStorage.setItem(`audiensi_att_${a.id}`,d.nama),await b(),r()});const g=document.getElementById("qa-form");g&&g.addEventListener("submit",async n=>{n.preventDefault();const l=g.querySelector('button[type="submit"]');l.disabled=!0;const d={deck_id:a.id,item_type:"qa",kategori:document.getElementById("qa-kat").value.trim()||"Umum",judul:"",penanya_nama:document.getElementById("qa-nama").value.trim(),penanya_klub:document.getElementById("qa-klub").value.trim(),pertanyaan:document.getElementById("qa-tanya").value.trim(),isi_semula:"",isi_menjadi:"",pic:"",status:"pending",is_public:!0,is_highlighted:!1,sort_order:100},{error:m}=await c.from("event_audiensi_items").insert(d);if(l.disabled=!1,m)return o(`Kirim pertanyaan gagal: ${m.message}`,!0);o("Pertanyaan terkirim ke panitia!"),await b(),r()});const x=document.getElementById("cl-refresh");x&&x.addEventListener("click",async()=>{await b(),r(),o("Data diperbarui")})}function S(){if(!t.slides.length)return'<div class="card empty">Belum ada slide materi yang diunggah.</div>';const a=t.slides[t.slideIdx]||t.slides[0],s=(t.slideIdx+1)/t.slides.length*100;return`
    <div class="card">
      <div class="row between">
        <span class="badge badge-audiensi">${i(a.category||"Materi")}</span>
        <div class="row">
          <span class="small muted">${t.slideIdx+1} / ${t.slides.length}</span>
          <button type="button" id="cl-fs" class="btn-sm">Layar Penuh</button>
        </div>
      </div>
      <div class="progress-bar"><span style="width:${s}%"></span></div>
      <div class="slide-stage" id="cl-slide-stage">
        <div>
          <h2>${i(a.title)}</h2>
          <ul class="slide-bullets">
            ${(Array.isArray(a.bullets)?a.bullets:[]).map(e=>`<li>${i(e)}</li>`).join("")}
          </ul>
          ${p(a.image_url)?`<img class="slide-img" src="${i(p(a.image_url))}" alt="${i(a.title)}" />`:""}
          ${a.caption?`<div class="small muted" style="margin-top:6px;">${i(a.caption)}</div>`:""}
        </div>
        <div class="row between" style="margin-top:16px;">
          <button type="button" id="cl-prev" ${t.slideIdx===0?"disabled":""}>← Sebelumnya</button>
          <button type="button" id="cl-next" class="btn-primary" ${t.slideIdx===t.slides.length-1?"disabled":""}>Berikutnya →</button>
        </div>
      </div>
    </div>
  `}function P(a){const s=localStorage.getItem(`audiensi_att_${t.deck.id}`);return`
    <div class="card">
      <div class="row between" style="margin-bottom:8px;">
        <h3 style="margin:0;">Form Daftar Hadir</h3>
        <span class="badge ${a?"badge-tm_live":"badge-tm_final"}">${a?"Sedang Dibuka":"Ditutup"}</span>
      </div>
      ${s?`<div class="card-soft small" style="margin-bottom:10px;border-color:var(--ok);">Kehadiran terakhir dari perangkat ini tercatat atas nama: <strong>${i(s)}</strong>.</div>`:""}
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
        <h3 style="margin:0;">Peserta Tercatat (${t.attendance.length})</h3>
        <button type="button" id="cl-refresh" class="btn-sm">Refresh</button>
      </div>
      ${t.attendance.length?`
        <div class="table-wrap">
          <table class="data">
            <thead><tr><th>Waktu</th><th>Nama</th><th>Klub / Instansi</th><th>Jabatan</th></tr></thead>
            <tbody>
              ${t.attendance.map(e=>`
                <tr>
                  <td class="small muted">${i(q(e.checkin_at))}</td>
                  <td><strong>${i(e.nama)}</strong></td>
                  <td>${i(e.klub_instansi)}</td>
                  <td>${i(e.jabatan)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty small">Belum ada peserta tercatat.</div>'}
    </div>
  `}function K(a,s){return`
    <div class="card">
      <div class="row between" style="margin-bottom:8px;">
        <h3 style="margin:0;">Ajukan Pertanyaan</h3>
        <span class="badge ${s?"badge-tm_live":"badge-tm_final"}">${s?"Sesi Dibuka":"Ditutup"}</span>
      </div>
      ${s?`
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
      ${a.length?a.map(e=>`
        <div class="card-soft" style="margin-bottom:10px;">
          <div class="row" style="gap:6px;margin-bottom:6px;">
            <span class="badge">${i(e.kategori)}</span>
            ${y(e.status)}
          </div>
          <div><strong>${i(e.penanya_nama||"Peserta")}</strong> <span class="muted small">(${i(e.penanya_klub||"-")})</span></div>
          <p style="margin:6px 0;">${i(e.pertanyaan)}</p>
          ${e.isi_menjadi?`<div class="box-after"><div class="box-label">Jawaban Panitia</div>${i(e.isi_menjadi)}</div>`:""}
        </div>
      `).join(""):'<div class="empty small">Belum ada pertanyaan yang ditampilkan.</div>'}
    </div>
  `}function M(a){return`
    <div class="card">
      <h3 style="margin-bottom:10px;">Keputusan Final (Semula → Menjadi)</h3>
      ${a.length?a.map(s=>`
        <div class="card-soft" style="margin-bottom:10px;${s.is_highlighted?"border-color:var(--accent);":""}">
          <div class="row" style="gap:6px;margin-bottom:6px;">
            <span class="badge">${i(s.kategori)}</span>
            ${y(s.status)}
            ${s.is_highlighted?'<span class="badge badge-tm_final">Keputusan Utama</span>':""}
          </div>
          <div style="font-weight:700;font-size:1.02rem;">${i(s.judul||"Keputusan")}</div>
          <div class="compare">
            <div class="box-before"><div class="box-label">Semula</div>${i(s.isi_semula||"-")}</div>
            <div class="box-after"><div class="box-label">Menjadi</div>${i(s.isi_menjadi||"-")}</div>
          </div>
          <div class="small muted" style="margin-top:6px;">PIC: ${i(s.pic||"-")}</div>
        </div>
      `).join(""):'<div class="empty small">Belum ada keputusan final yang dicatat.</div>'}
    </div>
  `}function H(a,s){return`
    <div class="card">
      <h3 style="margin-bottom:10px;">Tindak Lanjut / Action Items (${a.length})</h3>
      ${a.length?a.map(e=>`
        <div class="card-soft" style="margin-bottom:8px;">
          <div class="row between">
            <strong>${i(e.judul||e.kategori)}</strong>
            ${y(e.status)}
          </div>
          <p style="margin:6px 0 4px;">${i(e.isi_menjadi||e.isi_semula||"-")}</p>
          <div class="small muted">PIC: ${i(e.pic||"-")}</div>
        </div>
      `).join(""):'<div class="empty small">Belum ada daftar tindak lanjut.</div>'}
    </div>

    <div class="card">
      <h3 style="margin-bottom:10px;">Lampiran Dokumen (${s.length})</h3>
      ${s.length?s.map(e=>`
        <div class="card-soft row between" style="margin-bottom:8px;">
          <strong>${i(e.name||"Dokumen")}</strong>
          ${p(e.url)?`<a class="btn btn-sm btn-primary" href="${i(p(e.url))}" target="_blank" rel="noopener">Buka / Unduh</a>`:'<span class="small muted">URL tidak valid</span>'}
        </div>
      `).join(""):'<div class="empty small">Belum ada dokumen lampiran.</div>'}
    </div>
  `}A();
