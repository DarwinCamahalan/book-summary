const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** The free-guide form. There is no backend (as in the original), so it validates and confirms locally. */
export function initNewsletter() {
  const form = document.getElementById("guide-form");
  if (!form) return;
  const input = form.elements.email;
  const note = document.getElementById("guide-note");

  const show = (text, ok) => {
    note.textContent = text;
    note.dataset.state = ok ? "ok" : "error";
    input.setAttribute("aria-invalid", String(!ok));
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = input.value.trim();
    if (!EMAIL.test(value)) {
      show("Enter a valid email address, like name@example.com.", false);
      input.focus();
      return;
    }
    show("Thanks for signing up. This demo does not send email.", true);
    form.reset();
  });
  input.addEventListener("input", () => { if (input.getAttribute("aria-invalid") === "true") show("", true); });

  // Every "Sign up for free" button leads here.
  document.querySelectorAll("[data-goto-signup]").forEach((btn) =>
    btn.addEventListener("click", () => {
      document.getElementById("guide").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
      setTimeout(() => input.focus({ preventScroll: true }), 350);
    }),
  );
}
