/* Bố cục chung, thanh liên hệ nhanh, form đăng ký và hiển thị bài viết. */
(function () {
  const S = window.SITE;

  const ICONS = {
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    messenger: '<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="m7.5 13.5 3-3.2 2.2 2.2 3.8-2.8-3 3.2-2.2-2.2z"/>',
    zalo: '<rect x="3" y="4" width="18" height="14" rx="5"/><path d="M8 9h5l-5 5h5M16 9v5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3"/>',
    dot: '<circle cx="12" cy="12" r="3"/>',
    leaf: '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19 13 11"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'
  };
  window.icon = (n, cls = "") => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;
  window.esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  window.fmtDate = (iso) => { const [y, m, d] = String(iso).slice(0, 10).split("-"); return `${d}/${m}/${y}`; };

  const MARK = `<svg class="brand__mark" viewBox="0 0 36 40" aria-hidden="true"><rect x="0" y="0" width="36" height="11" fill="#a3161a"/><rect x="9" y="7" width="3" height="7" fill="#8d918d"/><rect x="24" y="7" width="3" height="7" fill="#8d918d"/><rect x="1" y="12" width="34" height="27" fill="#fbfbf8" stroke="#141414" stroke-width="2"/><path d="M12 33c0-5 4-8 6-11M18 22c2 3 6 6 6 11" fill="none" stroke="#141414" stroke-width="2.6" stroke-linecap="round"/><circle cx="18" cy="20" r="2.2" fill="#c8201c"/></svg>`;

  const NAV = [
    ["index.html", "Trang chủ"],
    ["chuyen-gia.html", "Chuyên gia"],
    ["dich-vu.html", "Dịch vụ"],
    ["blog.html", "Blog"]
  ];

  function header() {
    const here = location.pathname.split("/").pop() || "index.html";
    const cur = here === "bai-viet.html" ? "blog.html" : here;
    const links = NAV.map(([h, t]) => `<a href="${h}"${h === cur ? ' aria-current="page"' : ""}>${t}</a>`).join("");
    const cta = `<a class="nav__cta" href="dang-ky.html"${cur === "dang-ky.html" ? ' aria-current="page"' : ""}>Đăng ký tư vấn</a>`;
    return `<div class="wrap site-header__in">
      <a class="brand" href="index.html">${MARK}<span>${S.name}</span></a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="nav">${icon("menu")}Menu</button>
      <nav class="nav" id="nav" aria-label="Điều hướng chính">${links}${cta}</nav>
    </div>`;
  }

  function footer() {
    return `<div class="wrap">
      <div class="site-footer__grid">
        <div>
          <a class="brand" href="index.html">${MARK}<span>${S.name}</span></a>
          <p style="margin-top:16px;max-width:42ch">Tư vấn tâm lý học đường cho học sinh THCS–THPT và đồng hành cùng phụ huynh. Mọi chia sẻ được giữ kín.</p>
        </div>
        <div>
          <h3>Trang</h3>
          <ul>${NAV.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}<li><a href="dang-ky.html">Đăng ký tư vấn</a></li></ul>
        </div>
        <div>
          <h3>Liên hệ</h3>
          <ul>
            <li>Hotline: <a href="tel:${S.hotlineTel}">${S.hotline}</a></li>
            <li>Email: <a href="mailto:${S.email}">${S.email}</a></li>
            <li>Giờ tư vấn: ${S.hours.label}</li>
            <li>${S.address}</li>
          </ul>
        </div>
      </div>
      <div class="site-footer__note">
        <span>Trang web dùng dữ liệu mẫu: thông tin chuyên gia, số điện thoại và liên kết cần được thay bằng thông tin thật.</span>
        <span>Nếu có nguy cơ khẩn cấp đến tính mạng, hãy gọi ngay 115 hoặc đến cơ sở y tế gần nhất.</span>
      </div>
    </div>`;
  }

  function isOpen(d = new Date()) {
    const h = d.getHours() + d.getMinutes() / 60;
    return S.hours.days.includes(d.getDay()) && h >= S.hours.open && h < S.hours.close;
  }

  const WD = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  function nextOpen(d = new Date()) {
    const n = new Date(d);
    if (n.getHours() >= S.hours.close || !S.hours.days.includes(n.getDay())) n.setDate(n.getDate() + 1);
    while (!S.hours.days.includes(n.getDay())) n.setDate(n.getDate() + 1);
    const tmr = new Date(d); tmr.setDate(d.getDate() + 1);
    const when = n.toDateString() === d.toDateString() ? "hôm nay" : n.toDateString() === tmr.toDateString() ? "ngày mai" : WD[n.getDay()];
    return `${S.hours.open}:00 ${when}`;
  }
  function statusText(d = new Date()) {
    return isOpen(d) ? `Đang trong giờ tư vấn · mở đến ${S.hours.close}:00` : `Ngoài giờ tư vấn · mở lại lúc ${nextOpen(d)}`;
  }

  /* -------- Tờ lịch hôm nay, có form ghi chú -------- */
  function calendarHTML(uid, d = new Date()) {
    const L = window.Lunar.toLunar(d.getDate(), d.getMonth() + 1, d.getFullYear());
    const sun = d.getDay() === 0;
    return `<div class="cal${sun ? " is-sunday" : ""}">
      <div class="cal__board"><span>${S.name} · Lịch tư vấn</span></div>
      <div class="cal__stubs" aria-hidden="true"></div>
      <div class="cal__stack">
        <div class="cal__under" aria-hidden="true"></div>
        <div class="cal__sheet cal__sheet--live">
          <div class="cal__month"><span>Tháng ${d.getMonth() + 1}</span><span>${d.getFullYear()}</span></div>
          <div class="cal__day">
            <span class="cal__num" aria-label="Hôm nay, ngày ${d.getDate()} tháng ${d.getMonth() + 1}">${d.getDate()}</span>
            <div class="cal__wd"><b>${WD[d.getDay()]}</b><span>Âm lịch <b class="cal__l">${L.day} tháng ${L.month}${L.leap ? " (nhuận)" : ""}</b> · ${window.Lunar.yearName(L.year)}</span><span>${sun ? "Nghỉ tư vấn" : `Tư vấn ${S.hours.open}:00–${S.hours.close}:00`}</span></div>
          </div>
          <div class="cal__note">
            <h2 class="cal__note-title" id="${uid}-t">Ghi chú hôm nay</h2>
            ${formHTML(uid)}
          </div>
        </div>
      </div>
    </div>`;
  }

  function dock() {
    const el = document.createElement("aside");
    el.className = "dock";
    el.setAttribute("aria-label", "Liên hệ nhanh");
    const open = isOpen();
    if (open) el.classList.add("is-open");
    el.innerHTML = `
      <span class="dock__status"><span class="dock__dot"></span>${open ? "Đang trong giờ" : "Ngoài giờ"}<span class="dock__hours">· ${S.hours.label}</span></span>
      <a href="${S.zalo}" target="_blank" rel="noopener">${icon("zalo")}Zalo</a>
      <a href="${S.messenger}" target="_blank" rel="noopener">${icon("messenger")}Messenger</a>
      <a class="dock__call" href="tel:${S.hotlineTel}">${icon("phone")}<span>Gọi<span class="dock__num"> ${S.hotline}</span></span></a>`;
    document.body.appendChild(el);
    const quick = document.querySelector("[data-quick]");
    if (quick) {
      quick.innerHTML = `<a class="btn" href="${S.zalo}" target="_blank" rel="noopener">${icon("zalo")}Zalo</a>
        <a class="btn" href="${S.messenger}" target="_blank" rel="noopener">${icon("messenger")}Messenger</a>
        <a class="btn btn--red" href="tel:${S.hotlineTel}">${icon("phone")}Gọi ${S.hotline}</a>`;
      const hero = quick.closest(".hero") || quick;
      if ("IntersectionObserver" in window) {
        el.classList.add("is-tucked");
        new IntersectionObserver(([e]) => el.classList.toggle("is-tucked", e.isIntersecting), { threshold: 0.15 }).observe(hero);
      }
    }
  }

  /* -------- Form đăng ký (dùng ở trang chủ và trang đăng ký) -------- */
  const RULES = {
    name: v => v.trim().length >= 2 || "Vui lòng ghi họ tên (ít nhất 2 ký tự).",
    phone: v => /^(0|\+84)(\d[\s.]?){8,9}\d$/.test(v.trim()) || "Số điện thoại chưa đúng, ví dụ: 0912 345 678.",
    email: v => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Email chưa đúng định dạng, ví dụ: ten@gmail.com.",
    audience: v => !!v || "Chọn đối tượng cần tư vấn.",
    message: v => v.trim().length >= 10 || "Kể ngắn gọn điều bạn đang lo (ít nhất 10 ký tự).",
    consent: (v, f) => f.consent.checked || "Vui lòng đồng ý để chúng tôi liên hệ lại."
  };

  function setErr(form, name, msg) {
    const box = form.querySelector(`[data-err="${name}"]`);
    const row = box && box.closest(".lform__row");
    if (box) box.textContent = msg || "";
    if (row) row.classList.toggle("is-invalid", !!msg);
  }

  function validate(form, only) {
    let ok = true, first = null;
    for (const [name, rule] of Object.entries(RULES)) {
      if (only && only !== name) continue;
      const field = form.elements[name];
      if (!field) continue;
      const val = field instanceof RadioNodeList ? field.value : field.value;
      const res = rule(val || "", form.elements);
      const msg = res === true ? "" : res;
      setErr(form, name, msg);
      if (msg) { ok = false; first = first || name; }
    }
    return { ok, first };
  }

  /* -------- Mẫu form (một nguồn, dùng ở nhiều trang) -------- */
  function formHTML(uid) {
    const who = window.AUDIENCES.map((a, i) => `<input type="radio" name="audience" id="${uid}-a${i}" value="${a}"><label for="${uid}-a${i}">${a}</label>`).join("");
    return `<form class="lform" novalidate aria-label="Đăng ký tư vấn: ghi chú hôm nay">
      <div class="lform__pair"><div class="lform__row"><label for="${uid}-name">Họ và tên:</label><input id="${uid}-name" name="name" autocomplete="name" placeholder="Nguyễn Thị Lan"><p class="lform__err" data-err="name" role="alert"></p></div>
      <div class="lform__row"><label for="${uid}-phone">Số điện thoại:</label><input id="${uid}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="0912 345 678"><p class="lform__err" data-err="phone" role="alert"></p></div></div>
      <div class="lform__row"><label for="${uid}-email">Email (không bắt buộc):</label><input id="${uid}-email" name="email" type="email" autocomplete="email" placeholder="ten@gmail.com"><p class="lform__err" data-err="email" role="alert"></p></div>
      <div class="lform__row lform__row--stack" role="radiogroup" aria-labelledby="${uid}-wl"><span class="lform__label" id="${uid}-wl">Tư vấn cho:</span><div class="who">${who}</div><p class="lform__err" data-err="audience" role="alert"></p></div>
      <div class="lform__row lform__row--stack"><label for="${uid}-msg">Điều bạn đang cần hỗ trợ:</label><textarea id="${uid}-msg" name="message" rows="1" placeholder="Con ít nói, ngại đến lớp…"></textarea><p class="lform__err" data-err="message" role="alert"></p></div>
      <div class="lform__foot">
        <label class="consent"><input type="checkbox" name="consent"><span>Tôi đồng ý để chuyên gia liên hệ lại qua số điện thoại hoặc email đã ghi. Thông tin chỉ dùng cho việc tư vấn và được giữ kín.</span></label>
        <p class="lform__err" data-err="consent" role="alert"></p>
        <button class="btn btn--red" type="submit">Xé tờ này gửi chuyên gia${icon("arrow")}</button>
      </div>
    </form>
    <div class="form-done" hidden aria-live="polite">
      <h3 tabindex="-1">Đã nhận ghi chú của <span data-name></span></h3>
      <p>Mã yêu cầu của bạn</p>
      <span class="form-done__code"></span>
      <p>Chuyên gia sẽ gọi lại trong giờ tư vấn (${S.hours.label}). Cần nói chuyện ngay? Dùng Zalo, Messenger hoặc gọi hotline.</p>
      <button class="btn btn--sm" type="button" data-again>Viết thêm một ghi chú khác</button>
    </div>`;
  }

  function bindForm(form) {
    const done = form.parentElement.querySelector(".form-done");
    form.addEventListener("submit", e => {
      e.preventDefault();
      const { ok, first } = validate(form);
      if (!ok) {
        const f = form.elements[first];
        (f instanceof RadioNodeList ? f[0] : f).focus();
        return;
      }
      const btn = form.querySelector("[type=submit]");
      btn.setAttribute("aria-busy", "true"); btn.disabled = true;
      const fd = new FormData(form);
      setTimeout(() => {
        const rec = Store.addRequest({
          name: fd.get("name").trim(), phone: fd.get("phone").trim(), email: (fd.get("email") || "").trim(),
          audience: fd.get("audience"), message: fd.get("message").trim()
        });
        const show = () => {
          form.hidden = true;
          done.querySelector(".form-done__code").textContent = rec.id;
          done.querySelector("[data-name]").textContent = rec.name;
          done.hidden = false;
          done.querySelector("h3").focus();
          btn.removeAttribute("aria-busy"); btn.disabled = false;
        };
        const cal = form.closest(".cal");
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!cal || still) return show();
        const sheet = cal.querySelector(".cal__sheet--live");
        cal.classList.add("is-tearing");
        sheet.addEventListener("animationend", () => { cal.classList.remove("is-tearing"); show(); }, { once: true });
      }, 450);
    });
    form.addEventListener("focusout", e => { if (e.target.name && form.dataset.touched) validate(form, e.target.name); });
    const recheck = e => {
      form.dataset.touched = "1";
      const box = e.target.name && form.querySelector(`[data-err="${e.target.name}"]`);
      if (box && box.textContent) validate(form, e.target.name);
    };
    form.addEventListener("input", recheck);
    form.addEventListener("change", recheck);
    done && done.querySelector("[data-again]").addEventListener("click", () => {
      form.reset(); delete form.dataset.touched; done.hidden = true; form.hidden = false; form.elements.name.focus();
    });
  }

  /* -------- Bài viết -------- */
  window.postCard = (p, lead, h = "h3") => {
    const [y, m, d] = String(p.date).slice(0, 10).split("-").map(Number);
    const dt = new Date(y, m - 1, d), L = window.Lunar.toLunar(d, m, y);
    return `
    <a class="post${lead ? " post--lead" : ""}" href="bai-viet.html?id=${encodeURIComponent(p.id)}">
      <div class="post__date">
        <span class="post__day${dt.getDay() === 0 ? " is-red" : ""}">${d}</span>
        <span class="post__dmeta"><b>${WD[dt.getDay()]}</b>Tháng ${m}/${y}<br>Âm lịch ${L.day}/${L.month}</span>
      </div>
      <div class="post__body">
        <${h}>${esc(p.title)}</${h}>
        <p>${esc(p.excerpt)}</p>
      </div>
      <div class="post__ticket"><span>${esc(p.category)} · ${S.name}</span><span>${p.readMin || 5} phút đọc</span></div>
    </a>`;
  };
  window.WEEKDAYS = WD;

  window.renderContent = (txt) => {
    const blocks = String(txt || "").replace(/\r/g, "").split(/\n\s*\n/);
    return blocks.map(b => {
      const t = b.trim();
      if (!t) return "";
      if (t.startsWith("## ")) return `<h2>${esc(t.slice(3))}</h2>`;
      if (t.startsWith("> ")) return `<blockquote>${esc(t.replace(/^>\s?/gm, ""))}</blockquote>`;
      const lines = t.split("\n");
      if (lines.every(l => l.trim().startsWith("- "))) return `<ul>${lines.map(l => `<li>${esc(l.trim().slice(2))}</li>`).join("")}</ul>`;
      return `<p>${esc(t).replace(/\n/g, "<br>")}</p>`;
    }).join("");
  };

  document.addEventListener("DOMContentLoaded", () => {
    const h = document.querySelector("[data-site-header]");
    if (h) { h.className = "site-header"; h.innerHTML = header(); }
    const f = document.querySelector("[data-site-footer]");
    if (f) { f.className = "site-footer"; f.innerHTML = footer(); }
    if (!document.body.classList.contains("admin-body")) dock();

    const tog = document.querySelector(".nav-toggle");
    if (tog) tog.addEventListener("click", () => {
      const nav = document.getElementById("nav");
      const open = nav.classList.toggle("is-open");
      tog.setAttribute("aria-expanded", String(open));
    });

    document.querySelectorAll("[data-icon]").forEach(el => { el.outerHTML = icon(el.dataset.icon, el.className); });
    document.querySelectorAll("[data-hotline]").forEach(el => { el.textContent = S.hotline; if (el.tagName === "A") el.href = "tel:" + S.hotlineTel; });
    document.querySelectorAll("[data-hours]").forEach(el => { el.textContent = S.hours.label; });
    document.querySelectorAll("[data-calendar]").forEach((el, i) => { el.outerHTML = calendarHTML("c" + i); });
    document.querySelectorAll("[data-register]").forEach((el, i) => { el.innerHTML = formHTML("f" + i); });
    document.querySelectorAll("[data-status]").forEach(el => {
      el.classList.toggle("is-open", isOpen());
      el.innerHTML = `<span class="status__dot"></span>${statusText()}`;
    });
    document.querySelectorAll("[data-after-hours]").forEach(el => {
      el.hidden = isOpen();
      el.innerHTML = `Bạn vẫn có thể ghi chú ngay bây giờ, chuyên gia sẽ gọi lại lúc ${nextOpen()}. Nếu con đang gặp nguy hiểm, hãy gọi ngay <a href="tel:115"><b>115</b></a>.`;
    });
    document.querySelectorAll("form.lform").forEach(bindForm);

    const latest = document.querySelector("[data-latest-posts]");
    if (latest) {
      const ps = Store.publishedPosts().slice(0, 3);
      latest.innerHTML = ps.length ? ps.map(p => postCard(p, false)).join("")
        : `<div class="empty"><div class="empty__num">0</div><p>Chưa có bài viết nào.</p></div>`;
    }
  });
})();
