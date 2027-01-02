import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as C}from"./supabase-d7f51e06.js";let I=null,F=null,K=!1,U="",p=null,R=[],at=[],_=[],V=new Set,z=0,M={type:"club",clubKey:null,mode:"ALL"};function r(t){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",minimumFractionDigits:0,maximumFractionDigits:0}).format(Number(t)||0)}function u(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Lt(t){return encodeURIComponent(String(t||"")).replace(/'/g,"%27")}function G(t,e=!1){if(!t)return"-";const n=new Date(t);if(isNaN(n.getTime()))return String(t);const o={day:"numeric",month:"long",year:"numeric"};return e&&(o.weekday="long"),n.toLocaleDateString("id-ID",o)}function gt(t){const e=String(t.f1_id||"").trim().toUpperCase();if(e&&e!=="ESTAFET-VVIP")return`F1:${e}`;const n=String(t.nama_peserta||"").trim().toLowerCase(),o=String(t.klub_asal||"").trim().toLowerCase(),s=String(t.kelompok_umur||"").trim().toLowerCase(),l=String(t.gender||"").trim().toLowerCase();return`GUEST:${n}|${o}|${s}|${l}`}function nt(t){return!Array.isArray(t)||t.length===0?"-":t.map(e=>typeof e=="object"&&e!==null?e.gaya:e).filter(Boolean).join(", ")||"-"}function O(t){const e=String(t||"").trim();return e==="Lunas"?{key:"LUNAS",label:"Lunas",sortOrder:1,badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-200">Lunas</span>',darkBadgeHtml:'<span class="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">Lunas</span>'}:e==="Menunggu Konfirmasi"?{key:"MENUNGGU",label:"Menunggu Konfirmasi",sortOrder:2,badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-200">Menunggu Konfirmasi</span>',darkBadgeHtml:'<span class="px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300">Menunggu Konfirmasi</span>'}:{key:"KERANJANG",label:"Belum Bayar / Keranjang",sortOrder:3,badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 text-rose-800 border border-rose-200">Belum Bayar</span>',darkBadgeHtml:'<span class="px-2 py-0.5 rounded text-[10px] font-black bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">Keranjang</span>'}}function $t(){const t=(p==null?void 0:p.config)||{},e=t.nama_bank||t.bank_name||t.bank||"",n=t.no_rekening||t.rekening||t.bank_account||"",o=t.atas_nama||t.nama_rekening||t.account_name||"";return e||n||o?`Pembayaran transfer ke: ${[e,n,o?`a.n. ${o}`:""].filter(Boolean).join(" - ")}`:t.info_pembayaran?String(t.info_pembayaran).trim():""}function At(){const t=(p==null?void 0:p.config)||{},e=[p==null?void 0:p.kota,p==null?void 0:p.provinsi].filter(Boolean).join(", ");return[t.nama_kolam||"",e].filter(Boolean).join(" - ")}function Et(){const t=(p==null?void 0:p.start_date)||(p==null?void 0:p.event_date)||(p==null?void 0:p.tanggal),e=p==null?void 0:p.end_date;return t?e&&e!==t?`${G(t)} s/d ${G(e)}`:G(t,!0):""}function tt(t,e,n=!1){const o=new Date().getFullYear(),s=String(I||"EV").replace(/[^a-zA-Z0-9]/g,"").slice(0,6).toUpperCase()||"EV";if(n)return`RKP/${o}/${s}/ALL`;const l=String(t||"CLUB").replace(/[^a-zA-Z0-9]/g,"").slice(0,6).toUpperCase()||"CLUB";return`${e==="LUNAS"?"KWT":e==="UNPAID"?"TAG":"INV"}/${o}/${s}/${l}`}function Y(t){const e=t.menungguRp+t.keranjangRp;return t.lunasRp>0&&e===0&&t.unpaidAthletes.size===0?{key:"LUNAS",label:"LUNAS",stampClass:"border-emerald-600 text-emerald-700 bg-emerald-50",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-200">LUNAS</span>'}:t.lunasRp>0&&(e>0||t.unpaidAthletes.size>0)?{key:"SEBAGIAN",label:"SEBAGIAN LUNAS",stampClass:"border-blue-600 text-blue-700 bg-blue-50",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-blue-100 text-blue-800 border border-blue-200">SEBAGIAN LUNAS</span>'}:t.menungguRp>0&&t.keranjangRp===0?{key:"MENUNGGU",label:"MENUNGGU VERIFIKASI",stampClass:"border-amber-600 text-amber-700 bg-amber-50",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-200">MENUNGGU VERIFIKASI</span>'}:{key:"BELUM",label:"BELUM LUNAS",stampClass:"border-rose-600 text-rose-700 bg-rose-50",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 text-rose-800 border border-rose-200">BELUM LUNAS</span>'}}function J(){var n,o;const t=((n=document.getElementById("filterClubRevenueStatus"))==null?void 0:n.value)||"ALL",e=(((o=document.getElementById("searchClubRevenue"))==null?void 0:o.value)||"").toLowerCase().trim();return _.filter(s=>{const l=s.menungguRp+s.keranjangRp;if(t==="LUNAS_ADA"&&s.lunasRp<=0||t==="BELUM_LUNAS"&&l<=0&&s.unpaidAthletes.size===0)return!1;if(e){const m=s.clubName.toLowerCase().includes(e),x=s.registrations.some(i=>String(i.nama_peserta||"").toLowerCase().includes(e));if(!m&&!x)return!1}return!0})}async function xt(t){if(navigator.clipboard&&window.isSecureContext)try{return await navigator.clipboard.writeText(t),!0}catch{}const e=document.createElement("textarea");e.value=t,e.style.position="fixed",e.style.left="-9999px",e.style.top="0",document.body.appendChild(e),e.focus(),e.select();let n=!1;try{n=document.execCommand("copy")}catch{n=!1}return document.body.removeChild(e),n}document.addEventListener("DOMContentLoaded",async()=>{const t=document.getElementById("btnToggleView"),e=document.getElementById("viewportMeta"),n=document.getElementById("iconDesktop"),o=document.getElementById("iconMobile");let s=localStorage.getItem("scs_desktop_mode")==="true";function l(){s?(e.setAttribute("content","width=1280"),n&&n.classList.add("hidden"),o&&o.classList.remove("hidden")):(e.setAttribute("content","width=device-width, initial-scale=1.0"),n&&n.classList.remove("hidden"),o&&o.classList.add("hidden"))}l(),t&&t.addEventListener("click",()=>{s=!s,localStorage.setItem("scs_desktop_mode",s),l()});const m=document.getElementById("btnToggleDark"),x=document.getElementById("iconMoon"),i=document.getElementById("iconSun");if((localStorage.getItem("theme")==="dark"||!("theme"in localStorage)&&window.matchMedia("(prefers-color-scheme: dark)").matches)&&(document.documentElement.classList.add("dark"),x&&x.classList.add("hidden"),i&&i.classList.remove("hidden")),m&&m.addEventListener("click",()=>{document.documentElement.classList.toggle("dark");const d=document.documentElement.classList.contains("dark");localStorage.setItem("theme",d?"dark":"light"),x&&x.classList.toggle("hidden",d),i&&i.classList.toggle("hidden",!d)}),I=new URLSearchParams(window.location.search).get("id"),!I){alert("ID Event tidak ditemukan! Mengembalikan ke Dashboard Utama."),window.location.replace("/dashboard.html");return}const a=document.getElementById("btnBackToEvent");a&&(a.href=`/event-dashboard.html?id=${I}`);try{const{data:{session:d}}=await C.auth.getSession();if(!d){alert("Akses ditolak! Silakan login terlebih dahulu."),window.location.replace("/auth.html");return}F=d.user.id;const h=d.user.email,{data:c,error:b}=await C.from("events").select("*").eq("id",I).single();if(b||!c)throw new Error("Event tidak ditemukan.");if(p=c,c.owner_id===F)K=!0;else if(c.club_id){const{data:T}=await C.from("clubs").select("owner_id").eq("id",c.club_id).maybeSingle();T&&T.owner_id===F&&(K=!0)}let y=!1,w="Kolaborator";const{data:N}=await C.from("event_collaborators").select("id, role").eq("event_id",I).eq("user_id",F).maybeSingle();if(N&&(y=!0,w=N.role||"Kolaborator"),!(K||y||h==="radityaraja@gmail.com")){alert("🛑 Akses Ditolak! Hanya pembuat event dan kolaborator terdaftar yang dapat melihat cashflow event ini."),window.location.replace("/dashboard.html");return}U=c.event_name,document.getElementById("cfEventName").innerText=c.event_name,document.getElementById("cfEventSubdomain").innerText=`${c.subdomain}.f1swimming.com`;const f=document.getElementById("roleBadge"),L=document.getElementById("sectionInputCashflow"),B=document.getElementById("collabReadOnlyNotice"),$=document.getElementById("thAksiCashflow");K?(f.innerText="👑 Event Maker (Full Akses)",f.className="px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800",L.classList.remove("hidden"),$.classList.remove("hidden"),document.getElementById("cfTanggal").value=new Date().toISOString().split("T")[0]):(f.innerText=`👁️ Mode Lihat (${w})`,f.className="px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800",L.classList.add("hidden"),$.classList.add("hidden"),B.classList.remove("hidden")),document.getElementById("filterTipeCashflow").addEventListener("change",et),document.getElementById("searchCashflow").addEventListener("input",et),document.getElementById("filterClubRevenueStatus").addEventListener("change",W),document.getElementById("searchClubRevenue").addEventListener("input",W),It(),K&&Tt(),_t(),await Bt(),await ot()}catch(d){alert("Gagal memuat halaman cashflow: "+d.message)}});async function Bt(){const t=document.getElementById("clubRevenueTableBody");try{const{data:e,error:n}=await C.from("event_registrations").select("id, f1_id, nama_peserta, klub_asal, kelompok_umur, gender, nomor_lomba, total_biaya, status_pembayaran, created_at").eq("event_id",I).order("created_at",{ascending:!1});if(n)throw n;at=e||[],Nt(),ht(),W()}catch(e){t&&(t.innerHTML=`<tr><td colspan="8" class="p-8 text-center text-red-500 font-bold">Gagal memuat data pendaftaran atlet: ${u(e.message)}</td></tr>`)}}function Nt(){let t=0,e=0;const n=new Set;let o=0;const s=new Set;let l=0,m=0;const x=new Set;let i=0,k=0;const a=new Map;at.forEach(g=>{const f=Number(g.total_biaya)||0,B=(Array.isArray(g.nomor_lomba)?g.nomor_lomba:[]).length,$=gt(g),T=String(g.gender||"").trim()==="Regu/Tim"||String(g.f1_id||"").trim().toUpperCase()==="ESTAFET-VVIP",j=String(g.status_pembayaran||"").trim(),D=j==="Lunas",v=j==="Menunggu Konfirmasi";D?(t+=f,e+=B,n.add($),T||(i+=B)):v?(o+=f,s.add($),T||(i+=B)):(l+=f,m+=B,x.add($),T||(k+=B));const H=String(g.klub_asal||"").trim()||"Tanpa Nama Klub",P=H.toLowerCase();a.has(P)||a.set(P,{clubKey:P,clubName:H,uniqueAthletes:new Set,lunasAthletes:new Set,unpaidAthletes:new Set,totalNomor:0,lunasNomor:0,menungguNomor:0,keranjangNomor:0,lunasRp:0,menungguRp:0,keranjangRp:0,totalRp:0,registrations:[]});const A=a.get(P);A.uniqueAthletes.add($),A.totalNomor+=B,A.totalRp+=f,A.registrations.push(g),D?(A.lunasRp+=f,A.lunasNomor+=B,A.lunasAthletes.add($)):v?(A.menungguRp+=f,A.menungguNomor+=B,A.unpaidAthletes.add($)):(A.keranjangRp+=f,A.keranjangNomor+=B,A.unpaidAthletes.add($))}),z=t,document.getElementById("statKuotaTerjualRp").innerText=r(t);let d=`${n.size} atlet • ${e} nomor lunas`;o>0&&(d+=` (+ ${r(o)} menunggu konfirmasi)`),document.getElementById("statKuotaTerjualSub").innerText=d,document.getElementById("statKuotaKeranjangRp").innerText=r(l),document.getElementById("statKuotaKeranjangSub").innerText=`${x.size} atlet • ${m} nomor di keranjang`;const h=Array.isArray(p==null?void 0:p.config_gaya)?p.config_gaya:[],c=Array.isArray(p==null?void 0:p.config_ku)?p.config_ku:[],b=(p==null?void 0:p.config)||{};let y=0;h.forEach(g=>{(Array.isArray(g.jarak)?g.jarak:[]).forEach(L=>{if(L.aktif===!1)return;const B=Number(L.kuota||0);if(B<=0)return;if((L.tipe_kuota||"per_ku_gender")==="total_nomor")y+=B;else{const T=Array.isArray(L.blacklist_ku)?L.blacklist_ku.map(v=>String(v||"").trim().toLowerCase()):[],j=c.filter(v=>!T.includes(String(v.nama||"").trim().toLowerCase())),D=j.length>0?j.length:1;y+=B*D*2}})});let w=Number(b.tarif_tambahan??b.biaya_normal??0)||0;if(w<=0&&Array.isArray(b.tarif_individu)&&b.tarif_individu.length>0){const g=b.tarif_individu.map(f=>({qty:Number(f.qty)||0,price:Number(f.price)||0})).filter(f=>f.qty>0&&f.price>0).sort((f,L)=>f.qty-L.qty);g.length>0&&(w=Math.round(g[0].price/g[0].qty))}const N=document.getElementById("statKuotaBisaDijualRp"),S=document.getElementById("statKuotaBisaDijualSub");if(y>0){const g=Math.max(0,y-i),f=g*w;N.innerText=r(f);let L=`Sisa ${g} dari ${y} slot (@ ${r(w)})`;k>0&&(L+=` • ${k} di keranjang`),S.innerText=L}else N.innerText=r(0),S.innerText="Kuota nomor belum diatur di Settings Lomba";_=Array.from(a.values()).sort((g,f)=>f.lunasRp!==g.lunasRp?f.lunasRp-g.lunasRp:f.totalRp!==g.totalRp?f.totalRp-g.totalRp:g.clubName.localeCompare(f.clubName,"id"))}window.toggleClubDetail=function(t){const e=decodeURIComponent(t);V.has(e)?V.delete(e):V.add(e),W()};function W(){const t=document.getElementById("clubRevenueTableBody"),e=document.getElementById("clubRevenueTableFoot"),n=document.getElementById("clubRevenueSummaryBadge");if(!t||!e)return;const o=J();if(n&&(n.innerText=`${o.length} Klub`),o.length===0){t.innerHTML='<tr><td colspan="8" class="p-8 text-center text-slate-400 font-bold">Belum ada data pendaftaran atlet/klub yang sesuai.</td></tr>',e.innerHTML="";return}let s=0,l=0,m=0,x=0,i=0,k="";o.forEach((a,d)=>{const h=a.uniqueAthletes.size,c=a.menungguRp+a.keranjangRp,b=V.has(a.clubKey),y=Lt(a.clubKey),w=a.registrations.filter(S=>String(S.status_pembayaran||"").trim()==="Lunas").length,N=a.registrations.length-w;if(s+=h,l+=a.totalNomor,m+=a.lunasRp,x+=c,i+=a.totalRp,k+=`
            <tr onclick="window.toggleClubDetail('${y}')" class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors cursor-pointer">
                <td class="p-4 text-xs font-mono font-bold text-slate-400">${d+1}</td>
                <td class="p-4">
                    <div class="flex items-center gap-2">
                        <span class="text-xs font-black text-slate-800 dark:text-slate-100">${u(a.clubName)}</span>
                        <span class="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 px-2 py-0.5 rounded-md border border-indigo-100 dark:border-indigo-800">
                            ${b?"Tutup ▲":"Detail Atlet ▾"}
                        </span>
                    </div>
                </td>
                <td class="p-4 text-center">
                    <span class="inline-block px-2.5 py-1 rounded-lg text-xs font-black bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                        ${h} Atlet
                    </span>
                    <div class="text-[10px] text-slate-400 mt-1 font-medium">
                        ${a.lunasAthletes.size} Lunas${a.unpaidAthletes.size>0?` • ${a.unpaidAthletes.size} Belum`:""}
                    </div>
                </td>
                <td class="p-4 text-center text-xs font-bold text-slate-600 dark:text-slate-300">${a.totalNomor} Nomor</td>
                <td class="p-4 text-right font-mono text-sm font-black text-emerald-600 dark:text-emerald-400">${r(a.lunasRp)}</td>
                <td class="p-4 text-right font-mono text-xs font-bold ${c>0?"text-amber-600 dark:text-amber-400":"text-slate-400"}">${r(c)}</td>
                <td class="p-4 text-right font-mono text-sm font-black text-slate-800 dark:text-slate-100">${r(a.totalRp)}</td>
                <td class="p-4 text-center">
                    <button type="button" onclick="event.stopPropagation(); window.openClubInvoice('${y}', 'ALL')" class="px-2.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/40 hover:bg-blue-600 hover:text-white text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[11px] font-black transition cursor-pointer">
                        🖨️ Nota
                    </button>
                </td>
            </tr>
        `,b){const S=a.registrations.map(g=>{const f=O(g.status_pembayaran),L=nt(g.nomor_lomba);return`
                    <tr class="border-b border-slate-200/60 dark:border-slate-700/60 last:border-0">
                        <td class="py-2 px-3 text-xs font-bold text-slate-800 dark:text-slate-200">
                            ${u(g.nama_peserta)}
                            <span class="ml-1.5 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300">${u(g.f1_id||"TAMU")}</span>
                        </td>
                        <td class="py-2 px-3 text-[11px] text-slate-500 dark:text-slate-400">${u(g.kelompok_umur||"-")} • ${u(g.gender||"-")}</td>
                        <td class="py-2 px-3 text-[11px] text-slate-600 dark:text-slate-300 whitespace-normal max-w-xs">${u(L)}</td>
                        <td class="py-2 px-3 text-center">${f.darkBadgeHtml}</td>
                        <td class="py-2 px-3 text-right font-mono text-xs font-black text-slate-700 dark:text-slate-200">${r(g.total_biaya)}</td>
                    </tr>
                `}).join("");k+=`
                <tr class="bg-slate-50/80 dark:bg-slate-900/50">
                    <td colspan="8" class="p-4">
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span class="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                Dokumen Pembayaran: ${u(a.clubName)}
                            </span>
                            <div class="flex flex-wrap items-center gap-1.5">
                                <button type="button" onclick="window.openClubInvoice('${y}', 'ALL')" class="px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white text-[11px] font-black cursor-pointer">
                                    🖨️ Nota Gabungan (${a.registrations.length})
                                </button>
                                <button type="button" onclick="window.openClubInvoice('${y}', 'LUNAS')" ${w===0?"disabled":""} class="px-2.5 py-1.5 rounded-lg ${w>0?"bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer":"bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"} text-[11px] font-black">
                                    ✅ Kwitansi Lunas (${w})
                                </button>
                                <button type="button" onclick="window.openClubInvoice('${y}', 'UNPAID')" ${N===0?"disabled":""} class="px-2.5 py-1.5 rounded-lg ${N>0?"bg-rose-600 hover:bg-rose-700 text-white cursor-pointer":"bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"} text-[11px] font-black">
                                    ⏳ Invoice Belum Bayar (${N})
                                </button>
                                <button type="button" onclick="window.copyClubWaQuick('${y}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-black cursor-pointer">
                                    📋 Salin WA
                                </button>
                            </div>
                        </div>

                        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-x-auto">
                            <table class="w-full text-left">
                                <thead class="bg-slate-100/80 dark:bg-slate-900/70 text-[10px] uppercase tracking-wider text-slate-500">
                                    <tr>
                                        <th class="py-2 px-3 font-bold">Nama Atlet</th>
                                        <th class="py-2 px-3 font-bold">KU & Gender</th>
                                        <th class="py-2 px-3 font-bold">Nomor Lomba</th>
                                        <th class="py-2 px-3 font-bold text-center">Status</th>
                                        <th class="py-2 px-3 font-bold text-right">Biaya (Rp)</th>
                                    </tr>
                                </thead>
                                <tbody>${S}</tbody>
                            </table>
                        </div>
                    </td>
                </tr>
            `}}),t.innerHTML=k,e.innerHTML=`
        <tr>
            <td colspan="2" class="p-4 text-slate-700 dark:text-slate-200 uppercase tracking-wider">Total (${o.length} Klub)</td>
            <td class="p-4 text-center text-slate-800 dark:text-slate-100">${s} Atlet</td>
            <td class="p-4 text-center text-slate-700 dark:text-slate-300">${l} Nomor</td>
            <td class="p-4 text-right font-mono text-sm text-emerald-600 dark:text-emerald-400">${r(m)}</td>
            <td class="p-4 text-right font-mono text-xs text-amber-600 dark:text-amber-400">${r(x)}</td>
            <td class="p-4 text-right font-mono text-sm text-slate-900 dark:text-white">${r(i)}</td>
            <td class="p-4 text-center">
                <button type="button" onclick="window.openAllClubsReport()" class="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-[10px] font-black cursor-pointer">
                    Rekap
                </button>
            </td>
        </tr>
    `}function It(){const t=document.getElementById("invoiceModal"),e=document.getElementById("btnCloseInvoiceModal"),n=document.getElementById("btnPrintAllClubsReport"),o=document.getElementById("btnTriggerPrintInvoice"),s=document.getElementById("btnCopyInvoiceWa"),l=document.getElementById("invoiceCustomIssuer"),m=document.getElementById("invoiceCustomNote");if(!t)return;const x=()=>{t.classList.add("hidden"),document.body.classList.remove("invoice-modal-open")};e==null||e.addEventListener("click",x),t.addEventListener("click",i=>{i.target===t&&x()}),document.addEventListener("keydown",i=>{i.key==="Escape"&&!t.classList.contains("hidden")&&x()}),n==null||n.addEventListener("click",()=>window.openAllClubsReport()),document.querySelectorAll("[data-inv-mode]").forEach(i=>{i.addEventListener("click",()=>{M.type==="club"&&(M.mode=i.getAttribute("data-inv-mode")||"ALL",X())})}),l==null||l.addEventListener("input",()=>X()),m==null||m.addEventListener("input",()=>X()),o==null||o.addEventListener("click",()=>{document.body.classList.add("invoice-modal-open"),window.print()}),s==null||s.addEventListener("click",async()=>{const i=St();if(!i)return;if(await xt(i)){const a=s.innerHTML;s.innerHTML="✅ Disalin!",setTimeout(()=>{s.innerHTML=a},1600)}else alert("Gagal menyalin otomatis. Silakan gunakan tombol Cetak / PDF.")})}function st(){const t=document.getElementById("invoiceCustomIssuer"),e=document.getElementById("invoiceCustomNote");t&&!t.dataset.initialized&&(t.value=`Panitia ${U||"Event"}`,t.dataset.initialized="1"),e&&!e.dataset.initialized&&(e.value=$t(),e.dataset.initialized="1")}window.openClubInvoice=function(t,e="ALL"){const n=decodeURIComponent(t);if(!_.find(l=>l.clubKey===n)){alert("Data klub tidak ditemukan.");return}st(),M={type:"club",clubKey:n,mode:e},document.getElementById("invoiceModal").classList.remove("hidden"),document.body.classList.add("invoice-modal-open"),X()};window.openAllClubsReport=function(){if(J().length===0){alert("Belum ada data klub yang sesuai filter untuk dicetak.");return}st(),M={type:"all_clubs",clubKey:null,mode:"ALL"},document.getElementById("invoiceModal").classList.remove("hidden"),document.body.classList.add("invoice-modal-open"),X()};window.copyClubWaQuick=async function(t){const e=decodeURIComponent(t),n=_.find(l=>l.clubKey===e);if(!n)return;st();const o=kt(n,"ALL"),s=await xt(o);alert(s?`Ringkasan pembayaran "${n.clubName}" berhasil disalin untuk WhatsApp.`:"Gagal menyalin otomatis ke clipboard.")};function Rt(t){document.querySelectorAll("[data-inv-mode]").forEach(e=>{const n=e.getAttribute("data-inv-mode")===t;e.className=n?"px-3 py-1.5 rounded-lg text-[11px] font-black bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs cursor-pointer":"px-3 py-1.5 rounded-lg text-[11px] font-bold text-slate-600 dark:text-slate-300 cursor-pointer"})}function ft(t,e){return[...t.registrations.filter(o=>{const s=String(o.status_pembayaran||"").trim()==="Lunas";return e==="LUNAS"?s:e==="UNPAID"?!s:!0})].sort((o,s)=>{const l=O(o.status_pembayaran).sortOrder,m=O(s.status_pembayaran).sortOrder;return l!==m?l-m:String(o.nama_peserta||"").localeCompare(String(s.nama_peserta||""),"id")})}function X(){var T,j,D;const t=document.getElementById("invoicePrintArea"),e=document.getElementById("invoiceModalTitle"),n=document.getElementById("invoiceModalSubtitle"),o=document.getElementById("invoiceModeBar");if(!t)return;const s=(((T=document.getElementById("invoiceCustomIssuer"))==null?void 0:T.value)||"").trim()||`Panitia ${U||"Event"}`,l=(((j=document.getElementById("invoiceCustomNote"))==null?void 0:j.value)||"").trim(),m=G(new Date,!0),x=Et(),i=At(),k=p!=null&&p.subdomain?`${p.subdomain}.f1swimming.com`:"f1swimming.com";if(M.type==="all_clubs"){o==null||o.classList.add("hidden");const v=J(),H=tt("ALL","ALL",!0),P={ALL:"Semua Klub",LUNAS_ADA:"Klub dengan Pembayaran Lunas",BELUM_LUNAS:"Klub dengan Tagihan / Belum Lunas"},A=((D=document.getElementById("filterClubRevenueStatus"))==null?void 0:D.value)||"ALL",q=P[A]||"Semua Klub";e.innerText="Rekap Status Pembayaran Semua Klub",n.innerText=`${v.length} Klub • ${q}`;let lt=0,rt=0,it=0,dt=0,Q=0,ct=0,ut=0,Z=0;const yt=v.map((E,vt)=>{const pt=E.menungguRp+E.keranjangRp,wt=Y(E);return lt+=E.uniqueAthletes.size,rt+=E.lunasAthletes.size,it+=E.unpaidAthletes.size,dt+=E.totalNomor,Q+=E.lunasRp,ct+=E.menungguRp,ut+=E.keranjangRp,Z+=E.totalRp,`
                <tr class="border-b border-slate-200 text-xs">
                    <td class="py-2 px-2 text-center text-slate-500 font-mono">${vt+1}</td>
                    <td class="py-2 px-2 font-bold text-slate-900">${u(E.clubName)}</td>
                    <td class="py-2 px-2 text-center">${E.uniqueAthletes.size}<span class="block text-[10px] text-slate-500">${E.lunasAthletes.size}L / ${E.unpaidAthletes.size}B</span></td>
                    <td class="py-2 px-2 text-center">${E.totalNomor}</td>
                    <td class="py-2 px-2 text-right font-mono font-bold text-emerald-700">${r(E.lunasRp)}</td>
                    <td class="py-2 px-2 text-right font-mono font-bold ${pt>0?"text-rose-700":"text-slate-400"}">${r(pt)}</td>
                    <td class="py-2 px-2 text-right font-mono font-black text-slate-900">${r(E.totalRp)}</td>
                    <td class="py-2 px-2 text-center">${wt.badgeHtml}</td>
                </tr>
            `}).join(""),mt=ct+ut;t.innerHTML=`
            <div class="flex flex-wrap justify-between items-start gap-4 border-b-2 border-slate-900 pb-4">
                <div>
                    <p class="text-[10px] font-black tracking-widest text-slate-500 uppercase">${u(k)}</p>
                    <h1 class="text-xl sm:text-2xl font-black text-slate-900 uppercase leading-tight mt-0.5">${u(U)}</h1>
                    ${x||i?`<p class="text-xs font-semibold text-slate-600 mt-1">${u([x,i].filter(Boolean).join(" • "))}</p>`:""}
                </div>
                <div class="text-left sm:text-right">
                    <span class="inline-block px-3 py-1 rounded-md bg-slate-900 text-white text-[11px] font-black uppercase tracking-wider">REKAP STATUS PEMBAYARAN</span>
                    <p class="text-xs font-mono font-bold text-slate-700 mt-1.5">No: ${u(H)}</p>
                    <p class="text-[11px] text-slate-500">Cetak: ${u(m)}</p>
                </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center invoice-avoid-break">
                <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                    <p class="text-[10px] font-black uppercase text-slate-500">Total Klub</p>
                    <p class="text-base font-black text-slate-900 mt-0.5">${v.length}</p>
                </div>
                <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                    <p class="text-[10px] font-black uppercase text-emerald-700">Sudah Lunas</p>
                    <p class="text-sm sm:text-base font-black text-emerald-800 mt-0.5">${r(Q)}</p>
                </div>
                <div class="p-3 rounded-lg bg-rose-50 border border-rose-200">
                    <p class="text-[10px] font-black uppercase text-rose-700">Belum Lunas</p>
                    <p class="text-sm sm:text-base font-black text-rose-800 mt-0.5">${r(mt)}</p>
                </div>
                <div class="p-3 rounded-lg bg-slate-100 border border-slate-300">
                    <p class="text-[10px] font-black uppercase text-slate-600">Total Tagihan</p>
                    <p class="text-sm sm:text-base font-black text-slate-900 mt-0.5">${r(Z)}</p>
                </div>
            </div>

            <p class="text-[11px] font-semibold text-slate-600">Filter aktif: <strong>${u(q)}</strong> (L = Lunas, B = Belum Lunas / Menunggu Konfirmasi).</p>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider">
                            <th class="py-2 px-2 text-center w-8">No</th>
                            <th class="py-2 px-2">Nama Klub</th>
                            <th class="py-2 px-2 text-center">Atlet</th>
                            <th class="py-2 px-2 text-center">No.</th>
                            <th class="py-2 px-2 text-right">Lunas</th>
                            <th class="py-2 px-2 text-right">Belum Bayar</th>
                            <th class="py-2 px-2 text-right">Total</th>
                            <th class="py-2 px-2 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody>${yt}</tbody>
                    <tfoot>
                        <tr class="bg-slate-100 border-t-2 border-slate-900 text-xs font-black text-slate-900">
                            <td colspan="2" class="py-2.5 px-2 uppercase">Grand Total (${v.length} Klub)</td>
                            <td class="py-2.5 px-2 text-center">${lt}<span class="block text-[10px] font-bold text-slate-600">${rt}L / ${it}B</span></td>
                            <td class="py-2.5 px-2 text-center">${dt}</td>
                            <td class="py-2.5 px-2 text-right font-mono text-emerald-700">${r(Q)}</td>
                            <td class="py-2.5 px-2 text-right font-mono text-rose-700">${r(mt)}</td>
                            <td class="py-2.5 px-2 text-right font-mono">${r(Z)}</td>
                            <td class="py-2.5 px-2 text-center">-</td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            ${l?`
                <div class="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950 invoice-avoid-break">
                    <span class="font-black uppercase text-[10px] tracking-wider block mb-0.5">Catatan Tambahan / Info Rekening</span>
                    <p class="font-medium whitespace-pre-line">${u(l)}</p>
                </div>`:""}

            <div class="pt-4 border-t border-slate-200 flex justify-between items-end text-xs invoice-avoid-break">
                <p class="text-[10px] text-slate-500">Dokumen dicetak dari sistem f1swimming.com • ${u(m)}</p>
                <div class="text-center min-w-[160px]">
                    <p class="text-[11px] font-semibold text-slate-600">Hormat kami,</p>
                    <div class="h-12"></div>
                    <p class="font-black text-slate-900 border-t border-slate-400 pt-1">${u(s)}</p>
                </div>
            </div>
        `;return}o==null||o.classList.remove("hidden");const a=_.find(v=>v.clubKey===M.clubKey);if(!a)return;const d=M.mode||"ALL";Rt(d);const h=ft(a,d),c=tt(a.clubName,d,!1),b=a.menungguRp+a.keranjangRp;let y="NOTA / REKAP PEMBAYARAN",w=Y(a).label,N=Y(a).stampClass,S="Rincian keseluruhan atlet & nomor lomba yang sudah dibayar (Lunas) maupun yang belum dibayar / menunggu konfirmasi.";d==="LUNAS"?(y="KWITANSI PEMBAYARAN (LUNAS)",w="LUNAS",N="border-emerald-600 text-emerald-700 bg-emerald-50",S="Bukti pendaftaran yang telah dibayarkan dan terverifikasi LUNAS oleh panitia."):d==="UNPAID"&&(y="INVOICE TAGIHAN (BELUM BAYAR)",w="BELUM LUNAS",N="border-rose-600 text-rose-700 bg-rose-50",S="Rincian pendaftaran yang masih berstatus Menunggu Konfirmasi atau Belum Bayar / Keranjang."),e.innerText=`${y} — ${a.clubName}`,n.innerText=`No: ${c} • ${h.length} baris atlet ditampilkan`;const g=new Set(h.map(gt)).size;let f=0,L=0;const B=h.length===0?`<tr><td colspan="6" class="py-8 px-4 text-center text-xs font-bold text-slate-400">Tidak ada data pendaftaran pada kategori "${u(d==="LUNAS"?"Sudah Lunas":"Belum Bayar")}".</td></tr>`:h.map((v,H)=>{const P=O(v.status_pembayaran),A=Array.isArray(v.nomor_lomba)?v.nomor_lomba.length:0,q=Number(v.total_biaya)||0;return f+=A,L+=q,`
                <tr class="border-b border-slate-200 text-xs align-top">
                    <td class="py-2.5 px-2 text-center font-mono text-slate-500">${H+1}</td>
                    <td class="py-2.5 px-2">
                        <p class="font-bold text-slate-900 uppercase leading-snug">${u(v.nama_peserta)}</p>
                        <p class="text-[10px] font-mono text-slate-500 mt-0.5">ID: ${u(v.f1_id||"TAMU")}</p>
                    </td>
                    <td class="py-2.5 px-2 text-[11px] text-slate-700 whitespace-nowrap">${u(v.kelompok_umur||"-")}<span class="block text-[10px] text-slate-500">${u(v.gender||"-")}</span></td>
                    <td class="py-2.5 px-2 text-[11px] text-slate-700 leading-snug">${u(nt(v.nomor_lomba))} <span class="text-[10px] text-slate-500 font-bold">(${A} no.)</span></td>
                    <td class="py-2.5 px-2 text-center whitespace-nowrap">${P.badgeHtml}</td>
                    <td class="py-2.5 px-2 text-right font-mono font-bold text-slate-900 whitespace-nowrap">${r(q)}</td>
                </tr>
            `}).join("");let $="";d==="LUNAS"?$=`Pembayaran sebesar <strong>${r(a.lunasRp)}</strong> untuk <strong>${a.lunasAthletes.size} atlet (${a.lunasNomor} nomor)</strong> telah diterima dan terverifikasi <strong>LUNAS</strong>.${b>0?` Sisa tagihan klub yang belum lunas sebesar <strong>${r(b)}</strong>.`:""}`:d==="UNPAID"?$=`Terdapat sisa tagihan sebesar <strong>${r(b)}</strong> untuk <strong>${a.unpaidAthletes.size} atlet (${a.menungguNomor+a.keranjangNomor} nomor)</strong>${a.menungguRp>0?`, termasuk ${r(a.menungguRp)} menunggu verifikasi transfer panitia`:""}. Mohon segera menyelesaikan pembayaran/konfirmasi.`:b===0&&a.lunasRp>0?$=`Seluruh pendaftaran kontingen <strong>${u(a.clubName)}</strong> sejumlah <strong>${r(a.totalRp)}</strong> telah dibayarkan dan dinyatakan <strong>LUNAS</strong>.`:a.lunasRp>0&&b>0?$=`Sudah terbayar (Lunas): <strong>${r(a.lunasRp)}</strong>. Sisa belum dibayar / menunggu konfirmasi: <strong>${r(b)}</strong>.`:$=`Belum terdapat pembayaran terverifikasi Lunas. Total tagihan yang harus diselesaikan sebesar <strong>${r(b)}</strong>.`,t.innerHTML=`
        <!-- Header Dokumen -->
        <div class="flex flex-col sm:flex-row justify-between items-start gap-4 border-b-2 border-slate-900 pb-4">
            <div class="space-y-0.5">
                <p class="text-[10px] font-black tracking-widest text-slate-500 uppercase">${u(k)}</p>
                <h1 class="text-xl sm:text-2xl font-black text-slate-900 uppercase leading-tight">${u(U)}</h1>
                ${x||i?`<p class="text-xs font-semibold text-slate-600">${u([x,i].filter(Boolean).join(" • "))}</p>`:""}
                <p class="text-[11px] font-bold text-slate-500 pt-1">Diterbitkan oleh: ${u(s)}</p>
            </div>
            <div class="text-left sm:text-right shrink-0">
                <span class="inline-block px-3 py-1 rounded-md bg-slate-900 text-white text-[11px] font-black uppercase tracking-wider">${u(y)}</span>
                <p class="text-xs font-mono font-bold text-slate-800 mt-1.5">No: ${u(c)}</p>
                <p class="text-[11px] text-slate-500">Tanggal: ${u(m)}</p>
            </div>
        </div>

        <!-- Identitas Klub & Stempel Status -->
        <div class="flex flex-wrap justify-between items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 invoice-avoid-break">
            <div>
                <p class="text-[10px] font-black uppercase tracking-widest text-slate-500">Ditujukan Kepada Kontingen / Klub</p>
                <h2 class="text-lg font-black text-slate-900 uppercase mt-0.5">${u(a.clubName)}</h2>
                <p class="text-[11px] font-semibold text-slate-600 mt-0.5">
                    Menampilkan: ${g} Atlet (${h.length} baris registrasi) • ${f} Nomor Lomba
                </p>
            </div>
            <div class="px-4 py-2 rounded-lg border-2 font-black text-xs sm:text-sm uppercase tracking-widest ${N}">
                ${u(w)}
            </div>
        </div>

        <p class="text-[11px] text-slate-600">${u(S)}</p>

        <!-- Tabel Rincian Atlet -->
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider">
                        <th class="py-2 px-2 text-center w-8">No</th>
                        <th class="py-2 px-2">Nama Atlet &amp; ID</th>
                        <th class="py-2 px-2">KU / Gender</th>
                        <th class="py-2 px-2">Nomor Lomba</th>
                        <th class="py-2 px-2 text-center">Status</th>
                        <th class="py-2 px-2 text-right">Biaya (Rp)</th>
                    </tr>
                </thead>
                <tbody>${B}</tbody>
                ${h.length>0?`
                <tfoot>
                    <tr class="bg-slate-100 border-t-2 border-slate-900 text-xs font-black text-slate-900">
                        <td colspan="4" class="py-2.5 px-2 uppercase text-right">Subtotal Ditampilkan (${f} Nomor)</td>
                        <td class="py-2.5 px-2 text-center">${d==="LUNAS"?"LUNAS":d==="UNPAID"?"BELUM LUNAS":"SEMUA"}</td>
                        <td class="py-2.5 px-2 text-right font-mono">${r(L)}</td>
                    </tr>
                </tfoot>`:""}
            </table>
        </div>

        <!-- Ringkasan Rekonsiliasi Pembayaran Klub -->
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start pt-1 invoice-avoid-break">
            <div class="sm:col-span-7 space-y-2.5">
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                    <span class="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">Keterangan Pembayaran</span>
                    <p>${$}</p>
                </div>
                ${l?`
                <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
                    <span class="block text-[10px] font-black uppercase tracking-wider text-amber-800 mb-1">Info Rekening / Catatan Panitia</span>
                    <p class="font-semibold whitespace-pre-line">${u(l)}</p>
                </div>`:""}
            </div>

            <div class="sm:col-span-5 rounded-xl border border-slate-300 overflow-hidden text-xs">
                <div class="bg-slate-900 text-white px-3.5 py-2 text-[10px] font-black uppercase tracking-wider">
                    Ringkasan Klub Keseluruhan
                </div>
                <div class="p-3.5 space-y-2 bg-white">
                    <div class="flex justify-between gap-2">
                        <span class="text-slate-600 font-semibold">Total Tagihan Klub</span>
                        <span class="font-mono font-bold text-slate-900">${r(a.totalRp)}</span>
                    </div>
                    <div class="flex justify-between gap-2 text-emerald-700">
                        <span class="font-bold">Sudah Dibayar (Lunas)</span>
                        <span class="font-mono font-black">${r(a.lunasRp)}</span>
                    </div>
                    ${a.menungguRp>0?`
                    <div class="flex justify-between gap-2 text-amber-700">
                        <span class="font-semibold">Menunggu Konfirmasi</span>
                        <span class="font-mono font-bold">${r(a.menungguRp)}</span>
                    </div>`:""}
                    ${a.keranjangRp>0?`
                    <div class="flex justify-between gap-2 text-rose-700">
                        <span class="font-semibold">Keranjang / Belum Bayar</span>
                        <span class="font-mono font-bold">${r(a.keranjangRp)}</span>
                    </div>`:""}
                    <div class="flex justify-between gap-2 pt-2 border-t-2 border-slate-900 text-sm font-black ${b>0?"text-rose-700":"text-emerald-700"}">
                        <span>Sisa Harus Dibayar</span>
                        <span class="font-mono">${r(b)}</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Tanda Tangan -->
        <div class="pt-6 border-t border-slate-200 grid grid-cols-2 gap-6 text-center text-xs invoice-avoid-break">
            <div>
                <p class="text-[11px] font-semibold text-slate-600">Perwakilan Kontingen / Klub,</p>
                <div class="h-14"></div>
                <p class="font-black text-slate-900 border-t border-slate-400 pt-1 mx-4 sm:mx-8 uppercase">${u(a.clubName)}</p>
            </div>
            <div>
                <p class="text-[11px] font-semibold text-slate-600">Diterbitkan oleh,</p>
                <div class="h-14"></div>
                <p class="font-black text-slate-900 border-t border-slate-400 pt-1 mx-4 sm:mx-8">${u(s)}</p>
            </div>
        </div>

        <p class="text-[10px] text-center text-slate-400 pt-2">
            Dokumen ini dibuat secara otomatis oleh sistem manajemen event ${u(k)} pada ${u(m)}.
        </p>
    `}function kt(t,e="ALL"){var k,a;const n=tt(t.clubName,e,!1),o=(((k=document.getElementById("invoiceCustomIssuer"))==null?void 0:k.value)||"").trim()||`Panitia ${U||"Event"}`,s=(((a=document.getElementById("invoiceCustomNote"))==null?void 0:a.value)||"").trim(),l=t.menungguRp+t.keranjangRp,m=ft(t,e),i=[`*${e==="LUNAS"?"KWITANSI PEMBAYARAN (LUNAS)":e==="UNPAID"?"INVOICE TAGIHAN (BELUM BAYAR)":"NOTA / REKAP PEMBAYARAN"}*`,`Event: *${U}*`,`Klub: *${t.clubName}*`,`No. Ref: ${n}`,`Tanggal: ${G(new Date)}`,"","*Ringkasan Klub:*",`• Total Tagihan: ${r(t.totalRp)}`,`• Sudah Dibayar (Lunas): ${r(t.lunasRp)} (${t.lunasAthletes.size} atlet)`];return t.menungguRp>0&&i.push(`• Menunggu Konfirmasi: ${r(t.menungguRp)}`),t.keranjangRp>0&&i.push(`• Keranjang / Belum Bayar: ${r(t.keranjangRp)}`),i.push(`• *Sisa Harus Dibayar: ${r(l)}*`),i.push(""),i.push(`*Rincian Atlet (${m.length} registrasi):*`),m.length===0?i.push("(Tidak ada data pada filter ini)"):m.forEach((d,h)=>{const c=O(d.status_pembayaran).label,b=c==="Lunas"?"✅":c==="Menunggu Konfirmasi"?"⏳":"❌";i.push(`${h+1}. ${d.nama_peserta} (${d.kelompok_umur||"-"}, ${d.gender||"-"}) — ${r(d.total_biaya)} ${b} ${c}`)}),s&&(i.push(""),i.push("*Catatan / Rekening:*"),i.push(s)),i.push(""),i.push(`Salam,
${o}`),i.join(`
`)}function St(){if(M.type==="club"){const s=_.find(l=>l.clubKey===M.clubKey);return s?kt(s,M.mode):""}const t=J(),e=["*REKAP PEMBAYARAN KLUB*",`Event: *${U}*`,`Tanggal: ${G(new Date)}`,""];let n=0,o=0;return t.forEach((s,l)=>{const m=s.menungguRp+s.keranjangRp;n+=s.lunasRp,o+=m;const x=Y(s).label;e.push(`${l+1}. *${s.clubName}* (${s.uniqueAthletes.size} atlet) | Lunas: ${r(s.lunasRp)} | Belum: ${r(m)} [${x}]`)}),e.push(""),e.push(`*Total Lunas:* ${r(n)}`),e.push(`*Total Belum Lunas:* ${r(o)}`),e.join(`
`)}async function ot(){const t=document.getElementById("cashflowTableBody");try{const{data:e,error:n}=await C.from("event_cashflows").select("*").eq("event_id",I).order("tanggal",{ascending:!1}).order("id",{ascending:!1});if(n)throw n;R=e||[],ht(),et()}catch(e){t.innerHTML=`<tr><td colspan="6" class="p-8 text-center text-red-500 font-bold">Gagal memuat data cashflow: ${u(e.message)}</td></tr>`}}function ht(){let t=0,e=0;R.forEach(m=>{const x=Number(m.nominal)||0;m.tipe==="MASUK"&&(t+=x),m.tipe==="KELUAR"&&(e+=x)});const n=z+t,o=n-e;document.getElementById("statTotalMasuk").innerText=r(n);const s=document.getElementById("statRefRegistrasi");s&&(s.innerText=t>0?`Pendaftaran Lunas: ${r(z)} + Manual: ${r(t)}`:`Otomatis dari Pendaftaran Lunas: ${r(z)}`),document.getElementById("statTotalKeluar").innerText=r(e),document.getElementById("statJumlahTransaksi").innerText=`${R.length} transaksi tercatat`;const l=document.getElementById("statSaldoBersih");l.innerText=r(o),o<0?l.className="text-2xl font-black text-rose-600 dark:text-rose-400":l.className="text-2xl font-black text-blue-600 dark:text-blue-400"}function et(){const t=document.getElementById("cashflowTableBody"),e=document.getElementById("filterTipeCashflow").value,n=document.getElementById("searchCashflow").value.toLowerCase().trim(),o=R.filter(l=>{const m=e==="ALL"||l.tipe===e,x=!n||l.keterangan&&l.keterangan.toLowerCase().includes(n)||l.kategori&&l.kategori.toLowerCase().includes(n)||l.metode&&l.metode.toLowerCase().includes(n);return m&&x});if(o.length===0){const l=K?6:5;t.innerHTML=`<tr><td colspan="${l}" class="p-8 text-center text-slate-400 font-bold">Belum ada catatan arus kas yang sesuai.</td></tr>`;return}let s="";o.forEach(l=>{const m=l.tipe==="MASUK",x=m?'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 mr-1.5">MASUK</span>':'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 mr-1.5">KELUAR</span>',i=m?"text-emerald-600 dark:text-emerald-400 font-mono font-black":"text-rose-600 dark:text-rose-400 font-mono font-black",k=m?"+ ":"- ",a=l.bukti_url?`<a href="${u(l.bukti_url)}" target="_blank" class="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded-lg text-[11px] font-bold hover:bg-blue-600 hover:text-white transition">📄 Lihat</a>`:'<span class="text-xs text-slate-400">-</span>',d=K?`<td class="p-4 text-center space-x-1.5">
                    <button onclick="window.editCashflow(${l.id})" class="px-2.5 py-1 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 rounded-lg text-xs font-bold hover:bg-amber-500 hover:text-white transition cursor-pointer">✏️</button>
                    <button onclick="window.deleteCashflow(${l.id})" class="px-2.5 py-1 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 rounded-lg text-xs font-bold hover:bg-red-600 hover:text-white transition cursor-pointer">🗑️</button>
               </td>`:"";s+=`
            <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                <td class="p-4 text-xs font-mono font-bold text-slate-600 dark:text-slate-300">${u(l.tanggal)}</td>
                <td class="p-4">
                    <div class="flex items-center">
                        ${x}
                        <span class="text-xs font-extrabold text-slate-700 dark:text-slate-200">${u(l.kategori)}</span>
                    </div>
                    <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 whitespace-normal max-w-md">${u(l.keterangan)}</p>
                </td>
                <td class="p-4 text-xs font-bold text-slate-600 dark:text-slate-300">${u(l.metode||"-")}</td>
                <td class="p-4 text-center">${a}</td>
                <td class="p-4 text-right text-sm ${i}">${k}${r(l.nominal)}</td>
                ${d}
            </tr>
        `}),t.innerHTML=s}function Tt(){const t=document.getElementById("formCashflow"),e=document.getElementById("btnSubmitCashflow");document.getElementById("btnCancelEdit").addEventListener("click",bt),t.addEventListener("submit",async o=>{if(o.preventDefault(),!K){alert("Hanya pembuat event yang dapat mengisi atau mengubah data cashflow.");return}const s=document.getElementById("editCashflowId").value,l=document.getElementById("cfTanggal").value,m=document.getElementById("cfTipe").value,x=document.getElementById("cfKategori").value,i=document.getElementById("cfKeterangan").value.trim(),k=parseFloat(document.getElementById("cfNominal").value),a=document.getElementById("cfMetode").value,d=document.getElementById("cfBuktiFile").files[0];if(!l||!i||isNaN(k)||k<=0){alert("Lengkapi tanggal, keterangan, dan nominal yang valid.");return}if(d&&d.size>2*1024*1024){alert("Ukuran file bukti maksimal 2MB.");return}e.disabled=!0,e.innerText="⏳ Menyimpan...";try{let h=null;if(s){const b=R.find(y=>String(y.id)===String(s));h=b?b.bukti_url:null}if(d){const b=d.name.split(".").pop(),y=`cashflow_${I}_${Date.now()}.${b}`,{error:w}=await C.storage.from("bukti-transaksi").upload(y,d);if(w)throw w;const{data:N}=C.storage.from("bukti-transaksi").getPublicUrl(y);h=N.publicUrl}const c={event_id:I,tanggal:l,tipe:m,kategori:x,keterangan:i,nominal:k,metode:a,bukti_url:h};if(s){const{error:b}=await C.from("event_cashflows").update(c).eq("id",s).eq("event_id",I);if(b)throw b}else{c.created_by=F;const{error:b}=await C.from("event_cashflows").insert([c]);if(b)throw b}bt(),await ot()}catch(h){alert("Gagal menyimpan transaksi: "+h.message)}finally{e.disabled=!1,e.innerText=document.getElementById("editCashflowId").value?"💾 Simpan Perubahan":"💾 Simpan Transaksi"}})}function bt(){document.getElementById("editCashflowId").value="",document.getElementById("cfTanggal").value=new Date().toISOString().split("T")[0],document.getElementById("cfTipe").value="MASUK",document.getElementById("cfKategori").value="Pendaftaran Peserta",document.getElementById("cfKeterangan").value="",document.getElementById("cfNominal").value="",document.getElementById("cfMetode").value="Transfer Bank",document.getElementById("cfBuktiFile").value="",document.getElementById("formCashflowTitle").innerHTML="<span>➕</span> Catat Arus Kas Event",document.getElementById("btnSubmitCashflow").innerText="💾 Simpan Transaksi",document.getElementById("btnCancelEdit").classList.add("hidden")}window.editCashflow=function(t){if(!K)return;const e=R.find(n=>String(n.id)===String(t));e&&(document.getElementById("editCashflowId").value=e.id,document.getElementById("cfTanggal").value=e.tanggal,document.getElementById("cfTipe").value=e.tipe,document.getElementById("cfKategori").value=e.kategori,document.getElementById("cfKeterangan").value=e.keterangan,document.getElementById("cfNominal").value=e.nominal,document.getElementById("cfMetode").value=e.metode||"Transfer Bank",document.getElementById("cfBuktiFile").value="",document.getElementById("formCashflowTitle").innerHTML="<span>✏️</span> Edit Transaksi Cashflow",document.getElementById("btnSubmitCashflow").innerText="💾 Simpan Perubahan",document.getElementById("btnCancelEdit").classList.remove("hidden"),document.getElementById("sectionInputCashflow").scrollIntoView({behavior:"smooth"}))};window.deleteCashflow=async function(t){if(K&&confirm("Yakin ingin menghapus catatan transaksi ini?"))try{const{error:e}=await C.from("event_cashflows").delete().eq("id",t).eq("event_id",I);if(e)throw e;await ot()}catch(e){alert("Gagal menghapus transaksi: "+e.message)}};function _t(){const t=document.getElementById("btnExportCashflowExcel");t&&t.addEventListener("click",()=>{if((!R||R.length===0)&&(!_||_.length===0)){alert("Belum ada data cashflow maupun pendaftaran atlet untuk di-export.");return}const e=XLSX.utils.book_new();let n=0,o=0;(R||[]).forEach(k=>{const a=Number(k.nominal)||0;k.tipe==="MASUK"&&(n+=a),k.tipe==="KELUAR"&&(o+=a)});const s=z+n,l=s-o,m=[{"Komponen Cashflow":"Pemasukan Otomatis (Pendaftaran Lunas)","Nominal (Rp)":z},{"Komponen Cashflow":"Pemasukan Manual (Input Cashflow)","Nominal (Rp)":n},{"Komponen Cashflow":"TOTAL PEMASUKAN","Nominal (Rp)":s},{"Komponen Cashflow":"TOTAL PENGELUARAN","Nominal (Rp)":o},{"Komponen Cashflow":"SALDO AKHIR (NET)","Nominal (Rp)":l}],x=XLSX.utils.json_to_sheet(m);if(XLSX.utils.book_append_sheet(e,x,"Ringkasan_Arus_Kas"),R&&R.length>0){const k=R.map((d,h)=>({No:h+1,Tanggal:d.tanggal,Jenis:d.tipe==="MASUK"?"Pemasukan":"Pengeluaran",Kategori:d.kategori,Keterangan:d.keterangan,Metode:d.metode||"-",Nominal:Number(d.nominal)||0,"Link Bukti":d.bukti_url||"-"})),a=XLSX.utils.json_to_sheet(k);XLSX.utils.book_append_sheet(e,a,"Cashflow_Event")}if(_&&_.length>0){const k=_.map((c,b)=>({No:b+1,"Nama Klub":c.clubName,"Total Atlet":c.uniqueAthletes.size,"Atlet Lunas":c.lunasAthletes.size,"Atlet Belum Lunas":c.unpaidAthletes.size,"Total Nomor Lomba":c.totalNomor,"Bayar Lunas (Rp)":c.lunasRp,"Keranjang / Pending (Rp)":c.menungguRp+c.keranjangRp,"Total Tagihan (Rp)":c.totalRp})),a=XLSX.utils.json_to_sheet(k);XLSX.utils.book_append_sheet(e,a,"Pendapatan_Per_Klub");const d=at.map((c,b)=>({No:b+1,Klub:c.klub_asal||"-","Nama Atlet":c.nama_peserta||"-","F1 ID":c.f1_id||"TAMU",KU:c.kelompok_umur||"-",Gender:c.gender||"-","Jumlah Nomor":Array.isArray(c.nomor_lomba)?c.nomor_lomba.length:0,"Nomor Lomba":nt(c.nomor_lomba),"Status Pembayaran":c.status_pembayaran||"Belum Bayar","Biaya (Rp)":Number(c.total_biaya)||0})),h=XLSX.utils.json_to_sheet(d);XLSX.utils.book_append_sheet(e,h,"Detail_Register_Atlet")}const i=(U||`Event_${I}`).replace(/[^a-zA-Z0-9_-]/g,"_");XLSX.writeFile(e,`Cashflow_${i}.xlsx`)})}
