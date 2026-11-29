import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as y}from"./supabase-e9059105.js";let u=null,g=null,h=[],d=null;function p(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function b(t){if(!t||typeof t!="string")return 1/0;const n=t.trim().toUpperCase().replace(/,/g,".");if(n==="NT"||n==="DQ"||n==="DNS"||n==="DNF"||!/^\d{1,2}(:\d{2})?\.\d{1,3}$/.test(n))return 1/0;let a=0,r=n;if(n.includes(":")){const c=n.split(":");a=parseInt(c[0],10),r=c[1]}const i=r.split("."),l=parseInt(i[0],10),e=i[1].padEnd(3,"0").slice(0,3),s=parseInt(e,10),o=a*60*1e3+l*1e3+s;return o>0?o:1/0}function _(t){if(!t||!t.nama)return!1;if(!d||t.id_pendaftaran&&d.ids.has(String(t.id_pendaftaran))||t.f1_id&&d.f1Ids.has(String(t.f1_id).trim().toLowerCase()))return!0;const n=String(t.nama).trim().toLowerCase();return d.names.has(n)}document.addEventListener("DOMContentLoaded",async()=>{if(u=new URLSearchParams(window.location.search).get("id"),!u){alert("ID Kejuaraan tidak ditemukan di URL!");return}await w()});async function w(){try{const[t,n,a]=await Promise.all([y.from("events").select("event_name, event_date, start_date, kota, provinsi").eq("id",u).single(),y.from("event_heats").select("*").eq("event_id",u).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0}),y.from("event_registrations").select("id, f1_id, nama_peserta, klub_asal, status_pembayaran").eq("event_id",u)]);if(t.data&&(g=t.data),n.error)throw n.error;if(h=n.data||[],!a.error&&Array.isArray(a.data)){const r=a.data.filter(e=>String(e.status_pembayaran||"").toLowerCase()==="lunas"),i=new Map,l=new Map;r.forEach(e=>{e.id&&i.set(String(e.id),e.klub_asal||""),e.nama_peserta&&l.set(String(e.nama_peserta).trim().toLowerCase(),e.klub_asal||"")}),d={ids:new Set(r.map(e=>String(e.id))),f1Ids:new Set(r.filter(e=>e.f1_id).map(e=>String(e.f1_id).trim().toLowerCase())),names:new Set(r.filter(e=>e.nama_peserta).map(e=>String(e.nama_peserta).trim().toLowerCase())),clubById:i,clubByName:l}}v()}catch(t){console.error("Gagal menarik data:",t),alert("Terjadi kesalahan saat memuat data: "+t.message)}}function v(){const t=document.getElementById("selectEvent");t.innerHTML='<option value="">-- Pilih Lomba Untuk Dicetak --</option>',[...new Map(h.map(a=>[a.event_number,a])).values()].forEach(a=>{const r=`Event #${a.event_number}: ${a.nomor_lomba} - ${a.gender} - ${a.kelompok_umur}`;t.innerHTML+=`<option value="${a.event_number}">${p(r)}</option>`}),t.addEventListener("change",a=>{const r=a.target.value;r?(document.getElementById("emptyState").style.display="none",k(r)):(document.getElementById("emptyState").style.display="block",document.getElementById("resultTableContainer").innerHTML="")})}function k(t){const n=h.filter(i=>String(i.event_number)===String(t));if(n.length===0)return;const a=n[0];let r=[];n.forEach(i=>{(Array.isArray(i.lanes_data)?i.lanes_data:[]).forEach(e=>{if(!_(e))return;let s=e.klub||"Individu";if(d)if(e.id_pendaftaran&&d.clubById.has(String(e.id_pendaftaran)))s=d.clubById.get(String(e.id_pendaftaran))||s;else{const o=String(e.nama).trim().toLowerCase();d.clubByName.has(o)&&(s=d.clubByName.get(o)||s)}r.push({...e,klub:s,asal_heat:i.heat_number})})}),r.sort((i,l)=>{const e=String(i.waktu_tempuh||"NT").trim().toUpperCase(),s=String(l.waktu_tempuh||"NT").trim().toUpperCase(),o=b(e),c=b(s),m=o===1/0,f=c===1/0;return m&&!f?1:!m&&f?-1:m&&f?e==="DQ"&&s!=="DQ"?1:e!=="DQ"&&s==="DQ"?-1:String(i.nama).localeCompare(String(l.nama),"id"):o-c}),S(r,a)}function S(t,n){const a=document.getElementById("resultTableContainer");let r="";t.length===0?r=`
            <tr>
                <td colspan="5" style="text-align: center; padding: 24px; color: #64748b; font-weight: bold;">
                    Tidak ada peserta aktif pada nomor lomba ini.
                </td>
            </tr>
        `:t.forEach((e,s)=>{const o=s+1;let c=o,m="";b(String(e.waktu_tempuh||""))===1/0?(c="-",m="color: #94a3b8;"):o===1?m="font-weight: 900; background-color: #fef3c7;":o===2?m="font-weight: 900; background-color: #f1f5f9;":o===3&&(m="font-weight: 900; background-color: #ffedd5;"),r+=`
                <tr>
                    <td style="text-align: center; width: 50px; ${m}">${c}</td>
                    <td style="font-weight: bold; text-transform: uppercase;">${p(e.nama)}</td>
                    <td style="text-transform: uppercase; font-size: 0.85em;">${p(e.klub)}</td>
                    <td style="text-align: center;">Seri/Heat ${e.asal_heat} / L${e.lane}</td>
                    <td style="text-align: center; font-family: monospace; font-weight: bold;">
                        ${p(e.waktu_tempuh||"NT")}
                    </td>
                </tr>
            `});const i=(g==null?void 0:g.event_name)||"",l=`
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 8px; margin-bottom: 16px;">
            <span style="font-size: 0.75rem; font-weight: 900; text-transform: uppercase; color: #334155;">${p(i)}</span>
            <span style="font-family: monospace; font-size: 0.75rem; font-weight: 900; color: #475569;">f1swimming.com</span>
        </div>

        <div style="text-align: center; margin-bottom: 20px; text-transform: uppercase;">
            <h2 style="font-size: 1.5rem; font-weight: 900; margin: 0;">OFFICIAL RESULT</h2>
            <h3 style="font-size: 1.1rem; font-weight: bold; margin: 5px 0;">EVENT #${n.event_number}: ${p(n.nomor_lomba)} - ${p(n.gender)}</h3>
            <p style="font-size: 0.9rem; color: #475569;">Kelompok Umur: ${p(n.kelompok_umur)}</p>
        </div>
        
        <table class="screen-table">
            <thead>
                <tr>
                    <th style="text-align: center;">Rank</th>
                    <th>Nama Perenang</th>
                    <th>Klub</th>
                    <th style="text-align: center;">Seri/Heat / Lane</th>
                    <th style="text-align: center;">Catatan Waktu</th>
                </tr>
            </thead>
            <tbody>
                ${r}
            </tbody>
        </table>
        
        <div style="margin-top: 40px; display: flex; justify-content: space-between; font-size: 0.85rem;">
            <div>
                <p><strong>Dicetak pada:</strong> ${new Date().toLocaleString("id-ID")}</p>
            </div>
            <div style="text-align: center; width: 220px;">
                <p style="font-weight: bold;">Referee / Hakim Utama</p>
                <br><br><br>
                <p style="border-top: 1px solid black; padding-top: 5px;">( ........................................ )</p>
            </div>
        </div>
    `;a.innerHTML=l}
