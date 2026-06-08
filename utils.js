/* ── VARIABLES ── */
:root {
  --primary:#1a3a5c; --primary-light:#2563a8;
  --accent:#e8a020;  --accent-light:#f9c74f;
  --surface:#f5f7fa; --surface-2:#eaf0f8;
  --border:#d1dce8;
  --text:#1a2636;    --muted:#5a6e82;
  --success:#16a34a; --danger:#dc2626;
  --warning:#d97706; --info:#0ea5e9;
  --r:12px; --rs:8px;
  --shadow:0 2px 16px rgba(26,58,92,.10);
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Be Vietnam Pro',sans-serif;background:var(--surface);color:var(--text);min-height:100vh}

/* ── SIDEBAR ── */
#sidebar{position:fixed;top:0;left:0;width:245px;height:100vh;background:var(--primary);display:flex;flex-direction:column;z-index:100}
.sb-brand{padding:20px 18px 16px;border-bottom:1px solid rgba(255,255,255,.1)}
.sb-logo{width:38px;height:38px;background:var(--accent);border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:1.2rem;color:var(--primary);flex-shrink:0}
.sb-brand h1{font-family:'Playfair Display',serif;font-size:1.25rem;color:#fff;line-height:1.2}
.sb-brand h1 span{color:var(--accent-light)}
.sb-brand p{font-size:.68rem;color:rgba(255,255,255,.45);margin-top:3px}
.sb-nav{padding:12px 8px;flex:1;overflow-y:auto}
.sb-label{font-size:.6rem;font-weight:700;letter-spacing:.12em;color:rgba(255,255,255,.32);text-transform:uppercase;padding:12px 10px 5px;display:flex;align-items:center;gap:4px}
.sb-label i{font-size:.6rem}
.sb-link{display:flex;align-items:center;gap:9px;padding:9px 11px;border-radius:var(--rs);color:rgba(255,255,255,.72);font-size:.86rem;font-weight:500;text-decoration:none;transition:all .2s;margin-bottom:2px}
.sb-link:hover{background:rgba(255,255,255,.1);color:#fff}
.sb-link.active{background:var(--accent);color:var(--primary);font-weight:700;box-shadow:0 2px 8px rgba(232,160,32,.3)}
.sb-link i{font-size:1rem;width:19px;text-align:center}
.sb-foot{padding:12px 18px;border-top:1px solid rgba(255,255,255,.1)}
.online{width:6px;height:6px;background:#4ade80;border-radius:50%;display:inline-block}

/* ── MAIN ── */
#main{margin-left:245px;min-height:100vh;display:flex;flex-direction:column}

/* ── TOPBAR ── */
#topbar{position:sticky;top:0;z-index:50;background:#fff;border-bottom:1px solid var(--border);padding:0 24px;height:60px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 1px 6px rgba(26,58,92,.06)}
.tb-left{display:flex;align-items:center;gap:6px}
.tb-left h2{font-size:1.02rem;font-weight:700;color:var(--primary)}
.tb-right{display:flex;align-items:center;gap:8px}
.badge-role{font-size:.7rem;padding:4px 10px;border-radius:20px;background:var(--surface-2);color:var(--primary-light);font-weight:600;display:flex;align-items:center;gap:4px}

/* ── CONTENT ── */
#content{padding:22px;flex:1}

/* ── CARDS ── */
.stat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:13px;margin-bottom:20px}
.stat-card{background:#fff;border-radius:var(--r);padding:17px 18px;border:1px solid var(--border);display:flex;align-items:center;gap:13px;box-shadow:var(--shadow);transition:transform .15s}
.stat-card:hover{transform:translateY(-2px)}
.s-icon{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}
.s-icon.blue{background:#dbeafe;color:#1d4ed8}
.s-icon.green{background:#dcfce7;color:#15803d}
.s-icon.amber{background:#fef3c7;color:#b45309}
.s-icon.red{background:#fee2e2;color:#b91c1c}
.s-icon.purple{background:#ede9fe;color:#7c3aed}
.stat-card h3{font-size:.74rem;color:var(--muted);font-weight:500;margin-bottom:3px}
.stat-num{font-size:1.75rem;font-weight:700;color:var(--text);line-height:1}
.stat-sub{font-size:.68rem;color:var(--muted);margin-top:2px}

/* ── SECTION CARD ── */
.sc{background:#fff;border-radius:var(--r);border:1px solid var(--border);box-shadow:var(--shadow);overflow:hidden;position:relative}
.sc-head{padding:14px 18px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
.sc-head h4{font-size:.93rem;font-weight:700;color:var(--primary);display:flex;align-items:center;gap:7px}
.sc-icon{width:28px;height:28px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:.88rem;flex-shrink:0}
.sc-icon.blue{background:#dbeafe;color:#1d4ed8}
.sc-icon.green{background:#dcfce7;color:#15803d}
.sc-icon.amber{background:#fef3c7;color:#b45309}
.sc-icon.purple{background:#ede9fe;color:#7c3aed}
.sc-icon.teal{background:#ccfbf1;color:#0d9488}
.sc-icon.red{background:#fee2e2;color:#b91c1c}

/* ── QUICK ACTIONS ── */
.qa-row{display:flex;gap:9px;margin-bottom:16px;flex-wrap:wrap}
.qa-btn{display:inline-flex;align-items:center;gap:7px;padding:8px 14px;border-radius:var(--rs);font-size:.8rem;font-weight:600;cursor:pointer;border:1.5px solid var(--border);background:#fff;color:var(--text);transition:all .2s;text-decoration:none}
.qa-btn:hover{border-color:var(--primary-light);color:var(--primary-light);background:var(--surface-2)}

/* ── TABLE ── */
.tbl-wrap{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:.83rem}
thead tr{background:var(--surface-2)}
thead th{padding:9px 13px;font-weight:600;color:var(--muted);font-size:.74rem;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;border-bottom:1px solid var(--border)}
thead th i{font-size:.76rem;margin-right:3px;opacity:.7}
tbody tr{border-bottom:1px solid var(--border);transition:background .12s}
tbody tr:hover{background:#f8fafd}
tbody td{padding:9px 13px;vertical-align:middle}
tbody tr:last-child{border-bottom:none}

/* ── BADGES ── */
.bs{display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:20px;font-size:.71rem;font-weight:600}
.bs.av{background:#dcfce7;color:#15803d}
.bs.fl{background:#fee2e2;color:#b91c1c}
.bs.mt{background:#fef3c7;color:#92400e}
.bs.ac{background:#dcfce7;color:#15803d}
.bs.en{background:#f3f4f6;color:#6b7280}
.bg{display:inline-flex;align-items:center;gap:3px;padding:2px 7px;border-radius:5px;font-size:.7rem;font-weight:600}
.bg.m{background:#dbeafe;color:#1e40af}
.bg.f{background:#fce7f3;color:#9d174d}

/* ── BUTTONS ── */
.btn-p{background:var(--primary);color:#fff;border:none;padding:7px 16px;border-radius:var(--rs);font-size:.83rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:5px;transition:all .2s}
.btn-p:hover{background:var(--primary-light)}
.btn-a{background:var(--accent);color:var(--primary);border:none;padding:7px 16px;border-radius:var(--rs);font-size:.83rem;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:5px;transition:all .2s}
.btn-a:hover{background:var(--accent-light)}
.btn-d{background:var(--danger);color:#fff;border:none;padding:7px 16px;border-radius:var(--rs);font-size:.83rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:5px}
.btn-g{background:transparent;border:1px solid var(--border);color:var(--muted);padding:7px 14px;border-radius:var(--rs);font-size:.83rem;font-weight:500;cursor:pointer;display:inline-flex;align-items:center;gap:5px;transition:all .2s}
.btn-g:hover{background:var(--surface-2);color:var(--text)}
.bi-sm{background:transparent;border:1px solid var(--border);width:29px;height:29px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-size:.86rem;transition:all .15s;color:var(--muted)}
.bi-sm:hover{background:var(--surface-2)}
.bi-sm.ev:hover{background:#dbeafe;color:#1d4ed8;border-color:#93c5fd}
.bi-sm.dv:hover{background:#fee2e2;color:#b91c1c;border-color:#fca5a5}
.bi-sm.vv:hover{background:#dcfce7;color:#15803d;border-color:#86efac}

/* ── SEARCH ── */
.s-box{display:flex;align-items:center;background:var(--surface);border:1px solid var(--border);border-radius:var(--rs);padding:0 9px;gap:5px}
.s-box i{color:var(--muted);font-size:.88rem}
.s-box input{border:none;background:transparent;padding:7px 3px;font-size:.83rem;color:var(--text);outline:none;width:100%;font-family:inherit}

/* ── FORM ── */
.fg{margin-bottom:13px}
.fg label{display:block;font-size:.78rem;font-weight:600;color:var(--text);margin-bottom:4px}
.fg label i{color:var(--primary-light);margin-right:3px;font-size:.8rem}
.req{color:var(--danger);margin-left:2px}
.fc{width:100%;padding:8px 11px;border:1px solid var(--border);border-radius:var(--rs);font-size:.855rem;color:var(--text);font-family:inherit;background:#fff;outline:none;transition:border-color .2s,box-shadow .2s}
.fc:focus{border-color:var(--primary-light);box-shadow:0 0 0 3px rgba(37,99,168,.12)}
.fc.err{border-color:var(--danger)}
.err-msg{display:none;color:var(--danger);font-size:.74rem;margin-top:3px}
.fc.err+.err-msg{display:block}
.f2{display:grid;grid-template-columns:1fr 1fr;gap:11px}
select.fc{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%235a6e82' d='M6 8L1 3h10z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 9px center;padding-right:28px}

/* ── MODAL ── */
.m-ov{display:none;position:fixed;inset:0;background:rgba(0,0,0,.46);z-index:300;align-items:center;justify-content:center;padding:16px}
.m-ov.show{display:flex}
.m-box{background:#fff;border-radius:var(--r);width:100%;max-width:560px;max-height:92vh;overflow-y:auto;box-shadow:0 20px 60px rgba(0,0,0,.2);animation:mIn .2s ease}
.m-box.sm{max-width:410px}
@keyframes mIn{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}
.m-hd{padding:16px 20px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between}
.m-hd-l{display:flex;align-items:center;gap:9px}
.m-ico{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0}
.m-ico.blue{background:#dbeafe;color:#1d4ed8}
.m-ico.teal{background:#ccfbf1;color:#0d9488}
.m-ico.purple{background:#ede9fe;color:#7c3aed}
.m-ico.red{background:#fee2e2;color:#b91c1c}
.m-ico.amber{background:#fef3c7;color:#b45309}
.m-hd h5{font-size:.95rem;font-weight:700;color:var(--primary)}
.m-bd{padding:20px}
.m-ft{padding:13px 20px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;gap:9px}

/* ── AVATAR ── */
.av{width:31px;height:31px;border-radius:50%;background:var(--surface-2);display:inline-flex;align-items:center;justify-content:center;font-size:.7rem;font-weight:700;color:var(--primary);flex-shrink:0}

/* ── TOAST ── */
.ts-stack{position:fixed;bottom:20px;right:20px;z-index:999;display:flex;flex-direction:column;gap:7px}
.ts-item{background:#fff;border:1px solid var(--border);border-radius:var(--rs);padding:10px 14px;min-width:260px;display:flex;align-items:center;gap:9px;box-shadow:0 4px 18px rgba(0,0,0,.11);animation:tsIn .25s ease}
@keyframes tsIn{from{transform:translateY(7px);opacity:0}to{transform:none;opacity:1}}
.ts-item.ok i{color:var(--success)}
.ts-item.err i{color:var(--danger)}
.ts-item.info i{color:var(--info)}
.ts-item p{font-size:.81rem;font-weight:500;flex:1;color:var(--text)}

/* ── SPINNER ── */
.sp-ov{display:none;position:absolute;inset:0;background:rgba(255,255,255,.7);z-index:10;align-items:center;justify-content:center;border-radius:var(--r)}
.sp-ov.show{display:flex}
.spinner{width:28px;height:28px;border:3px solid var(--border);border-top-color:var(--primary-light);border-radius:50%;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

/* ── EMPTY ── */
.empty{padding:46px 20px;text-align:center;color:var(--muted)}
.empty i{font-size:2.6rem;opacity:.28;display:block;margin-bottom:9px}
.empty p{font-size:.86rem}

/* ── CHART ── */
.c-grid{display:flex;align-items:flex-end;gap:9px;height:106px;padding:0 3px}
.c-wrap{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end}
.c-bar{width:100%;background:var(--primary-light);border-radius:4px 4px 0 0;transition:height .6s ease;min-height:4px}
.c-lbl{font-size:.66rem;color:var(--muted);white-space:nowrap}
.c-val{font-size:.68rem;color:var(--primary-light);font-weight:700}

/* ── DETAIL ROWS ── */
.dr{display:flex;align-items:flex-start;gap:9px;padding:8px 0;border-bottom:1px solid var(--border);font-size:.83rem}
.dr:last-child{border-bottom:none}
.dr i{font-size:.92rem;color:var(--primary-light);width:19px;text-align:center;margin-top:1px}
.dr .dl{color:var(--muted);min-width:105px;flex-shrink:0}
.dr .dv{color:var(--text);font-weight:500;flex:1}

/* ── PAGINATION ── */
.pg-bar{padding:11px 18px;border-top:1px solid var(--border);display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.pg-info{font-size:.76rem;color:var(--muted);flex:1}
.pg-btns{display:flex;gap:5px}
.pg-btn{background:transparent;border:1px solid var(--border);width:29px;height:29px;border-radius:6px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:.78rem;color:var(--muted);transition:all .14s}
.pg-btn:hover:not(:disabled){background:var(--primary);color:#fff;border-color:var(--primary)}
.pg-btn.cur{background:var(--primary);color:#fff;border-color:var(--primary);font-weight:700}
.pg-btn:disabled{opacity:.38;cursor:not-allowed}

/* ── ALERT BAR ── */
.alert-bar{display:flex;align-items:center;gap:9px;padding:11px 14px;border-radius:var(--rs);margin-bottom:16px;font-size:.82rem}
.alert-bar.warn{background:#fef3c7;border:1px solid #fcd34d;color:#92400e}
.alert-bar.info{background:#dbeafe;border:1px solid #93c5fd;color:#1e40af}

@media(max-width:768px){
  #sidebar{transform:translateX(-100%)}
  #sidebar.open{transform:none}
  #main{margin-left:0}
  #content{padding:13px}
  .f2{grid-template-columns:1fr}
  .stat-grid{grid-template-columns:1fr 1fr}
}
@media(max-width:480px){.stat-grid{grid-template-columns:1fr}}
::-webkit-scrollbar{width:5px;height:5px}
::-webkit-scrollbar-track{background:var(--surface)}
::-webkit-scrollbar-thumb{background:var(--border);border-radius:3px}
