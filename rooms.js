// ═══════════════════════════════════════════
// assignments.js — Phân công phòng ở
// ═══════════════════════════════════════════
let editAsgnId=null;

document.addEventListener('DOMContentLoaded',()=>{
  renderAssignments();
  bindAsgnForm();
  bindAsgnFilters();
  if(new URLSearchParams(location.search).get('add')==='1')openAddAsgn();
});

/* ── Lọc ── */
function getFiltAsgns(){
  const q=(document.getElementById('asgn-q')?.value||'').toLowerCase();
  const sf=document.getElementById('asgn-sf')?.value||'';
  const asgns=DB.get('assignments')||[],svs=DB.get('students')||[],rooms=DB.get('rooms')||[];
  const today=new Date();today.setHours(0,0,0,0);
  return asgns.map(a=>{
    const sv=svs.find(s=>s.id==a.svId),rm=rooms.find(r=>r.id==a.roomId);
    const active=!a.endDate||new Date(a.endDate)>=today;
    return{...a,svName:sv?.name||'–',svSid:sv?.sid||'–',rmNum:rm?.number||'–',active};
  }).filter(d=>{
    const mq=!q||d.svName.toLowerCase().includes(q)||d.svSid.toLowerCase().includes(q)||d.rmNum.toLowerCase().includes(q);
    const ms=!sf||(sf==='active'?d.active:!d.active);
    return mq&&ms;
  });
}

/* ── Render bảng ── */
function renderAssignments(){
  const data=getFiltAsgns();
  const tbody=document.getElementById('asgn-tbody'),empty=document.getElementById('asgn-empty');
  if(!data.length){if(tbody)tbody.innerHTML='';if(empty)empty.style.display='block';return;}
  if(empty)empty.style.display='none';
  if(tbody)tbody.innerHTML=data.map(a=>`
    <tr>
      <td><div style="display:flex;align-items:center;gap:8px">
        <div class="av">${initials(a.svName)}</div>
        <span style="font-weight:500">${a.svName}</span>
      </div></td>
      <td><code style="background:var(--surface-2);padding:2px 6px;border-radius:4px;font-size:.74rem">${a.svSid}</code></td>
      <td><strong style="color:var(--primary-light)"><i class="bi bi-door-closed" style="font-size:.78rem"></i> ${a.rmNum}</strong></td>
      <td style="font-size:.81rem">${fmtDate(a.startDate)}</td>
      <td style="font-size:.81rem">${a.endDate?fmtDate(a.endDate):'<span style="color:var(--muted)">–</span>'}</td>
      <td><span class="bs ${a.active?'ac':'en'}"><i class="bi bi-circle-fill" style="font-size:.38rem"></i>${a.active?'Đang ở':'Hết hạn'}</span></td>
      <td style="font-size:.78rem;color:var(--muted)">${a.note||'–'}</td>
      <td><div style="display:flex;gap:4px">
        <button class="bi-sm ev" title="Sửa"            onclick="openEditAsgn(${a.id})"><i class="bi bi-pencil"></i></button>
        <button class="bi-sm dv" title="Huỷ phân công" onclick="deleteAsgn(${a.id})"><i class="bi bi-x-lg"></i></button>
      </div></td>
    </tr>`).join('');
}

function bindAsgnFilters(){
  ['asgn-q','asgn-sf'].forEach(id=>{
    document.getElementById(id)?.addEventListener('input',renderAssignments);
    document.getElementById(id)?.addEventListener('change',renderAssignments);
  });
}

/* ── Form Modal ── */
function bindAsgnForm(){
  document.getElementById('btn-add-asgn')?.addEventListener('click',openAddAsgn);
  document.getElementById('asgn-cancel')?.addEventListener('click',()=>closeModal('m-asgn'));
  document.getElementById('m-asgn')?.addEventListener('click',function(e){if(e.target===this)closeModal('m-asgn');});
  document.getElementById('form-asgn')?.addEventListener('submit',submitAsgn);
  document.querySelectorAll('#form-asgn .fc').forEach(e=>e.addEventListener('input',()=>e.classList.remove('err')));
}

function fillAsgnSelects(){
  const svs=DB.get('students')||[];
  const rooms=(DB.get('rooms')||[]).filter(r=>r.status==='available'||(r.occupied||0)<r.cap);
  document.getElementById('asgn-sv').innerHTML='<option value="">-- Chọn sinh viên --</option>'+svs.map(s=>`<option value="${s.id}">${s.name} (${s.sid})</option>`).join('');
  document.getElementById('asgn-room').innerHTML='<option value="">-- Chọn phòng --</option>'+rooms.map(r=>`<option value="${r.id}">Phòng ${r.number} – T.${r.floor} [${r.occupied||0}/${r.cap}] ${r.status==='available'?'✓':''}</option>`).join('');
}

