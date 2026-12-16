import { views } from "../lib/dialog-views.js";
import { renderIcons } from "../lib/icons.js";
import { getSaved, joinWaitlist, login, logout, toggleSaved } from "./session.js";
import { showToast } from "./toast.js";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const routeOf = (hash) => (hash.startsWith("#/") ? hash.slice(2).split("/") : null);

/**
 * One modal <dialog> shows every secondary screen (login, book, category, app, legal).
 * Each has its own address such as #/book/the-shadow, so it can be linked, and Back closes it.
 */
export function initDialogs() {
  const dialog = document.getElementById("dialog");
  const title = document.getElementById("dialog-title");
  const body = document.getElementById("dialog-body");
  if (!dialog) return;

  const show = () => {
    const [name, arg] = routeOf(location.hash) ?? [];
    const view = views[name]?.(arg);
    if (!view) { if (dialog.open) dialog.close(); return; }
    title.textContent = view.title;
    body.innerHTML = view.html;
    renderIcons(body);
    if (!dialog.open) dialog.showModal();
    title.focus();
    bind(body);
  };

  const bind = (root) => {
    root.querySelector("#login-form")?.addEventListener("submit", onLogin);
    root.querySelector("#waitlist-form")?.addEventListener("submit", onWaitlist);
    root.querySelectorAll("[data-save]").forEach((btn) => btn.addEventListener("click", () => onSave(btn)));
  };

  const setNote = (id, text, ok) => {
    const el = document.getElementById(id);
    el.textContent = text;
    el.className = `mt-3 min-h-6 text-sm font-semibold ${ok ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"}`;
  };

  function onLogin(e) {
    e.preventDefault();
    const { email, password } = e.target.elements;
    if (!EMAIL.test(email.value.trim())) { setNote("login-note", "Enter a valid email address, like name@example.com.", false); email.focus(); return; }
    if (password.value.length < 6) { setNote("login-note", "Use a password of at least 6 characters.", false); password.focus(); return; }
    login(email.value.trim());
    dialog.close();
    showToast("You are logged in. This is a demo, so nothing was sent.");
  }

  function onWaitlist(e) {
    e.preventDefault();
    const { email } = e.target.elements;
    if (!EMAIL.test(email.value.trim())) { setNote("waitlist-note", "Enter a valid email address, like name@example.com.", false); email.focus(); return; }
    joinWaitlist(e.target.dataset.store, email.value.trim());
    setNote("waitlist-note", "Saved on this device. Nothing was sent.", true);
  }

  function onSave(btn) {
    const nowSaved = toggleSaved(btn.dataset.save);
    btn.setAttribute("aria-pressed", String(nowSaved));
    btn.querySelector("span").textContent = nowSaved ? "Saved" : "Save for later";
    btn.querySelector("svg")?.classList.toggle("fill-current", nowSaved);
    showToast(nowSaved ? "Saved for later." : "Removed from saved.");
  }

  // Buttons (and links with data-open) set the address; the hash change does the rest.
  document.addEventListener("click", (e) => {
    const out = e.target.closest("[data-action='logout']");
    if (out) { logout(); return; }
    const opener = e.target.closest("[data-open]");
    if (opener) { e.preventDefault(); location.hash = `/${opener.dataset.open.replace(":", "/")}`; return; }
    if (e.target.closest("[data-close]")) dialog.close();
  });
  window.addEventListener("hashchange", show);
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    if (routeOf(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  });
  document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
  if (routeOf(location.hash)) show();
}
