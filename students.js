// ═══════════════════════════════════════════
// utils.js — Hàm tiện ích dùng chung
// ═══════════════════════════════════════════

/* ── LocalStorage DB ── */
const DB = {
  get(k){try{return JSON.parse(localStorage.getItem('ktx_'+k)||'null')}catch{return null}},
  set(k,v){localStorage.setItem('ktx_'+k,JSON.stringify(v))},
  nextId(k){const n=(this.get('_id_'+k)||0)+1;this.set('_id_'+k,n);return n},
  clear(){Object.keys(localStorage).filter(k=>k.startsWith('ktx_')).forEach(k=>localStorage.removeItem(k))}
};

/* ── Format ── */
const fmtMoney = n => Number(n||0).toLocaleString('vi-VN')+' đ';
const fmtDate  = d => {if(!d)return'–';const dt=new Date(d);return isNaN(dt)?d:dt.toLocaleDateString('vi-VN')};
const initials = n => {if(!n)return'?';return n.trim().split(' ').map(w=>w[0]).slice(-2).join('').toUpperCase()};

/* ── Validate ── */
const validPhone = p => /^0\d{9}$/.test(p);
const validEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

/* ── HTML helpers ── */
function statusBadge(s){
  const m={available:`<span class="bs av"><i class="bi bi-circle-fill" style="font-size:.4rem"></i>Còn trống</span>`,full:`<span class="bs fl"><i class="bi bi-circle-fill" style="font-size:.4rem"></i>Đầy</span>`,maintenance:`<span class="bs mt"><i class="bi bi-circle-fill" style="font-size:.4rem"></i>Bảo trì</span>`};
  return m[s]||`<span class="bs">${s}</span>`;
}
function genderBadge(g){return g==='Nam'?'<span class="bg m">♂ Nam</span>':'<span class="bg f">♀ Nữ</span>'}

/* ── Toast ── */
function toast(msg,type='ok'){
  const icons={ok:'bi-check-circle-fill',err:'bi-x-circle-fill',info:'bi-info-circle-fill'};
  const stack=document.getElementById('ts-stack');if(!stack)return;
  const t=document.createElement('div');t.className=`ts-item ${type}`;
  t.innerHTML=`<i class="bi ${icons[type]}"></i><p>${msg}</p>`;
  stack.appendChild(t);
  setTimeout(()=>{t.style.cssText='opacity:0;transition:opacity .3s';setTimeout(()=>t.remove(),300)},3000);
}

/* ── Form helpers ── */
function setErr(id,bad){document.getElementById(id)?.classList.toggle('err',bad)}
function clearErrs(fid){document.querySelectorAll(`#${fid} .fc`).forEach(e=>e.classList.remove('err'))}

/* ── Modal helpers ── */
function openModal(id){document.getElementById(id)?.classList.add('show')}
function closeModal(id){document.getElementById(id)?.classList.remove('show')}

/* ── Spinner ── */
function showSpin(id){document.getElementById(id)?.classList.add('show')}
function hideSpin(id){document.getElementById(id)?.classList.remove('show')}

/* ── Pagination ── */
function renderPager(wrapId,infoId,total,page,pp,cbStr){
  const tp=Math.ceil(total/pp)||1;
  const from=total===0?0:(page-1)*pp+1,to=Math.min(page*pp,total);
  const info=document.getElementById(infoId);
  const wrap=document.getElementById(wrapId);
  if(info)info.textContent=`Hiển thị ${from}–${to} / ${total}`;
  if(!wrap)return;
  let h=`<button class="pg-btn"${page===1?' disabled':''} onclick="${cbStr}(${page-1})"><i class="bi bi-chevron-left"></i></button>`;
  for(let i=1;i<=tp;i++){
    if(tp>6&&i>2&&i<tp-1&&Math.abs(i-page)>1){if(i===3||i===tp-2)h+='<button class="pg-btn" disabled>…</button>';continue}
    h+=`<button class="pg-btn${i===page?' cur':''}" onclick="${cbStr}(${i})">${i}</button>`;
  }
  h+=`<button class="pg-btn"${page===tp?' disabled':''} onclick="${cbStr}(${page+1})"><i class="bi bi-chevron-right"></i></button>`;
  wrap.innerHTML=h;
}

/* ── Sync occupied ── */
function syncOccupied(roomId){
  const rooms=DB.get('rooms')||[],asgns=DB.get('assignments')||[];
  const today=new Date();today.setHours(0,0,0,0);
  const active=asgns.filter(a=>a.roomId==roomId&&(!a.endDate||new Date(a.endDate)>=today));
  const i=rooms.findIndex(r=>r.id==roomId);
  if(i>=0){
    rooms[i].occupied=active.length;
    if(rooms[i].status!=='maintenance')rooms[i].status=rooms[i].occupied>=rooms[i].cap?'full':'available';
    DB.set('rooms',rooms);
  }
}

