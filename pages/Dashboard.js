import { s, escape, persist, logout } from "../studio/state.js";
import { render } from "../studio/render.js";
import { attach } from "../studio/actions.js";
import Checkout, { cartPreview } from "./Checkout.js";
import OrderConfirmation from "./OrderConfirmation.js";
import "../css/dashboard.css";

const tr = (a, b) => (document.documentElement.lang === "fa" ? a : b);
const sections = [
  ["", "overview", "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"],
  ["garments", "pick", "M8 3Q12 8 16 3L22 6 20 11 17 10V21H7V10L4 11 2 6Z"],
  ["studio", "studio", "M4 20l5-1L21 7 17 3 5 15z M14 6l4 4"],
  ["gallery", "gallery", "M3 3h18v18H3z M4 17l6-6 4 4 3-3 4 4 M16 7h1v1h-1z"],
  ["designs", "mine", "M2 5h8l2 3h10v12H2z M12 11v6 M9 14h6"],
  ["saved", "saved", "M6 3h12v18l-6-4-6 4z"],
  ["cart", "cart", "M4 7h16l1 14H3L4 7 M8 9V6a4 4 0 0 1 8 0v3"],
  [
    "orders",
    "orders",
    "M3 7l9-4 9 4v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M8 5l9 5",
  ],
  [
    "addresses",
    "addresses",
    "M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  ],
  [
    "profile",
    "profile",
    "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 8 0 0 1 16 0",
  ],
];
const current = () => location.hash.split("?")[0].split("/")[2] || "";
const icon = (path) =>
  `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg>`;
const clean = (v) => escape(v || "").replaceAll('"', "&quot;");
function settings(t, page) {
  const l = (k) => t("nw_" + k),
    profile = page === "profile";
  const field = (k, len, val = "") =>
    `<label>${l(k)}<input name="${k}" maxlength="${len}" value="${clean(val)}" ${k === "phone" ? 'type="tel" dir="ltr"' : 'required pattern=".*\\S.*"'}></label>`;
  return `<h1>${l(page)}</h1>${profile ? "" : `<p>${tr("در نسخهٔ نمایشی از آدرس نمونه استفاده کن.", "Use a sample address in this preview.")}</p>`}
 <form class="db-form">
 ${profile ? field("name", 60, s.profile.name || s.user.name) + field("phone", 25, s.profile.phone) : field("recipient", 80) + field("address", 200)}
 <button class="primary">${l(profile ? "save" : "addAddress")}</button>
 <output role="status"></output></form>
 ${profile ? "" : s.addresses.map((item, i) => `<article class="db-address"><div><b>${clean(item.recipient)}</b><p>${clean(item.address)}</p></div><button data-edit-address="${i}">${l("edit")}</button><button data-remove="${i}">${t("remove_65")}</button></article>`).join("")}`;
}
function content(t, page) {
  if (["addresses", "profile"].includes(page)) return settings(t, page);
  if (page === "checkout") return Checkout(t);
  if (page === "receipt" && (cartPreview || !s.receipt))
    return OrderConfirmation(t);
  if (page === "store-checkout" || page === "store-receipt") {
    const markup =
      page === "store-checkout" ? Checkout(t) : OrderConfirmation(t);
    return markup.replace(/<slot data-part="(Header|Footer)"><\/slot>/g, "");
  }
  return render(t);
}
export default function Dashboard(t) {
  if (!s.user) return "";
  const l = (k) => t("nw_" + k),
    page = current();
  const active =
    {
      upload: "designs",
      order: "orders",
      checkout: "cart",
      receipt: "orders",
      "store-checkout": "cart",
      "store-receipt": "orders",
    }[page] ?? page;
  const count = s.cart
    .reduce((n, i) => n + i.qty, 0)
    .toLocaleString(document.documentElement.lang);
  const label = (k) => (k === "cart" ? t("cart_58") : l(k));
  const user = clean(s.profile.name || s.user.name);
  return `<div class="page Dashboard">
 <aside class="db-side" id="db-nav">
 <a href="#/" class="wordmark" dir="ltr">NEGO WEAR</a>
 <button class="db-close" aria-label="${tr("بستن", "Close")}">${icon("M5 5l14 14M19 5 5 19")}</button><nav>${sections
   .map(
     ([key, title, path], i) => `
 ${i === 1 ? `<small>${tr("طراحی", "Design")}</small>` : i === 6 ? `<small>${tr("حساب کاربری", "Account")}</small>` : ""}
 <a ${active === key ? 'aria-current="page"' : ""} href="#/dashboard${key ? "/" + key : ""}" class="${active === key ? "selected" : ""}">${icon(path)}${label(title)}${key === "cart" ? `<bdi data-count>${count}</bdi>` : ""}</a>`,
   )
   .join("")}</nav>
 <button data-logout>${icon("M10 3H4v18h6 M9 12h13 M17 7l5 5-5 5")}${l("logout")}</button>
 </aside>
 <button class="db-overlay" aria-label="${tr("بستن", "Close")}" tabindex="-1"></button>
 <div class="db-main"><div class="db-bar">
 <button class="db-menu" aria-label="${l("open")}" aria-expanded="false" aria-controls="db-nav">${icon("M2 5h20M2 12h20M2 19h20")}</button>
 <a href="#/shop">${icon("M3 9h18l-2-5H5L3 9v2q3 4 6 0 3 4 6 0 3 4 6 0V9M5 13v7h14v-7")}${l("backShop")}</a>
 <button data-lang>${t("switch")}</button>
 <a class="db-bag" href="#/dashboard/cart" aria-label="${t("cart_58")}">${icon(sections[6][2])}<bdi data-count>${count}</bdi></a>
 <a class="db-user" aria-label="${l("profile")}" href="#/dashboard/profile">${icon(sections.at(-1)[2])}<bdi>${user}</bdi></a>
 </div>
 <section class="st-wrap">${content(t, page)}</section></div></div>`;
}
export function attachDashboard(app, t) {
  const shell = app.querySelector(".Dashboard"),
    root = shell.querySelector(".st-wrap"),
    page = current();
  const menu = shell.querySelector(".db-menu");
  const toggle = (open) => {
    shell.classList.toggle("show-nav", open);
    menu.setAttribute("aria-expanded", String(open));
    shell.querySelector(".db-main").inert = open;
    if (open) shell.querySelector(".db-close").focus();
    else menu.focus({ preventScroll: true });
  };
  menu.onclick = () => toggle(true);
  shell.querySelector(".db-overlay").onclick = () => toggle(false);
  shell.querySelector(".db-close").onclick = () => toggle(false);
  shell.querySelector(".db-side").onclick = (e) => {
    if (e.target.closest("a") && shell.classList.contains("show-nav"))
      toggle(false);
  };
  const observer = new ResizeObserver(() => {
    if (shell.classList.contains("show-nav") && menu.offsetWidth === 0)
      toggle(false);
  });
  observer.observe(menu);
  shell.onkeydown = (e) => {
    if (e.key === "Escape" && shell.classList.contains("show-nav")) {
      toggle(false);
      menu.focus();
    }
  };
  shell.querySelector("[data-logout]").onclick = () =>
    logout().catch(() => alert(t("nw_error")));
  if (["profile", "addresses"].includes(page)) {
    let editing = -1;
    const save = async (patch) => {
      if (root.inert) return;
      root.inert = true;
      try {
        await persist(patch);
        editing = -1;
        root.innerHTML = settings(t, page);
        shell.querySelector(".db-user bdi").textContent =
          s.profile.name || s.user.name;
        root.querySelector("output").textContent = t("nw_applied");
      } catch {
        alert(t("nw_error"));
      } finally {
        root.inert = false;
      }
    };
    root.onsubmit = (e) => {
      e.preventDefault();
      const values = Object.fromEntries(new FormData(e.target));
      save(
        page === "profile"
          ? { profile: values }
          : {
              addresses:
                editing < 0
                  ? [...s.addresses, values]
                  : s.addresses.map((a, i) => (i === editing ? values : a)),
            },
      );
    };
    root.onclick = (e) => {
      if (e.target.matches("[data-edit-address]")) {
        editing = Number(e.target.dataset.editAddress);
        const form = root.querySelector("form");
        for (const key of ["recipient", "address"])
          form.elements[key].value = s.addresses[editing][key];
        form.querySelector("button").textContent = t("nw_save");
        form.elements.recipient.focus();
      }
      if (
        e.target.matches("[data-remove]") &&
        confirm(tr("آدرس حذف شود؟", "Remove this address?"))
      )
        save({
          addresses: s.addresses.filter(
            (_, i) => i !== +e.target.dataset.remove,
          ),
        });
    };
  } else if (
    !page.startsWith("store-") &&
    page !== "checkout" &&
    !(page === "receipt" && (cartPreview || !s.receipt))
  )
    attach(root, t);
}
