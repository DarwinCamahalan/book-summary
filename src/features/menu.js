/** Full-screen mobile menu: Escape closes, focus moves in and returns, page scroll is locked. */
export function initMenu() {
  const panel = document.getElementById("mobile-menu");
  const openBtn = document.getElementById("menu-open");
  const closeBtn = document.getElementById("menu-close");
  const main = document.getElementById("main");
  const skip = document.getElementById("skip-link");
  if (!panel || !openBtn || !closeBtn) return;

  const set = (open) => {
    panel.hidden = !open;
    openBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("overflow-hidden", open);
    // Everything outside the panel goes inert, so Tab cannot leave the menu.
    main.inert = open;
    if (skip) skip.inert = open;
    (open ? closeBtn : openBtn).focus();
  };

  openBtn.addEventListener("click", () => set(true));
  closeBtn.addEventListener("click", () => set(false));
  panel.addEventListener("click", (e) => { if (e.target.closest("a, [data-open]")) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) set(false); });
  window.matchMedia("(min-width: 768px)").addEventListener("change", (e) => { if (e.matches && !panel.hidden) set(false); });

  const header = document.getElementById("site-header");
  const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}
