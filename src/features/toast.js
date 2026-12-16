let timer;

/** Buttons marked data-demo=\"...\" had no action in the original; they now say so instead of doing nothing. */
export function initToast() {
  const el = document.getElementById("toast");
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-demo]");
    if (!btn) return;
    el.textContent = btn.dataset.demo;
    el.classList.add("is-visible");
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove("is-visible"), 3200);
  });
}
