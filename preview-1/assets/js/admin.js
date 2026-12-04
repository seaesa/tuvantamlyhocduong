/* Trang quản trị: yêu cầu tư vấn và bài viết. Đăng nhập chỉ mang tính minh hoạ (lưu trên trình duyệt). */
document.addEventListener("DOMContentLoaded", () => {
  const today = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
  const app = document.getElementById("app");
  const toastEl = document.querySelector(".toast");
  const STATUS = { new: "Mới", contacted: "Đã liên hệ", done: "Hoàn tất" };
  const state = { tab: "requests", filter: "all", q: "", sel: null, editing: null };
  let toastT;
  const toast = (m) => { toastEl.textContent = m; toastEl.classList.add("is-on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("is-on"), 2200); };
  const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
  const when = iso => { const d = new Date(iso); return isNaN(d) ? "" : `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} · ${fmtDate(iso)}`; };
  const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "bai-viet";

  /* ---------- Đăng nhập ---------- */
  function login() {
    app.innerHTML = `<div class="login field--cobalt"><div class="nhan"><div class="nhan__frame">
      <span class="nhan__tab">QUẢN TRỊ</span>
      <h1>Đăng nhập</h1>
      <p style="color:var(--ink-2)">Khu vực dành cho chuyên gia quản lý bài viết và yêu cầu tư vấn.</p>
      <form class="lform" style="margin-top:12px" novalidate>
        <div class="lform__row"><label for="pw">Mật khẩu:</label><input id="pw" type="password" autocomplete="current-password"><p class="lform__err" data-err="pw" role="alert"></p></div>
        <div class="lform__foot"><button class="btn btn--pink" type="submit">${icon("lock")}Vào trang quản trị</button>
        <p class="form-note">${icon("info")}<span>Bản demo: mật khẩu là <b>${esc(SITE.adminPassword)}</b>. Đây không phải bảo mật thật, cần có máy chủ khi đưa vào sử dụng.</span></p>
        <a href="index.html" style="font-weight:700">← Về trang web</a></div>
      </form></div></div></div>`;
    const f = app.querySelector("form");
    f.pw.focus();
    f.addEventListener("submit", e => {
      e.preventDefault();
      if (f.pw.value === SITE.adminPassword) { sessionStorage.setItem("gln_admin", "1"); render(); }
      else { const er = f.querySelector("[data-err]"); er.textContent = "Mật khẩu chưa đúng. Thử lại."; er.closest(".lform__row").classList.add("is-invalid"); f.pw.select(); }
    });
  }

  /* ---------- Khung chung ---------- */
  function shell(inner) {
    const newCount = Store.requests().filter(r => r.status === "new").length;
    app.innerHTML = `<header class="admin-bar"><div class="wrap admin-bar__in">
        <a class="brand" href="index.html" style="color:#fff;font-size:1.1rem">${SITE.name}<span class="chip chip--yellow">Quản trị</span></a>
        <div class="admin-tabs" role="tablist">
          <button role="tab" data-tab="requests" aria-selected="${state.tab === "requests"}">Yêu cầu tư vấn${newCount ? `<span class="count">${newCount}</span>` : ""}</button>
          <button role="tab" data-tab="posts" aria-selected="${state.tab === "posts"}">Bài viết</button>
        </div>
        <button class="btn btn--ghost btn--sm" data-logout>Đăng xuất</button>
      </div></header>
      <main class="wrap admin-main">${inner}</main>`;
  }

  /* ---------- Yêu cầu tư vấn ---------- */
  function requestsView() {
    const all = Store.requests();
    const counts = { all: all.length, new: 0, contacted: 0, done: 0 };
    all.forEach(r => counts[r.status]++);
    const list = all.filter(r => (state.filter === "all" || r.status === state.filter) &&
      (!state.q || norm(`${r.id} ${r.name} ${r.phone} ${r.email} ${r.message}`).includes(norm(state.q))));
    const sel = all.find(r => r.id === state.sel);
    const seg = [["all", "Tất cả"], ["new", "Mới"], ["contacted", "Đã liên hệ"], ["done", "Hoàn tất"]]
      .map(([k, t]) => `<button data-filter="${k}" aria-pressed="${state.filter === k}">${t} · ${counts[k]}</button>`).join("");
    const rows = list.map(r => `<tr data-id="${esc(r.id)}" class="${r.id === state.sel ? "is-active" : ""}" tabindex="0">
        <td><b>${esc(r.id)}</b><div class="muted">${when(r.createdAt)}</div></td>
        <td><b>${esc(r.name)}</b><div class="muted">${esc(r.phone)}</div></td>
        <td>${esc(r.audience)}</td>
        <td style="max-width:340px">${esc(r.message.length > 90 ? r.message.slice(0, 90) + "…" : r.message)}</td>
        <td><span class="status status--${r.status}">${STATUS[r.status]}</span></td></tr>`).join("");
    const empty = all.length
      ? `<div class="empty"><div class="empty__lines"></div><p class="hand">Không có yêu cầu nào khớp bộ lọc.</p><button class="btn btn--ink btn--sm" data-clear>Bỏ lọc</button></div>`
      : `<div class="empty"><div class="empty__lines"></div><p class="hand">Chưa có yêu cầu tư vấn nào.</p><p class="muted">Khi phụ huynh gửi nhãn đăng ký, yêu cầu sẽ xuất hiện ở đây.</p></div>`;
    const panel = sel ? `<aside class="panel" aria-label="Chi tiết yêu cầu">
        <h2>${esc(sel.name)}</h2><span class="status status--${sel.status}">${STATUS[sel.status]}</span>
        <dl><dt>Mã</dt><dd>${esc(sel.id)}</dd><dt>Gửi lúc</dt><dd>${when(sel.createdAt)}</dd>
          <dt>Điện thoại</dt><dd><a href="tel:${esc(sel.phone.replace(/\s/g, ""))}">${esc(sel.phone)}</a></dd>
          <dt>Email</dt><dd>${sel.email ? `<a href="mailto:${esc(sel.email)}">${esc(sel.email)}</a>` : "<span class='muted'>Không có</span>"}</dd>
          <dt>Tư vấn cho</dt><dd>${esc(sel.audience)}</dd></dl>
        <div class="msg">${esc(sel.message)}</div>
        <label class="f">Trạng thái<select data-status>${Object.entries(STATUS).map(([k, t]) => `<option value="${k}"${k === sel.status ? " selected" : ""}>${t}</option>`).join("")}</select></label>
        <label class="f">Ghi chú nội bộ<textarea rows="3" data-note placeholder="Ví dụ: đã gọi, hẹn thứ 6…">${esc(sel.note)}</textarea></label>
        <div class="btn-row" style="margin-top:16px"><button class="btn btn--pink btn--sm" data-save>Lưu thay đổi</button><button class="btn btn--ghost btn--sm" data-del="${esc(sel.id)}">Xoá</button></div>
      </aside>` : `<aside class="panel"><div class="empty" style="padding:24px 8px"><div class="empty__lines" style="height:40px"></div><p class="hand" style="font-size:1.5rem">Chọn một yêu cầu để xem chi tiết.</p></div></aside>`;
    shell(`<div class="admin-tools"><h1>Yêu cầu tư vấn</h1>
        <label class="search" style="margin-left:0">${icon("search")}<span class="sr-only">Tìm yêu cầu</span><input type="search" data-q value="${esc(state.q)}" placeholder="Tên, số điện thoại, mã…"></label>
        <button class="btn btn--ink btn--sm" data-csv ${all.length ? "" : "disabled"}>Xuất CSV</button></div>
      <div class="stat-row"><div class="seg" role="group" aria-label="Lọc trạng thái">${seg}</div></div>
      <div class="admin-split"><div class="table-wrap">${list.length ? `<table class="data"><thead><tr><th>Mã</th><th>Người gửi</th><th>Đối tượng</th><th>Nội dung</th><th>Trạng thái</th></tr></thead><tbody>${rows}</tbody></table>` : empty}</div>${panel}</div>`);
  }

  function csv() {
    const cols = ["id", "createdAt", "name", "phone", "email", "audience", "message", "status", "note"];
    const q = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const body = [cols.join(","), ...Store.requests().map(r => cols.map(c => q(c === "status" ? STATUS[r.status] : r[c])).join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + body], { type: "text/csv;charset=utf-8" }));
    a.download = `yeu-cau-tu-van-${today()}.csv`;
    a.click(); URL.revokeObjectURL(a.href);
  }

  /* ---------- Bài viết ---------- */
  function postsView() {
    const ps = Store.posts().filter(p => !state.q || norm(p.title).includes(norm(state.q)));
    const rows = ps.map(p => `<tr data-edit="${esc(p.id)}" tabindex="0">
        <td><b>${esc(p.title)}</b><div class="muted">${esc(p.excerpt.slice(0, 80))}${p.excerpt.length > 80 ? "…" : ""}</div></td>
        <td>${esc(p.category)}</td><td>${fmtDate(p.date)}</td>
        <td><span class="status ${p.published ? "status--pub" : "status--draft"}">${p.published ? "Đã đăng" : "Bản nháp"}</span></td></tr>`).join("");
    const empty = `<div class="empty"><div class="empty__lines"></div><p class="hand">${state.q ? "Không có bài viết nào khớp." : "Chưa có bài viết nào."}</p><button class="btn btn--pink btn--sm" data-new>Viết bài đầu tiên</button></div>`;
    shell(`<div class="admin-tools"><h1>Bài viết</h1>
        <label class="search" style="margin-left:0">${icon("search")}<span class="sr-only">Tìm bài viết</span><input type="search" data-q value="${esc(state.q)}" placeholder="Tìm theo tiêu đề…"></label>
        <button class="btn btn--pink btn--sm" data-new>Viết bài mới</button></div>
      <div class="table-wrap">${ps.length ? `<table class="data"><thead><tr><th>Tiêu đề</th><th>Chủ đề</th><th>Ngày</th><th>Trạng thái</th></tr></thead><tbody>${rows}</tbody></table>` : empty}</div>`);
  }

  function editorView() {
    const isNew = state.editing === "__new";
    const p = isNew ? { id: "", title: "", category: CATEGORIES[0], excerpt: "", content: "", date: today(), readMin: 5, published: false } : Store.post(state.editing);
    if (!p) { state.editing = null; return postsView(); }
    shell(`<div class="admin-tools"><h1>${isNew ? "Viết bài mới" : "Sửa bài viết"}</h1>
        ${!isNew && p.published ? `<a class="btn btn--ghost btn--sm" href="bai-viet.html?id=${encodeURIComponent(p.id)}" target="_blank" rel="noopener">Xem trên trang</a>` : ""}
        <button class="btn btn--ghost btn--sm" data-cancel>Quay lại danh sách</button></div>
      <form class="editor table-wrap" style="padding:28px" novalidate>
        <label>Tiêu đề<input name="title" value="${esc(p.title)}" required></label>
        <div class="editor__row">
          <label>Chủ đề<select name="category">${CATEGORIES.map(c => `<option${c === p.category ? " selected" : ""}>${esc(c)}</option>`).join("")}</select></label>
          <div class="editor__row"><label>Ngày đăng<input type="date" name="date" value="${esc(p.date)}"></label><label>Phút đọc<input type="number" min="1" max="60" name="readMin" value="${p.readMin || 5}"></label></div>
        </div>
        <label>Tóm tắt<textarea name="excerpt" style="min-height:80px">${esc(p.excerpt)}</textarea></label>
        <label>Nội dung <span class="hint">Cách một dòng trống giữa các đoạn. Dòng bắt đầu bằng "## " là tiêu đề mục, "- " là gạch đầu dòng, "> " là trích dẫn.</span><textarea name="content">${esc(p.content)}</textarea></label>
        <label class="toggle"><input type="checkbox" name="published" ${p.published ? "checked" : ""}>Đăng công khai trên blog</label>
        <p class="lform__err" data-err="editor" role="alert"></p>
        <div class="btn-row"><button class="btn btn--pink" type="submit">${isNew ? "Lưu bài viết" : "Lưu thay đổi"}</button>${isNew ? "" : `<button class="btn btn--ghost" type="button" data-delpost="${esc(p.id)}">Xoá bài viết</button>`}</div>
      </form>`);
    const f = app.querySelector("form.editor");
    f.title.focus();
    f.addEventListener("submit", e => {
      e.preventDefault();
      const err = f.querySelector("[data-err]");
      if (f.title.value.trim().length < 5) { err.textContent = "Tiêu đề cần ít nhất 5 ký tự."; f.title.focus(); return; }
      if (f.content.value.trim().length < 20) { err.textContent = "Nội dung còn quá ngắn (ít nhất 20 ký tự)."; f.content.focus(); return; }
      let id = p.id;
      if (isNew) { id = slug(f.title.value); let n = 2; while (Store.post(id)) id = slug(f.title.value) + "-" + n++; }
      Store.savePost({ id, title: f.title.value.trim(), category: f.category.value, date: f.date.value || today(),
        readMin: Math.max(1, parseInt(f.readMin.value, 10) || 5), excerpt: f.excerpt.value.trim(), content: f.content.value.trim(), published: f.published.checked });
      state.editing = null; toast(isNew ? "Đã lưu bài viết mới" : "Đã lưu thay đổi"); render();
    });
  }

  /* ---------- Điều phối ---------- */
  function render() {
    if (sessionStorage.getItem("gln_admin") !== "1") return login();
    if (state.tab === "requests") requestsView();
    else if (state.editing) editorView();
    else postsView();
  }

  function confirmBtn(btn, run) {
    if (btn.dataset.armed) return run();
    btn.dataset.armed = "1"; btn.textContent = "Bấm lần nữa để xoá"; btn.classList.add("btn--ink");
    setTimeout(() => { if (btn.isConnected) { delete btn.dataset.armed; btn.textContent = "Xoá"; btn.classList.remove("btn--ink"); } }, 3000);
  }

  app.addEventListener("click", e => {
    const t = e.target.closest("button, tr");
    if (!t) return;
    if (t.dataset.tab) { state.tab = t.dataset.tab; state.q = ""; state.editing = null; return render(); }
    if (t.hasAttribute("data-logout")) { sessionStorage.removeItem("gln_admin"); return render(); }
    if (t.dataset.filter) { state.filter = t.dataset.filter; return render(); }
    if (t.hasAttribute("data-clear")) { state.filter = "all"; state.q = ""; return render(); }
    if (t.hasAttribute("data-csv")) return csv();
    if (t.tagName === "TR" && t.dataset.id) { state.sel = t.dataset.id; return render(); }
    if (t.tagName === "TR" && t.dataset.edit) { state.editing = t.dataset.edit; return render(); }
    if (t.hasAttribute("data-new")) { state.editing = "__new"; return render(); }
    if (t.hasAttribute("data-cancel")) { state.editing = null; return render(); }
    if (t.hasAttribute("data-save")) {
      Store.updateRequest(state.sel, { status: app.querySelector("[data-status]").value, note: app.querySelector("[data-note]").value.trim() });
      toast("Đã lưu yêu cầu " + state.sel); return render();
    }
    if (t.dataset.del) return confirmBtn(t, () => { Store.deleteRequest(t.dataset.del); toast("Đã xoá yêu cầu " + t.dataset.del); state.sel = null; render(); });
    if (t.dataset.delpost) return confirmBtn(t, () => { Store.deletePost(t.dataset.delpost); toast("Đã xoá bài viết"); state.editing = null; render(); });
  });
  app.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.tagName === "TR") e.target.click(); });
  app.addEventListener("input", e => {
    if (!e.target.hasAttribute("data-q")) return;
    state.q = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const i = app.querySelector("[data-q]"); i.focus(); i.setSelectionRange(pos, pos);
  });

  render();
});
