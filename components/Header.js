import "../css/header.css";
import Navbar from "./Navbar.js";

const paths = {
  menu: "M2 6h20M2 12h20M2 18h20",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6",
  bag: "M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3",
  close: "M5 5l14 14M19 5 5 19",
};
function icon(name) {
  return `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}
function trigger(id, label, content) {
  return `<button type="button" class="nw-${id}" aria-label="${label}" aria-controls="nw-${id}" aria-haspopup="dialog">${content}</button>`;
}

export default function Header(t) {
  const search = t("search_43");
  const menu = t("main_pages_5");
  const locationLink = `<a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer">${t("store_location_40")}</a>`;
  const phone = `<a dir="ltr" href="tel:+01888777999">${t("01_888_777_999_42")}</a>`;
  function dialog(id, title, content) {
    return `<dialog id="nw-${id}" aria-labelledby="nw-${id}-title">
      <div class="nw-panel">
        <div class="nw-title"><strong id="nw-${id}-title">${title}</strong>
          <button type="button" data-dismiss aria-label="${document.documentElement.lang === "fa" ? "بستن" : "Close"}">${icon("close")}</button>
        </div>${content}
      </div>
    </dialog>`;
  }
  return `<header class="header nw">
    <div class="nw-band">
      <div class="nw-inner">
        <div class="nw-utility"><button type="button" data-lang>${t("switch")}</button>${locationLink}</div>
        <a class="nw-offer" href="#/sign-up">${t("20_off_with_sms_or_email_sign_up_41")}</a>
        ${phone}
      </div>
    </div>
    <div class="nw-inner nw-bar">
      ${Navbar(t)}
      ${trigger("menu", menu, icon("menu"))}
      <a class="nw-brand" href="#/"><span class="wordmark">NEGO WEAR</span></a>
      <div class="nw-actions">
        ${trigger("search", search, icon("search") + `<span>${search}</span>`)}
        <a href="#/sign-up" aria-label="${t("sign_up_51")}"><img width="22" height="22" src="/assets/688609b7740a71f6296d0a1f_circle-user.webp" alt=""></a>
        ${trigger("bag", t("cart_58") + " " + t("0_59"), icon("bag") + `<span>${t("cart_58")}</span><bdi>${t("0_59")}</bdi>`)}
      </div>
    </div>
    ${dialog("menu", menu, Navbar(t) + `<div class="nw-extra">${locationLink}${phone}</div>`)}
    ${dialog(
      "search",
      search,
      `<form class="nw-form" role="search">
      <input type="search" name="query" dir="auto" aria-label="${search}" maxlength="256" placeholder="${t("what_would_you_like_to_buy_44")}" required pattern=".*\\S.*" autofocus>
      <button type="submit" aria-label="${search}">${icon("search")}</button>
    </form>`,
    )}
    ${dialog("bag", t("your_cart_62"), `<p>${t("no_items_found_69")}</p><a class="nw-shop" href="#/shop">${t("shop_48")}</a>`)}
  </header>`;
}

export function initHeader(app) {
  const root = app.querySelector(".nw");
  if (!root) return;
  root.addEventListener("click", (event) => {
    const trigger = event.target.closest("button[aria-controls]");
    if (trigger) {
      root
        .querySelector("#" + trigger.getAttribute("aria-controls"))
        .showModal();
      return;
    }
    const modal = event.target.closest("dialog");
    if (
      modal &&
      (event.target === modal || event.target.closest("[data-dismiss],a"))
    )
      modal.close();
  });
  root.querySelector("form").onsubmit = (event) => {
    event.preventDefault();
    event.target.closest("dialog").close();
    location.hash =
      "/shop?q=" + encodeURIComponent(event.target.elements.query.value.trim());
  };
}
