import "../css/layout.css";
import "../css/theme.css";
import Header, { initHeader } from "../components/Header.js";
import Footer from "../components/Footer.js";
import routes from "./routes.json";
import fa from "../lang/fa.json";
import en from "../lang/en.json";
import interactions from "./interactions";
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
