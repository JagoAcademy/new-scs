import"./modulepreload-polyfill-3cfb730f.js";import{k as _,m as f,e as a,f as g,j as I,n as u,g as b}from"./event-audiensi-common-8a800d35.js";import{s as c}from"./supabase-d7f51e06.js";const h=document.getElementById("paper-root"),y=document.getElementById("chk-slides"),T=document.getElementById("back-link");let n={deck:null,items:[],attendance:[],includeSlides:!1};document.getElementById("btn-print").addEventListener("click",()=>window.print());y.addEventListener("change",()=>{n.includeSlides=y.checked,$()});async function j(){const e=_();if(!e){h.innerHTML='<p>Parameter <code>?slug=</code> belum diberikan. <a href="/event-audiensi-client.html">Pilih dari daftar event</a>.</p>';return}T.href=`/event-audiensi-client.html?slug=${encodeURIComponent(e)}`;const{data:s,error:r}=await c.from("event_audiensi_decks").select("*").eq("slug",e).maybeSingle();if(r||!s){h.innerHTML="<p>Dokumen tidak ditemukan atau belum dipublikasikan.</p>";return}const[l,o]=await Promise.all([c.from("event_audiensi_items").select("*").eq("deck_id",s.id).order("sort_order",{ascending:!0}).order("created_at",{ascending:!0}),c.from("v_audiensi_attendance_public").select("id,phase,nama,klub_instansi,jabatan,checkin_at").eq("deck_id",s.id).order("checkin_at",{ascending:!0})]);n.deck=s,n.items=l.data||[],n.attendance=o.data||[],document.title=`Berita Acara - ${s.title}`,$()}function $(){var p;const e=n.deck;if(!e)return;const s=n.items.filter(t=>t.item_type==="decision"),r=n.items.filter(t=>t.item_type==="action_item"),l=n.items.filter(t=>t.item_type==="qa"),o=Array.isArray(e.signers_json)?e.signers_json:[],m=Array.isArray(e.slides_json)?e.slides_json:[],v=e.stage==="audiensi"?"BERITA ACARA AUDIENSI":"BERITA ACARA TECHNICAL MEETING",k=((p=f[e.stage])==null?void 0:p.label)||e.stage;h.innerHTML=`
    <div class="kop">
      <div>
        <h1>F1SWIMMING</h1>
        <div class="org">PT Teknologi Prestasi Indonesia · Platform &amp; Manajemen Kompetisi Renang</div>
      </div>
      <div class="org" style="text-align:right;">
        <div><strong>Status:</strong> ${a(k)}</div>
        ${e.locked_at?`<div><strong>Disahkan:</strong> ${a(g(e.locked_at))} WIB</div>`:""}
      </div>
    </div>

    <div class="ba-title">
      <h2>${a(v)}</h2>
      <div style="font-size:.9rem;margin-top:4px;">Nomor: ${a(e.no_berita_acara||"-")}</div>
    </div>

    <table class="ba-meta">
      <tr><td style="width:170px;"><strong>Nama Event</strong></td><td>: ${a(e.event_name||e.title)}</td></tr>
      <tr><td><strong>Agenda / Judul</strong></td><td>: ${a(e.title)}</td></tr>
      <tr><td><strong>Instansi / Peserta</strong></td><td>: ${a(e.instansi_tujuan||"-")}</td></tr>
      <tr><td><strong>Hari, Tanggal &amp; Jam</strong></td><td>: ${a(I(e.meeting_at))}</td></tr>
      <tr><td><strong>Tempat / Venue</strong></td><td>: ${a(e.venue||"-")}</td></tr>
    </table>

    <div class="ba-section">
      <h3>I. Ringkasan Pertemuan</h3>
      <p style="margin:0;font-size:.9rem;">${a(e.ringkasan||"Pertemuan dilaksanakan untuk membahas teknis penyelenggaraan serta kesepakatan bersama para pihak.")}</p>
    </div>

    <div class="ba-section">
      <h3>II. Keputusan Final (Perubahan: Semula → Menjadi)</h3>
      ${s.length?`
        <table class="ba-table">
          <thead><tr><th style="width:32px;">No</th><th style="width:130px;">Kategori / Judul</th><th>Semula</th><th>Menjadi</th><th style="width:92px;">PIC / Status</th></tr></thead>
          <tbody>
            ${s.map((t,i)=>{var d;return`
              <tr>
                <td>${i+1}</td>
                <td><strong>${a(t.judul||"-")}</strong><br/><span style="font-size:.76rem;color:#475569;">${a(t.kategori)}</span></td>
                <td>${a(t.isi_semula||"-")}</td>
                <td>${a(t.isi_menjadi||"-")}</td>
                <td>${a(t.pic||"-")}<br/><strong>${a(((d=u[t.status])==null?void 0:d.label)||t.status)}</strong></td>
              </tr>
            `}).join("")}
          </tbody>
        </table>
      `:'<p style="font-size:.86rem;color:#475569;">Tidak ada perubahan atau keputusan tambahan yang dicatat.</p>'}
    </div>

    <div class="ba-section">
      <h3>III. Tindak Lanjut (Action Items)</h3>
      ${r.length?`
        <table class="ba-table">
          <thead><tr><th style="width:32px;">No</th><th style="width:140px;">Topik</th><th>Uraian Tindak Lanjut</th><th style="width:120px;">PIC</th><th style="width:90px;">Status</th></tr></thead>
          <tbody>
            ${r.map((t,i)=>{var d;return`
              <tr>
                <td>${i+1}</td>
                <td>${a(t.judul||t.kategori)}</td>
                <td>${a(t.isi_menjadi||t.isi_semula||"-")}</td>
                <td>${a(t.pic||"-")}</td>
                <td>${a(((d=u[t.status])==null?void 0:d.label)||t.status)}</td>
              </tr>
            `}).join("")}
          </tbody>
        </table>
      `:'<p style="font-size:.86rem;color:#475569;">Tidak ada daftar tindak lanjut.</p>'}
    </div>

    <div class="ba-section">
      <h3>IV. Rekap Tanya Jawab (Q&amp;A)</h3>
      ${l.length?`
        <table class="ba-table">
          <thead><tr><th style="width:32px;">No</th><th style="width:130px;">Penanya</th><th>Pertanyaan</th><th>Jawaban Resmi</th></tr></thead>
          <tbody>
            ${l.map((t,i)=>`
              <tr>
                <td>${i+1}</td>
                <td><strong>${a(t.penanya_nama||"-")}</strong><br/><span style="font-size:.76rem;">${a(t.penanya_klub||"")}</span></td>
                <td>${a(t.pertanyaan||"-")}</td>
                <td>${a(t.isi_menjadi||"-")}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `:'<p style="font-size:.86rem;color:#475569;">Tidak ada pertanyaan yang dicatat.</p>'}
    </div>

    <div class="ba-section">
      <h3>V. Lampiran Daftar Hadir (${n.attendance.length} Orang)</h3>
      ${n.attendance.length?`
        <table class="ba-table">
          <thead><tr><th style="width:32px;">No</th><th>Nama Lengkap</th><th>Klub / Instansi</th><th>Jabatan</th><th style="width:110px;">Waktu Hadir</th></tr></thead>
          <tbody>
            ${n.attendance.map((t,i)=>`
              <tr>
                <td>${i+1}</td>
                <td>${a(t.nama)}</td>
                <td>${a(t.klub_instansi)}</td>
                <td>${a(t.jabatan)}</td>
                <td>${a(g(t.checkin_at))}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `:'<p style="font-size:.86rem;color:#475569;">Belum ada daftar hadir tercatat.</p>'}
    </div>

    ${o.length?`
      <div class="ba-section">
        <h3>VI. Pengesahan</h3>
        <div class="sign-grid">
          ${o.map(t=>`
            <div class="sign-box">
              <div><strong>${a(t.role||"Penandatangan")}</strong></div>
              <div style="font-size:.78rem;color:#475569;">${a(t.org||"")}</div>
              <div class="sign-space"></div>
              <div style="border-top:1px solid #0f172a;padding-top:4px;font-weight:700;">${a(t.name||"( ........................ )")}</div>
              ${t.nip_id?`<div style="font-size:.75rem;">ID/NIP: ${a(t.nip_id)}</div>`:""}
            </div>
          `).join("")}
        </div>
      </div>
    `:""}

    ${n.includeSlides&&m.length?`
      <div class="ba-section page-break">
        <h3>VII. Lampiran Ringkasan Slide Materi</h3>
        ${m.map((t,i)=>`
          <div class="ba-slide-card">
            <div style="font-weight:700;margin-bottom:4px;">Slide ${i+1}: ${a(t.title)} <span style="font-weight:400;color:#475569;font-size:.8rem;">(${a(t.category||"Materi")})</span></div>
            <ul style="margin:4px 0 0;padding-left:18px;font-size:.85rem;">
              ${(Array.isArray(t.bullets)?t.bullets:[]).map(d=>`<li>${a(d)}</li>`).join("")}
            </ul>
            ${b(t.image_url)?`<img src="${a(b(t.image_url))}" style="max-height:180px;max-width:100%;margin-top:6px;border-radius:4px;" alt="${a(t.title)}" />`:""}
          </div>
        `).join("")}
      </div>
    `:""}
  `}j();
