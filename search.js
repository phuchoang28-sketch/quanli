// ═══════════════════════════════════════════
// layout.js — Sidebar, Topbar, Shared Modals
// ═══════════════════════════════════════════

/* Xác định trang hiện tại và đường dẫn gốc */
const PAGE_ID = (()=>{
  const f = location.pathname.split('/').pop()||'index.html';
  if(f==='index.html'||f==='')return 'dashboard';
  return f.replace('.html','');
})();
const ROOT = location.pathname.includes('/pages/')?'../':'./';

const NAV = [
  {group:'Tổng quan', icon:'bi-grid-fill', items:[
    {id:'dashboard', label:'Dashboard',         icon:'bi-speedometer2', href:'index.html'},
  ]},
  {group:'Quản lý', icon:'bi-tools', items:[
    {id:'rooms',       label:'Quản lý phòng',     icon:'bi-door-open',      href:'pages/rooms.html'},
    {id:'students',    label:'Quản lý sinh viên', icon:'bi-people',         href:'pages/students.html'},
    {id:'assignments', label:'Phân công phòng',  icon:'bi-clipboard-check', href:'pages/assignments.html'},
  ]},
  {group:'Tiện ích', icon:'bi-lightning-fill', items:[
    {id:'search', label:'Tìm kiếm', icon:'bi-search', href:'pages/search.html'},
  ]},
];

const PAGE_META = {
  dashboard:   {title:'Dashboard',           icon:'bi-speedometer2'},
  rooms:       {title:'Quản lý phòng',       icon:'bi-door-open'},
  students:    {title:'Quản lý sinh viên',   icon:'bi-people'},
  assignments: {title:'Phân công phòng',    icon:'bi-clipboard-check'},
  search:      {title:'Tìm kiếm',            icon:'bi-search'},
};

/* ── Render Sidebar ── */
function buildSidebar(){
  const navHTML = NAV.map(g=>`
    <div class="sb-label"><i class="bi ${g.icon}"></i>${g.group}</div>
    ${g.items.map(it=>{
      const href=ROOT+it.href;
      return `<a href="${href}" class="sb-link${PAGE_ID===it.id?' active':''}">
        <i class="bi ${it.icon}"></i>${it.label}
      </a>`;
    }).join('')}`).join('');

  const sb=document.createElement('nav');
  sb.id='sidebar';
  sb.innerHTML=`
    <div class="sb-brand">
      <div style="display:flex;align-items:center;gap:9px;margin-bottom:7px">
        <div class="sb-logo"><i class="bi bi-building"></i></div>
        <h1>KTX<span>Manager</span></h1>
      </div>
      <p><i class="bi bi-geo-alt" style="font-size:.62rem;margin-right:2px"></i>Hệ thống quản lý ký túc xá</p>
    </div>
    <div class="sb-nav">${navHTML}</div>
    <div class="sb-foot">
      <div style="display:flex;align-items:center;gap:5px;font-size:.7rem;color:rgba(255,255,255,.38)">
        <span class="online"></span>Hệ thống đang hoạt động
      </div>
      <div style="font-size:.66rem;color:rgba(255,255,255,.28);margin-top:3px">© 2025 KTX Manager v2.0</div>
    </div>`;
  document.body.prepend(sb);
}

