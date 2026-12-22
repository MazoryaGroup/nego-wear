import "../css/header.css";
import { s } from "../studio/state.js";
import Navbar from "./Navbar.js";

// Demo schedule. Replace these values with the dashboard response later.
export const DROP = {
  number: "001",
  countdownStartsAt: "2026-12-22T20:00:00+03:30",
  startsAt: "2026-12-22T15:00:00+03:30",
  path: "#/Password",
};
const DAY = 86400000;

// Vite-only preview clock. The regular event always uses the configured timezone.
export function isDropPreview() {
  return (
    import.meta.env.DEV &&
    /^#\/(Password|drop)\?/.test(location.hash) &&
    new URLSearchParams(location.hash.split("?")[1]).get("preview") === "1"
  );
}
export function eventTime() {
  if (!isDropPreview()) return Date.now();
  const key = "nego.previewClock." + DROP.startsAt;
  const base = Number(sessionStorage.getItem(key)) || Date.now();
  sessionStorage.setItem(key, String(base));
  return Date.parse(DROP.startsAt) + 3600000 + Date.now() - base;
}

function initDrop(root, drop) {
  const bar = root.querySelector("[data-drop]");
  const digits = bar.querySelectorAll("[data-unit]");
  const action = bar.querySelector("[data-enter]");
  const fa = document.documentElement.lang === "fa";
  const start = Date.parse(drop.startsAt);
  const end = start + DAY;
  const configured = Date.parse(drop.countdownStartsAt);
  const countdown = configured < start ? configured : start - 7 * DAY;
  const format = new Intl.NumberFormat(fa ? "fa" : "en", {
    minimumIntegerDigits: 2,
    useGrouping: false,
  });
  bar.querySelector("[data-label]").textContent =
    (fa ? "دراپ " : "DROP ") + drop.number;

  function tick() {
    if (!bar.isConnected) return;
    const now = eventTime();
    if (!Number.isFinite(start) || now >= end) {
      bar.hidden = true;
      bar.removeAttribute("href");
      return;
    }
    if (now < countdown) {
      bar.hidden = true;
      setTimeout(tick, Math.min(60000, countdown - now));
      return;
    }
    bar.hidden = false;
    const live = now >= start;
    const enabled = now >= start - DAY;
    const target = live ? end : start;
    const seconds = Math.ceil((target - now) / 1000);
    const units = [
      Math.floor(seconds / 86400),
      Math.floor(seconds / 3600) % 24,
      Math.floor(seconds / 60) % 60,
      seconds % 60,
    ];
    digits.forEach((el, i) => {
      const value = format.format(units[i]);
      if (el.textContent !== value) el.textContent = value;
    });
    const phase = live ? "live" : enabled ? "soon" : "waiting";
    if (bar.dataset.phase !== phase) {
      bar.dataset.phase = phase;
      const hint = live
        ? fa
          ? "تا پایان دراپ"
          : "Drop ends in"
        : fa
          ? "تا شروع دراپ"
          : "Drop starts in";
      const unitsHint = fa
        ? "روز، ساعت، دقیقه، ثانیه"
        : "days, hours, minutes, seconds";
      bar.title = hint + " · " + unitsHint;
      bar.querySelector("[role=timer]").setAttribute("aria-label", bar.title);
      action.textContent = enabled
        ? fa
          ? "ورود ↖"
          : "GET ACCESS ↗"
        : fa
          ? "به‌زودی"
          : "COMING SOON";
      if (enabled) bar.href = drop.path + (isDropPreview() ? "?preview=1" : "");
      else bar.removeAttribute("href");
    }
    // The live day has its own progress, independent of the access window.
    const from = live ? start : countdown;
    bar.style.setProperty("--progress", (now - from) / (target - from));
    setTimeout(tick, 1000 - (now % 1000));
  }
  tick();
}

const paths = {
  account:
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM15.5 9.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM5 19c2-7 12-7 14 0",
  menu: "M2 6h20M2 12h20M2 18h20",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6",
  bag: "M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3",
  close: "M5 5l14 14M19 5 5 19",
};
function icon(name) {
  return `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}
function trigger(id, label, content) {
  return `<button type="button" class="nw-${id}" aria-label="${label}" aria-controls="nw-${id}" aria-haspopup="dialog">${content}</button>`;
}

export default function Header(t) {
  const count = s.cart
    .reduce((n, it) => n + it.qty, 0)
    .toLocaleString(document.documentElement.lang);
  const search = t("search_43");
  const menu = t("main_pages_5");
  const locationLink = `<a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer">${t("store_location_40")}</a>`;
  const phone = `<a dir="ltr" href="tel:+01888777999">${t("01_888_777_999_42")}</a>`;
  function dialog(id, title, content) {
    return `<dialog id="nw-${id}" aria-labelledby="nw-${id}-title">
      <div class="nw-panel">
        <div class="nw-title"><span id="nw-${id}-title">${title}</span>
          <button type="button" data-dismiss aria-label="${document.documentElement.lang === "fa" ? "بستن" : "Close"}">${icon("close")}</button>
        </div>${content}
      </div>
    </dialog>`;
  }
  const language = `<button class="nw-lang" type="button" data-lang aria-label="${t("switch")}">${document.documentElement.lang === "fa" ? "EN" : "FA"}</button>`;
  return `<header class="header nw">
    <a class="nw-band" data-drop hidden>
      <span data-label></span>
      <bdi dir="ltr" role="timer">
        <bdi data-unit></bdi><i>:</i><bdi data-unit></bdi><i>:</i><bdi data-unit></bdi><i>:</i><bdi data-unit></bdi>
      </bdi>
      <span data-enter></span>
    </a>
    <div class="nw-bar">
      ${Navbar(t)}
      <div class="nw-mobile">${trigger("menu", menu, icon("menu"))}${language}</div>
      <a class="nw-brand" href="#/"><span class="wordmark">NEGO WEAR</span></a>
      <div class="nw-actions">
        ${language}
        ${trigger("search", search, icon("search"))}
        <a href="#/dashboard" aria-label="${t("nw_account")}">${icon("account")}</a>
        <a class="nw-bag" href="#/dashboard/cart" aria-label="${t("cart_58")} ${count}">${icon("bag")}<bdi>${count}</bdi></a>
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

  </header>`;
}

export function initHeader(app, drop = DROP) {
  const root = app.querySelector(".nw");
  if (!root) return;
  initDrop(root, drop);
  const current = location.hash.split("?")[0] || "#/";
  root.querySelectorAll(".nw-links a").forEach((link) => {
    if (link.hash === current) link.setAttribute("aria-current", "page");
  });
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
      (current === "#/drop"
        ? isDropPreview()
          ? "/drop?preview=1&q="
          : "/drop?q="
        : "/shop?q=") +
      encodeURIComponent(event.target.elements.query.value.trim());
  };
}
