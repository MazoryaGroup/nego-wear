import { products, variants, productCard } from "../code/catalog.js";
const measurements = [
  ["size_511", "m_512", "l_513", "xl_514", "xxl_515"],
  ["chest_in_516", "38_40_517", "40_42_518", "42_44_519", "44_46_520"],
  [
    "shoulder_in_521",
    "17_5_18_522",
    "18_18_5_523",
    "18_5_19_524",
    "19_19_5_525",
  ],
  ["sleeve_length_in_526", "25_5_527", "26_528", "26_5_529", "27_530"],
  ["jacket_length_in_531", "26_5_529", "27_530", "27_5_532", "28_533"],
];
const reviews = [
  [
    "27_7_2025_569",
    "perfect_fit_quality_553",
    "i_ordered_a_cotton_t_shirt_and_it_fi_554",
    "meera_patel_555",
  ],
  [
    "27_7_2025_569",
    "stylish_and_affordable_556",
    "bought_a_floral_women_s_dress_and_i__557",
    "anjali_nair_558",
  ],
  [
    "27_7_2025_569",
    "great_experience_overall_559",
    "this_was_my_first_time_shopping_from_560",
    "rohan_iyer_561",
  ],
  [
    "27_7_2025_569",
    "elegant_and_comfortable_562",
    "got_a_beautiful_dress_from_the_women_563",
    "divya_rao_564",
  ],
  [
    "27_7_2025_569",
    "perfect_blend_of_east_and_west_565",
    "i_love_how_this_store_mixes_indian_a_566",
    "aarav_kapoo_567",
  ],
];
function options(p, type, t) {
  const values = p[type];
  if (!values?.length) return "";
  const [label, , ...choices] = variants[type];
  return `<fieldset class="option-product-single _01">
  <legend class="color-text">${t(label)}</legend>
  <div class="pd-choices">
   ${values
     .map(
       (value, i) => `<label class="pd-choice">
    <input type="radio" name="${type}" value="${value}" ${i === 0 ? "checked" : ""} required>
    <span>${t(choices[i])}</span>
   </label>`,
     )
     .join("")}
  </div>
 </fieldset>`;
}

function sizeChart(t) {
  const [head, ...rows] = measurements;
  return `<div class="pd-scroll" tabindex="0" role="region" aria-label="${t("fit_sizing_507")}">
 <table class="pd-table">
  <thead><tr>${head.map((key) => `<th scope="col">${t(key)}</th>`).join("")}</tr></thead>
  <tbody>${rows
    .map(
      ([title, ...cells]) => `<tr>
   <th scope="row">${t(title)}</th>
   ${cells.map((key) => `<td dir="ltr">${t(key)}</td>`).join("")}
  </tr>`,
    )
    .join("")}</tbody>
 </table></div>`;
}
function information(p, t) {
  const jacket = p.slug.includes("jacket");
  const bag = p.slug.includes("bag");
  const summary = bag
    ? t("a_timeless_carryall_designed_for_eve_470")
    : jacket
      ? t("elevate_your_outerwear_with_our_esse_506").split(/(?<=\.)\s/)[0]
      : t({ men: "men_572", women: "women_573", kids: "kids_574" }[p.category]);
  const description = jacket
    ? `
                      <p>${t("elevate_your_outerwear_with_our_esse_506")}</p>
                      <h3>${t("fit_sizing_507")}</h3>
                      <ul role="list">
                        <li>${t("classic_fit_tailored_but_not_tight_508")}</li>
                        <li>${t("model_is_6_1_and_wears_a_size_m_509")}</li>
                        <li>${t("available_in_sizes_m_xxl_510")}</li></ul>`
    : `<h3>${t(p.name)}</h3><p>${summary}</p>${p.sizes ? `<p>${t("available_in_sizes_m_xxl_510")}</p>` : ""}`;
  const more = jacket
    ? `
                    <h2>${t("details_features_534")}</h2>
                    <ul role="list">
                      <li>${t("100_genuine_lambskin_leather_535")}</li>
                      <li>${t("soft_satin_lining_for_added_comfort_536")}</li>
                      <li>${t("silver_tone_hardware_with_ykk_zipper_537")}</li>
                      <li>${t("two_side_pockets_two_interior_pocket_538")}</li>
                      <li>${t("snap_button_collar_and_cuffs_539")}</li>
                      <li>${t("ethically_made_in_bangladesh_540")}</li></ul>
                    
                    <p>${t("every_jacket_is_hand_finished_by_ski_541")}</p>
                    <h3>${t("shipping_returns_542")}</h3>
                    <ul role="list">
                      <li>${t("free_worldwide_shipping_on_over_200__543")}</li>
                      <li>${t("15_day_hassle_free_returns_544")}</li>
                      <li>${t("delivered_in_a_premium_dust_bag_box_545")}</li></ul>
                    <h3>${t("care_instructions_546")}</h3>
                    <p>${t("use_a_leather_conditioner_every_6_mo_547")}</p>`
    : `<h2>${t("shipping_returns_542")}</h2><ul>
  <li>${t("free_worldwide_shipping_on_over_200__543")}</li>
  <li>${t("15_day_hassle_free_returns_544")}</li></ul>`;
  return {
    summary,
    description: `<div class="product-description-items"><div class="product-description w-richtext">${description}</div>${jacket ? sizeChart(t) : ""}</div>`,
    more: `<div class="additional-details w-richtext">${more}</div>`,
  };
}

