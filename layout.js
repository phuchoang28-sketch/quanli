// ═══════════════════════════════════════════
// students.js — Quản lý sinh viên
// ═══════════════════════════════════════════
let svPage=1,svPP=8,editSvId=null;

document.addEventListener('DOMContentLoaded',()=>{
  renderStudents();
  bindSvForm();
  bindSvFilters();
  if(new URLSearchParams(location.search).get('add')==='1')openAddSv();
});

/* ── Lọc ── */
function getFiltSv(){
  const q=(document.getElementById('sv-q')?.value||'').toLowerCase();
  const g=document.getElementById('sv-g')?.value||'';
  const y=document.getElementById('sv-y')?.value||'';
  let d=DB.get('students')||[];
  if(q)d=d.filter(s=>(s.name||'').toLowerCase().includes(q)||(s.sid||'').toLowerCase().includes(q)||(s.major||'').toLowerCase().includes(q)||(s.phone||'').includes(q)||(s.hometown||'').toLowerCase().includes(q));
  if(g)d=d.filter(s=>s.gender===g);
  if(y)d=d.filter(s=>String(s.year)===y);
  return d;
}

/* ── Render bảng ── */
function renderStudents(){
  const all=getFiltSv(),slice=all.slice((svPage-1)*svPP,svPage*svPP);
  const tbody=document.getElementById('sv-tbody'),empty=document.getElementById('sv-empty'),pgbar=document.getElementById('sv-pgbar');
  if(!slice.length){if(tbody)tbody.innerHTML='';if(empty)empty.style.display='block';if(pgbar)pgbar.style.display='none';return;}
  if(empty)empty.style.display='none';if(pgbar)pgbar.style.display='flex';
  if(tbody)tbody.innerHTML=slice.map(s=>`
    <tr>
      <td><div style="display:flex;align-items:center;gap:8px">
        <div class="av">${initials(s.name)}</div>
        <div><div style="font-weight:600;font-size:.87rem">${s.name}</div><div style="font-size:.7rem;color:var(--muted)">${s.email||''}</div></div>
      </div></td>
      <td><code style="background:var(--surface-2);padding:2px 6px;border-radius:4px;font-size:.74rem">${s.sid}</code></td>
      <td>${genderBadge(s.gender)}</td>
      <td style="max-width:125px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.81rem" title="${s.major||''}">${s.major||'–'}</td>
      <td><span style="background:var(--surface-2);padding:2px 7px;border-radius:5px;font-size:.76rem">Năm ${s.year||'?'}</span></td>
      <td style="font-size:.81rem">${s.phone||'–'}</td>
      <td>${s.room?`<strong style="color:var(--primary-light)">${s.room}</strong>`:'<span style="color:var(--muted);font-size:.78rem">Chưa có</span>'}</td>
      <td><div style="display:flex;gap:4px">
        <button class="bi-sm vv" title="Chi tiết" onclick="viewSv(${s.id})"><i class="bi bi-eye"></i></button>
        <button class="bi-sm ev" title="Sửa"      onclick="openEditSv(${s.id})"><i class="bi bi-pencil"></i></button>
        <button class="bi-sm dv" title="Xoá"      onclick="deleteSv(${s.id})"><i class="bi bi-trash3"></i></button>
      </div></td>
    </tr>`).join('');
  renderPager('sv-pgbtns','sv-pginfo',all.length,svPage,svPP,'goSP');
}
function goSP(n){svPage=n;renderStudents();}

function bindSvFilters(){
  ['sv-q','sv-g','sv-y'].forEach(id=>{
    document.getElementById(id)?.addEventListener('input',()=>{svPage=1;renderStudents();});
    document.getElementById(id)?.addEventListener('change',()=>{svPage=1;renderStudents();});
  });
}

/* ── Form Modal ── */
function bindSvForm(){
  document.getElementById('btn-add-sv')?.addEventListener('click',openAddSv);
  document.getElementById('sv-cancel')?.addEventListener('click',()=>closeModal('m-sv'));
  document.getElementById('m-sv')?.addEventListener('click',function(e){if(e.target===this)closeModal('m-sv');});
  document.getElementById('form-sv')?.addEventListener('submit',submitSv);
  document.querySelectorAll('#form-sv .fc').forEach(e=>e.addEventListener('input',()=>e.classList.remove('err')));
}

function openAddSv(){
  editSvId=null;
  document.getElementById('sv-modal-title').textContent='Thêm sinh viên mới';
  document.getElementById('form-sv').reset();clearErrs('form-sv');openModal('m-sv');
}

function openEditSv(id){
  const s=(DB.get('students')||[]).find(x=>x.id==id);if(!s)return;
  editSvId=id;
  document.getElementById('sv-modal-title').textContent='Chỉnh sửa sinh viên';
  ['sv-name','sv-sid','sv-gender','sv-dob','sv-phone','sv-email','sv-major','sv-year','sv-hometown','sv-room'].forEach(fid=>{
    const key=fid.replace('sv-','').replace('-','');
    const map={name:'name',sid:'sid',gender:'gender',dob:'dob',phone:'phone',email:'email',major:'major',year:'year',hometown:'hometown',room:'room'};
    const actualKey=map[fid.replace('sv-','')]||fid.replace('sv-','');
    const el=document.getElementById(fid);if(el)el.value=s[actualKey]||'';
  });
  clearErrs('form-sv');openModal('m-sv');
}

