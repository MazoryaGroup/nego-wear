import { DROP, eventTime, isDropPreview } from "../components/Header.js";
import "../css/pages/password.css";

// Presentation only. Production must validate the code, dates and order on the server.
const DEMO_CODE = "NEGO001";
const day = 86400000;
export function access() {
  const now = eventTime(),
    start = Date.parse(DROP.startsAt),
    end = start + day;
  const key = [
    "nego.drop",
    DROP.number,
    start,
    isDropPreview() ? "preview" : "scheduled",
  ].join(".");
  const phase =
    !Number.isFinite(start) || now >= end
      ? "closed"
      : now < start - day
        ? "early"
        : now < start
          ? "waiting"
          : "live";
  if (phase === "closed") sessionStorage.removeItem(key);
  const verified = sessionStorage.getItem(key) === "yes";
  return {
    start,
    end,
    key,
    phase,
    verified,
    allowed: verified && phase === "live",
  };
}
export const route = () => "#/drop" + (isDropPreview() ? "?preview=1" : "");
export default function Password(t) {
  const { phase, start, verified, allowed } = access(),
    fa = document.documentElement.lang === "fa";
  const word = (a, b) => (fa ? a : b);
  const date = (ms) =>
    new Intl.DateTimeFormat(fa ? "fa-IR" : "en-GB", {
      timeZone: "Asia/Tehran",
      day: "numeric",
      month: "long",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(ms);
  const ask = !verified && ["waiting", "live"].includes(phase);
  const msg =
    phase === "closed"
      ? word("این دراپ به پایان رسید.", "This drop has ended.")
      : phase === "early"
        ? word(
            "کد ورود ۲۴ ساعت پیش از شروع ارسال می‌شود.",
            "Access codes are sent 24 hours before launch.",
          )
        : ask
          ? word(
              "کدی رو که دریافت کردی وارد کن.",
              "Enter the access code you received.",
            )
          : allowed
            ? word(
                "کالکشن تا ۲۴ ساعت پس از شروع در دسترسه.",
                "This collection is open for 24 hours.",
              )
            : word(
                "کد تأیید شد. دراپ در زمان شروع باز می‌شه.",
                "Code accepted. The collection opens at launch.",
              );
  return `<div class="page Password"><slot data-part="Header"></slot>
 <nego-access data-state="${phase}" class="ng">
 <div class="ng-photo"></div><div class="ng-panel"><div>
 <small>${word("کالکشن محدود", "Limited collection")}</small>
 <h1 dir="ltr">DROP ${DROP.number}</h1>
 <p role="status">${msg}</p>
 ${phase !== "closed" ? `<p class="ng-date">${phase === "live" ? word("پایان", "Closes") : word("شروع", "Opens")} · ${date(phase === "live" ? start + day : start)} · ${word("تهران", "Tehran")}</p>` : ""}
 ${ask ? `<form><label for="nw-code">${word("کد ورود", "Access code")}</label><input id="nw-code" autocomplete="one-time-code" dir="ltr" required maxlength="32" placeholder="•••••••" aria-describedby="ng-error"><p id="ng-error" role="alert" hidden>${word("کد درست نیست. دوباره امتحان کن.", "Incorrect code. Try again.")}</p><button type="submit">${word("تأیید کد", "Verify code")}</button></form>` : ""}
 ${allowed ? `<a class="ng-enter" href="${route()}">${word("ورود به دراپ", "Enter drop")}</a>` : ""}
 <a href="#/shop">${word("بازگشت به فروشگاه", "Back to shop")}</a></div></div></nego-access>
 <slot data-part="Footer"></slot></div>`;
}
class AccessForm extends HTMLElement {
  connectedCallback() {
    const field = this.querySelector("input"),
      error = this.querySelector("[role=alert]");
    if (field)
      field.oninput = () => {
        error.hidden = true;
        field.removeAttribute("aria-invalid");
      };
    this.handleCode = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const state = access();
      if (!["live", "waiting"].includes(state.phase)) {
        location.reload();
        return;
      }
      if (field.value.trim().toUpperCase() !== DEMO_CODE) {
        error.hidden = false;
        field.setAttribute("aria-invalid", "true");
        field.focus();
        return;
      }
      sessionStorage.setItem(state.key, "yes");
      if (state.phase === "waiting" || location.hash === route())
        location.reload();
      else location.hash = route();
    };
    this.addEventListener("submit", this.handleCode, true);
    this.clock = setInterval(() => {
      const a = access();
      if (a.phase !== this.dataset.state) {
        if (a.allowed && location.hash !== route()) location.hash = route();
        else location.reload();
      }
    }, 1000);
  }
  disconnectedCallback() {
    clearInterval(this.clock);
    this.removeEventListener("submit", this.handleCode, true);
  }
}
if (!customElements.get("nego-access"))
  customElements.define("nego-access", AccessForm);
