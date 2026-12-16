const KEY = "booksummary-theme";

const stored = () => {
  try { return localStorage.getItem(KEY); } catch { return null; }
};

export function applyTheme(theme) {
  const dark = theme === "dark";
  document.documentElement.classList.toggle("dark", dark);
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(dark));
    const text = btn.querySelector("[data-theme-text]");
    // Icon-only button gets a label; the one with words keeps them as its whole name,
    // so what is read matches what is seen.
    if (text) text.textContent = dark ? "Light theme" : "Dark theme";
    else btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  });
}

export function initTheme() {
  const prefers = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  applyTheme(stored() ?? prefers);
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
      try { localStorage.setItem(KEY, next); } catch { /* private mode */ }
      applyTheme(next);
    }),
  );
}
