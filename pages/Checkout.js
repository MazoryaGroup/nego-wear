import "../css/pages/checkout.css";
import { s, escape } from "../studio/state.js";
import { picture } from "../studio/visuals.js";
import { products, variants } from "../code/catalog.js";
const countries =
  "AF AX AL DZ AS AD AO AI AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BQ BA BW BR IO VG BN BG BF BI CV KH CM CA KY CF TD CL CN CX CC CO KM CK CR HR CU CW CY CZ CD DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF TF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HN HK HU IS IN ID IR IQ IE IM IL IT CI JM JP JE JO KZ KE KI XK KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF KP MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA CG RE RO RU RW BL SH KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA GS KR SS ES LK SD SR SJ SE CH SY TW TJ TZ TH TL TG TK TO TT TN TR TM TC TV VI UG UA AE GB US UM UY UZ VU VA VE VN WF EH YE ZM ZW".split(
    " ",
  );

// Demo prices in cents, indexed by the catalog's USD price keys.
// A live order requires a fresh quote from the backend.
const cents = {
  "285_00_usd_447": 28500,
  "600_00_usd_449": 60000,
  "750_00_usd_450": 75000,
  "350_00_usd_456": 35000,
  "250_00_usd_457": 25000,
  "200_00_usd_459": 20000,
  "599_00_usd_461": 59900,
  "800_00_usd_464": 80000,
  "400_00_usd_466": 40000,
};

function buyNowItem() {
  const params = new URLSearchParams(location.hash.split("?")[1]);
  const product = products.find((item) => item.slug === params.get("product"));
  if (!product) return null;
  const qty = Number(params.get("qty") ?? 1);
  const unit = cents[product.discount ?? product.price];
  if (
    !Number.isSafeInteger(qty) ||
    qty < 1 ||
    !Number.isSafeInteger(qty * unit)
  )
    return null;
  const options = [];
  for (const type of ["colors", "sizes"]) {
    if (!product[type]) continue;
    const index = product[type].indexOf(params.get(type));
    if (index < 0) return null;
    options.push([variants[type][0], variants[type][index + 2]]);
  }
  return { product, options, qty, total: qty * unit };
}
function countryOptions(lang) {
  const names = new Intl.DisplayNames(lang, { type: "region" });
  return countries
    .map((code) => [code, names.of(code) ?? code])
    .sort((a, b) => a[1].localeCompare(b[1], lang))
    .map(([code, name]) => `<option value="${code}">${name}</option>`)
    .join("");
}

function field(t, group, key, label, autocomplete, required = true) {
  const id =
    key === "email"
      ? "wf-ecom-email"
      : `wf-ecom-${group}-${key.replace(/^address_/, "").replace("line1", "address")}`;
  const email = key === "email";
  return `<div class="co-field">
   <label for="${id}">${t(label)}${required ? ' <span aria-hidden="true">*</span>' : ""}</label>
   <input id="${id}" type="${email ? "email" : "text"}" name="${group}[${key}]" maxlength="256"
    autocomplete="${email ? "email" : group + " " + autocomplete}" ${email ? 'dir="ltr"' : ""}
    ${required ? "required" : ""} ${!email && required ? 'pattern=".*[^\\s].*"' : ""}>
 </div>`;
}
function block(t, key, body, mandatory = false) {
  return `<section class="co-panel">
  <div class="w-commerce-commercecheckoutblockheader block-header">
    <h2 class="customer-title">${t(key)}</h2>
    ${mandatory ? `<span class="co-required">${t("required_129")}</span>` : ""}
  </div>
  <div class="co-body">${body}</div>
 </section>`;
}
function address(t, group, options, picker = "") {
  return block(
    t,
    group === "shipping" ? "shipping_address_132" : "billing_address_393",
    `
   ${picker}
   ${field(t, group, "name", "full_name_133", "name")}
   ${field(t, group, "address_line1", "street_address_134", "address-line1")}
   ${field(t, group, "address_line2", "checkout_line2", "address-line2", false)}
   <div class="co-row">
    ${field(t, group, "address_city", "city_135", "address-level2")}
    ${field(t, group, "address_state", "state_province_136", "address-level1", false)}
    ${field(t, group, "address_zip", "zip_postal_code_137", "postal-code")}
   </div>
   <div class="co-field">
    <label for="wf-ecom-${group}-country">${t("country_138")} <span aria-hidden="true">*</span></label>
    <select required name="${group}[address_country]" id="wf-ecom-${group}-country" autocomplete="${group} country">
     <option value="">—</option>${options}
    </select>
   </div>`,
    true,
  );
}

