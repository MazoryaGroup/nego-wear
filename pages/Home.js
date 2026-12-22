// Home — sample slides for the client preview
const sampleSlides = {
  interval: 7500,
  slides: [
    {
      image: "/assets/nego/crane.webp",
      href: "#/dashboard/garments",
      fa: {
        tag: "چاپ اختصاصی روی هودی",
        title: "طرح خودت رو\nبپوش",
        action: "انتخاب لباس",
        alt: "هودی مشکی با چاپ درنا و خورشید قرمز",
      },
      en: {
        tag: "Custom hoodies",
        title: "Wear your\nown art",
        action: "Start designing",
        alt: "Black hoodie printed with a crane and a red sun",
      },
    },
    {
      image: "/assets/nego/tiger.webp",
      href: "#/dashboard/garments",
      fa: {
        tag: "چاپ اختصاصی روی تیشرت",
        title: "تیشرت ساده،\nطرح تو",
        action: "انتخاب لباس",
        alt: "تیشرت شیری با چاپ ببر و شقایق",
      },
      en: {
        tag: "Custom T-shirts",
        title: "Your tee,\nyour print",
        action: "Start designing",
        alt: "Ivory T-shirt with a tiger and red poppies",
      },
    },
  ],
};

// Replace the demo return value with the API response of the same shape.
async function loadSlides(signal) {
  return sampleSlides;
}

class HomeSlideshow extends HTMLElement {
  async connectedCallback() {
    this.controller?.abort();
    const { signal } = (this.controller = new AbortController());
    const lang = document.documentElement.lang === "fa" ? "fa" : "en";
    const fa = lang === "fa";
    let data;
    try {
      data = await loadSlides(signal);
    } catch {
      if (signal.aborted) return;
      data = sampleSlides;
    }
    if (signal.aborted) return;
    const slides = Array.isArray(data?.slides)
      ? data.slides.filter((s) => s?.[lang]?.title && s.image)
      : [];
    this.replaceChildren();
    this.hidden = !slides.length;
    if (this.hidden) return;
    const arrow =
      '<svg aria-hidden="true" width="23" height="18" viewBox="0 0 24 18" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M1 9h21M15 2l7 7-7 7"/></svg>';
    this.innerHTML = `<section class="nh" aria-label="${fa ? "چاپ اختصاصی" : "Custom prints"}">
      <div class="nh-media"></div>
      <div class="nh-copy">
        <p></p><h1></h1>
        <a><span></span>${arrow}</a>
      </div>
      <div class="nh-controls" dir="ltr">
        <button type="button" class="nh-prev" aria-label="${fa ? "قبلی" : "Previous"}">${arrow}</button>
        <bdi dir="ltr"></bdi>
        <button type="button" class="nh-next" aria-label="${fa ? "بعدی" : "Next"}">${arrow}</button>
        <button type="button" class="nh-play"></button>
      </div>
    </section>`;
    const get = (selector) => this.querySelector(selector);
    const photos = slides.map((slide, i) => {
      const img = new Image();
      img.fetchPriority = i ? "low" : "high";
      img.alt = slide[lang].alt || "";
      img.src = slide.image;
      get(".nh-media").append(img);
      return img;
    });
    let index = 0,
      timer,
      touch;
    const play = get(".nh-play");
    const count = new Intl.NumberFormat(lang, { minimumIntegerDigits: 2 });
    const delay = Math.max(4000, Number(data.interval) || 7500);
    let stopped =
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      data.interval === 0;
    function schedule() {
      clearTimeout(timer);
      if (!stopped && slides.length > 1 && !document.hidden && !signal.aborted)
        timer = setTimeout(() => show(index + 1), delay);
    }
    function show(i) {
      index = (i + slides.length) % slides.length;
      const slide = slides[index],
        copy = slide[lang];
      photos.forEach((img, n) => {
        img.classList.toggle("nh-active", index === n);
        img.setAttribute("aria-hidden", String(index !== n));
      });
      get(".nh-copy p").textContent = copy.tag || "";
      get(".nh-copy h1").textContent = copy.title;
      get(".nh-copy span").textContent = copy.action;
      get(".nh-copy a").href = slide.href?.startsWith("#/")
        ? slide.href
        : "#/dashboard/garments";
      get(".nh-controls bdi").textContent =
        count.format(index + 1) + "  /  " + count.format(slides.length);
      schedule();
    }
    function pause(value) {
      stopped = value;
      play.setAttribute(
        "aria-label",
        stopped ? (fa ? "پخش" : "Play") : fa ? "توقف" : "Pause",
      );
      play.textContent = stopped ? "▷" : "Ⅱ";
      get(".nh-copy").setAttribute("aria-live", stopped ? "polite" : "off");
      schedule();
    }
    function move(step) {
      pause(true);
      show(index + step);
    }
    get(".nh-controls").hidden = slides.length === 1;
    get(".nh-prev").onclick = () => move(-1);
    get(".nh-next").onclick = () => move(1);
    play.onclick = () => pause(!stopped);
    get(".nh-copy a").onfocus = () => pause(true);
    this.addEventListener(
      "touchstart",
      (e) => {
        touch = e.touches[0];
      },
      { passive: true, signal },
    );
    this.addEventListener(
      "touchend",
      (e) => {
        if (!touch) return;
        const dx = e.changedTouches[0].clientX - touch.clientX;
        const dy = e.changedTouches[0].clientY - touch.clientY;
        if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
      },
      { passive: true, signal },
    );
    document.addEventListener("visibilitychange", schedule, { signal });
    signal.addEventListener("abort", () => clearTimeout(timer), { once: true });
    pause(stopped);
    show(0);
  }
  disconnectedCallback() {
    this.controller?.abort();
  }
}
if (!customElements.get("nego-slideshow"))
  customElements.define("nego-slideshow", HomeSlideshow);

