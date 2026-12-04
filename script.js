document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());

const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("form-status");
    const button = form.querySelector("button[type='submit']");
    const endpoint = "https://script.google.com/macros/s/AKfycbwJj22DHwmEvSYyzaqSbI5ZsHXE_HUYb-sLVIxjgIIJAxWk2zwzlUmpjfBAJDO1gBsHrw/exec";
    if (endpoint.startsWith("請將")) {
      status.textContent = "網站表單版面已完成。完成 Apps Script 部署後，將部署網址填入 script.js 即可正式收件。";
      status.className = "form-status error";
      return;
    }
    button.disabled = true;
    status.textContent = "正在送出，請稍候…";
    status.className = "form-status";
    try {
      const body = new URLSearchParams(new FormData(form));
      await fetch(endpoint, { method: "POST", mode: "no-cors", body });
      status.textContent = "留言已送出！謝謝你，我們會盡快與你聯絡。";
      status.className = "form-status success";
      form.reset();
    } catch (error) {
      status.textContent = "送出時發生問題，請稍後再試，或改用其他方式聯絡我們。";
      status.className = "form-status error";
    } finally {
      button.disabled = false;
    }
  });
}