function payment(t) {
  const locked = (key, example) =>
    `<label class="co-field">${t(key)}<input disabled dir="ltr" placeholder="${example}" autocomplete="off"></label>`;
  return block(
    t,
    "payment_info_388",
    `
   <p class="co-notice">${t("checkout_payment_preview")}</p>
   ${locked("card_number_389", "••••   ••••   ••••   ••••")}
   <div class="co-row co-pair">${locked("expiration_date_390", "MM / YY")}${locked("security_code_391", "•••")}</div>
   <label class="billing-address-toggle">
    <input id="billing-address-toggle" name="same_address" type="checkbox" checked aria-controls="checkout-billing">
    ${t("billing_address_same_as_shipping_392")}
   </label>`,
  );
}
function orderItem(t, item, money, lang) {
  if (!item)
    return `<div class="co-empty">${t("checkout_empty")} <a href="#/shop">${t("shop_48")}</a></div>`;
  const { product, options, qty, total } = item;
  return `<div class="co-item">
  <img src="${product.image}" alt="">
  <div>
   <a href="#/product/${product.slug}">${t(product.name)}</a>
   <div class="co-meta">${options.map(([label, value]) => `${t(label)} · ${t(value)}`).join(" / ")}</div>
   <div class="co-meta">${t("quantity_442")} · ${qty.toLocaleString(lang)}</div>
  </div>
  <bdi>${money(total)}</bdi>
 </div>`;
}
export default function Checkout(t) {
  if (!new URLSearchParams(location.hash.split("?")[1]).has("product"))
    return cartForm(t);
  const lang = document.documentElement.lang;
  const options = countryOptions(lang);
  const item = buyNowItem();
  const subtotal = item?.total ?? 0;
  const shipping = 0;
  const fmt = new Intl.NumberFormat(lang, {
    style: "currency",
    currency: "USD",
  });
  const money = (value) => fmt.format(value / 100);
  const line = (label, amount) =>
    `<div class="co-line"><span>${t(label)}</span><bdi>${money(amount)}</bdi></div>`;
  const summary = block(
    t,
    "order_summary_397",
    `
   ${line("subtotal_66", subtotal)}
   ${line("checkout_shipping", shipping)}
   <div class="total-price">${line("total_398", subtotal + shipping)}</div>
   <button type="submit" class="button-01 order-button w-button" ${item ? "" : "disabled"}>${t("place_order_399")}</button>
   <p class="co-status co-notice" hidden role="status" tabindex="-1">${t("checkout_preview")}</p>`,
  );
  return `<div class="page Checkout">
  <div class="page-wrapper">
   <div class="main-wrapper">
    <slot data-part="Header"></slot>
    <div class="w-commerce-commercecheckoutformcontainer checkout-form">
     <div class="container">
      <h1>${t("checkout_title")}</h1>
      <form class="co-layout" data-checkout method="post">
       <div class="co-main">
        ${block(t, "customer_info_128", field(t, "customer", "email", "email_130", "email"), true)}
        ${address(t, "shipping", options)}
        ${block(t, "shipping_method_386", `<label class="co-shipping"><input type="radio" name="shipping-method-choice" value="standard" checked required><span>${t("checkout_standard")}</span><bdi>${money(shipping)}</bdi></label>`)}
        ${payment(t)}
        <fieldset id="checkout-billing" hidden disabled>${address(t, "billing", options)}</fieldset>
       </div>
       <aside class="co-summary">
        ${block(t, "items_in_order_394", orderItem(t, item, money, lang))}
        ${summary}
       </aside>
      </form>
     </div>
    </div>
    <slot data-part="Footer"></slot>
   </div>
  </div>
 </div>`;
}

