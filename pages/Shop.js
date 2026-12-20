import { picture } from "../studio/visuals.js";
import { fresh } from "../studio/state.js";
import fa from "../lang/fa.json";
import en from "../lang/en.json";
import { products, productCard } from "../code/catalog.js";
const categories = {
  all: "all_571",
  men: "men_572",
  women: "women_573",
  kids: "kids_574",
  accessories: "accessories_127",
};
const orders = {
  latest: "sort_by_latest_576",
  review: "sort_by_review_577",
  date: "sort_by_date_578",
};
const pageSize = 6;
function shopLink({ category, sort, q, page }) {
  const params = new URLSearchParams();
  if (category && category !== "all") params.set("category", category);
  if (sort) params.set("sort", sort);
  if (q) params.set("q", q);
  if (page > 1) params.set("page", page);
  return "#/shop" + (params.size ? "?" + params : "");
}
function normalized(s) {
  return s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\s\u200c-]+/g, "");
}
function safe(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("{", "&#123;")
    .replaceAll("}", "&#125;");
}
// The router replaces the page on hash changes. Attach only to this control.
if (!customElements.get("nego-shop-sort")) {
  customElements.define(
    "nego-shop-sort",
    class extends HTMLElement {
      connectedCallback() {
        this.onchange = (event) => {
          const params = new URLSearchParams(location.hash.split("?")[1]);
          location.hash = shopLink({
            category: params.get("category"),
            q: params.get("q"),
            sort: event.target.value,
          });
        };
      }
      disconnectedCallback() {
        this.onchange = null;
      }
    },
  );
}

export default function Shop(t) {
  const params = new URLSearchParams(location.hash.split("?")[1]);
  const category = Object.hasOwn(categories, params.get("category"))
    ? params.get("category")
    : "all";
  const sort = Object.hasOwn(orders, params.get("sort"))
    ? params.get("sort")
    : "";
  const q = params.get("q")?.trim() || "";
  const query = normalized(q);
  const matches = products.filter(
    (p) =>
      (category === "all" || category === p.category) &&
      (!query ||
        [fa[p.name], en[p.name]].some((name) =>
          normalized(name).includes(query),
        ) ||
        normalized(p.slug).includes(query)),
  );
  if (sort === "latest") matches.sort((a, b) => b.date - a.date);
  if (sort === "date") matches.sort((a, b) => a.date - b.date);
  if (sort === "review") matches.sort((a, b) => b.reviews - a.reviews);
  const pages = Math.ceil(matches.length / pageSize);
  const page = Math.max(
    1,
    Math.min(pages, parseInt(params.get("page"), 10) || 1),
  );
  const visible = matches.slice((page - 1) * pageSize, page * pageSize);
  const link = (changes) =>
    shopLink({ category, sort, q, ...changes }).replaceAll("&", "&amp;");
  const tabs = Object.entries(categories)
    .map(
      ([id, label]) =>
        `<a href="${link({ category: id })}" class="shop-tab-link w-inline-block ${category === id ? "w--current" : ""}" ${category === id ? 'aria-current="true"' : ""}>${t(label)}</a>`,
    )
    .join("");
  const options = Object.entries(orders)
    .map(
      ([id, label]) =>
        `<option value="${id}" ${id === sort ? "selected" : ""}>${t(label)}</option>`,
    )
    .join("");
  return `<div class="page Shop">
   <div class="page-wrapper">
    <div class="main-wrapper">
     <slot data-part="Header"></slot>
     <section class="shop-section" aria-labelledby="shop-heading">
      <div class="container">
       <div class="wrapper shop-wrapper">
        <div class="shop-top-block">
         <h1 class="story-title middle" id="shop-heading">${t("our_shop_570")}</h1><div class="print-picker">${[0, 1, 2].map((model) => `<a href="#/dashboard/studio?model=${model}">${picture({ ...fresh(), model, color: [0, 3, 2][model], art: [0, 1, 2][model] })}<span>${t("nw_model" + model)} · ${t("nw_custom")}</span></a>`).join("")}</div>
        </div>
        <div class="shop-bottom-block">
         <div class="shop-toolbar">
          <nav class="shop-tabs-menu" aria-label="${t("categories_47")}">${tabs}</nav>
          <nego-shop-sort class="form-block-shop">
           <select class="select-product w-select" id="Select-Filter" aria-label="${t("types_of_filter_575")}">
            <option value="">${t("types_of_filter_575")}</option>${options}
           </select>
          </nego-shop-sort>
         </div>
         ${q ? `<div class="shop-query">${t("search_43")} · <bdi>${safe(q)}</bdi> <a href="${link({ q: "" })}" aria-label="${t("remove_65")}">×</a></div>` : ""}
         ${
           visible.length
             ? `<div role="list" class="collection-list-shop w-dyn-items">${visible.map((p) => productCard(p, t)).join("")}</div>`
             : `<p class="shop-empty" role="status">${t("no_items_found_69")} <a href="#/shop">${t("see_all_products_453")}</a></p>`
         }
         ${
           pages > 1
             ? `<nav class="pagination w-pagination-wrapper" aria-label="${t("our_shop_570")}">
           ${page > 1 ? `<a rel="prev" href="${link({ page: page - 1 })}" class="w-pagination-previous next">${t("previous_80")}</a>` : ""}
           ${page < pages ? `<a rel="next" href="${link({ page: page + 1 })}" class="w-pagination-next next">${t("next_91")}</a>` : ""}
         </nav>`
             : ""
         }
        </div>
       </div>
      </div>
     </section>
     <slot data-part="Footer"></slot>
    </div>
   </div>
 </div>`;
}