// Home preview data. Pass a replacement object as Home(t, data) when the catalogue is ready.
const sampleHome = {
  products: [
    { id: 0, model: 1, fa: "هودی درنا", en: "Crane Hoodie", price: 1140000 },
    {
      id: 1,
      model: 0,
      fa: "تی‌شرت ببر و شقایق",
      en: "Tiger & Poppy Tee",
      price: 640000,
    },
    { id: 2, model: 2, fa: "دورس ستاره", en: "North Star Crew", price: 970000 },
    { id: 3, model: 0, fa: "تی‌شرت تازی", en: "Greyhound Tee", price: 640000 },
    { id: 4, model: 0, fa: "تی‌شرت کوهستان", en: "Alpine Tee", price: 640000 },
    { id: 5, model: 1, fa: "هودی خار", en: "Thorn Hoodie", price: 1140000 },
    { id: 6, model: 2, fa: "دورس پروانه", en: "Morpho Crew", price: 970000 },
    { id: 7, model: 0, fa: "تی‌شرت ماهی کوی", en: "Koi Tee", price: 640000 },
  ].map((item) => ({
    ...item,
    image: "/assets/nego/item-" + item.id + ".webp",
  })),
  newIds: [0, 1, 2, 3],
  trendingIds: [4, 5, 6, 7],
  categories: [0, 1, 2].map((model) => ({
    model,
    image: "/assets/nego/category-" + model + ".webp",
  })),
  studioImage: "/assets/nego/print.webp",
  fa: {
    arrivals: "تازه‌ها",
    shop: "دیدن فروشگاه",
    choose: "لباست رو انتخاب کن",
    all: "همه مدل‌ها",
    trending: "محبوب‌ترین‌ها",
    open: "طراحی روی این مدل",
    close: "بستن",
    note: "این طرح نمونه است. در استودیو می‌تونی برای همین مدل لباس، طرح دلخواهت رو انتخاب کنی.",
    tag: "استودیوی چاپ",
    heading: "از ایده تا چاپ",
    steps: [
      "مدل، رنگ و اندازهٔ لباس رو انتخاب کن.",
      "از گالری طرح بردار یا فایل خودت رو در حساب کاربری بارگذاری کن.",
      "جای طرح رو تنظیم کن و پیش‌نمایش رو ببین.",
    ],
    start: "شروع طراحی",
    strip: [
      "چاپ روی تی‌شرت، هودی و دورس",
      "طرح‌های آماده در ۱۰ دسته",
      "چاپ با طرح شخصی",
    ],
    about: "دربارهٔ نگو وِر",
    statement: "هر لباس از یه طرح شروع می‌شه.",
    body: "ما در نگو وِر روی لباس‌های ساده چاپ می‌کنیم. از یه طرح خطی کوچیک روی سینه تا تصویری که تمام پشت هودی رو می‌گیره، اندازه و جای طرح رو خودت انتخاب می‌کنی.",
    benefits: ["گالری طرح‌ها", "بارگذاری طرح شخصی", "پیگیری سفارش"],
    pause: "توقف نوار",
    resume: "پخش نوار",
  },
  en: {
    arrivals: "New arrivals",
    shop: "Visit shop",
    choose: "Choose your fit",
    all: "All garments",
    trending: "Trending now",
    open: "Design your own",
    close: "Close",
    note: "This is a sample print. Open this garment in the studio to choose your own artwork.",
    tag: "Print studio",
    heading: "From sketch to print",
    steps: [
      "Choose a garment, colour and size.",
      "Pick from the gallery or upload your own artwork in your account.",
      "Position your print and preview the result.",
    ],
    start: "Start designing",
    strip: [
      "Print on tees, hoodies and sweatshirts",
      "10 artwork collections",
      "Upload your own design",
    ],
    about: "About Nego Wear",
    statement: "Every piece starts with a print.",
    body: "At Nego Wear we print on everyday essentials. From a fine line on the chest to a full illustration across the back of a hoodie, you choose the size and placement.",
    benefits: ["Artwork gallery", "Upload your artwork", "Track your order"],
    pause: "Pause banner",
    resume: "Play banner",
  },
};
const clean = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const studio = (model) => "#/dashboard/studio?model=" + Number(model);
const arrow =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';
class CollectionView extends HTMLElement {
  connectedCallback() {
    const dialog = this.querySelector("dialog");
    this.onclick = (e) => {
      const card = e.target.closest("[data-preview]");
      if (card) {
        if (!e.target.closest(".nc-img span")) {
          location.hash = "/shop?product=item-" + card.dataset.id;
          return;
        }
        const img = dialog.querySelector("img");
        img.src = card.querySelector("img").src;
        dialog.querySelector("h2").textContent =
          card.querySelector(".nc-name").textContent;
        dialog.querySelector("bdi").textContent =
          card.querySelector("bdi").textContent;
        dialog.querySelector("a").href = studio(card.dataset.preview);
        dialog.showModal();
      }
      if (e.target === dialog || e.target.closest("[data-close],dialog a"))
        dialog.close();
      const toggle = e.target.closest("[data-roll]");
      if (toggle) {
        const paused =
          this.querySelector(".nc-roll").classList.toggle("paused");
        toggle.textContent = paused ? "▷" : "Ⅱ";
        toggle.setAttribute(
          "aria-label",
          paused ? toggle.dataset.resume : toggle.dataset.pause,
        );
      }
    };
  }
}
if (!customElements.get("nego-collection"))
  customElements.define("nego-collection", CollectionView);

