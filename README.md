<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>Tìm kiếm – KTX Manager</title>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet"/>
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet"/>
<link href="../css/style.css" rel="stylesheet"/>
</head>
<body>
<div id="main"><div id="content">
  <div class="sc">
    <div class="sc-head"><h4><span class="sc-icon green"><i class="bi bi-search"></i></span>Tìm kiếm toàn cục</h4></div>
    <div style="padding:22px">

      <!-- Thanh tìm kiếm -->
      <div style="display:flex;gap:9px;margin-bottom:14px;flex-wrap:wrap">
        <div class="s-box" style="flex:1;min-width:230px">
          <i class="bi bi-search"></i>
          <input type="text" id="search-q" placeholder="Nhập tên, MSSV, số phòng, ngành, quê quán..." style="font-size:.88rem"/>
        </div>
        <select class="fc" id="search-type" style="width:148px;padding:8px 27px 8px 9px;font-size:.82rem">
          <option value="all">Tất cả</option>
          <option value="student">Chỉ sinh viên</option>
          <option value="room">Chỉ phòng</option>
        </select>
        <button class="btn-p" id="btn-search"><i class="bi bi-search"></i>Tìm kiếm</button>
      </div>

      <!-- Gợi ý nhanh -->
      <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:18px;align-items:center">
        <span style="font-size:.74rem;color:var(--muted)"><i class="bi bi-lightning-fill" style="color:var(--accent)"></i> Gợi ý:</span>
        <button class="qa-btn" style="font-size:.74rem;padding:5px 10px" onclick="quickSearch('Công nghệ thông tin')"><i class="bi bi-cpu"></i>CNTT</button>
        <button class="qa-btn" style="font-size:.74rem;padding:5px 10px" onclick="quickSearch('available')"><i class="bi bi-unlock"></i>Phòng trống</button>
        <button class="qa-btn" style="font-size:.74rem;padding:5px 10px" onclick="quickSearch('maintenance')"><i class="bi bi-wrench"></i>Bảo trì</button>
        <button class="qa-btn" style="font-size:.74rem;padding:5px 10px" onclick="quickSearch('Hà Nội')"><i class="bi bi-geo-alt"></i>Hà Nội</button>
        <button class="qa-btn" style="font-size:.74rem;padding:5px 10px" onclick="quickSearch('SV2024')"><i class="bi bi-card-text"></i>SV2024</button>
      </div>

      <!-- Kết quả -->
      <div id="search-results">
        <div class="empty" style="padding:36px">
          <i class="bi bi-search"></i>
          <p>Nhập từ khoá để tìm kiếm sinh viên hoặc phòng</p>
        </div>
      </div>

    </div>
  </div>
</div></div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="../js/utils.js"></script>
<script src="../js/layout.js"></script>
<script src="../js/search.js"></script>
</body></html>
