/* Thành phần dùng chung: header, footer, nút liên hệ nhanh, slider, form đăng ký, thẻ bài viết. */
(function () {
  /* Đường dẫn gọn: hiển thị /dich-vu thay cho /dich-vu.html */
  if (/\.html$/.test(location.pathname)) {
    const clean = location.pathname.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "");
    history.replaceState(null, "", clean + location.search + location.hash);
  }
  const S = window.SITE;

  const P = {
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    chev: '<path d="m9 18 6-6-6-6"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    sprout: '<path d="M7 20h10M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
    brain: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M12 5v13"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    edit: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    messenger: '<path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.4 5.5 3.7 7.2V22l3.4-1.9c.9.3 1.9.4 2.9.4 5.5 0 10-4.1 10-9.2S17.5 2 12 2Z"/><path d="m6.5 13.5 3.5-3.7 2.3 2.2 3.2-2.2-3.5 3.7-2.3-2.2z" fill="currentColor"/>',
    zalo: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9 9h6l-6 6h6"/>'
  };
  const STAR = '<svg class="ico ico--fill" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
  window.icon = (n, cls = "") => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ""}</svg>`;
  window.stars = (k = 5) => STAR.repeat(k);
  window.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  window.fmtDate = iso => { const [y, m, d] = String(iso).slice(0, 10).split("-"); return y ? `${d}/${m}/${y}` : ""; };
  window.catName = id => (CATEGORIES.find(c => c.id === id) || {}).name || "Chia sẻ";
  const COVER_ICON = { "phu-huynh": "users", "hoc-sinh": "cap", "ap-luc-thi-cu": "book", "huong-nghiep": "compass" };
  /* Ảnh bìa: ưu tiên ảnh nhập trong trang quản trị, sau đó ảnh có sẵn của bài mẫu, cuối cùng là nền màu theo chuyên mục. */
  const SEED_COVERS = ["con-bong-it-noi", "ap-luc-thi-lop-10", "nhan-dien-bat-nat", "chon-khoi-thi", "giac-ngu-tuoi-teen", "ky-nang-tu-cham-soc"];
  window.coverSrc = p => p.image || (SEED_COVERS.includes(p.id) ? `/assets/img/post-${p.id}.webp` : "");
  window.coverHTML = (p, tag = true) => {
    const cat = p.category, src = coverSrc(p);
    return `<div class="post__cover cover--${esc(cat)}${src ? " has-img" : ""}" aria-hidden="true">${src ? `<img src="${esc(src)}" alt="" loading="lazy" decoding="async">` : icon(COVER_ICON[cat] || "heart")}${tag ? `<span class="post__tag">${esc(catName(cat))}</span>` : ""}</div>`;
  };
  window.postCard = (p, h = "h3") => `<article class="post">
      <a href="/bai-viet?id=${encodeURIComponent(p.id)}" tabindex="-1" aria-hidden="true">${coverHTML(p)}</a>
      <div class="post__body">
        <div class="post__meta"><span>${icon("calendar")}${fmtDate(p.date)}</span><span>${icon("clock")}${p.readMin || 5} phút đọc</span></div>
        <${h}><a href="/bai-viet?id=${encodeURIComponent(p.id)}">${esc(p.title)}</a></${h}>
        <p>${esc(p.excerpt)}</p>
        <a class="more" href="/bai-viet?id=${encodeURIComponent(p.id)}">Xem tiếp ${icon("chev")}<span class="sr-only">: ${esc(p.title)}</span></a>
      </div></article>`;
  window.renderContent = txt => String(txt || "").split(/\n\s*\n/).map(b => {
    b = b.trim(); if (!b) return "";
    if (b.startsWith("## ")) return `<h2>${esc(b.slice(3))}</h2>`;
    if (b.startsWith("> ")) return `<blockquote><p>${esc(b.replace(/^>\s?/gm, ""))}</p></blockquote>`;
    if (/^- /.test(b)) return `<ul>${b.split("\n").map(l => `<li>${esc(l.replace(/^-\s*/, ""))}</li>`).join("")}</ul>`;
    return `<p>${esc(b).replace(/\n/g, "<br>")}</p>`;
  }).join("");
  window.isOpenNow = (d = new Date()) => S.hours.days.includes(d.getDay()) && d.getHours() >= S.hours.open && d.getHours() < S.hours.close;

  const MARK = `<svg class="logo__mark" viewBox="0 0 52 52" aria-hidden="true"><rect width="52" height="52" rx="10" fill="#1a6cad"/><path d="M14 22a12 12 0 0 1 24 0c0 5-3 8-6 10l-1 6h-10l-1-6c-3-2-6-5-6-10z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M21 38h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M26 27c-3-2-5-3.6-5-5.6a2.6 2.6 0 0 1 5-1 2.6 2.6 0 0 1 5 1c0 2-2 3.6-5 5.6z" fill="#ffd76a"/></svg>`;
  window.LOGO_MARK = MARK;
  const NAV = [["/", "Trang chủ"], ["/gioi-thieu", "Chuyên gia"], ["/dich-vu", "Dịch vụ"], ["/blog", "Blog"], ["/dang-ky", "Đăng ký tư vấn"]];
  const here = "/" + location.pathname.replace(/\/+$/, "").split("/").pop().replace(/\.html$/, "").replace(/^index$/, "");
  const current = here === "/bai-viet" ? "/blog" : here;

  function header() {
    return `<div class="topbar"><div class="container">
        <div class="topbar__left"><span>${icon("clock")}Giờ tư vấn: ${S.hours.label}</span><span>${icon("mail")}${esc(S.email)}</span></div>
        <div class="topbar__social">
          <a href="${S.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon("facebook")}</a>
          <a href="${S.zalo}" target="_blank" rel="noopener" aria-label="Zalo">${icon("zalo")}</a>
          <a href="${S.messenger}" target="_blank" rel="noopener" aria-label="Messenger">${icon("messenger")}</a>
          <a href="tel:${S.hotlineTel}" aria-label="Gọi hotline">${icon("phone")}</a>
          <a href="mailto:${S.email}" aria-label="Gửi email">${icon("mail")}</a>
        </div></div></div>
      <div class="header-mid"><div class="container">
        <a class="logo" href="/" aria-label="${S.name} – Trang chủ">${MARK}<span class="logo__text"><span class="logo__name">${S.name}</span><span class="logo__sub">Lắng nghe để con lớn lên vững vàng</span></span></a>
        <div class="header-info">
          <div class="hinfo">${icon("phone")}<div><b>Hotline tư vấn</b><a class="hinfo__hot" href="tel:${S.hotlineTel}">${S.hotline}</a></div></div>
          <div class="hinfo">${icon("mail")}<div><b>Địa chỉ email</b><a href="mailto:${S.email}">${esc(S.email)}</a></div></div>
          <div class="hinfo hinfo--addr">${icon("pin")}<div><b>Phòng tư vấn</b><span>${esc(S.address)}</span></div></div>
        </div></div></div>
      <nav class="navbar" aria-label="Điều hướng chính"><div class="container">
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Mở menu">${icon("menu")}</button>
        <div class="nav" id="main-nav">${NAV.map(([h, t]) => `<a href="${h}"${h === current ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</div>
        <form class="nav-search" action="/blog" role="search"><label class="sr-only" for="q-top">Tìm bài viết</label><input id="q-top" name="q" type="search" placeholder="Tìm bài viết..."><button type="submit" aria-label="Tìm">${icon("search")}</button></form>
        <a class="btn btn--white btn--sm nav-cta" href="/dang-ky">Đăng ký tư vấn</a>
      </div></nav>`;
  }

  function footer() {
    return `<div class="container footer__grid">
        <div><h3>Thông tin liên hệ</h3>
          <p><b>${S.name}</b> đồng hành cùng học sinh THCS–THPT, phụ huynh và nhà trường trong chăm sóc sức khoẻ tinh thần tuổi học trò.</p>
          <ul class="footer__contact">
            <li>${icon("pin")}<span>${esc(S.address)}</span></li>
            <li>${icon("phone")}<span>Hotline: <a href="tel:${S.hotlineTel}">${S.hotline}</a></span></li>
            <li>${icon("mail")}<span>Email: <a href="mailto:${S.email}">${esc(S.email)}</a></span></li>
            <li>${icon("clock")}<span>Giờ tư vấn: ${S.hours.label}</span></li>
          </ul></div>
        <div><h3>Liên kết nhanh</h3><ul class="footer__links">${NAV.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
        <div><h3>Dịch vụ</h3><ul class="footer__links">
          <li><a href="/dich-vu#ca-nhan">Tư vấn cá nhân cho học sinh</a></li>
          <li><a href="/dich-vu#phu-huynh">Tư vấn cho phụ huynh</a></li>
          <li><a href="/dich-vu#gia-dinh">Tư vấn gia đình</a></li>
          <li><a href="/dich-vu#huong-nghiep">Hướng nghiệp</a></li>
          <li><a href="/dich-vu#thi-cu">Vượt qua áp lực thi cử</a></li>
          <li><a href="/dich-vu#truong-hoc">Chương trình cho nhà trường</a></li></ul></div>
        <div><h3>Kết nối với chúng tôi</h3>
          <p>Nhắn tin để được phản hồi trong giờ tư vấn, hoặc gọi hotline nếu cần trao đổi ngay.</p>
          <a class="btn btn--white btn--sm" href="/dang-ky">Đăng ký tư vấn ${icon("arrow")}</a>
          <div class="footer__social">
            <a href="${S.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon("facebook")}</a>
            <a href="${S.zalo}" target="_blank" rel="noopener" aria-label="Zalo">${icon("zalo")}</a>
            <a href="${S.messenger}" target="_blank" rel="noopener" aria-label="Messenger">${icon("messenger")}</a>
            <a href="mailto:${S.email}" aria-label="Email">${icon("mail")}</a>
          </div></div>
      </div>
      <div class="footer__bottom"><div class="container">
        <p><b>${S.name}</b> · Tư vấn tâm lý học đường</p>
        <p>Website dùng dữ liệu mẫu: thông tin chuyên gia, số điện thoại, địa chỉ và liên kết cần được thay bằng thông tin thật.</p>
        <p class="emergency">Nếu có nguy cơ khẩn cấp đến tính mạng, hãy gọi ngay 115 hoặc đến cơ sở y tế gần nhất.</p>
        <p>© ${new Date().getFullYear()} ${S.name}</p>
      </div></div>`;
  }

  function fab() {
    const el = document.createElement("div");
    el.className = "fab";
    el.innerHTML = `
      <a class="fab__zalo" href="${S.zalo}" target="_blank" rel="noopener" aria-label="Nhắn Zalo"><span class="zalo-word" aria-hidden="true">Zalo</span><span class="fab__tip">Nhắn Zalo</span></a>
      <a class="fab__mess" href="${S.messenger}" target="_blank" rel="noopener" aria-label="Nhắn Messenger">${icon("messenger")}<span class="fab__tip">Nhắn Messenger</span></a>
      <a class="fab__call" href="tel:${S.hotlineTel}" aria-label="Gọi hotline ${S.hotline}">${icon("phone")}<span class="fab__tip">Hotline ${S.hotline}</span></a>`;
    document.body.appendChild(el);
    const top = document.createElement("button");
    top.className = "to-top"; top.type = "button"; top.setAttribute("aria-label", "Lên đầu trang"); top.innerHTML = icon("arrow");
    top.addEventListener("click", () => scrollTo({ top: 0 }));
    document.body.appendChild(top);
    addEventListener("scroll", () => top.classList.toggle("is-on", scrollY > 600), { passive: true });
  }

  /* ---------- Form đăng ký ---------- */
  let uidN = 0;
  window.formHTML = () => {
    const u = "f" + (++uidN);
    return `<form class="rform" novalidate>
      <div class="rform__row">
        <div class="field"><label for="${u}-name">Họ và tên <span class="req">*</span></label><div class="input-wrap"><input id="${u}-name" name="name" type="text" autocomplete="name" placeholder="Nguyễn Văn A" aria-describedby="${u}-name-e">${icon("user")}</div><p class="err" id="${u}-name-e" data-err="name"></p></div>
        <div class="field"><label for="${u}-phone">Số điện thoại <span class="req">*</span></label><div class="input-wrap"><input id="${u}-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="09xx xxx xxx" aria-describedby="${u}-phone-e">${icon("phone")}</div><p class="err" id="${u}-phone-e" data-err="phone"></p></div>
      </div>
      <div class="field"><label for="${u}-email">Email</label><div class="input-wrap"><input id="${u}-email" name="email" type="email" autocomplete="email" placeholder="email@vidu.com (không bắt buộc)" aria-describedby="${u}-email-e">${icon("mail")}</div><p class="err" id="${u}-email-e" data-err="email"></p></div>
      <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="flabel">Đối tượng tư vấn <span class="req">*</span></legend>
        <div class="who">${AUDIENCES.map((a, i) => `<input type="radio" id="${u}-a${i}" name="audience" value="${esc(a)}"><label for="${u}-a${i}">${esc(a)}</label>`).join("")}</div>
        <p class="err" data-err="audience"></p></fieldset>
      <div class="field"><label for="${u}-msg">Nội dung cần hỗ trợ <span class="req">*</span></label><textarea id="${u}-msg" name="message" placeholder="Chia sẻ ngắn gọn điều bạn hoặc con đang gặp phải..." aria-describedby="${u}-msg-e"></textarea><p class="err" id="${u}-msg-e" data-err="message"></p></div>
      <label class="consent"><input type="checkbox" name="consent"><span>Tôi đồng ý để chuyên gia liên hệ lại qua số điện thoại hoặc email đã cung cấp. Thông tin được bảo mật và chỉ dùng cho việc tư vấn.</span></label>
      <p class="err" data-err="consent"></p>
      <button class="btn btn--blue btn--block" type="submit">Gửi yêu cầu tư vấn ${icon("arrow")}</button>
      <p class="form-note">${icon("lock")}Thông tin của bạn được giữ kín.</p>
    </form>
    <div class="form-done" hidden tabindex="-1">
      <div class="form-done__icon">${icon("check")}</div>
      <h3>Đã nhận yêu cầu của bạn</h3>
      <p>Mã yêu cầu</p><div class="code" data-code></div>
      <p>Chuyên gia sẽ liên hệ lại trong giờ tư vấn (${S.hours.label}). Cần trao đổi ngay? Gọi <a href="tel:${S.hotlineTel}">${S.hotline}</a>.</p>
      <button class="btn btn--outline btn--sm" type="button" data-again>Gửi yêu cầu khác</button>
    </div>`;
  };

  const RULES = {
    name: v => v.trim().length < 2 ? "Vui lòng nhập họ và tên." : "",
    phone: v => { const d = v.replace(/[\s.()-]/g, "").replace(/^\+84/, "0"); return !d ? "Vui lòng nhập số điện thoại." : /^0\d{9}$/.test(d) ? "" : "Số điện thoại gồm 10 chữ số, bắt đầu bằng 0."; },
    email: v => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Email chưa đúng định dạng.",
    audience: (_, f) => f.querySelector("[name=audience]:checked") ? "" : "Vui lòng chọn đối tượng tư vấn.",
    message: v => v.trim().length < 10 ? "Hãy chia sẻ thêm một chút (ít nhất 10 ký tự)." : "",
    consent: (_, f) => f.consent.checked ? "" : "Vui lòng đồng ý để chuyên gia liên hệ lại."
  };
  function bindForm(host) {
    host.innerHTML = formHTML();
    const f = host.querySelector("form"), done = host.querySelector(".form-done");
    const check = name => {
      const el = f.elements[name];
      const msg = RULES[name](el && el.value !== undefined ? el.value : "", f);
      const box = f.querySelector(`[data-err="${name}"]`);
      box.textContent = msg;
      const field = box.closest(".field");
      if (field) field.classList.toggle("has-error", !!msg);
      if (el && el.setAttribute) el.setAttribute("aria-invalid", msg ? "true" : "false");
      return !msg;
    };
    const recheck = e => { const n = e.target.name; if (RULES[n] && f.querySelector(`[data-err="${n}"]`).textContent) check(n); };
    f.addEventListener("input", recheck);
    f.addEventListener("change", recheck);
    f.addEventListener("submit", e => {
      e.preventDefault();
      const bad = Object.keys(RULES).filter(n => !check(n));
      if (bad.length) { const first = bad[0] === "audience" ? f.querySelector("[name=audience]") : f.elements[bad[0]]; first && first.focus(); return; }
      const rec = Store.addRequest({ name: f.name.value.trim(), phone: f.phone.value.trim(), email: f.email.value.trim(), audience: f.querySelector("[name=audience]:checked").value, message: f.message.value.trim() });
      done.querySelector("[data-code]").textContent = rec.id;
      f.hidden = true; done.hidden = false; done.focus();
    });
    done.querySelector("[data-again]").addEventListener("click", () => {
      f.reset(); f.querySelectorAll("[data-err]").forEach(b => b.textContent = ""); f.querySelectorAll(".has-error").forEach(x => x.classList.remove("has-error"));
      done.hidden = true; f.hidden = false; f.name.focus();
    });
  }

  /* ---------- Slider ---------- */
  function slider(root) {
    const slides = [...root.querySelectorAll(".slide")];
    if (slides.length < 2) return;
    const dots = root.querySelector(".hero__dots");
    dots.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Chuyển tới banner ${i + 1}"></button>`).join("");
    let i = 0, timer;
    const go = n => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => { s.classList.toggle("is-on", k === i); s.setAttribute("aria-hidden", k === i ? "false" : "true"); s.inert = k !== i; });
      [...dots.children].forEach((d, k) => d.setAttribute("aria-current", k === i ? "true" : "false"));
    };
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = () => { if (!reduce) { clearInterval(timer); timer = setInterval(() => go(i + 1), 6500); } };
    const stop = () => clearInterval(timer);
    dots.addEventListener("click", e => { const k = [...dots.children].indexOf(e.target.closest("button")); if (k >= 0) { go(k); start(); } });
    root.querySelector(".hero__arrow--prev").addEventListener("click", () => { go(i - 1); start(); });
    root.querySelector(".hero__arrow--next").addEventListener("click", () => { go(i + 1); start(); });
    root.addEventListener("mouseenter", stop); root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop); root.addEventListener("focusout", start);
    go(0); start();
  }

  /* ---------- Counters ---------- */
  function counters() {
    const els = document.querySelectorAll("[data-count]");
    if (!els.length) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fmt = n => n.toLocaleString("vi-VN");
    const run = el => {
      const to = +el.dataset.count, suf = el.dataset.suffix || "";
      if (reduce) { el.textContent = fmt(to) + suf; return; }
      const t0 = performance.now(), dur = 1400;
      const tick = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - k, 3)))) + suf; if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: .4 });
    els.forEach(el => { el.textContent = "0" + (el.dataset.suffix || ""); io.observe(el); });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const h = document.querySelector("[data-site-header]");
    if (h) {
      h.innerHTML = header();
      const nb = h.querySelector(".navbar"), tg = h.querySelector(".menu-toggle");
      tg.addEventListener("click", () => { const on = nb.classList.toggle("is-open"); tg.setAttribute("aria-expanded", on); tg.setAttribute("aria-label", on ? "Đóng menu" : "Mở menu"); tg.innerHTML = icon(on ? "close" : "menu"); });
    }
    const ft = document.querySelector("[data-site-footer]");
    if (ft) { ft.classList.add("footer"); ft.innerHTML = footer(); }
    if (!document.body.classList.contains("admin-body")) fab();
    document.querySelectorAll("[data-icon]").forEach(el => el.outerHTML = icon(el.dataset.icon));
    document.querySelectorAll("[data-stars]").forEach(el => el.innerHTML = stars());
    document.querySelectorAll("[data-hotline]").forEach(el => { el.textContent = S.hotline; if (el.tagName === "A") el.href = "tel:" + S.hotlineTel; });
    document.querySelectorAll("[data-email]").forEach(el => { el.textContent = S.email; if (el.tagName === "A") el.href = "mailto:" + S.email; });
    document.querySelectorAll("[data-zalo]").forEach(el => el.href = S.zalo);
    document.querySelectorAll("[data-messenger]").forEach(el => el.href = S.messenger);
    document.querySelectorAll("[data-hours]").forEach(el => el.textContent = S.hours.label);
    document.querySelectorAll("[data-address]").forEach(el => el.textContent = S.address);
    document.querySelectorAll("[data-open-status]").forEach(el => { const on = isOpenNow(); el.classList.toggle("is-off", !on); el.textContent = on ? "Đang trong giờ tư vấn" : "Ngoài giờ tư vấn – để lại lời nhắn"; });
    document.querySelectorAll("[data-latest-posts]").forEach(el => { el.innerHTML = Store.publishedPosts().slice(0, +el.dataset.latestPosts || 3).map(p => postCard(p)).join(""); });
    document.querySelectorAll("[data-register]").forEach(bindForm);
    document.querySelectorAll(".hero").forEach(slider);
    counters();
  });
})();
