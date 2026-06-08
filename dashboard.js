// ═══════════════════════════════════════════
// rooms.js — Quản lý phòng
// ═══════════════════════════════════════════
let rPage=1,rPP=8,editRoomId=null;

document.addEventListener('DOMContentLoaded',()=>{
  renderRooms();
  bindRoomForm();
  bindFilters();
  // Mở modal nếu URL có ?add=1
  if(new URLSearchParams(location.search).get('add')==='1') openAddRoom();
  // Áp filter nếu URL có ?filter=...
  const f=new URLSearchParams(location.search).get('filter');
  if(f){const el=document.getElementById('r-st');if(el){el.value=f;renderRooms();}}
});

/* ── Lọc ── */
function getFiltRooms(){
  const q=(document.getElementById('r-q')?.value||'').toLowerCase();
  const st=document.getElementById('r-st')?.value||'';
  const fl=document.getElementById('r-fl')?.value||'';
  let d=DB.get('rooms')||[];
  if(q)d=d.filter(r=>(r.number||'').toLowerCase().includes(q)||(r.type||'').toLowerCase().includes(q)||(r.desc||'').toLowerCase().includes(q));
  if(st)d=d.filter(r=>r.status===st);
  if(fl)d=d.filter(r=>String(r.floor)===fl);
  return d;
}

/* ── Render bảng ── */
function renderRooms(){
  const all=getFiltRooms(),slice=all.slice((rPage-1)*rPP,rPage*rPP);
  const tbody=document.getElementById('r-tbody'),empty=document.getElementById('r-empty'),pgbar=document.getElementById('r-pgbar');
  if(!slice.length){if(tbody)tbody.innerHTML='';if(empty)empty.style.display='block';if(pgbar)pgbar.style.display='none';return;}
  if(empty)empty.style.display='none';if(pgbar)pgbar.style.display='flex';
  if(tbody)tbody.innerHTML=slice.map(r=>`
    <tr>
      <td><strong style="color:var(--primary)">${r.number}</strong></td>
      <td><span style="background:var(--surface-2);padding:2px 7px;border-radius:5px;font-size:.76rem;font-weight:600">T.${r.floor}</span></td>
      <td style="font-size:.82rem">${r.type||'–'}</td>
      <td><span style="font-weight:700">${r.cap}</span> người</td>
      <td>
        <div style="display:flex;align-items:center;gap:5px">
          <div style="flex:1;height:5px;background:var(--surface-2);border-radius:3px;max-width:48px;overflow:hidden">
            <div style="height:100%;width:${Math.min(Math.round((r.occupied||0)/r.cap*100),100)}%;background:${(r.occupied||0)>=r.cap?'var(--danger)':'var(--success)'};border-radius:3px"></div>
          </div>
          <span style="font-size:.76rem">${r.occupied||0}/${r.cap}</span>
        </div>
      </td>
      <td>${statusBadge(r.status)}</td>
      <td style="font-weight:500;font-size:.82rem">${fmtMoney(r.price)}</td>
      <td><div style="display:flex;gap:4px">
        <button class="bi-sm vv" title="Chi tiết" onclick="viewRoom(${r.id})"><i class="bi bi-eye"></i></button>
        <button class="bi-sm ev" title="Sửa"      onclick="openEditRoom(${r.id})"><i class="bi bi-pencil"></i></button>
        <button class="bi-sm dv" title="Xoá"      onclick="deleteRoom(${r.id})"><i class="bi bi-trash3"></i></button>
      </div></td>
    </tr>`).join('');
  renderPager('r-pgbtns','r-pginfo',all.length,rPage,rPP,'goRP');
  buildFloorOpts();
}
function goRP(n){rPage=n;renderRooms();}

function buildFloorOpts(){
  const fl=document.getElementById('r-fl');if(!fl)return;
  const cur=fl.value;
  const floors=[...new Set((DB.get('rooms')||[]).map(r=>r.floor))].sort((a,b)=>+a-+b);
  fl.innerHTML='<option value="">Tất cả tầng</option>'+floors.map(f=>`<option value="${f}"${String(f)===cur?' selected':''}>Tầng ${f}</option>`).join('');
}

function bindFilters(){
  ['r-q','r-st','r-fl'].forEach(id=>{
    document.getElementById(id)?.addEventListener('input',()=>{rPage=1;renderRooms();});
    document.getElementById(id)?.addEventListener('change',()=>{rPage=1;renderRooms();});
  });
}

/* ── Form Modal ── */
function bindRoomForm(){
  document.getElementById('btn-add-room')?.addEventListener('click',openAddRoom);
  document.getElementById('room-cancel')?.addEventListener('click',()=>closeModal('m-room'));
  document.getElementById('m-room')?.addEventListener('click',function(e){if(e.target===this)closeModal('m-room');});
  document.getElementById('form-room')?.addEventListener('submit',submitRoom);
  document.querySelectorAll('#form-room .fc').forEach(e=>e.addEventListener('input',()=>e.classList.remove('err')));
}

function openAddRoom(){
  editRoomId=null;
  document.getElementById('room-modal-title').textContent='Thêm phòng mới';
  document.getElementById('form-room').reset();
  clearErrs('form-room');
  openModal('m-room');
}

