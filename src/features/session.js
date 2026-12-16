import { showToast } from "./toast.js";
import { books } from "../data/books.js";

const USER = "booksummary-user";
const SAVED = "booksummary-saved";
const WAITLIST = "booksummary-waitlist";

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const write = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode: the page still works for this visit */ }
};

export const getUser = () => read(USER, null);
export const getSaved = () => read(SAVED, []).filter((slug) => books.some((b) => b.slug === slug));
export const isSaved = (slug) => getSaved().includes(slug);

export function login(email) {
  write(USER, { email, name: email.split("@")[0] });
  render();
}
export function logout() {
  try { localStorage.removeItem(USER); } catch { /* nothing to remove */ }
  render();
  showToast("You are logged out.");
}
export function toggleSaved(slug) {
  const saved = getSaved();
  const next = saved.includes(slug) ? saved.filter((s) => s !== slug) : [...saved, slug];
  write(SAVED, next);
  render();
  return next.includes(slug);
}
export function joinWaitlist(store, email) {
  write(WAITLIST, { ...read(WAITLIST, {}), [store]: email });
}
export const waitlistEmail = (store) => read(WAITLIST, {})[store] ?? "";

/** Keeps every login button, greeting and saved counter in step with what is stored. */
export function render() {
  const user = getUser();
  const saved = getSaved().length;
  document.querySelectorAll("[data-auth-button]").forEach((btn) => {
    const label = btn.querySelector("[data-auth-label]");
    if (label) label.textContent = user ? "Log out" : "Login";
    if (user) { btn.removeAttribute("data-open"); btn.dataset.action = "logout"; }
    else { btn.dataset.open = "login"; delete btn.dataset.action; }
  });
  document.querySelectorAll("[data-greeting]").forEach((el) => {
    el.hidden = !user;
    el.textContent = user ? `Hi, ${user.name}` : "";
  });
  document.querySelectorAll("[data-saved-count]").forEach((el) => {
    el.textContent = String(saved);
    el.hidden = saved === 0;
  });
  document.querySelectorAll("[data-saved-button]").forEach((btn) => btn.setAttribute("aria-label", `Saved guides, ${saved}`));
}
