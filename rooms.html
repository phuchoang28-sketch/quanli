// ═══════════════════════════════════════════
// dashboard.js — Logic trang Dashboard
// ═══════════════════════════════════════════

document.addEventListener('DOMContentLoaded', ()=>{
  renderDashboard();
  document.getElementById('qa-room')?.addEventListener('click',()=>location.href='pages/rooms.html?add=1');
  document.getElementById('qa-sv')?.addEventListener('click',()=>location.href='pages/students.html?add=1');
  document.getElementById('qa-asgn')?.addEventListener('click',()=>location.href='pages/assignments.html?add=1');
});

function renderDashboard(){
  const rooms=DB.get('rooms')||[], sv=DB.get('students')||[], asgns=DB.get('assignments')||[];
  const today=new Date();today.setHours(0,0,0,0);
  const activeA=asgns.filter(a=>!a.endDate||new Date(a.endDate)>=today);

  // Stats
  setText('s-rooms', rooms.length);
  setText('s-rooms-sub',`${rooms.filter(r=>r.status==='full').length} phòng đầy`);
  setText('s-avail', rooms.filter(r=>r.status==='available').length);
  setText('s-avail-sub',`${rooms.filter(r=>r.status==='maintenance').length} bảo trì`);
  setText('s-sv', sv.length);
  setText('s-sv-sub',`${sv.filter(s=>s.room).length} có phòng`);
  setText('s-maint', rooms.filter(r=>r.status==='maintenance').length);
  setText('s-asgn', activeA.length);

  buildFloorChart(rooms);
  buildStatusBars(rooms);
  buildRecentTable(sv);
  buildMaintAlert(rooms);
}

function setText(id,v){const e=document.getElementById(id);if(e)e.textContent=v;}

function buildMaintAlert(rooms){
  const list=rooms.filter(r=>r.status==='maintenance');
  const el=document.getElementById('maint-alert');
  if(!el)return;
  if(!list.length){el.style.display='none';return;}
  el.style.display='flex';
  el.innerHTML=`<i class="bi bi-exclamation-triangle-fill" style="color:#d97706;font-size:1.05rem;flex-shrink:0"></i>
    <div style="flex:1"><strong>${list.length} phòng đang bảo trì:</strong>
      ${list.map(r=>`<strong>Phòng ${r.number}</strong>`).join(', ')}
    </div>
    <a href="pages/rooms.html?filter=maintenance" style="font-size:.78rem;color:var(--primary-light);font-weight:700;text-decoration:none;white-space:nowrap">Xem ngay →</a>`;
}

function buildFloorChart(rooms){
  const map={};rooms.forEach(r=>{const f=r.floor||'?';map[f]=(map[f]||0)+1;});
  const floors=Object.keys(map).sort((a,b)=>+a-+b);
  const maxV=Math.max(...Object.values(map),1);
  const el=document.getElementById('floor-chart');if(!el)return;
  el.innerHTML=floors.length
    ?floors.map(f=>`<div class="c-wrap">
        <span class="c-val">${map[f]}</span>
        <div class="c-bar" style="height:${Math.round(map[f]/maxV*90)+10}%"></div>
        <span class="c-lbl">T.${f}</span>
      </div>`).join('')
    :'<span style="color:var(--muted);font-size:.8rem">Chưa có dữ liệu</span>';
}

function buildStatusBars(rooms){
  const total=rooms.length||1;
  const bars=[
    {lbl:'Còn trống',cnt:rooms.filter(r=>r.status==='available').length,  clr:'var(--success)',ico:'bi-unlock'},
    {lbl:'Đầy',      cnt:rooms.filter(r=>r.status==='full').length,       clr:'var(--danger)', ico:'bi-people-fill'},
    {lbl:'Bảo trì',  cnt:rooms.filter(r=>r.status==='maintenance').length,clr:'var(--warning)',ico:'bi-wrench'},
  ];
  const el=document.getElementById('status-bars');if(!el)return;
  el.innerHTML=bars.map(b=>`
    <div>
      <div style="display:flex;justify-content:space-between;font-size:.76rem;margin-bottom:3px">
        <span style="color:var(--muted);display:flex;align-items:center;gap:4px"><i class="bi ${b.ico}" style="color:${b.clr}"></i>${b.lbl}</span>
        <span style="font-weight:600">${b.cnt} <span style="color:var(--muted);font-weight:400">(${Math.round(b.cnt/total*100)}%)</span></span>
      </div>
      <div style="height:6px;background:var(--surface-2);border-radius:3px;overflow:hidden">
        <div style="height:100%;width:${Math.round(b.cnt/total*100)}%;background:${b.clr};border-radius:3px;transition:width .6s"></div>
      </div>
    </div>`).join('');
}

function buildRecentTable(sv){
  const recent=[...sv].sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0)).slice(0,6);
  const el=document.getElementById('recent-sv');if(!el)return;
  el.innerHTML=recent.length
    ?recent.map((s,i)=>`<tr>
        <td style="color:var(--muted);font-size:.78rem">${i+1}</td>
        <td><div style="display:flex;align-items:center;gap:7px"><div class="av">${initials(s.name)}</div><span style="font-weight:500">${s.name}</span></div></td>
        <td><code style="background:var(--surface-2);padding:2px 6px;border-radius:4px;font-size:.74rem">${s.sid}</code></td>
        <td style="font-size:.8rem">${s.major||'–'}</td>
        <td>${s.room?`<strong style="color:var(--primary-light)">${s.room}</strong>`:'<span style="color:var(--muted)">–</span>'}</td>
        <td style="font-size:.78rem;color:var(--muted)">${fmtDate(s.createdAt)}</td>
      </tr>`).join('')
    :'<tr><td colspan="6" style="text-align:center;padding:22px;color:var(--muted)">Chưa có sinh viên</td></tr>';
}
