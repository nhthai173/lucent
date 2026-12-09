// Chạy ở main process, chỉ khi Zalo bật kiểm tra toàn vẹn asar (Windows 26.12+): không sửa được index.html nên tự chèn CSS/JS vào từng cửa sổ Zalo khi trang tải xong.
// File CSS/JS do install.mjs ghi vào ~/.zalo-glass, đọc lại mỗi lần tải trang.
try {
  const { app, webContents } = require("electron"), fs = require("fs"), path = require("path"), D = path.join(require("os").homedir(), ".zalo-glass");
  const rd = (f) => { try { return fs.readFileSync(path.join(D, f), "utf8"); } catch { return ""; } };
  const hook = (wc) => {
    if (wc.__zg) return; wc.__zg = 1;
    // CSP trong index.html chặn fetch tới 127.0.0.1:47831 (OCR/config) nên tắt CSP cho trang qua giao thức debug nội bộ
    try { wc.debugger.attach("1.3"); wc.debugger.sendCommand("Page.setBypassCSP", { enabled: true }).catch(() => {}); } catch {}
    wc.on("dom-ready", () => {
      if (!/\/(index|popup-viewer)\.html/.test(wc.getURL())) return;
      const css = (n, id) => `(()=>{const s=document.createElement("style");s.setAttribute(${JSON.stringify(id)},"");s.textContent=${JSON.stringify(rd(n))};document.head.appendChild(s)})();`;
      wc.executeJavaScript(css("zalo-glass-theme.css", "data-zg-theme") + css("zalo-glass.css", "data-zg-css") + rd("zalo-glass.js")).catch((e) => {
        try { fs.appendFileSync(require("os").tmpdir() + "/zalo-glass.log", "inject-main: " + e + "\n"); } catch {}
      });
    });
  };
  app.on("web-contents-created", (_, wc) => hook(wc));
  webContents.getAllWebContents().forEach(hook);
} catch (e) { try { require("fs").appendFileSync(require("os").tmpdir() + "/zalo-glass.log", "inject-main: " + e.stack + "\n"); } catch {} }
