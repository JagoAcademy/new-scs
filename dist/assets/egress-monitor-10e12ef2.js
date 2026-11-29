import{s as f}from"./supabase-e9059105.js";const B=5120,M=1024;function g(t){if(!t)return"-";const s=new Date(t);return isNaN(s.getTime())?String(t):s.toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"})}function S(t){const s=Number(t)||0;return s>=1024?`${(s/1024).toFixed(2)} GB`:`${s.toFixed(2)} MB`}function $(){const t=new Date,a=new Date(t.getFullYear(),t.getMonth()+1,1,0,0,0)-t;return Math.max(1,Math.ceil(a/(1e3*60*60*24)))}async function k({pagePath:t=window.location.pathname,eventId:s=null,logType:a="page_view",estMb:o=.6}={}){try{const e=new URLSearchParams(window.location.search),l=s||e.get("id")||null;await f.from("analytics_logs").insert([{page_path:t,event_id:l?String(l):null,log_type:a,est_mb:o}])}catch{}}window.logStoragePreviewEgress=function(t=.15,s="/admin/preview-bukti"){k({pagePath:s,logType:"storage_view",estMb:t})};async function v(t="egressMonitorContainer"){var a,o;const s=document.getElementById(t);if(s){s.innerHTML=`
        <div class="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4 md:p-5 shadow-sm mb-6 animate-pulse">
            <div class="h-4 w-48 bg-slate-200 dark:bg-slate-700 rounded mb-3"></div>
            <div class="h-3 w-full bg-slate-100 dark:bg-slate-700 rounded"></div>
        </div>
    `;try{const{data:e,error:l}=await f.rpc("get_monthly_usage_summary");if(l)throw l;const p=Number((e==null?void 0:e.total_egress_mb)||0),w=Number((e==null?void 0:e.quota_limit_mb)||B),n=Math.min(100,p/w*100),u=Number((e==null?void 0:e.total_storage_mb)||0),x=Math.min(100,u/M*100),h=$(),_=g(e==null?void 0:e.next_reset),y=`${g(e==null?void 0:e.cycle_start)} – ${g(e==null?void 0:e.cycle_end)}`;let i="bg-emerald-100 text-emerald-800 border-emerald-200",d="🟢 AMAN (< 50%)",c="bg-emerald-500",b="border-slate-200 dark:border-slate-700";n>=70?(i="bg-red-100 text-red-700 border-red-300 animate-pulse",d="🚨 KRITIS ≥ 70% — UPGRADE PRO",c="bg-red-600",b="border-red-400 ring-2 ring-red-500/20"):n>=50&&(i="bg-amber-100 text-amber-800 border-amber-300",d="🟡 WASPADA (50% – 69%)",c="bg-amber-500",b="border-amber-300");const m=Array.isArray(e==null?void 0:e.buckets)?e.buckets:[],E=m.length>0?m.map(r=>`
                <div class="flex items-center justify-between py-1.5 px-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200/70 dark:border-slate-700 text-xs">
                    <span class="font-mono font-bold text-slate-700 dark:text-slate-300">🗂️ ${r.bucket_id}</span>
                    <span class="font-bold text-slate-500">${r.total_files} file • <strong class="text-slate-800 dark:text-white">${Number(r.total_size_mb).toFixed(2)} MB</strong></span>
                </div>
            `).join(""):'<p class="text-xs text-slate-400 italic">Belum ada file di storage bucket.</p>';s.innerHTML=`
            <div class="bg-white dark:bg-slate-800 rounded-2xl border ${b} p-4 md:p-5 shadow-sm mb-6">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="text-xs md:text-sm font-black text-slate-900 dark:text-white uppercase tracking-wide">📊 Supabase Egress & Storage Monitor</span>
                            <span class="text-[10px] font-black px-2.5 py-0.5 rounded-full border ${i}">${d}</span>
                        </div>
                        <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
                            Siklus Aktif: <strong>${y}</strong> • Reset otomatis ke <strong>0 MB</strong> pada <strong>${_}</strong> (${h} hari lagi)
                        </p>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                        <button id="btnToggleEgressDetail" type="button" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition cursor-pointer">
                            Rincian ▾
                        </button>
                        <button id="btnRefreshEgress" type="button" class="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition cursor-pointer">
                            🔄 Refresh
                        </button>
                    </div>
                </div>

                <!-- PROGRESS BAR EGRESS BULANAN -->
                <div class="mb-2">
                    <div class="flex justify-between items-end text-xs mb-1">
                        <span class="font-bold text-slate-600 dark:text-slate-300">Estimasi Egress Bulan Ini (Reset tiap tgl 1)</span>
                        <span class="font-mono font-black text-slate-900 dark:text-white">
                            ${S(p)} / 5.00 GB <span class="text-slate-400">(${n.toFixed(1)}%)</span>
                        </span>
                    </div>
                    <div class="w-full h-3 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden border border-slate-200/80 dark:border-slate-700 relative">
                        <div class="h-full ${c} transition-all duration-500 rounded-full" style="width: ${n}%"></div>
                        <!-- Marker Batas Peringatan 70% (3.5 GB) -->
                        <div class="absolute top-0 bottom-0 w-0.5 bg-red-500/80" style="left: 70%;" title="Batas Peringatan 3.5 GB (70%)"></div>
                    </div>
                </div>

                <!-- RINGKASAN METRIK CEPAT -->
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3 pt-3 border-t border-slate-100 dark:border-slate-700 text-xs">
                    <div class="bg-slate-50 dark:bg-slate-900/70 p-2.5 rounded-xl">
                        <p class="text-[10px] font-bold text-slate-400 uppercase">Page Views Bln Ini</p>
                        <p class="font-black text-slate-800 dark:text-white mt-0.5">${Number((e==null?void 0:e.page_views)||0).toLocaleString("id-ID")}x <span class="text-[10px] font-semibold text-slate-400">(${Number((e==null?void 0:e.page_egress_mb)||0).toFixed(1)} MB)</span></p>
                    </div>
                    <div class="bg-slate-50 dark:bg-slate-900/70 p-2.5 rounded-xl">
                        <p class="text-[10px] font-bold text-slate-400 uppercase">Cek Bukti/Media</p>
                        <p class="font-black text-slate-800 dark:text-white mt-0.5">${Number((e==null?void 0:e.storage_views)||0).toLocaleString("id-ID")}x <span class="text-[10px] font-semibold text-slate-400">(${Number((e==null?void 0:e.storage_view_mb)||0).toFixed(1)} MB)</span></p>
                    </div>
                    <div class="bg-slate-50 dark:bg-slate-900/70 p-2.5 rounded-xl">
                        <p class="text-[10px] font-bold text-slate-400 uppercase">Upload Baru Bln Ini</p>
                        <p class="font-black text-slate-800 dark:text-white mt-0.5">${Number((e==null?void 0:e.new_upload_mb)||0).toFixed(2)} MB</p>
                    </div>
                    <div class="bg-slate-50 dark:bg-slate-900/70 p-2.5 rounded-xl">
                        <p class="text-[10px] font-bold text-slate-400 uppercase">Total Storage (1 GB)</p>
                        <p class="font-black ${x>=80?"text-red-600":"text-slate-800 dark:text-white"} mt-0.5">${u.toFixed(1)} MB <span class="text-[10px] font-semibold text-slate-400">(${x.toFixed(0)}%)</span></p>
                    </div>
                </div>

                <!-- PANEL RINCIAN BUCKET (COLLAPSIBLE) -->
                <div id="egressBucketDetailPanel" class="hidden mt-3 pt-3 border-t border-slate-100 dark:border-slate-700 space-y-2">
                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-wider">Rincian File Permanen per Bucket Storage (${(e==null?void 0:e.total_storage_files)||0} File):</p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        ${E}
                    </div>
                </div>
            </div>
        `,(a=document.getElementById("btnRefreshEgress"))==null||a.addEventListener("click",()=>v(t)),(o=document.getElementById("btnToggleEgressDetail"))==null||o.addEventListener("click",()=>{var r;(r=document.getElementById("egressBucketDetailPanel"))==null||r.classList.toggle("hidden")})}catch{s.innerHTML=`
            <div class="bg-amber-50 border border-amber-300 rounded-2xl p-4 mb-6 text-xs text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                    <p class="font-black">⚠️ Supabase Egress Monitor Belum Aktif</p>
                    <p class="mt-0.5">Jalankan fungsi SQL <code>get_monthly_usage_summary()</code> di Supabase SQL Editor untuk mengaktifkan meteran kuota otomatis.</p>
                </div>
                <button type="button" onclick="location.reload()" class="px-3 py-1.5 bg-amber-500 text-slate-950 font-black rounded-xl shrink-0 cursor-pointer">Coba Lagi</button>
            </div>
        `}}}document.addEventListener("DOMContentLoaded",()=>{var t,s;document.getElementById("egressMonitorContainer")?v("egressMonitorContainer"):((s=(t=document.body)==null?void 0:t.dataset)==null?void 0:s.trackPageview)==="true"&&k({pagePath:window.location.pathname,logType:"page_view",estMb:.6})});
