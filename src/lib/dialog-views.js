import { books } from "../data/books.js";
import { categories } from "../data/categories.js";
import { legal } from "../data/legal.js";
import { isSaved, getSaved, waitlistEmail } from "../features/session.js";

const STORES = { "play-store": "Play Store", "app-store": "App Store" };
const star = `<i data-lucide="star" class="size-4 fill-gold-500 text-gold-500"></i>`;
const field = "w-full rounded-xl border border-line bg-paper px-4 py-3 text-[1.0625rem] focus-visible:outline-gold-500";
const note = (id) => `<p id="${id}" role="status" class="mt-3 min-h-6 text-sm font-semibold"></p>`;

const bookRow = (b) => `
  <li>
    <a href="#/book/${b.slug}" class="flex items-center gap-4 rounded-2xl border border-line p-3 transition hover:border-gold-500 hover:bg-gold-400/15">
      <img src="${b.coverWebp}" alt="" width="64" height="102" loading="lazy" class="aspect-[5/8] w-12 shrink-0 rounded object-cover" />
      <span class="min-w-0"><span class="block font-bold">${b.title}</span><span class="block text-sm text-muted">${b.author}</span></span>
      <i data-lucide="arrow-right" class="ml-auto size-5 shrink-0"></i>
    </a>
  </li>`;

const bookList = (list) => `<ul class="mt-5 space-y-2.5">${list.map(bookRow).join("")}</ul>`;

/** Each view returns { title, html }. Forms are wired up in features/dialogs.js. */
export const views = {
  login: () => ({
    title: "Log in",
    html: `
      <p class="mt-2 text-muted">Demo only. Nothing is sent or checked, so any email and a password of 6 or more characters works.</p>
      <form id="login-form" novalidate class="mt-5 space-y-4">
        <div><label for="login-email" class="mb-1.5 block text-sm font-bold">Email address</label>
          <input id="login-email" name="email" type="email" autocomplete="email" class="${field}" /></div>
        <div><label for="login-password" class="mb-1.5 block text-sm font-bold">Password</label>
          <input id="login-password" name="password" type="password" autocomplete="current-password" class="${field}" /></div>
        <button type="submit" class="btn btn-gold w-full">Log in</button>
        ${note("login-note")}
      </form>
      <p class="mt-2 text-sm text-muted">New here? <a href="#guide" data-close class="font-bold underline underline-offset-4">Sign up for free</a> with the guide form on the page.</p>`,
  }),

  saved: () => {
    const list = getSaved().map((slug) => books.find((b) => b.slug === slug));
    return {
      title: "Saved guides",
      html: list.length
        ? `<p class="mt-2 text-muted">Kept on this device only.</p>${bookList(list)}`
        : `<p class="mt-2 text-muted">You have not saved a guide yet. Open any book and choose Save for later.</p>
           <a href="#books" data-close class="btn btn-dark mt-6">Browse books</a>`,
    };
  },

  categories: () => ({
    title: "All categories",
    html: `<p class="mt-2 text-muted">Pick a category to see its guides.</p>
      <ul class="mt-5 grid gap-2.5 sm:grid-cols-2">${categories
        .map(
          (c) => `<li><a href="#/category/${c.slug}" class="flex items-center gap-3 rounded-full border border-line px-4 py-3 font-semibold transition hover:border-gold-500 hover:bg-gold-400/15">
            <span class="grid size-9 shrink-0 place-items-center rounded-full bg-gold-400 text-black"><i data-lucide="${c.icon}" class="size-[1.15rem]"></i></span>${c.name}</a></li>`,
        )
        .join("")}</ul>`,
  }),

  category: (slug) => {
    const c = categories.find((x) => x.slug === slug);
    if (!c) return null;
    return {
      title: c.name,
      html: `<p class="mt-2 text-muted">Start with these guides. This demo has one small sample catalogue, so every category lists the same four.</p>
        ${bookList(books)}
        <a href="#/categories" class="mt-6 inline-flex items-center gap-2 font-bold underline underline-offset-4">All categories <i data-lucide="arrow-right" class="size-4"></i></a>`,
    };
  },

  book: (slug) => {
    const b = books.find((x) => x.slug === slug);
    if (!b) return null;
    const saved = isSaved(b.slug);
    return {
      title: b.title,
      html: `
      <div class="mt-4 grid gap-6 sm:grid-cols-[9rem_1fr]">
        <img src="${b.coverWebp}" alt="Cover of ${b.title}" width="384" height="614" class="mx-auto aspect-[5/8] w-36 rounded-md object-cover shadow-[0_18px_30px_-12px_rgb(0_0_0/0.45)]" />
        <div>
          <p class="text-muted">${b.author}</p>
          <div class="mt-2 flex items-center gap-0.5" role="img" aria-label="Rated 5 out of 5">${star.repeat(5)}</div>
          <p class="mt-4 font-bold">Every BookSummary guide gives you</p>
          <ul class="mt-2 space-y-1.5 text-muted">
            <li class="flex gap-2"><i data-lucide="check" class="mt-1 size-4 shrink-0 text-gold-500"></i>Crystal-clear logic, in plain words</li>
            <li class="flex gap-2"><i data-lucide="check" class="mt-1 size-4 shrink-0 text-gold-500"></i>New insights and updates since publication</li>
            <li class="flex gap-2"><i data-lucide="check" class="mt-1 size-4 shrink-0 text-gold-500"></i>Only the key points, with zero fluff</li>
          </ul>
          <div class="mt-6 flex flex-wrap gap-3">
            <a href="#guide" data-close data-goto-signup class="btn btn-gold">Get a free sample</a>
            <button type="button" data-save="${b.slug}" aria-pressed="${saved}" class="btn btn-line">
              <i data-lucide="bookmark" class="size-4 ${saved ? "fill-current" : ""}"></i><span>${saved ? "Saved" : "Save for later"}</span>
            </button>
          </div>
        </div>
      </div>`,
    };
  },

  app: (store) => {
    const name = STORES[store];
    if (!name) return null;
    return {
      title: `BookSummary on ${name}`,
      html: `
      <p class="mt-2 text-muted">The app is not published yet. This site is a front-end demo, so there is no ${name} listing to open. Leave your email and this browser will remember it.</p>
      <form id="waitlist-form" data-store="${store}" novalidate class="mt-5 space-y-4">
        <div><label for="waitlist-email" class="mb-1.5 block text-sm font-bold">Email address</label>
          <input id="waitlist-email" name="email" type="email" autocomplete="email" value="${waitlistEmail(store)}" class="${field}" /></div>
        <button type="submit" class="btn btn-gold w-full">Notify me about ${name}</button>
        ${note("waitlist-note")}
      </form>`,
    };
  },

  privacy: () => ({ title: legal.privacy.title, html: legal.privacy.paragraphs.map((p) => `<p class="mt-4 text-muted">${p}</p>`).join("") }),
  terms: () => ({ title: legal.terms.title, html: legal.terms.paragraphs.map((p) => `<p class="mt-4 text-muted">${p}</p>`).join("") }),
};
