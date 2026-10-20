// macOS: thêm mục "Kiểm tra cập nhật" vào menu bánh răng (dưới "Cài đặt"). Zalo tự tải gói cập nhật nhưng không cài được vì app đã bị ký lại; mục này gọi /update của ocr-main.js để cài gói đã tải (chạy update.sh) rồi vá lại theme.
(() => {
  if (!/Mac/.test(navigator.platform) || location.pathname.endsWith("popup-viewer.html")) return;
  const API = "http://127.0.0.1:47831/update", LABEL = "Kiểm tra cập nhật";
  const ICON = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 10-2.3 5.7M20 4v7h-7"/></svg>';
  // Zalo không hiện alert/confirm gốc → hộp thoại tự vẽ (kiểu .zg-dlg, css ở blur.css); ok=true thì có nút Huỷ
  const ask = (msg, ok) => new Promise((res) => {
    const d = document.createElement("div"); d.className = "zg-upd-dlg";
    d.innerHTML = '<div><p></p><footer></footer></div>'; d.querySelector("p").textContent = msg;
    const done = (v) => { d.remove(); res(v); };
    [[ok ? "Cập nhật" : "Đóng", true], ...(ok ? [["Huỷ", false]] : [])].forEach(([t, v]) => { const b = document.createElement("button"); b.textContent = t; b.onclick = () => done(v); d.querySelector("footer").append(b); });
    d.addEventListener("mousedown", (e) => e.target === d && done(false));
    document.body.append(d);
  });
  const run = async () => {
    try {
      const i = await (await fetch(API)).json();
      if (!i.pending) return ask(`Zalo ${i.cur} chưa có bản mới. Zalo tự tải bản mới ở nền, thử lại sau.`);
      if (await ask(`Có Zalo ${i.pending} (đang dùng ${i.cur}). Zalo sẽ thoát, cập nhật rồi tự mở lại với theme. Tiếp tục?`, true)) await fetch(API, { method: "POST" });
    } catch { ask("Không kiểm tra được cập nhật (cần chạy lại install.sh để lưu đường dẫn repo)."); }
  };
  const add = () => {
    const it = [...document.querySelectorAll(".zmenu-item")].find((e) => e.textContent.trim() === "Cài đặt");
    if (!it || it.parentElement.querySelector(".zg-upd") || ![...it.parentElement.querySelectorAll(".zmenu-item")].some((e) => e.textContent.trim() === "Đăng xuất")) return;
    const item = it.cloneNode(true);
    item.classList.add("zg-upd"); item.removeAttribute("data-id");
    const w = document.createTreeWalker(item, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode()); ) if (n.nodeValue.trim()) { n.nodeValue = LABEL; break; }
    const ic = item.querySelector(".menu-icon");
    if (ic) { [...ic.classList].filter((c) => /_\d+_Line$/.test(c)).forEach((c) => ic.classList.remove(c)); ic.innerHTML = ICON; }
    item.addEventListener("click", (e) => {
      e.stopPropagation(); e.preventDefault();
      document.body.dispatchEvent(new MouseEvent("mousedown", { bubbles: true })); // đóng menu
      run();
    }, true);
    it.after(item);
  };
  let q = 0;
  new MutationObserver(() => q || (q = requestAnimationFrame(() => { q = 0; add(); }))).observe(document.documentElement, { childList: true, subtree: true });
})();
