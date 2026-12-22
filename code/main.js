import "../css/layout.css";
import "../css/theme.css";
import "../css/typography.css";
import "../css/colors.css";
import "../css/fonts.css";
import Header, { initHeader } from "../components/Header.js";
import Footer from "../components/Footer.js";
import routes from "./routes.json";
import fa from "../lang/fa.json";
import en from "../lang/en.json";
import interactions from "./interactions";
import { s, ready, refresh, isDashboard, fresh } from "../studio/state.js";
const pages = import.meta.glob("../pages/*.html", {
  query: "?raw",
  import: "default",
});
const modules = import.meta.glob("../pages/*.js", { import: "default" });
const styles = import.meta.glob("../css/pages/*.css");
function pageStyle(name) {
  const file = name === "FAQ" ? "faq" : name[0].toLowerCase() + name.slice(1);
  return styles["../css/pages/" + file + ".css"]?.();
}
const app = document.querySelector("#app");
let lang = localStorage.getItem("nego.lang") === "en" ? "en" : "fa";
let dispose,
  revision = 0;
async function render(keep = false) {
  const id = ++revision;
  const path = location.hash.slice(1).split("?")[0] || "/";
  const name = Object.hasOwn(routes, path) ? routes[path] : "NotFound";
  await ready;
  if (id !== revision) return;
  const aliases = {
    "/studio": "studio",
    "/designs": "gallery",
    "/cart": "cart",
    "/print-checkout": "checkout",
    "/print-receipt": "receipt",
    "/checkout": "store-checkout",
    "/order-confirmation": "store-receipt",
  };
  if (Object.hasOwn(aliases, path)) {
    location.replace(
      "#/dashboard/" + aliases[path] + location.hash.slice(1 + path.length),
    );
    return;
  }
  if (isDashboard(path)) {
    const target = location.hash.slice(1);
    if (!s.user) {
      s.next = target;
      sessionStorage.setItem("nego.return", target);
      location.replace("#/login");
      return;
    }
    try {
      await refresh();
    } catch {
      if (id !== revision) return;
      if (!s.user) {
        s.next = target;
        location.replace("#/login");
        return;
      }
      app.textContent =
        lang === "fa"
          ? "خطا در اتصال، صفحه را تازه کنید."
          : "Connection failed. Reload the page.";
      return;
    }
  }
  if (id !== revision) return;
  if (path === "/dashboard/studio") {
    const params = new URLSearchParams(location.hash.split("?")[1]);
    if (["0", "1", "2"].includes(params.get("model"))) {
      s.d = { ...fresh(), model: Number(params.get("model")) };
      s.edit = -1;
      history.replaceState(null, "", "#/dashboard/studio");
    }
  }
  if (path === "/dashboard/store-checkout") await pageStyle("Checkout");
  if (path === "/dashboard/store-receipt") await pageStyle("OrderConfirmation");
  const [page] = await Promise.all([
    (modules[`../pages/${name}.js`] ?? pages[`../pages/${name}.html`])(),
    pageStyle(name),
  ]);
  if (id !== revision) return;
  dispose?.();
  const t = (k) =>
    (({ fa, en })[lang][k] ?? k)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;");
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  const template = typeof page === "function" ? page(t) : page;
  app.innerHTML = template
    .replace('<slot data-part="Header"></slot>', () => Header(t))
    .replace('<slot data-part="Footer"></slot>', () => Footer(t))
    .replace(/{{([a-zA-Z0-9_]+)}}/g, (_, key) => t(key));
  if (!app.querySelector("[data-lang]"))
    app.insertAdjacentHTML(
      "afterbegin",
      '<button class="floating" data-lang>' + t("switch") + "</button>",
    );
  app.querySelectorAll("a").forEach((a) => {
    a.removeAttribute("aria-current");
    if (a.getAttribute("href") === "#" + path) {
      a.setAttribute("aria-current", "page");
      a.classList.add("w--current");
    }
  });
  const regions = new Intl.DisplayNames(lang, { type: "region" });
  app.querySelectorAll("[data-region]").forEach((o) => {
    if (/^[A-Z]{2}$/.test(o.value)) o.textContent = regions.of(o.value);
  });
  document.title =
    (app
      .querySelector(
        "h1,.exclusive-product-name,.login-title,.story-title,.faq-title",
      )
      ?.textContent.trim() || name) + " | Nego Wear";
  dispose = interactions(app, t, lang);
  initHeader(app);
  const studio = app.querySelector(".st-wrap");
  if (studio) (await import("../pages/Dashboard.js")).attachDashboard(app, t);
  if (!keep) window.scrollTo(0, 0);
}
app.addEventListener("click", (e) => {
  if (e.target.closest("[data-lang]")) {
    lang = lang === "fa" ? "en" : "fa";
    localStorage.setItem("nego.lang", lang);
    render(true);
  }
});
window.addEventListener("hashchange", () => render());
render();
