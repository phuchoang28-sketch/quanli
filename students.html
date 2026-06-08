// ═══════════════════════════════════════════
// search.js — Tìm kiếm toàn cục
// ═══════════════════════════════════════════

document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('btn-search')?.addEventListener('click',doSearch);
  document.getElementById('search-q')?.addEventListener('keypress',e=>{if(e.key==='Enter')doSearch();});
  document.getElementById('search-type')?.addEventListener('change',()=>{
    if((document.getElementById('search-q')?.value||'').trim())doSearch();
  });
  // Auto search nếu có ?q= trên URL
  const q=new URLSearchParams(location.search).get('q');
  if(q){document.getElementById('search-q').value=q;doSearch();}
});

function quickSearch(q){
  document.getElementById('search-q').value=q;doSearch();
}

function hl(text,q){
  if(!text||!q)return text||'';
  const esc=q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  return text.replace(new RegExp(`(${esc})`,'gi'),'<mark style="background:#fef08a;padding:0 2px;border-radius:2px;font-weight:600">$1</mark>');
}

function doSearch(){
  const q=(document.getElementById('search-q')?.value||'').trim().toLowerCase();
  const type=document.getElementById('search-type')?.value||'all';
  const res=document.getElementById('search-results');
  if(!res)return;

  if(!q){
    res.innerHTML=`<div class="empty"><i class="bi bi-search"></i><p>Nhập từ khoá để tìm kiếm</p></div>`;
    return;
  }

  res.innerHTML=`<div style="padding:16px 0;color:var(--muted);font-size:.83rem"><i class="bi bi-hourglass-split"></i> Đang tìm...</div>`;

  setTimeout(()=>{
    const svs=DB.get('students')||[];
    const rooms=DB.get('rooms')||[];

    const svMatch=type!=='room'?svs.filter(s=>
      (s.name||'').toLowerCase().includes(q)||(s.sid||'').toLowerCase().includes(q)||
      (s.major||'').toLowerCase().includes(q)||(s.phone||'').includes(q)||
      (s.hometown||'').toLowerCase().includes(q)):[];

    const rmMatch=type!=='student'?rooms.filter(r=>
      (r.number||'').toLowerCase().includes(q)||(r.type||'').toLowerCase().includes(q)||
      (r.desc||'').toLowerCase().includes(q)):[];

    if(!svMatch.length&&!rmMatch.length){
      res.innerHTML=`<div class="empty"><i class="bi bi-search"></i><p>Không tìm thấy kết quả nào cho "<strong>${q}</strong>"</p></div>`;
      return;
    }

    const total=svMatch.length+rmMatch.length;
    let html=`<div style="font-size:.79rem;color:var(--muted);margin-bottom:14px;padding:8px 12px;background:var(--surface-2);border-radius:var(--rs)">
      <i class="bi bi-check-circle" style="color:var(--success)"></i>
      Tìm thấy <strong style="color:var(--text)">${total}</strong> kết quả cho "<strong style="color:var(--primary-light)">${q}</strong>"
    </div>`;

    if(svMatch.length){
      html+=`<div style="margin-bottom:18px">
        <div style="font-size:.7rem;font-weight:700;color:var(--muted);letter-spacing:.1em;text-transform:uppercase;margin-bottom:9px;display:flex;align-items:center;gap:5px">
          <i class="bi bi-people" style="font-size:.82rem"></i>Sinh viên (${svMatch.length})
        </div>
        <div style="display:grid;gap:7px">
        ${svMatch.map(s=>`
          <div style="display:flex;align-items:center;gap:12px;padding:12px 15px;background:#fff;border-radius:var(--rs);border:1px solid var(--border);box-shadow:var(--shadow)">
            <div class="av" style="width:40px;height:40px;font-size:.82rem;flex-shrink:0">${initials(s.name)}</div>
            <div style="flex:1;min-width:0">
              <div style="font-weight:600;font-size:.9rem">${hl(s.name,q)}</div>
              <div style="font-size:.74rem;color:var(--muted);margin-top:1px">${hl(s.sid,q)} · ${hl(s.major||'–',q)} · Năm ${s.year||'?'}</div>
              <div style="font-size:.73rem;color:var(--muted)">
                <i class="bi bi-telephone" style="font-size:.68rem"></i> ${s.phone||'–'}
                ${s.hometown?`· <i class="bi bi-geo-alt" style="font-size:.68rem"></i> ${hl(s.hometown,q)}`:''}
              </div>
            </div>
            <div style="text-align:right;flex-shrink:0">
              ${s.room?`<div style="font-size:.78rem;font-weight:600;color:var(--primary-light)"><i class="bi bi-door-closed"></i> ${s.room}</div>`:'<div style="font-size:.76rem;color:var(--muted)">Chưa có phòng</div>'}
              <div style="margin-top:3px">${genderBadge(s.gender)}</div>
            </div>
          </div>`).join('')}
        </div>
      </div>`;
    }

    if(rmMatch.length){
      html+=`<div>
        <div style="font-size:.7rem;font-weight:700;color:var(--muted);letter-spacing:.1em;text-transform:uppercase;margin-bottom:9px;display:flex;align-items:center;gap:5px">
          <i class="bi bi-building" style="font-size:.82rem"></i>Phòng (${rmMatch.length})
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:7px">
        ${rmMatch.map(r=>`
          <div style="display:flex;align-items:center;gap:12px;padding:12px 15px;background:#fff;border-radius:var(--rs);border:1px solid var(--border);box-shadow:var(--shadow)">
            <div class="av" style="width:40px;height:40px;background:#dbeafe;color:#1d4ed8;font-size:.88rem;flex-shrink:0">
              <i class="bi bi-door-open"></i>
            </div>
            <div style="flex:1;min-width:0">
              <div style="font-weight:600;font-size:.9rem">Phòng ${hl(r.number,q)}</div>
              <div style="font-size:.74rem;color:var(--muted);margin-top:1px">Tầng ${r.floor} · ${hl(r.type||'–',q)}</div>
              <div style="font-size:.73rem;color:var(--muted)">${r.desc||''}</div>
            </div>
            <div style="text-align:right;flex-shrink:0">
              ${statusBadge(r.status)}
              <div style="font-size:.73rem;color:var(--muted);margin-top:3px">${r.occupied||0}/${r.cap} người</div>
              <div style="font-size:.77rem;font-weight:600;color:var(--primary);margin-top:1px">${fmtMoney(r.price)}</div>
            </div>
          </div>`).join('')}
        </div>
      </div>`;
    }

    res.innerHTML=html;
  },150);
}