/* ── Render Topbar ── */
function buildTopbar(){
  const m=PAGE_META[PAGE_ID]||{title:'KTX Manager',icon:'bi-circle'};
  const hasMaint=(DB.get('rooms')||[]).some(r=>r.status==='maintenance');

  const tb=document.createElement('div');
  tb.id='topbar';
  tb.innerHTML=`
    <div class="tb-left">
      <button class="bi-sm" id="sb-toggle" style="display:none;margin-right:4px"><i class="bi bi-list"></i></button>
      <i class="bi ${m.icon}" style="font-size:1.05rem;color:var(--primary-light)"></i>
      <h2>${m.title}</h2>
    </div>
    <div class="tb-right">
      <button class="bi-sm" style="position:relative" title="${hasMaint?'Có phòng bảo trì':'Thông báo'}">
        <i class="bi bi-bell"></i>
        ${hasMaint?'<span style="position:absolute;top:4px;right:4px;width:7px;height:7px;background:var(--danger);border-radius:50%;border:1.5px solid #fff"></span>':''}
      </button>
      <span class="badge-role"><i class="bi bi-shield-check"></i>Admin</span>
      <div style="display:flex;align-items:center;gap:5px;padding:4px 10px;background:var(--surface-2);border-radius:20px">
        <i class="bi bi-clock" style="font-size:.76rem;color:var(--muted)"></i>
        <span id="clock" style="font-size:.78rem;color:var(--muted);font-variant-numeric:tabular-nums"></span>
      </div>
    </div>`;
  document.getElementById('main').prepend(tb);

  // Clock
  const cl=document.getElementById('clock');
  if(cl){const t=()=>cl.textContent=new Date().toLocaleTimeString('vi-VN');t();setInterval(t,1000);}

  // Mobile toggle
  const tog=document.getElementById('sb-toggle');
  if(window.innerWidth<=768&&tog){tog.style.display='flex';tog.onclick=()=>document.getElementById('sidebar').classList.toggle('open');}
}

/* ── Render Shared Modals + Toast ── */
function buildSharedModals(){
  document.body.insertAdjacentHTML('beforeend',`
  <div id="ts-stack" class="ts-stack"></div>

  <!-- Modal: Chi tiết -->
  <div class="m-ov" id="m-detail">
    <div class="m-box sm">
      <div class="m-hd">
        <div class="m-hd-l"><span class="m-ico amber" id="detail-ico-wrap"><i id="detail-ico" class="bi bi-info-circle"></i></span><h5 id="detail-title">Chi tiết</h5></div>
        <button class="bi-sm" onclick="closeModal('m-detail')"><i class="bi bi-x-lg"></i></button>
      </div>
      <div class="m-bd" id="detail-body"></div>
      <div class="m-ft"><button class="btn-g" onclick="closeModal('m-detail')"><i class="bi bi-x-circle"></i>Đóng</button></div>
    </div>
  </div>

  <!-- Modal: Xác nhận xoá -->
  <div class="m-ov" id="m-del">
    <div class="m-box sm">
      <div class="m-hd">
        <div class="m-hd-l"><span class="m-ico red"><i class="bi bi-exclamation-triangle"></i></span><h5 style="color:var(--danger)">Xác nhận xoá</h5></div>
        <button class="bi-sm" onclick="closeModal('m-del')"><i class="bi bi-x-lg"></i></button>
      </div>
      <div class="m-bd"><p id="del-msg" style="font-size:.87rem;line-height:1.65;color:var(--text)"></p></div>
      <div class="m-ft">
        <button class="btn-g" onclick="closeModal('m-del')"><i class="bi bi-x-circle"></i>Huỷ</button>
        <button class="btn-d" id="del-confirm-btn"><i class="bi bi-trash3"></i>Xoá</button>
      </div>
    </div>
  </div>`);

  // Đóng khi click nền
  document.querySelectorAll('.m-ov').forEach(o=>o.addEventListener('click',function(e){if(e.target===this)this.classList.remove('show')}));
}

/* ── confirmDel helper ── */
let _delCb=null;
function confirmDel(msg,cb){
  document.getElementById('del-msg').textContent=msg;
  _delCb=cb;openModal('m-del');
}
document.addEventListener('click',e=>{
  if(e.target.closest('#del-confirm-btn')){if(_delCb){_delCb();_delCb=null;closeModal('m-del');}}
});

/* ── Init ── */
document.addEventListener('DOMContentLoaded',()=>{
  seedData();
  buildSidebar();
  buildTopbar();
  buildSharedModals();
});