function stars() {
  return `<div class="collection-list-star" aria-hidden="true">${'<img class="icon-star" src="/assets/6886527731a371dd91e519b6_star.svg" alt="">'.repeat(5)}</div>`;
}
function reviewPanel(t) {
  return `<div class="review-top-box">
  <div class="review-1-card"><div class="review-flex">${t("4_9_stars_548")} · ${t("34_reviews_549")}</div>${stars()}</div>
  <div class="review-1-card">${t("96_recommended_550")}<img class="icon-star" src="/assets/688653a74556601bce9be84d_Frame.svg" alt=""></div>
 </div>
 <div class="all-reviews-block">
  <div class="review-button"><a href="#/login">${t("write_a_review_551")}</a></div>
  <div class="review-items-block">${reviews
    .map(
      ([date, title, text, author]) => `
   <article class="review-item-block">
    <div class="review">${stars()}<span dir="ltr">${t(date)}</span></div>
    <div class="review-detail w-richtext"><h3>${t(title)}</h3><p>${t(text)}</p><h4>${t(author)}</h4></div>
   </article>`,
    )
    .join("")}
  </div>
 </div>`;
}
function tabs(info, t) {
  const panels = [
    ["description_503", info.description],
    ["additional_information_504", info.more],
    ["reviews_505", reviewPanel(t)],
  ];
  return `<div class="product-tabs w-tabs">
  <div class="product-tabs-menu w-tab-menu">
   ${panels.map(([key], i) => `<button type="button" class="tab-link-product w-tab-link" id="pd-tab-${i}" aria-controls="pd-panel-${i}">${t(key)}</button>`).join("")}
  </div>
  <div class="w-tab-content">
   ${panels.map(([, html], i) => `<section class="product-tab-pane w-tab-pane" id="pd-panel-${i}" aria-labelledby="pd-tab-${i}">${html}</section>`).join("")}
  </div>
 </div>`;
}
export default function ProductDetails(t) {
  const slug = location.hash.slice(1).split("?")[0].split("/").pop();
  const p = products.find((item) => item.slug === slug);
  if (!p)
    return `<div class="page NotFound"><slot data-part="Header"></slot><p>${t("no_items_found_69")}</p><a href="#/shop">${t("shop_48")}</a><slot data-part="Footer"></slot></div>`;
  const info = information(p, t);
  const related = products.filter((row) => row.slug !== slug).slice(0, 3);
  return `<div class="page ProductDetails">
  <div class="page-wrapper">
   <div class="main-wrapper">
    <slot data-part="Header"></slot>
    <section class="products-details-section">
     <div class="container">
      <div class="wrapper products-details-wrapper">
       <div class="collection-item-products">
        <div class="product-left">
         <img class="product-img" fetchpriority="high" src="${p.image}" alt="${t(p.name)}">
         ${p.discount ? `<span class="sale">${t("sale_454")}</span>` : ""}
        </div>
        <div class="product-list">
         <div class="exclusive-main-top">
          <div class="exclusive-top">
           <h1 class="exclusive-product-name">${t(p.name)}</h1>
           <p class="exclusive-product-para">${info.summary}</p>
          </div>
          <div class="product-price-flex exclusive">
           ${p.discount ? `<del class="discount-price single">${t(p.price)}</del><div class="product-line exclusive"></div>` : ""}
           <div class="product-price">${t(p.discount ?? p.price)}</div>
          </div>
          <div class="review-main-flex">${stars()}<span class="review-numver">${t("34_reviews_549")}</span></div>
         </div>
         <div class="add-to-cart-product single">
          <form class="w-commerce-commerceaddtocartform default-state-product" method="post" data-product="${slug}">
           ${options(p, "colors", t)}${options(p, "sizes", t)}
           <label for="pd-count" class="quantity-product">${t("quantity_442")}</label>
           <input id="pd-count" class="w-commerce-commerceaddtocartquantityinput exclusive-quantity-1" type="number" inputmode="numeric" name="commerce-add-to-cart-quantity-input" min="1" step="1" value="1" required>
           <div class="pd-actions">
            <button type="submit" class="button-01 cart-button-1 _01">${t("add_to_cart_443")}</button>
            <a href="#/checkout" class="button-01 cart-button-2">${t("buy_now_444")}</a>
           </div>
          </form>
          <div hidden class="w-commerce-commerceaddtocartoutofstock">${t("this_product_is_out_of_stock_445")}</div>
          <div hidden role="alert" class="w-commerce-commerceaddtocarterror">${t("product_is_not_available_in_this_qua_70")}</div>
         </div>
        </div>
       </div>
       ${tabs(info, t)}
      </div>
     </div>
    </section>
    <section class="related-products-section">
     <div class="container">
      <div class="wrapper related-products-wrapper">
       <h2>${t("related_products_568")}</h2>
       <div class="w-dyn-list"><div role="list" class="collection-list-shop w-dyn-items">${related.map((item) => productCard(item, t)).join("")}</div></div>
      </div>
     </div>
    </section>
    <slot data-part="Footer"></slot>
   </div>
  </div>
 </div>`;
}
