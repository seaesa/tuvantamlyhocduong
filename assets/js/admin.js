/* Trang quản trị: yêu cầu tư vấn + bài viết. Đăng nhập chỉ mang tính minh hoạ (lưu trên trình duyệt), cần máy chủ khi dùng thật. */
document.addEventListener("DOMContentLoaded", () => {
  const app = document.getElementById("app");
  const toastEl = document.querySelector(".toast");
  const STATUS = { new: "Mới", contacted: "Đã liên hệ", done: "Hoàn tất" };
  const state = { tab: "requests", filter: "all", q: "", sel: null, editing: null, confirmDel: null };
  let toastT;
  const toast = m => { toastEl.textContent = m; toastEl.classList.add("is-on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("is-on"), 2400); };
  const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
  const when = iso => { const t = String(iso).slice(11, 16); return `${t ? t + " · " : ""}${fmtDate(iso)}`; };
  const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "bai-viet";
  const today = () => localStamp().slice(0, 10);

  /* ---------- Đăng nhập ---------- */
  function login() {
    app.innerHTML = `<div class="login"><div class="form-card">
      <a class="logo" href="/">${LOGO_MARK}<span class="logo__text"><span class="logo__name">${SITE.name}</span><span class="logo__sub">Khu vực quản trị</span></span></a>
      <h1 style="font-size:24px;color:var(--blue)">Đăng nhập</h1>
      <form class="rform" novalidate>
        <div class="field"><label class="flabel" for="pw">Mật khẩu</label><input class="input" id="pw" type="password" autocomplete="current-password"><p class="err" data-err="pw" role="alert"></p></div>
        <button class="btn btn--blue btn--block" type="submit">${icon("lock")}Đăng nhập</button>
        <p class="demo-note">Bản demo: mật khẩu là <b>${esc(SITE.adminPassword)}</b>. Đăng nhập này chỉ chạy trên trình duyệt, không phải bảo mật thật – cần máy chủ khi đưa vào sử dụng.</p>
        <a href="/" class="more">${icon("chev", "")} Về trang web</a>
      </form></div></div>`;
    const f = app.querySelector("form");
    f.querySelector("#pw").focus();
    f.addEventListener("submit", e => {
      e.preventDefault();
      if (f.querySelector("#pw").value === SITE.adminPassword) { sessionStorage.setItem("gln_admin", "1"); render(); }
      else { f.querySelector("[data-err=pw]").textContent = "Mật khẩu chưa đúng."; f.querySelector("#pw").select(); }
    });
  }

  /* ---------- Khung ---------- */
  function shell(inner) {
    const n = Store.requests().filter(r => r.status === "new").length;
    app.innerHTML = `<div class="adm">
      <aside class="adm__side">
        <a class="adm__brand" href="/">${LOGO_MARK}<span>Quản trị</span></a>
        <nav class="adm__nav" aria-label="Quản trị">
          <button type="button" data-tab="requests" aria-current="${state.tab === "requests"}">${icon("inbox")}<span class="lbl">Yêu cầu tư vấn</span>${n ? `<span class="count">${n}</span>` : ""}</button>
          <button type="button" data-tab="posts" aria-current="${state.tab === "posts"}">${icon("file")}<span class="lbl">Bài viết</span></button>
        </nav>
        <div class="adm__bottom adm__nav">
          <a href="/" target="_blank" rel="noopener">${icon("eye")}<span class="lbl">Xem website</span></a>
          <button type="button" data-logout>${icon("logout")}<span class="lbl">Đăng xuất</span></button>
        </div>
      </aside>
      <main class="adm__main" id="main">${inner}</main></div>`;
    app.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => { state.tab = b.dataset.tab; state.sel = null; state.editing = null; state.confirmDel = null; render(); }));
    app.querySelector("[data-logout]").addEventListener("click", () => { sessionStorage.removeItem("gln_admin"); login(); });
  }

  /* ---------- Yêu cầu tư vấn ---------- */
  function requests() {
    const all = Store.requests();
    const count = s => all.filter(r => r.status === s).length;
    const list = all.filter(r => (state.filter === "all" || r.status === state.filter) && (!state.q || norm([r.id, r.name, r.phone, r.email, r.message, r.audience].join(" ")).includes(norm(state.q))));
    const sel = all.find(r => r.id === state.sel);
    shell(`
      <div class="adm__head"><div><h1>Yêu cầu tư vấn</h1><p>Các yêu cầu gửi từ form đăng ký trên website.</p></div>
        <button class="btn btn--outline btn--sm" type="button" data-export>${icon("download")}Xuất CSV</button></div>
      <div class="kpis">
        <div class="kpi"><b>${all.length}</b><span>Tổng yêu cầu</span></div>
        <div class="kpi kpi--new"><b>${count("new")}</b><span>Mới, chưa liên hệ</span></div>
        <div class="kpi"><b>${count("contacted")}</b><span>Đã liên hệ</span></div>
        <div class="kpi"><b>${count("done")}</b><span>Hoàn tất</span></div>
      </div>
      <div class="toolbar">
        <div class="seg" role="group" aria-label="Lọc theo trạng thái">${[["all", "Tất cả"], ["new", "Mới"], ["contacted", "Đã liên hệ"], ["done", "Hoàn tất"]].map(([k, t]) => `<button type="button" data-filter="${k}" aria-pressed="${state.filter === k}">${t}</button>`).join("")}</div>
        <label class="tsearch">${icon("search")}<span class="sr-only">Tìm yêu cầu</span><input type="search" data-q placeholder="Tìm theo tên, số điện thoại, nội dung..." value="${esc(state.q)}"></label>
      </div>
      <div class="adm-grid">
        <div class="card table-wrap">${list.length ? `<table class="data"><thead><tr><th>Mã</th><th>Người gửi</th><th>Đối tượng</th><th>Thời gian</th><th>Trạng thái</th></tr></thead><tbody>
          ${list.map(r => `<tr data-id="${esc(r.id)}" aria-selected="${r.id === state.sel}" tabindex="0"><td><b>${esc(r.id)}</b></td><td><b>${esc(r.name)}</b><small>${esc(r.phone)}</small></td><td>${esc(r.audience)}</td><td>${when(r.createdAt)}</td><td><span class="tag tag--${r.status}">${STATUS[r.status]}</span></td></tr>`).join("")}
          </tbody></table>` : `<div class="empty" style="margin:20px;border:0">${icon("inbox")}<h3>Không có yêu cầu nào</h3><p>${all.length ? "Thử bỏ bộ lọc hoặc từ khoá tìm kiếm." : "Yêu cầu từ form đăng ký sẽ hiện ở đây."}</p></div>`}</div>
        ${sel ? `<section class="card panel" aria-label="Chi tiết yêu cầu">
          <h2>${esc(sel.name)}</h2><p class="panel__sub">${esc(sel.id)} · ${when(sel.createdAt)}</p>
          <dl><dt>Điện thoại</dt><dd><a href="tel:${esc(sel.phone.replace(/\s/g, ""))}">${esc(sel.phone)}</a></dd>
            <dt>Email</dt><dd>${sel.email ? `<a href="mailto:${esc(sel.email)}">${esc(sel.email)}</a>` : "—"}</dd>
            <dt>Đối tượng</dt><dd>${esc(sel.audience)}</dd></dl>
          <span class="flabel">Nội dung cần hỗ trợ</span><div class="panel__msg">${esc(sel.message)}</div>
          <form data-req-form>
            <label class="flabel" for="st">Trạng thái</label>
            <select id="st" name="status">${Object.entries(STATUS).map(([k, t]) => `<option value="${k}"${sel.status === k ? " selected" : ""}>${t}</option>`).join("")}</select>
            <label class="flabel" for="nt" style="margin-top:12px">Ghi chú nội bộ</label>
            <textarea id="nt" name="note" placeholder="VD: Đã gọi, hẹn thứ Bảy 9:00">${esc(sel.note)}</textarea>
            <div class="panel__actions"><button class="btn btn--blue btn--sm" type="submit">Lưu thay đổi</button>
              <button class="btn btn--sm danger" type="button" data-del>${icon("trash")}${state.confirmDel === sel.id ? "Bấm lần nữa để xoá" : "Xoá"}</button></div>
          </form></section>` : `<section class="card panel"><div class="empty" style="border:0;padding:24px 8px">${icon("eye")}<h3>Chọn một yêu cầu</h3><p>Bấm vào một dòng để xem chi tiết và cập nhật trạng thái.</p></div></section>`}
      </div>`);
    app.querySelectorAll("[data-filter]").forEach(b => b.addEventListener("click", () => { state.filter = b.dataset.filter; render(); }));
    const q = app.querySelector("[data-q]");
    q.addEventListener("input", () => { state.q = q.value; const pos = q.selectionStart; render(); const nq = app.querySelector("[data-q]"); nq.focus(); nq.setSelectionRange(pos, pos); });
    app.querySelectorAll("tr[data-id]").forEach(tr => {
      const open = () => { state.sel = tr.dataset.id; state.confirmDel = null; render(); };
      tr.addEventListener("click", open);
      tr.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
    app.querySelector("[data-export]").addEventListener("click", () => {
      const rows = [["Mã", "Họ tên", "Điện thoại", "Email", "Đối tượng", "Nội dung", "Thời gian", "Trạng thái", "Ghi chú"], ...list.map(r => [r.id, r.name, r.phone, r.email, r.audience, r.message, r.createdAt.replace("T", " "), STATUS[r.status], r.note])];
      const csv = "﻿" + rows.map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); a.download = `yeu-cau-tu-van-${today()}.csv`; a.click(); URL.revokeObjectURL(a.href);
      toast(`Đã xuất ${list.length} yêu cầu`);
    });
    const rf = app.querySelector("[data-req-form]");
    if (rf) {
      rf.addEventListener("submit", e => { e.preventDefault(); Store.updateRequest(sel.id, { status: rf.status.value, note: rf.note.value.trim() }); toast("Đã lưu yêu cầu " + sel.id); render(); });
      rf.querySelector("[data-del]").addEventListener("click", () => {
        if (state.confirmDel !== sel.id) { state.confirmDel = sel.id; render(); return; }
        Store.deleteRequest(sel.id); state.sel = null; state.confirmDel = null; toast("Đã xoá yêu cầu " + sel.id); render();
      });
    }
  }

  /* ---------- Bài viết ---------- */
  function posts() {
    const all = Store.posts();
    const list = all.filter(p => !state.q || norm(p.title).includes(norm(state.q)));
    shell(`
      <div class="adm__head"><div><h1>Bài viết</h1><p>${all.filter(p => p.published).length} đã đăng · ${all.filter(p => !p.published).length} bản nháp</p></div>
        <button class="btn btn--blue btn--sm" type="button" data-new>${icon("plus")}Viết bài mới</button></div>
      <div class="toolbar"><label class="tsearch">${icon("search")}<span class="sr-only">Tìm bài viết</span><input type="search" data-q placeholder="Tìm theo tiêu đề..." value="${esc(state.q)}"></label></div>
      <div class="card table-wrap">${list.length ? `<table class="data"><thead><tr><th>Tiêu đề</th><th>Chuyên mục</th><th>Ngày</th><th>Trạng thái</th><th><span class="sr-only">Thao tác</span></th></tr></thead><tbody>
        ${list.map(p => `<tr data-id="${esc(p.id)}" tabindex="0"><td><b>${esc(p.title)}</b><small>${esc(p.excerpt).slice(0, 90)}${p.excerpt.length > 90 ? "…" : ""}</small></td><td>${esc(catName(p.category))}</td><td>${fmtDate(p.date)}</td><td><span class="tag tag--${p.published ? "pub" : "draft"}">${p.published ? "Đã đăng" : "Bản nháp"}</span></td><td style="white-space:nowrap">${p.published ? `<a class="btn btn--sm btn--outline" href="/bai-viet?id=${encodeURIComponent(p.id)}" target="_blank" rel="noopener" data-stop>${icon("eye")}<span class="sr-only">Xem</span></a>` : ""} <button class="btn btn--sm btn--outline" type="button" data-edit="${esc(p.id)}">${icon("edit")}Sửa</button></td></tr>`).join("")}
        </tbody></table>` : `<div class="empty" style="margin:20px;border:0">${icon("file")}<h3>Chưa có bài viết</h3><p>Bấm “Viết bài mới” để bắt đầu.</p></div>`}</div>`);
    app.querySelector("[data-new]").addEventListener("click", () => { state.editing = "__new"; render(); });
    const q = app.querySelector("[data-q]");
    q.addEventListener("input", () => { state.q = q.value; const pos = q.selectionStart; render(); const nq = app.querySelector("[data-q]"); nq.focus(); nq.setSelectionRange(pos, pos); });
    app.querySelectorAll("[data-stop]").forEach(a => a.addEventListener("click", e => e.stopPropagation()));
    app.querySelectorAll("tr[data-id]").forEach(tr => {
      const open = () => { state.editing = tr.dataset.id; state.confirmDel = null; render(); };
      tr.addEventListener("click", e => { if (!e.target.closest("[data-stop]")) open(); });
      tr.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
    });
  }

  function editor() {
    const isNew = state.editing === "__new";
    const p = isNew ? { id: "", title: "", category: CATEGORIES[0].id, date: today(), readMin: 5, published: false, excerpt: "", content: "" } : Store.post(state.editing);
    if (!p) { state.editing = null; return posts(); }
    shell(`
      <div class="adm__head"><div><button class="more" type="button" data-back style="background:none;border:0;padding:0;cursor:pointer">${icon("chev")} Danh sách bài viết</button><h1 style="margin-top:6px">${isNew ? "Viết bài mới" : "Sửa bài viết"}</h1></div></div>
      <form class="card editor" novalidate>
        <div class="field"><label class="flabel" for="e-title">Tiêu đề <span class="req">*</span></label><input class="input" id="e-title" name="title" value="${esc(p.title)}"><p class="err" data-err="title"></p></div>
        <div class="editor__row">
          <div><label class="flabel" for="e-cat">Chuyên mục</label><select id="e-cat" name="category">${CATEGORIES.map(c => `<option value="${c.id}"${c.id === p.category ? " selected" : ""}>${esc(c.name)}</option>`).join("")}</select></div>
          <div><label class="flabel" for="e-date">Ngày đăng</label><input class="input" id="e-date" name="date" type="date" value="${esc(p.date)}"></div>
          <div><label class="flabel" for="e-min">Phút đọc</label><input class="input" id="e-min" name="readMin" type="number" min="1" max="60" value="${esc(p.readMin)}"></div>
        </div>
        <div class="field"><label class="flabel" for="e-img">Ảnh bìa (đường dẫn ảnh, không bắt buộc)</label><input class="input" id="e-img" name="image" type="text" placeholder="https://... hoặc /assets/img/ten-anh.webp" value="${esc(p.image || "")}"><p class="hint">Để trống sẽ dùng ảnh có sẵn hoặc nền màu theo chuyên mục.</p></div>
        <div class="field"><label class="flabel" for="e-ex">Tóm tắt <span class="req">*</span></label><textarea id="e-ex" name="excerpt" rows="2">${esc(p.excerpt)}</textarea><p class="err" data-err="excerpt"></p></div>
        <div class="field"><label class="flabel" for="e-body">Nội dung <span class="req">*</span></label><textarea id="e-body" name="content">${esc(p.content)}</textarea>
          <p class="hint">Cách viết: để trống một dòng giữa các đoạn · <b>## </b>Tiêu đề mục · <b>- </b>gạch đầu dòng · <b>&gt; </b>trích dẫn.</p><p class="err" data-err="content"></p></div>
        <label class="check"><input type="checkbox" name="published"${p.published ? " checked" : ""}> Đăng công khai trên website</label>
        <div class="panel__actions">
          <button class="btn btn--blue" type="submit">Lưu bài viết</button>
          ${isNew ? "" : `<a class="btn btn--outline" href="/bai-viet?id=${encodeURIComponent(p.id)}" target="_blank" rel="noopener">${icon("eye")}Xem</a>
          <button class="btn danger" type="button" data-del>${icon("trash")}${state.confirmDel === p.id ? "Bấm lần nữa để xoá" : "Xoá bài"}</button>`}
        </div>
      </form>`);
    const f = app.querySelector("form");
    app.querySelector("[data-back]").addEventListener("click", () => { state.editing = null; state.confirmDel = null; render(); });
    f.addEventListener("submit", e => {
      e.preventDefault();
      const errs = { title: f.title.value.trim().length < 5 ? "Tiêu đề cần ít nhất 5 ký tự." : "", excerpt: !f.excerpt.value.trim() ? "Vui lòng nhập tóm tắt." : "", content: f.content.value.trim().length < 20 ? "Nội dung còn quá ngắn." : "" };
      Object.entries(errs).forEach(([k, v]) => f.querySelector(`[data-err=${k}]`).textContent = v);
      const bad = Object.keys(errs).find(k => errs[k]);
      if (bad) { f.elements[bad].focus(); return; }
      let id = p.id;
      if (isNew) { const base = slug(f.title.value); id = base; let n = 2; while (Store.post(id)) id = `${base}-${n++}`; }
      Store.savePost({ id, title: f.title.value.trim(), category: f.category.value, date: f.date.value || today(), readMin: Math.max(1, parseInt(f.readMin.value, 10) || 5), excerpt: f.excerpt.value.trim(), content: f.content.value.trim(), image: f.image.value.trim(), published: f.published.checked });
      toast(f.published.checked ? "Đã lưu và đăng bài" : "Đã lưu bản nháp");
      state.editing = null; render();
    });
    const del = app.querySelector("[data-del]");
    if (del) del.addEventListener("click", () => {
      if (state.confirmDel !== p.id) { state.confirmDel = p.id; render(); return; }
      Store.deletePost(p.id); state.editing = null; state.confirmDel = null; toast("Đã xoá bài viết"); render();
    });
  }

  function render() {
    if (sessionStorage.getItem("gln_admin") !== "1") return login();
    if (state.tab === "requests") requests();
    else if (state.editing) editor();
    else posts();
  }
  render();
});
