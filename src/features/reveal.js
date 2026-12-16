import { animate, inView } from "motion";

/** Fades sections up as they enter the viewport. Skipped entirely for reduced motion. */
export function initReveal() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll("[data-reveal]").forEach((el) => { el.style.opacity = "0"; });
  inView(
    "[data-reveal]",
    (el) => {
      animate(el, { opacity: [0, 1], transform: ["translateY(18px)", "translateY(0)"] }, { duration: 0.55, ease: [0.22, 1, 0.36, 1] });
    },
    { margin: "0px 0px -8% 0px" },
  );
}
