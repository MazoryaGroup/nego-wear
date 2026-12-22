import "../css/pages/orderConfirmation.css";
import { preview, cartPreview } from "./Checkout.js";
import { escape } from "../studio/state.js";
import { picture } from "../studio/visuals.js";

function address(parts, lang) {
  const names = new Intl.DisplayNames(lang, { type: "region" });
  return parts
    .map(
      (v, i) =>
        `<bdi>${escape(i === parts.length - 1 && /^[A-Z]{2}$/.test(v) ? names.of(v) : v)}</bdi>`,
    )
    .join(" · ");
}

if (!customElements.get("nego-receipt")) {
  customElements.define(
    "nego-receipt",
    class extends HTMLElement {
      connectedCallback() {
        this.onclick = (e) => {
          if (e.target.closest("[data-print-receipt]")) window.print();
        };
      }
    },
  );
}

export default function OrderConfirmation(t) {
  const lang = document.documentElement.lang;
  const fa = lang === "fa";
  const l = (a, b) => (fa ? a : b);
  const cart = location.hash.split("?")[0] === "#/dashboard/receipt";
  const order = cart ? cartPreview : preview;
  const shop = `<a class="oc-action" href="#/shop">${l("ادامهٔ خرید", "Continue shopping")} <span aria-hidden="true">${fa ? "↖" : "↗"}</span></a>`;
  const bag = `<a href="#/dashboard/cart">${l("بازگشت به سبد", "Back to bag")}</a>`;
  if (!order)
    return `<main class="OrderConfirmation oc-blank"><h1>${l("رسیدی برای نمایش نیست", "No receipt to display")}</h1>
 <p>${l("برای دیدن رسید آزمایشی، از سبد خرید به تسویه‌حساب برو.", "Go to checkout from your bag to preview an order.")}</p>${bag}${shop}</main>`;
  const items = cart ? order.items : [order.item];
  const total = items.reduce((sum, i) => sum + i.total, 0);
  const usd = new Intl.NumberFormat(lang, {
    style: "currency",
    currency: "USD",
  });
  const num = (n) => n.toLocaleString(lang);
  const money = (n) =>
    `<bdi>${cart ? num(n) + " " + t("nw_toman") : usd.format(n / 100)}</bdi>`;
  const date = new Intl.DateTimeFormat(fa ? "fa-IR" : "en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Tehran",
  }).format(order.createdAt);
  const line = (key, val) =>
    `<div class="oc-line"><dt>${key}</dt><dd>${val}</dd></div>`;
  function item(i) {
    const p = i.stock;
    const name = cart
      ? p
        ? escape(p[lang])
        : t("nw_model" + i.model)
      : t(i.product.name);
    const image = cart ? p?.image : i.product.image;
    const variant = cart
      ? [
          p ? escape(fa ? p.color : p.shade) : t("nw_shade" + i.color),
          `<bdi>${escape(i.sizeLabel)}</bdi>`,
        ]
      : i.options.map(([k, v]) => t(k) + " " + t(v));
    if (cart && !p)
      variant.push(
        t(i.side ? "nw_back" : "nw_front"),
        t(i.art < 0 ? "nw_private" : "nw_cat" + Math.floor(i.art / 2)),
      );
    variant.push(t("quantity_442") + " " + num(i.qty));
    return `<article class="oc-item">
  ${image ? `<img alt="" src="${escape(image)}">` : picture(i)}
  <div><h3>${name}${i.expiresAt ? ' <span dir="ltr">DROP</span>' : ""}</h3>
  <p>${variant.join(" · ")}</p></div>${money(i.total)}</article>`;
  }
  return `<nego-receipt class="OrderConfirmation">
 <header><div><h1>${l("پیش‌نمایش سفارش", "Order preview")}</h1>
 <time datetime="${new Date(order.createdAt).toISOString()}">${date} · ${l("به وقت تهران", "Tehran time")}</time></div>
 <button type="button" data-print-receipt><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 13h12v8H6zM17 11h2"/></svg>${l("چاپ رسید", "Print receipt")}</button></header>
 <p class="oc-note">${t("checkout_preview")}</p>
 <div class="oc-grid"><div>
 <section><h2>${t("items_in_order_394")} <small>${num(items.reduce((a, i) => a + i.qty, 0))} ${l("عدد", "pcs")}</small></h2>
 ${items.map(item).join("")}</section>
 <section><h2>${t("customer_information_491")}</h2><dl class="oc-contact">
 ${order.phone ? line(t("phone_number_410"), `<bdi dir="ltr">${escape(order.phone)}</bdi>`) : ""}
 ${line(t("email_130"), `<bdi dir="ltr">${escape(order.email)}</bdi>`)}
 ${line(t("shipping_address_132"), address(order.shipping, lang))}
 ${line(t("billing_address_393"), !order.billing || order.billing === order.shipping ? l("همان نشانی ارسال", "Same as shipping") : address(order.billing, lang))}
 </dl></section></div>
 <aside><h2>${t("order_summary_397")}</h2>
 <dl>${line(t("shipping_method_386"), t("checkout_standard"))}
 ${line(t("payment_info_388"), l("پرداختی انجام نشده", "No payment made"))}
 ${line(t("subtotal_66"), money(total))}
 ${line(t("checkout_shipping"), order.shippingCost ? money(order.shippingCost) : l("رایگان", "Free"))}
 ${line(t("total_398"), money(total + order.shippingCost))}</dl>
 <nav>${shop}${bag}</nav></aside></div>
 </nego-receipt>`;
}