/* ── Seed dữ liệu mẫu ── */
function seedData(){
  if(DB.get('seeded'))return;
  DB.set('rooms',[
    {id:1,number:'101',floor:1,type:'Phòng đôi',cap:2,occupied:2,price:600000,status:'full',desc:'Điều hòa, wifi',createdAt:'2024-09-01'},
    {id:2,number:'102',floor:1,type:'Phòng 4 người',cap:4,occupied:1,price:400000,status:'available',desc:'Quạt trần',createdAt:'2024-09-01'},
    {id:3,number:'103',floor:1,type:'Phòng 6 người',cap:6,occupied:0,price:300000,status:'available',desc:'',createdAt:'2024-09-01'},
    {id:4,number:'201',floor:2,type:'Phòng đơn',cap:1,occupied:0,price:900000,status:'available',desc:'Điều hòa',createdAt:'2024-09-01'},
    {id:5,number:'202',floor:2,type:'Phòng 4 người',cap:4,occupied:4,price:420000,status:'full',desc:'Wifi',createdAt:'2024-09-01'},
    {id:6,number:'203',floor:2,type:'Phòng 6 người',cap:6,occupied:0,price:310000,status:'maintenance',desc:'Đang sửa điện',createdAt:'2024-09-01'},
    {id:7,number:'301',floor:3,type:'Phòng đôi',cap:2,occupied:1,price:650000,status:'available',desc:'View đẹp',createdAt:'2024-09-01'},
    {id:8,number:'302',floor:3,type:'Phòng 4 người',cap:4,occupied:0,price:430000,status:'available',desc:'Gần thang máy',createdAt:'2024-09-01'},
    {id:9,number:'401',floor:4,type:'Phòng đơn',cap:1,occupied:0,price:950000,status:'maintenance',desc:'Sơn lại tường',createdAt:'2024-09-01'},
  ]);DB.set('_id_room',9);
  DB.set('students',[
    {id:1,name:'Nguyễn Văn An',sid:'SV2024001',gender:'Nam',dob:'2004-03-15',phone:'0901234567',email:'an.nv@email.com',major:'Công nghệ thông tin',year:'2',hometown:'Hà Nội',room:'101',createdAt:'2024-09-01'},
    {id:2,name:'Trần Thị Bình',sid:'SV2024002',gender:'Nữ',dob:'2005-07-22',phone:'0912345678',email:'binh.tt@email.com',major:'Kế toán',year:'1',hometown:'Hải Phòng',room:'101',createdAt:'2024-09-02'},
    {id:3,name:'Lê Minh Cường',sid:'SV2024003',gender:'Nam',dob:'2003-11-08',phone:'0923456789',email:'cuong.lm@email.com',major:'Điện tử viễn thông',year:'3',hometown:'Đà Nẵng',room:'102',createdAt:'2024-09-03'},
    {id:4,name:'Phạm Thị Dung',sid:'SV2024004',gender:'Nữ',dob:'2004-05-19',phone:'0934567890',email:'dung.pt@email.com',major:'Quản trị kinh doanh',year:'2',hometown:'TP.HCM',room:'',createdAt:'2024-09-05'},
    {id:5,name:'Hoàng Văn Em',sid:'SV2024005',gender:'Nam',dob:'2003-01-30',phone:'0945678901',email:'em.hv@email.com',major:'Kiến trúc',year:'3',hometown:'Huế',room:'301',createdAt:'2024-09-06'},
    {id:6,name:'Vũ Thị Phương',sid:'SV2024006',gender:'Nữ',dob:'2005-02-14',phone:'0956789012',email:'phuong.vt@email.com',major:'Ngôn ngữ Anh',year:'1',hometown:'Nam Định',room:'',createdAt:'2024-09-07'},
    {id:7,name:'Đặng Quốc Hùng',sid:'SV2024007',gender:'Nam',dob:'2003-06-20',phone:'0967890123',email:'hung.dq@email.com',major:'Cơ khí chế tạo',year:'3',hometown:'Bình Dương',room:'202',createdAt:'2024-09-08'},
    {id:8,name:'Ngô Thị Lan',sid:'SV2024008',gender:'Nữ',dob:'2004-09-11',phone:'0978901234',email:'lan.nt@email.com',major:'Y dược',year:'2',hometown:'Cần Thơ',room:'202',createdAt:'2024-09-09'},
    {id:9,name:'Bùi Minh Khoa',sid:'SV2024009',gender:'Nam',dob:'2005-12-03',phone:'0989012345',email:'khoa.bm@email.com',major:'Công nghệ thông tin',year:'1',hometown:'Hà Nội',room:'202',createdAt:'2024-09-10'},
    {id:10,name:'Đinh Thị Trang',sid:'SV2024010',gender:'Nữ',dob:'2003-04-25',phone:'0990123456',email:'trang.dt@email.com',major:'Marketing',year:'3',hometown:'Đà Lạt',room:'202',createdAt:'2024-09-11'},
  ]);DB.set('_id_student',10);
  DB.set('assignments',[
    {id:1,svId:1,roomId:1,startDate:'2024-09-01',endDate:'2025-06-30',note:'',createdAt:'2024-09-01'},
    {id:2,svId:2,roomId:1,startDate:'2024-09-02',endDate:'2025-06-30',note:'',createdAt:'2024-09-02'},
    {id:3,svId:3,roomId:2,startDate:'2024-09-03',endDate:'2025-06-30',note:'',createdAt:'2024-09-03'},
    {id:4,svId:5,roomId:7,startDate:'2024-09-06',endDate:'2025-06-30',note:'',createdAt:'2024-09-06'},
    {id:5,svId:7,roomId:5,startDate:'2024-09-08',endDate:'2025-06-30',note:'Học bổng',createdAt:'2024-09-08'},
    {id:6,svId:8,roomId:5,startDate:'2024-09-09',endDate:'2025-06-30',note:'',createdAt:'2024-09-09'},
    {id:7,svId:9,roomId:5,startDate:'2024-09-10',endDate:'2025-06-30',note:'',createdAt:'2024-09-10'},
    {id:8,svId:10,roomId:5,startDate:'2024-09-11',endDate:'2025-06-30',note:'',createdAt:'2024-09-11'},
  ]);DB.set('_id_assignment',8);
  DB.set('seeded',true);
}
