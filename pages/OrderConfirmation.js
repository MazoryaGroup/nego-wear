import { preview } from "./Checkout.js";

// The app also interpolates {{translation_keys}} after rendering the page.
function escapeText(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("{", "&#123;");
}

function receipt(t, order) {
  const lang = document.documentElement.lang;
  const fmt = new Intl.NumberFormat(lang, {
    style: "currency",
    currency: "USD",
  });
  const money = (cents) => `<bdi>${fmt.format(cents / 100)}</bdi>`;
  const panel = (key, body) => `<section class="oc-panel">
    <h2>${t(key)}</h2><div class="oc-body">${body}</div>
  </section>`;
  const row = (key, cost) =>
    `<div class="oc-row"><span>${t(key)}</span>${money(cost)}</div>`;
  function address(parts) {
    const lines = parts.slice();
    const country = lines.at(-1);
    if (/^[A-Z]{2}$/.test(country))
      lines[lines.length - 1] = new Intl.DisplayNames(lang, {
        type: "region",
      }).of(country);
    return lines.map((line) => `<bdi>${escapeText(line)}</bdi>`).join(" · ");
  }
  const { item, shipping, billing, shippingCost, email } = order;
  const { product, options, qty, total } = item;
  return `<div class="oc-layout">
    <div class="oc-details">
      ${panel(
        "customer_information_491",
        `<dl class="oc-pair">
        <div><dt>${t("email_130")}</dt><dd><bdi dir="ltr">${escapeText(email)}</bdi></dd></div>
        <div><dt>${t("shipping_address_132")}</dt><dd>${address(shipping)}</dd></div>
      </dl>`,
      )}
      ${panel("shipping_method_386", row("checkout_standard", shippingCost))}
      ${panel(
        "payment_info_388",
        `<div class="oc-pair">
        <p>${t("checkout_payment_preview")}</p>
        <dl><dt>${t("billing_address_393")}</dt><dd>${address(billing)}</dd></dl>
      </div>`,
      )}
      ${panel(
        "items_in_order_394",
        `<article class="oc-item">
        <img src="${product.image}" alt="">
        <div><a href="#/product/${product.slug}">${t(product.name)}</a>
          <p>${options.map(([k, v]) => t(k) + " · " + t(v)).join(" / ")}</p>
          <p>${t("quantity_395")} · ${qty.toLocaleString(lang)}</p>
        </div>${money(total)}
      </article>`,
      )}
    </div>
    <aside class="oc-panel">
      <div class="oc-body">
        ${row("subtotal_66", total)}
        ${row("checkout_shipping", shippingCost)}
        <strong class="oc-total">${row("total_398", total + shippingCost)}</strong>
        <a class="button-01 w-button" href="#/shop">${t("shop_48")}</a>
      </div>
    </aside>
  </div>`;
}

export default function OrderConfirmation(t) {
  return `<div class="page OrderConfirmation">
    <div class="page-wrapper"><div class="main-wrapper">
      <slot data-part="Header"></slot>
      <main class="checkout-form">
        <div class="container">
          <h1>${t("order_summary_397")}</h1>
          <p class="oc-note">${t("checkout_preview")}</p>
          ${preview ? receipt(t, preview) : `<a class="button-01 w-button" href="#/shop">${t("shop_48")}</a>`}
        </div>
      </main>
      <slot data-part="Footer"></slot>
    </div></div>
  </div>`;
}