function submitSv(e){
  e.preventDefault();
  const name=document.getElementById('sv-name').value.trim();
  const sid=document.getElementById('sv-sid').value.trim();
  const gender=document.getElementById('sv-gender').value;
  const phone=document.getElementById('sv-phone').value.trim();
  const email=document.getElementById('sv-email').value.trim();
  const major=document.getElementById('sv-major').value.trim();
  let ok=true;
  setErr('sv-name',!name);if(!name)ok=false;
  setErr('sv-sid',!sid);if(!sid)ok=false;
  setErr('sv-gender',!gender);if(!gender)ok=false;
  setErr('sv-phone',!validPhone(phone));if(!validPhone(phone))ok=false;
  setErr('sv-email',!validEmail(email));if(!validEmail(email))ok=false;
  setErr('sv-major',!major);if(!major)ok=false;
  if(!ok)return;

  const students=DB.get('students')||[];
  if(students.find(s=>s.sid.toLowerCase()===sid.toLowerCase()&&s.id!==editSvId)){
    setErr('sv-sid',true);toast('MSSV đã tồn tại!','err');return;
  }
  const data={name,sid,gender,
    dob:document.getElementById('sv-dob').value,
    phone,email,major,
    year:document.getElementById('sv-year').value,
    hometown:document.getElementById('sv-hometown').value.trim(),
    room:document.getElementById('sv-room').value.trim()
  };
  if(editSvId){
    const i=students.findIndex(s=>s.id===editSvId);
    students[i]={...students[i],...data};DB.set('students',students);
    toast('Cập nhật sinh viên thành công!','ok');
  }else{
    data.id=DB.nextId('student');data.createdAt=new Date().toISOString().slice(0,10);
    students.push(data);DB.set('students',students);toast('Thêm sinh viên thành công!','ok');
  }
  closeModal('m-sv');renderStudents();
}

/* ── Xem chi tiết ── */
function viewSv(id){
  const s=(DB.get('students')||[]).find(x=>x.id==id);if(!s)return;
  const asgns=(DB.get('assignments')||[]).filter(a=>a.svId==id);
  const rooms=DB.get('rooms')||[];
  document.getElementById('detail-ico').className='bi bi-person';
  document.getElementById('detail-ico-wrap').className='m-ico teal';
  document.getElementById('detail-title').textContent=s.name;
  document.getElementById('detail-body').innerHTML=`
    <div class="dr"><i class="bi bi-card-text"></i><span class="dl">MSSV</span><span class="dv"><code style="background:var(--surface-2);padding:2px 7px;border-radius:4px">${s.sid}</code></span></div>
    <div class="dr"><i class="bi bi-gender-ambiguous"></i><span class="dl">Giới tính</span><span class="dv">${genderBadge(s.gender)}</span></div>
    <div class="dr"><i class="bi bi-calendar-heart"></i><span class="dl">Ngày sinh</span><span class="dv">${fmtDate(s.dob)}</span></div>
    <div class="dr"><i class="bi bi-telephone"></i><span class="dl">Điện thoại</span><span class="dv">${s.phone||'–'}</span></div>
    <div class="dr"><i class="bi bi-envelope"></i><span class="dl">Email</span><span class="dv">${s.email||'–'}</span></div>
    <div class="dr"><i class="bi bi-mortarboard"></i><span class="dl">Ngành học</span><span class="dv">${s.major||'–'}</span></div>
    <div class="dr"><i class="bi bi-calendar2-week"></i><span class="dl">Năm học</span><span class="dv">Năm ${s.year||'–'}</span></div>
    <div class="dr"><i class="bi bi-geo-alt"></i><span class="dl">Quê quán</span><span class="dv">${s.hometown||'–'}</span></div>
    <div class="dr"><i class="bi bi-house-door"></i><span class="dl">Phòng hiện tại</span><span class="dv">${s.room?`<strong style="color:var(--primary-light)">${s.room}</strong>`:'Chưa có'}</span></div>
    <div class="dr"><i class="bi bi-clipboard-check"></i><span class="dl">Lịch sử phòng</span><span class="dv" style="line-height:1.9">${asgns.length?asgns.map(a=>{const rm=rooms.find(r=>r.id==a.roomId);return `Phòng <strong>${rm?.number||a.roomId}</strong> (${fmtDate(a.startDate)} – ${a.endDate?fmtDate(a.endDate):'nay'})`;}).join('<br>'):'Chưa có lịch sử'}</span></div>`;
  openModal('m-detail');
}

/* ── Xoá ── */
function deleteSv(id){
  const s=(DB.get('students')||[]).find(x=>x.id==id);if(!s)return;
  confirmDel(`Xoá sinh viên ${s.name} (${s.sid})? Toàn bộ phân công cũng sẽ bị xoá!`,()=>{
    const affected=[...new Set((DB.get('assignments')||[]).filter(a=>a.svId==id).map(a=>a.roomId))];
    DB.set('students',(DB.get('students')||[]).filter(x=>x.id!=id));
    DB.set('assignments',(DB.get('assignments')||[]).filter(a=>a.svId!=id));
    affected.forEach(rid=>syncOccupied(rid));
    toast(`Đã xoá sinh viên ${s.name}`,'ok');renderStudents();
  });
}