function openAddAsgn(){
  editAsgnId=null;
  document.getElementById('asgn-modal-title').textContent='Phân công phòng ở';
  document.getElementById('form-asgn').reset();clearErrs('form-asgn');
  fillAsgnSelects();
  document.getElementById('asgn-start').value=new Date().toISOString().slice(0,10);
  openModal('m-asgn');
}

function openEditAsgn(id){
  const a=(DB.get('assignments')||[]).find(x=>x.id==id);if(!a)return;
  editAsgnId=id;
  document.getElementById('asgn-modal-title').textContent='Chỉnh sửa phân công';
  document.getElementById('form-asgn').reset();clearErrs('form-asgn');
  fillAsgnSelects();
  setTimeout(()=>{
    document.getElementById('asgn-sv').value   =a.svId;
    document.getElementById('asgn-room').value =a.roomId;
    document.getElementById('asgn-start').value=a.startDate||'';
    document.getElementById('asgn-end').value  =a.endDate||'';
    document.getElementById('asgn-note').value =a.note||'';
  },0);
  openModal('m-asgn');
}

function submitAsgn(e){
  e.preventDefault();
  const svId=parseInt(document.getElementById('asgn-sv').value);
  const roomId=parseInt(document.getElementById('asgn-room').value);
  const start=document.getElementById('asgn-start').value;
  let ok=true;
  setErr('asgn-sv',!svId);if(!svId)ok=false;
  setErr('asgn-room',!roomId);if(!roomId)ok=false;
  setErr('asgn-start',!start);if(!start)ok=false;
  if(!ok)return;

  const asgns=DB.get('assignments')||[];
  if(!editAsgnId){
    const today=new Date();today.setHours(0,0,0,0);
    const dup=asgns.find(a=>a.svId==svId&&(!a.endDate||new Date(a.endDate)>=today));
    if(dup){setErr('asgn-sv',true);toast('Sinh viên này đang có phòng rồi!','err');return;}
  }
  const data={svId,roomId,startDate:start,endDate:document.getElementById('asgn-end').value||null,note:document.getElementById('asgn-note').value.trim()};
  if(editAsgnId){
    const i=asgns.findIndex(a=>a.id===editAsgnId);
    const oldRid=asgns[i].roomId;
    asgns[i]={...asgns[i],...data};DB.set('assignments',asgns);
    syncOccupied(oldRid);if(oldRid!==roomId)syncOccupied(roomId);
    toast('Cập nhật phân công thành công!','ok');
  }else{
    data.id=DB.nextId('assignment');data.createdAt=new Date().toISOString().slice(0,10);
    asgns.push(data);DB.set('assignments',asgns);
    // Cập nhật room cho sinh viên
    const students=DB.get('students')||[],rooms=DB.get('rooms')||[];
    const rm=rooms.find(r=>r.id==roomId),si=students.findIndex(s=>s.id==svId);
    if(si>=0&&rm){students[si].room=rm.number;DB.set('students',students);}
    syncOccupied(roomId);
    toast('Phân phòng thành công!','ok');
  }
  closeModal('m-asgn');renderAssignments();
}

function deleteAsgn(id){
  const a=(DB.get('assignments')||[]).find(x=>x.id==id);if(!a)return;
  const sv=(DB.get('students')||[]).find(s=>s.id==a.svId);
  const rm=(DB.get('rooms')||[]).find(r=>r.id==a.roomId);
  confirmDel(`Huỷ phân công sinh viên ${sv?.name||'?'} tại phòng ${rm?.number||'?'}?`,()=>{
    DB.set('assignments',(DB.get('assignments')||[]).filter(x=>x.id!=id));
    const today=new Date();today.setHours(0,0,0,0);
    const stillHas=(DB.get('assignments')||[]).some(x=>x.svId==a.svId&&(!x.endDate||new Date(x.endDate)>=today));
    if(!stillHas){
      const svs=DB.get('students')||[],si=svs.findIndex(s=>s.id==a.svId);
      if(si>=0){svs[si].room='';DB.set('students',svs);}
    }
    syncOccupied(a.roomId);
    toast('Đã huỷ phân công','ok');renderAssignments();
  });
}