export default function Home(t, data = sampleHome) {
  const lang = document.documentElement.lang === "fa" ? "fa" : "en";
  const c = data[lang];
  const title = (text, link, label) =>
    `<div class="nc-head"><h2>${clean(text)}</h2><a href="${link}">${clean(label)}${arrow}</a></div>`;
  const grid = (ids) =>
    `<div class="nc-grid">${ids
      .map((id) => data.products.find((p) => p.id === id))
      .filter(Boolean)
      .map(
        (p) => `
 <button type="button" class="nc-card" data-id="${Number(p.id)}" data-preview="${Number(p.model)}" aria-haspopup="dialog">
 <span class="nc-img"><img src="${clean(p.image)}" alt="" loading="lazy"><span aria-hidden="true">+</span></span>
 <span class="nc-name">${clean(p[lang])}</span>
 <bdi>${Number(p.price).toLocaleString(lang)} ${t("nw_toman")}</bdi></button>`,
      )
      .join("")}</div>`;
  const strip = c.strip.map((s) => `<span>${clean(s)}</span>`).join("");
  const icons = [
    "M3 4h18v16H3z M3 16l5-5 5 5 3-3 5 5 M15 8a1 1 0 1 0 2 0 1 1 0 1 0-2 0",
    "M12 16V3m-6 6 6-6 6 6M3 14v6h18v-6",
    "M2 5h13v13H8m-4 0H2zm13 4h4l3 5v4h-2m-5 0h1M4 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0m12 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
  ];
  return `<div class="page Home"><div class="page-wrapper"><div class="main-wrapper">
 <slot data-part="Header"></slot>
 <nego-slideshow></nego-slideshow>
 <nego-collection class="nc">
 <section class="nc-wrap">${title(c.arrivals, "#/shop", c.shop)}${grid(data.newIds)}</section>
 <section class="nc-wrap">${title(c.choose, "#/dashboard/garments", c.all)}
 <div class="nc-cats">${data.categories.map(({ model, image }) => `<a href="${studio(model)}"><img loading="lazy" src="${clean(image)}" alt=""><span>${t("nw_model" + model)}${arrow}</span></a>`).join("")}</div></section>
 <section class="nc-wrap">${title(c.trending, "#/shop", c.shop)}${grid(data.trendingIds)}</section>
 <section class="nc-print"><img src="${clean(data.studioImage)}" alt="" loading="lazy"><div>
 <small>${clean(c.tag)}</small><h2>${clean(c.heading)}</h2>
 <ol>${c.steps.map((s, i) => `<li><bdi>${(i + 1).toLocaleString(lang, { minimumIntegerDigits: 2 })}</bdi>${clean(s)}</li>`).join("")}</ol>
 <a class="nc-action" href="#/dashboard/garments">${clean(c.start)}${arrow}</a></div></section>
 <div class="nc-strip"><div class="nc-roll">${[0, 1, 2, 3].map((i) => `<div aria-hidden="${i > 0}">${strip}</div>`).join("")}</div>
 <button type="button" data-roll data-pause="${clean(c.pause)}" data-resume="${clean(c.resume)}" aria-label="${clean(c.pause)}">Ⅱ</button></div>
 <section class="nc-about nc-wrap"><small>${clean(c.about)}</small><h2>${clean(c.statement)}</h2><p>${clean(c.body)}</p></section>
 <div class="nc-perks nc-wrap">${["gallery", "upload", "orders"].map((path, i) => `<a href="#/dashboard/${path}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><path d="${icons[i]}"/></svg>${clean(c.benefits[i])}</a>`).join("")}</div>
 <dialog aria-labelledby="nc-product"><div class="nc-detail"><button type="button" data-close aria-label="${clean(c.close)}">×</button><img alt=""><div><h2 id="nc-product"></h2><bdi></bdi><p>${clean(c.note)}</p><a class="nc-action">${clean(c.open)}${arrow}</a></div></div></dialog>
 </nego-collection>
 <slot data-part="Footer"></slot></div></div></div>`;
}