// Keep the preview in memory for language changes. Never persist customer data.
export let preview = null;
export function previewCheckout(form) {
  if (form.hasAttribute("data-cart-preview")) return review(form);
  const item = buyNowItem();
  if (!item) return false;
  const data = new FormData(form);
  function address(group) {
    return [
      "name",
      "address_line1",
      "address_line2",
      "address_city",
      "address_state",
      "address_zip",
      "address_country",
    ]
      .map((key) => data.get(group + "[" + key + "]")?.trim())
      .filter(Boolean);
  }
  const shipping = address("shipping");
  preview = {
    createdAt: Date.now(),
    item,
    shipping,
    billing: data.has("same_address") ? shipping : address("billing"),
    email: data.get("customer[email]"),
    shippingCost: 0,
  };
  function clearOnExit() {
    if (location.hash === "#/dashboard/store-receipt") return;
    preview = null;
    window.removeEventListener("hashchange", clearOnExit);
  }
  window.addEventListener("hashchange", clearOnExit);
  location.hash = "/dashboard/store-receipt";
  return true;
}

// Local cart preview. The legacy direct-product route above still uses USD.
const lang = () => document.documentElement.lang;
const tr = (fa, en) => (lang() === "fa" ? fa : en);
const sizes = ["S", "M", "L", "XL", "XXL"];
const unit = (i) =>
  i.stock?.price ?? [490000, 990000, 820000][i.model] + 150000;
const amount = (i) => unit(i) * i.qty;
const valid = (i) =>
  Number.isInteger(i.qty) &&
  i.qty > 0 &&
  i.qty <= 99 &&
  sizes[i.size] &&
  Number.isSafeInteger(amount(i)) &&
  amount(i) > 0 &&
  (!i.expiresAt || i.expiresAt > Date.now()) &&
  (!i.stock?.stock || i.qty <= i.stock.stock[i.size]);
const num = (n) => n.toLocaleString(lang());
const money = (t, n) => `<bdi>${num(n)} ${t("nw_toman")}</bdi>`;
const standard = 0;
function summary(t, items, submit = false) {
  const total = items.reduce((a, i) => a + amount(i), 0);
  return `<aside class="bag">
  <h2>${t("order_summary_397")} <small>${num(items.reduce((a, i) => a + i.qty, 0))} ${tr("عدد", "pcs")}</small></h2>
  ${items
    .map((i) => {
      const p = i.stock;
      const shade = p
        ? escape(lang() === "fa" ? p.color : p.shade)
        : t("nw_shade" + i.color);
      return `<article>
   ${p ? `<img alt="" src="${escape(p.image)}">` : picture(i)}
   <div>${i.expiresAt ? '<small dir="ltr">DROP</small>' : ""}
   <strong>${p ? escape(p[lang()]) : t("nw_model" + i.model)}</strong>
   <div>${shade} · <bdi>${sizes[i.size]}</bdi> · ${t("quantity_442")} ${num(i.qty)}</div>
   ${p ? "" : t(i.side ? "nw_back" : "nw_front") + " · " + t(i.art < 0 ? "nw_private" : "nw_cat" + Math.floor(i.art / 2))}
   </div>${money(t, amount(i))}</article>`;
    })
    .join("")}
  <div class="sum"><span>${t("subtotal_66")}</span>${money(t, total)}</div>
  <div class="sum"><span>${t("checkout_shipping")}</span>${standard ? money(t, standard) : tr("رایگان", "Free")}</div>
  <div class="sum grand"><span>${t("total_398")}</span>${money(t, total + standard)}</div>
  ${
    submit
      ? `<button class="pay" type="submit">${tr("مشاهدهٔ رسید آزمایشی", "Preview receipt")} <span aria-hidden="true">${tr("↖", "↗")}</span></button>
   <p role="alert" class="co-status" tabindex="-1" hidden>${tr("مهلت دراپ تمام شده یا موجودی تغییر کرده. سبد را بررسی کن.", "The drop ended or availability changed. Review your cart.")}</p>
   <p>${t("checkout_preview")}</p>`
      : ""
  }
  </aside>`;
}
const back = (t) =>
  `<a class="return" href="#/dashboard/cart">${tr("→ بازگشت به سبد", "← Back to bag")}</a>`;
