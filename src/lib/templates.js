import { categories } from "../data/categories.js";
import { books } from "../data/books.js";

const star = `<i data-lucide="star" class="size-4 fill-gold-500 text-gold-500"></i>`;

export const categoryButtons = () =>
  categories
    .map(
      (c) => `
    <li>
      <button type="button" data-demo="Category pages are not part of this demo."
        class="category-chip group flex w-full items-center gap-4 rounded-full border border-line bg-surface px-5 py-4 text-left text-[0.95rem] font-semibold leading-tight transition hover:border-gold-500 hover:bg-gold-400/20">
        <span class="grid size-10 shrink-0 place-items-center rounded-full bg-gold-400 text-black"><i data-lucide="${c.icon}" class="size-5"></i></span>
        <span>${c.name}</span>
      </button>
    </li>`,
    )
    .join("");

export const bookCards = () =>
  books
    .map(
      (b) => `
    <li class="book-card flex flex-col items-center text-center" data-reveal>
      <picture>
        <source type="image/webp" srcset="${b.coverWebp}" />
        <img src="${b.cover}" alt="Cover of ${b.title}" width="384" height="614" loading="lazy" decoding="async"
          class="aspect-[5/8] w-44 rounded-md object-cover shadow-[0_18px_30px_-12px_rgb(0_0_0/0.45)] transition duration-300 sm:w-48" />
      </picture>
      <div class="mt-5 flex items-center gap-0.5" role="img" aria-label="Rated 5 out of 5">${star.repeat(5)}</div>
      <h3 class="mt-3 font-display text-xl font-bold">${b.title}</h3>
      <p class="text-sm text-muted">${b.author}</p>
      <button type="button" data-demo="Book pages are not part of this demo."
        class="mt-4 rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper transition hover:bg-gold-400 hover:text-black">
        Explore More<span class="sr-only">: ${b.title}</span>
      </button>
    </li>`,
    )
    .join("");

export const footerCategories = () =>
  categories.map((c) => `<li><a href="#categories" class="footer-link">${c.name}</a></li>`).join("");

export const footerBooks = () =>
  books.map((b) => `<li><a href="#books" class="footer-link">${b.title}</a></li>`).join("");