function openEditRoom(id){
  const r=(DB.get('rooms')||[]).find(x=>x.id==id);if(!r)return;
  editRoomId=id;
  document.getElementById('room-modal-title').textContent='Chỉnh sửa phòng';
  document.getElementById('r-num').value  =r.number;
  document.getElementById('r-floor').value=r.floor;
  document.getElementById('r-type').value =r.type;
  document.getElementById('r-cap').value  =r.cap;
  document.getElementById('r-price').value=r.price;
  document.getElementById('r-status').value=r.status;
  document.getElementById('r-desc').value =r.desc||'';
  clearErrs('form-room');openModal('m-room');
}

function submitRoom(e){
  e.preventDefault();
  const num=document.getElementById('r-num').value.trim();
  const floor=parseInt(document.getElementById('r-floor').value);
  const type=document.getElementById('r-type').value;
  const cap=parseInt(document.getElementById('r-cap').value);
  const price=parseInt(document.getElementById('r-price').value);
  let ok=true;
  setErr('r-num',!num);if(!num)ok=false;
  setErr('r-floor',!floor||floor<1||floor>20);if(!floor||floor<1||floor>20)ok=false;
  setErr('r-type',!type);if(!type)ok=false;
  setErr('r-cap',!cap||cap<1||cap>10);if(!cap||cap<1||cap>10)ok=false;
  setErr('r-price',isNaN(price)||price<0);if(isNaN(price)||price<0)ok=false;
  if(!ok)return;

  const rooms=DB.get('rooms')||[];
  if(rooms.find(r=>r.number.toLowerCase()===num.toLowerCase()&&r.id!==editRoomId)){
    setErr('r-num',true);toast('Số phòng đã tồn tại!','err');return;
  }
  const data={number:num,floor,type,cap,price,status:document.getElementById('r-status').value,desc:document.getElementById('r-desc').value.trim()};
  if(editRoomId){
    const i=rooms.findIndex(r=>r.id===editRoomId);
    data.occupied=rooms[i].occupied;rooms[i]={...rooms[i],...data};
    DB.set('rooms',rooms);toast('Cập nhật phòng thành công!','ok');
  }else{
    data.id=DB.nextId('room');data.occupied=0;data.createdAt=new Date().toISOString().slice(0,10);
    rooms.push(data);DB.set('rooms',rooms);toast('Thêm phòng thành công!','ok');
  }
  closeModal('m-room');renderRooms();
}

/* ── Xem chi tiết ── */
function viewRoom(id){
  const r=(DB.get('rooms')||[]).find(x=>x.id==id);if(!r)return;
  const asgns=(DB.get('assignments')||[]).filter(a=>a.roomId==id);
  const svs=DB.get('students')||[];
  document.getElementById('detail-ico').className='bi bi-door-open';
  document.getElementById('detail-ico-wrap').className='m-ico blue';
  document.getElementById('detail-title').textContent='Phòng '+r.number;
  document.getElementById('detail-body').innerHTML=`
    <div class="dr"><i class="bi bi-hash"></i><span class="dl">Số phòng</span><span class="dv">${r.number}</span></div>
    <div class="dr"><i class="bi bi-layers"></i><span class="dl">Tầng</span><span class="dv">Tầng ${r.floor}</span></div>
    <div class="dr"><i class="bi bi-grid-1x2"></i><span class="dl">Loại phòng</span><span class="dv">${r.type}</span></div>
    <div class="dr"><i class="bi bi-people"></i><span class="dl">Sức chứa</span><span class="dv">${r.cap} người</span></div>
    <div class="dr"><i class="bi bi-person-fill"></i><span class="dl">Đang ở</span><span class="dv">${r.occupied||0}/${r.cap}</span></div>
    <div class="dr"><i class="bi bi-circle-half"></i><span class="dl">Trạng thái</span><span class="dv">${statusBadge(r.status)}</span></div>
    <div class="dr"><i class="bi bi-cash-coin"></i><span class="dl">Giá/tháng</span><span class="dv"><strong>${fmtMoney(r.price)}</strong></span></div>
    <div class="dr"><i class="bi bi-card-text"></i><span class="dl">Mô tả</span><span class="dv">${r.desc||'–'}</span></div>
    <div class="dr"><i class="bi bi-people-fill"></i><span class="dl">Sinh viên ở</span><span class="dv">${asgns.length?asgns.map(a=>{const sv=svs.find(s=>s.id==a.svId);return sv?sv.name:'–';}).join(', '):'Chưa có'}</span></div>`;
  openModal('m-detail');
}

/* ── Xoá ── */
function deleteRoom(id){
  const r=(DB.get('rooms')||[]).find(x=>x.id==id);if(!r)return;
  confirmDel(`Xoá phòng ${r.number}? Toàn bộ phân công liên quan cũng sẽ bị xoá!`,()=>{
    DB.set('rooms',(DB.get('rooms')||[]).filter(x=>x.id!=id));
    DB.set('assignments',(DB.get('assignments')||[]).filter(a=>a.roomId!=id));
    toast(`Đã xoá phòng ${r.number}`,'ok');renderRooms();
  });
}