function cartForm(t) {
  const list = s.cart;
  const title = `<h1>${t("checkout_title")}</h1>`;
  if (!list.length || !list.every(valid))
    return `<div class="Checkout nw-check">${title}<section>${list.length ? tr("موجودی یا زمان دراپ را بررسی کن.", "Check availability and drop timing.") : t("checkout_empty")} ${list.length ? back(t) : `<a href="#/shop">${t("shop_48")}</a>`}</section></div>`;
  const options = countryOptions(lang()).replace(
    'value="IR"',
    'value="IR" selected',
  );
  const phone = `<div class="co-field"><label for="co-phone">${t("phone_number_410")} <span>*</span></label><input id="co-phone" name="phone" type="tel" autocomplete="tel" dir="ltr" maxlength="24" required pattern="(?=(?:[^0-9۰-۹٠-٩]*[0-9۰-۹٠-٩]){7,15}[^0-9۰-۹٠-٩]*$)[+0-9۰-۹٠-٩ ]+" placeholder="+98 912 000 0000"></div>`;
  return `<div class="Checkout nw-check">
 <header>${title}${back(t)}</header>
 <form data-checkout data-cart-preview method="post" class="co-layout">
 <div class="co-main">
 ${block(t, "customer_info_128", `<div class="co-row co-pair">${phone}${field(t, "customer", "email", "email_130", "email")}</div>`)}
 ${address(t, "shipping", options, savedAddresses(t))}
 ${block(t, "shipping_method_386", `<label class="co-shipping"><input type="radio" name="shipping-method-choice" value="standard" checked>${t("checkout_standard")}<bdi>${standard ? money(t, standard) : tr("رایگان", "Free")}</bdi></label>`)}
 ${block(t, "payment_info_388", `<p>${tr("درگاه پرداخت در نسخهٔ نمایشی غیرفعال است.", "Online payment is disabled in this preview.")}</p><label class="billing-address-toggle"><input type="checkbox" id="billing-address-toggle" name="same_address" checked aria-controls="checkout-billing">${t("billing_address_same_as_shipping_392")}</label>`)}
 <fieldset id="checkout-billing" hidden disabled>${address(t, "billing", options)}</fieldset>
 </div>${summary(t, list, true)}
 </form></div>`;
}
export let cartPreview = null;
function review(form) {
  if (!form.reportValidity() || !s.cart.length || !s.cart.every(valid))
    return false;
  const data = new FormData(form);
  const parts = (group) =>
    [
      "name",
      "address_line1",
      "address_line2",
      "address_city",
      "address_state",
      "address_zip",
      "address_country",
    ]
      .map((k) => data.get(group + "[" + k + "]")?.trim())
      .filter(Boolean);
  cartPreview = {
    createdAt: Date.now(),
    shippingCost: standard,
    items: structuredClone(s.cart).map((i) => ({
      ...i,
      total: amount(i),
      sizeLabel: sizes[i.size],
    })),
    email: data.get("customer[email]"),
    phone: data.get("phone"),
    shipping: parts("shipping"),
    billing: data.has("same_address") ? null : parts("billing"),
  };
  function clear() {
    if (location.hash === "#/dashboard/receipt") return;
    cartPreview = null;
    window.removeEventListener("hashchange", clear);
  }
  window.addEventListener("hashchange", clear);
  location.hash = "/dashboard/receipt";
  return true;
}
function savedAddresses(t) {
  if (!s.addresses.length) return "";
  return `<nego-address class="co-field">
 <label for="co-saved">${t("nw_addresses")}</label>
 <select id="co-saved"><option value="">${t("nw_blank")}</option>
 ${s.addresses.map((a, i) => `<option value="${i}">${escape(a.recipient)} · ${escape(a.address)}</option>`).join("")}</select></nego-address>`;
}
if (!customElements.get("nego-address"))
  customElements.define(
    "nego-address",
    class extends HTMLElement {
      connectedCallback() {
        this.onchange = ({ target }) => {
          const address = s.addresses[target.value];
          const fields = this.closest("form").elements;
          fields["shipping[name]"].value = address?.recipient || "";
          fields["shipping[address_line1]"].value = address?.address || "";
        };
      }
    },
  );
