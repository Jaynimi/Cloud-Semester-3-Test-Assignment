
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("testBtn");
  btn.addEventListener("click", () => {
    showToast("Test complete");
  });
});

function showToast(message, opts = {}) {
  const duration = typeof opts.duration === "number" ? opts.duration : 2200;
  const root = document.getElementById("toast-root");
  if (!root) return;

  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = message;

  root.appendChild(t);
  requestAnimationFrame(() => t.classList.add("show"));

  const remove = () => {
    t.classList.remove("show");
    setTimeout(() => t.remove(), 240);
  };

  setTimeout(remove, duration);
}
