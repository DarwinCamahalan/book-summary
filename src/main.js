import "@fontsource-variable/newsreader";
import "@fontsource-variable/hanken-grotesk";
import "./styles/main.css";
import { categoryButtons, bookCards, footerCategories, footerBooks } from "./lib/templates.js";
import { renderIcons, brandIcon } from "./lib/icons.js";
import { initTheme } from "./features/theme.js";
import { initMenu } from "./features/menu.js";
import { initToast } from "./features/toast.js";
import { initNewsletter } from "./features/newsletter.js";
import { initReveal } from "./features/reveal.js";

const fill = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
fill("category-list", categoryButtons());
fill("book-list", bookCards());
fill("footer-categories", footerCategories());
fill("footer-books", footerBooks());
document.querySelectorAll("[data-brand]").forEach((el) => { el.innerHTML = brandIcon(el.dataset.brand, el.dataset.size || "size-6"); });

renderIcons();
initTheme();
initMenu();
initToast();
initNewsletter();
initReveal();
