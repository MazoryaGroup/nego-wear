// Product option values match the original catalog.
const products = [
  {
    slug: "leather-oxford-jacket",
    name: "leather_oxford_jacket_446",
    image:
      "/assets/68862fa81db5c9751bda2922_still-life-rendering-jackets-display-1.png",
    price: "285_00_usd_447",
    colors: [
      "78b4d5166e39951743b2d4782cbf8383",
      "bf86c32f25729d9c72f8d7f684a24c8a",
      "db006700022797822cde7ca8e31f2b82",
    ],
    sizes: [
      "a8efb9986315956843c2cae0c34c6a6f",
      "c2a23038337b20fedbb099e417a6e0da",
      "ca924b43f5eeb43ae8c194737454ec6a",
      "9dda84e1149b75f8318a345f5d2bc3a0",
    ],
  },
  {
    slug: "leather-jacket",
    name: "leather_jacket_448",
    image:
      "/assets/6886639b94529b78f796489e_974646d3-ecba-41a4-a968-d28d63eae916-1.png",
    price: "600_00_usd_449",
    colors: [
      "ee6bffff1dd7841b4f136ccf0a36dc0e",
      "6e480c1e92d33ad9d0dafdc8a3ab5c54",
      "2dc7d42d1f537be09a1b0d9eb8d43bff",
    ],
    sizes: [
      "a11a2ce8aa17339600797e6f423ec7d5",
      "20971d00637f441d264837a86202be7b",
      "8cf8d5690c797a449dc0f68794b05670",
      "0d184ddb6dd64fe242c3caf5fcef66f0",
    ],
  },
  {
    slug: "leather-jacket-2",
    name: "leather_jacket_448",
    image:
      "/assets/6886661881d84aaf47e9d1b2_409843222_060a3d2a-4988-44bc-ab22-75edf3851f83-1.png",
    price: "750_00_usd_450",
    colors: [
      "e9c76c86da6aa6c3272b519acc96765d",
      "7e1086ddd8a142e410b56d9b8d92c2ef",
      "6dc81984ee68fa5468e69169fcf7cbd2",
    ],
    sizes: [
      "a98225b1773af44f251788818fb1be85",
      "244b38cc264353446fbe7f03a2800089",
      "860e13a3eb3f09223ed37173fdece932",
      "c3e3e815dc83f4b427034752729d7497",
    ],
  },
  {
    slug: "black-washed-shirt",
    name: "black_washed_shirt_455",
    image:
      "/assets/6886690a49247233db984174_408655250_fa384f70-7bda-4794-951c-324a94781ff6-1.png",
    price: "350_00_usd_456",
    discount: "250_00_usd_457",
    colors: [
      "cedda3dc8cc6a17c717d7b407cc04a95",
      "950866cd0b66de085970abc08d5fda4d",
      "1fc3b5c509831f72ae53b0d8b859244d",
    ],
    sizes: [
      "6694d3afde5f5f0c513651ff880086f4",
      "770c43e5d36d7d50988b2e270c8e8596",
      "268e8fb93cfcc8a7b1eeb1528f0a3c81",
      "aca9184cff214db8b29033007a875ed0",
    ],
  },
  {
    slug: "flared-skirt",
    name: "flared_skirt_458",
    image:
      "/assets/68866b5d2fed5f707c080d0b_graphic-woman-dress-trendy-design-white-background.png",
    price: "200_00_usd_459",
    colors: [
      "70cea866d612d166433307c8a67a2541",
      "5ef353ff1309012e56c1385663b28841",
      "e05aede5a657cd2dc409849a76da291d",
    ],
    sizes: [
      "9e2a96e75d3b1b6b45146cb9ad6310e5",
      "488af0399e8cfd45ce592f592d741776",
      "364ec688d6ac71ec10964fb426854c64",
      "5e5a78bad09f57da8badaac239681838",
    ],
  },
  {
    slug: "black-leather-jacket",
    name: "black_leather_jacket_460",
    image:
      "/assets/68866f691a40063af83a1982_vintage-black-leather-jacket-classic-style.png",
    price: "599_00_usd_461",
    colors: [
      "03494ac0a30596dfc351f57175ce0259",
      "d55f8f8cbf0fdce40c5719fce4de1862",
      "6589802dd33033a332004907722795ab",
    ],
    sizes: [
      "d615f379b3ee6fe31354f1edd51619f8",
      "a86c71e9d3c18fbc151741d6a5b32849",
      "5e542ebb94150935097d0f9fef329813",
      "b2c49797488c51da9b212b691538ab29",
    ],
  },
  {
    slug: "leather-oxford-pairs",
    name: "leather_oxford_pairs_462",
    image:
      "/assets/6886706b78c3eb0e7c70c07f_409869093_ee702d00-b599-4a71-bfaf-fcaccb8a8229-1.png",
    price: "285_00_usd_447",
    colors: [
      "c666997f6eabd69462425deb3577368f",
      "2cba9e13cbb0827a1464db6c6f0e673d",
      "4afa2875b157acd4a2332a47b958abd0",
    ],
    sizes: [
      "1d8e7d81d521932bc48bffc39f524a8e",
      "54e2f47b8177d7950a68d624f184a8f1",
      "e724c173e2f7b9e53a854bfabd828fef",
      "bf63279e74bc9cb349770caca3541ef4",
    ],
  },
  {
    slug: "leather-hand-bag",
    name: "leather_hand_bag_463",
    image: "/assets/688671eb33737df846e0a5c7_hand-bag-1.png",
    price: "800_00_usd_464",
  },
  {
    slug: "jewellery-bag",
    name: "jewellery_bag_465",
    image: "/assets/688672dd7ebe3a3c0e546ab8_and-bag-2.png",
    price: "400_00_usd_466",
  },
];
const arrivals = [
  "leather-oxford-jacket",
  "leather-jacket",
  "leather-jacket-2",
].map((slug) => products.find((p) => p.slug === slug));
const variants = {
  colors: [
    "color_431",
    "select_color_432",
    "brown_433",
    "black_434",
    "beige_435",
  ],
  sizes: [
    "sizes_436",
    "select_sizes_437",
    "m_438",
    "l_439",
    "xl_440",
    "xxl_441",
  ],
};

function variantSelect(type, values, prefix, t) {
  if (!values?.length) return "";
  const [label, placeholder, ...choices] = variants[type];
  const id = `${prefix}-${type}`;
  return `<div class="option">
    <label class="option-title" for="${id}">${t(label)}</label>
    <select id="${id}" name="${type}" class="select-field-variant w-select" required>
      <option value="">${t(placeholder)}</option>
      ${values.map((value, i) => `<option value="${value}">${t(choices[i])}</option>`).join("")}
    </select>
  </div>`;
}

function productCard(p, group, t) {
  const id = `home-${group}-${p.slug}`;
  const name = t(p.name);
  return `<div role="listitem" class="collection-item-product w-dyn-item">
    <div class="product-item-block">
      <div class="overflow-hidden product-overflow">
        <img loading="lazy" src="${p.image}" alt="${name}" class="product-image">
        <div class="add-to-cart">
          <form class="w-commerce-commerceaddtocartform default-state" data-product="${p.slug}" aria-label="${name}">
            <div class="option-list">${variantSelect("colors", p.colors, id, t)}${variantSelect("sizes", p.sizes, id, t)}</div>
            <label for="${id}-qty" class="field-label">${t("quantity_442")}</label>
            <input id="${id}-qty" type="number" inputmode="numeric" name="commerce-add-to-cart-quantity-input"
              min="1" value="1" class="w-commerce-commerceaddtocartquantityinput ${group === "new" ? "product-quantity" : "quantity"}">
            <input type="submit" class="w-commerce-commerceaddtocartbutton add-to-cart-button" value="${t("add_to_cart_443")}">
            <a class="w-commerce-commercebuynowbutton buy-now-button" href="#/checkout">${t("buy_now_444")}</a>
          </form>
          <div hidden class="w-commerce-commerceaddtocartoutofstock">${t("this_product_is_out_of_stock_445")}</div>
          <div hidden aria-live="assertive" class="w-commerce-commerceaddtocarterror">${t("product_is_not_available_in_this_qua_70")}</div>
        </div>
        ${p.discount ? `<div class="sale">${t("sale_454")}</div>` : ""}
      </div>
      <div class="product-item-details">
        <a class="product-name" href="#/product/${p.slug}">${name}</a>
        <div class="product-price-flex">
          <div class="product-price">${t(p.price)}</div>
          ${p.discount ? `<div class="product-line"></div><div class="discount-price">${t(p.discount)}</div>` : ""}
        </div>
      </div>
    </div>
  </div>`;
}

function marquee(t) {
  const text = t("20_off_on_sms_or_email_sign_up_408");
  const track = `<div class="marquee-wrap" aria-hidden="true">${`<div class="marquee-text" dir="auto">${text}</div>`.repeat(8)}</div>`;
  return `<span class="promo-accessible">${text}</span>${track.repeat(2)}`;
}

export default function Home(t) {
  return /* html */ `
<div class="page Home">
  <div class="page-wrapper">
    <div class="main-wrapper"><slot data-part="Header"></slot>
      <section class="home-hero-section">
        <div class="container">
          <div class="wrapper home-hero-wrapper">
            <div class="home-hero-left">
              <div class="header-text">${t("since_2002_425")}</div>
              <h1 class="luxury-title">${t("luxury_brand_never_fades_426")}</h1></div>
            <div class="home-hero-right">
              <p class="explore-para">${t("explore_our_curated_collection_of_pr_427")}</p>
              <div class="overflow-hidden">
                <a href="#/dashboard/garments" class="shop-button w-inline-block">
                  <div>${t("nw_custom")}</div></a></div></div></div></div>
        <div data-delay="4000" class="hero-slider w-slider" data-autoplay="true" data-easing="ease" data-hide-arrows="false" data-disable-swipe="false" data-autoplay-limit="0" data-nav-spacing="3" data-duration="500" data-infinite="true">
          <div class="hero-mask w-slider-mask">
            <div class="hero-slide _01 w-slide"></div>
            <div class="hero-slide _02 w-slide"></div>
            <div class="hero-slide _03 w-slide"></div>
            <div class="hero-slide _04 w-slide"></div></div>
          <div class="left-arrow-home w-slider-arrow-left">
            <div class="w-icon-slider-left"></div></div>
          <div class="right-arrow-home w-slider-arrow-right">
            <div class="w-icon-slider-right"></div></div>
          <div class="slide-nav-home w-slider-nav w-round"></div></div></section>
      <section class="product-section">
        <div class="container">
          <div class="wrapper product-wrapper">
            <div class="new-arrivals-block">
              <div class="new-collection-flex">
                <div class="text-small subtitle">${t("new_collection_429")}</div>
                <h2 class="heading-h2">${t("new_arrivals_430")}</h2></div>
              <div class="w-dyn-list">
                <div role="list" class="collection-list-product w-dyn-items">${arrivals.map((p) => productCard(p, "new", t)).join("")}</div></div></div>
            <div class="category-collection-block">
              <a href="#/shop" class="category-item w-inline-block">
                <img src="/assets/6888d0f746e29b65bf136659_Group-4-1-.avif" loading="lazy" alt="" class="category-image">
                <div class="category-block">
                  <h2 class="category-title">${t("men_s_122")}</h2></div></a>
              <a href="#/shop" class="category-item w-inline-block">
                <img src="/assets/6888d11dd67e86df3931e2e2_Group-5.avif" loading="lazy" alt="" class="category-image">
                <div class="category-block">
                  <h2 class="category-title">${t("women_s_123")}</h2></div></a></div>
            <div class="new-arrivals-block">
              <div class="trending-flex">
                <div class="new-collection-flex">
                  <div class="text-small subtitle">${t("trending_collection_451")}</div>
                  <h2 class="heading-h2">${t("trending_products_452")}</h2></div>
                <div class="product-buttons desk">
                  <a href="#/shop" class="button-01 w-variant-a28adfcd-732a-2da8-0f07-634099be43aa w-button">${t("see_all_products_453")}</a></div></div>
              <div class="w-dyn-list">
                <div role="list" class="collection-list-product w-dyn-items">${products.map((p) => productCard(p, "trending", t)).join("")}</div></div>
              <div class="product-buttons mob">
                <a href="#/shop" class="button-01 w-variant-a28adfcd-732a-2da8-0f07-634099be43aa w-button">${t("see_all_products_453")}</a></div></div></div></div></section>
      <section class="season-section">
        <div class="container">
          <div class="wrapper season-wrapper">
            <div class="season-contents">
              <h2 class="season-title">${t("the_icons_of_the_season_467")}</h2>
              <div>
                <a href="#/our-story" class="button-01 w-variant-3a3e828f-99ea-a813-1177-2968c829eb09 w-button">${t("our_story_9")}</a></div></div></div></div></section>
      <section class="marquee-section">
        <div class="marquee-main-wrap">${marquee(t)}</div></section>
      
      <section class="destination-section">
        <div class="container">
          <div class="wrapper destination-wrapper">
            <div class="destination-left">
              <h3 class="destination-title">${t("destination_for_exquisite_fashion_472")}</h3>
              <p class="destination-para">${t("step_into_a_world_where_craftsmanshi_473")}</p>
              <div class="destination-images">
                <img src="/assets/688e2b1dd6a08ad4a28fae6b_Logo.png" loading="lazy" alt="" class="destination-icon">
                <img src="/assets/688e2b1dd9472161d1d27e7a_Logo-1-.png" loading="lazy" alt="" class="destination-icon">
                <img src="/assets/688e2b1d7ed1751c5aa8be35_Logo-2-.png" loading="lazy" alt="" class="destination-icon _03"></div></div>
            <div class="destination-right">
              <img src="/assets/688e2a1cfc9ff38b11d631bb_Rectangle-5929.avif" loading="lazy" alt="" class="destination-image"></div></div></div></section>
      
      <section class="multi-section">
        <div class="container">
          <div class="wrapper multi-wrapper">
            <div class="process-cards">
              <div class="process-card"><svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" class="process-icon" aria-hidden="true"><path d="M0 9.5C0 9.224 0.224 9 0.5 9H5.5C5.776 9 6 9.224 6 9.5C6 9.776 5.776 10 5.5 10H0.5C0.224 10 0 9.776 0 9.5ZM24 10.5V15.5C24 16.996 23.056 18.276 21.732 18.776C21.908 19.16 22 19.574 22 20C22 21.654 20.654 23 19 23C17.346 23 16 21.654 16 20C16 19.656 16.06 19.319 16.176 19H7.824C7.94 19.319 8 19.656 8 20C8 21.654 6.654 23 5 23C3.346 23 2 21.654 2 20C2 19.574 2.092 19.16 2.268 18.776C0.944 18.276 0 16.996 0 15.5V12.5C0 12.224 0.224 12 0.5 12C0.776 12 1 12.224 1 12.5V15.5C1 16.878 2.121 18 3.5 18H16V5.5C16 3.57 14.43 2 12.5 2C12.224 2 12 1.776 12 1.5C12 1.224 12.224 1 12.5 1C14.981 1 17 3.019 17 5.5V6H19.5C21.981 6 24 8.019 24 10.5ZM17 7V12H23V10.5C23 8.57 21.43 7 19.5 7H17ZM6.723 19H3.5C3.427 19 3.354 18.997 3.281 18.993C3.096 19.302 3 19.645 3 20C3 21.103 3.897 22 5 22C6.103 22 7 21.103 7 20C7 19.648 6.905 19.307 6.723 19ZM20.719 18.993C20.647 18.998 20.574 19 20.5 19H17.277C17.095 19.307 17 19.648 17 20C17 21.103 17.897 22 19 22C20.103 22 21 21.103 21 20C21 19.645 20.903 19.302 20.719 18.993ZM23 15.5V13H17V18H20.5C21.879 18 23 16.878 23 15.5ZM0.5 2H9.5C9.776 2 10 1.776 10 1.5C10 1.224 9.776 1 9.5 1H0.5C0.224 1 0 1.224 0 1.5C0 1.776 0.224 2 0.5 2ZM0.5 6H7.5C7.776 6 8 5.776 8 5.5C8 5.224 7.776 5 7.5 5H0.5C0.224 5 0 5.224 0 5.5C0 5.776 0.224 6 0.5 6Z" fill="currentColor"></path></svg>
                <div class="process-detail">
                  <div class="large-paragraph process-card-title">${t("free_shipping_474")}</div>
                  <p class="process-card-para">${t("get_free_shipping_on_all_orders_over_475")}</p></div></div>
              <div class="process-card"><svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" class="process-icon" aria-hidden="true"><g><path d="M12.0001 23.949C11.9231 23.949 11.8471 23.931 11.7761 23.896L11.3511 23.684C9.15707 22.586 1.99707 18.493 1.99707 11.884L1.99907 6.53801C1.99907 4.59501 3.23807 2.87801 5.08307 2.26701L11.8431 0.0250117C11.9451 -0.00898828 12.0561 -0.00898828 12.1571 0.0250117L18.9161 2.26601C20.7611 2.87801 22.0001 4.59501 22.0001 6.53701L21.9971 11.883C21.9971 19.381 14.8251 22.85 12.6271 23.735L12.1861 23.912C12.1261 23.936 12.0621 23.948 11.9991 23.948L12.0001 23.949ZM12.0001 1.02701L5.39807 3.21601C3.96307 3.69201 3.00007 5.02701 3.00007 6.53801L2.99807 11.884C2.99807 17.919 9.73407 21.758 11.7991 22.79L12.0231 22.902L12.2551 22.809C14.3061 21.984 20.9981 18.757 20.9981 11.885L21.0011 6.53901C21.0011 5.02801 20.0371 3.69301 18.6031 3.21701L12.0001 1.02701Z" fill="currentColor"></path><path d="M10.9814 14.9999C10.3404 14.9999 9.69941 14.7559 9.21141 14.2679L6.15541 11.3629C5.95541 11.1729 5.94741 10.8559 6.13741 10.6559C6.32741 10.4569 6.64341 10.4479 6.84441 10.6379L9.90941 13.5519C10.5034 14.1449 11.4544 14.1459 12.0394 13.5609L17.6514 8.14093C17.8514 7.94993 18.1684 7.95593 18.3584 8.15393C18.5504 8.35193 18.5454 8.66893 18.3464 8.86093L12.7394 14.2749C12.2564 14.7579 11.6184 15.0009 10.9804 15.0009L10.9814 14.9999Z" fill="currentColor"></path></g></svg>
                <div class="process-detail">
                  <div class="large-paragraph process-card-title">${t("secure_payment_476")}</div>
                  <p class="process-card-para">${t("we_make_sure_everything_is_safe_for__477")}</p></div></div>
              <div class="process-card"><svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" class="process-icon" aria-hidden="true"><g><path d="M23.181 9.65495C22.685 9.20295 22.04 8.98095 21.372 9.00295C20.702 9.03495 20.084 9.32495 19.633 9.82095L15.901 13.923C15.587 12.815 14.566 12.001 13.358 12.001H13.097C13.656 11.419 14 10.631 14 9.76395C14 6.98695 11.918 4.16595 9.51298 3.28295C9.97998 2.96595 10.471 2.53395 10.813 1.97095C11.056 1.57095 11.063 1.08695 10.832 0.674953C10.599 0.258953 10.159 0.00195312 9.68598 0.00195312H6.31498C5.84098 0.00195312 5.40198 0.259953 5.16898 0.674953C4.93798 1.08695 4.94398 1.57095 5.18798 1.97095C5.52998 2.53395 6.02098 2.96595 6.48798 3.28295C4.08298 4.16595 2.00098 6.98695 2.00098 9.76395C2.00098 10.653 2.36298 11.46 2.94698 12.045C1.27898 12.311 0.000976562 13.76 0.000976562 15.501V20.501C0.000976562 22.431 1.57098 24.001 3.50098 24.001H9.46598C12.173 24.001 14.758 22.842 16.559 20.82L23.365 13.181C24.276 12.159 24.193 10.577 23.181 9.65495ZM6.03998 1.44995C5.96698 1.32895 6.00898 1.21895 6.03998 1.16295C6.06098 1.12395 6.14498 0.998953 6.31498 0.998953H9.68598C9.85598 0.998953 9.93998 1.12395 9.96098 1.16295C9.99098 1.21795 10.033 1.32895 9.96098 1.44995C9.43998 2.30495 8.39898 2.79995 8.00098 2.96395C7.60298 2.79895 6.56098 2.30495 6.03998 1.44995ZM7.99998 3.99995C10.43 3.99995 13 6.96195 13 9.76295C13 10.997 11.99 12 10.75 12H5.24998C4.00998 12 2.99998 10.997 2.99998 9.76295C2.99998 6.96195 5.56998 3.99995 7.99998 3.99995ZM22.617 12.516L15.811 20.155C14.2 21.964 11.886 23.001 9.46398 23.001H3.49998C2.12098 23.001 0.999977 21.879 0.999977 20.501V15.501C0.999977 14.123 2.12098 13.001 3.49998 13.001H13.357C14.262 13.001 15 13.738 15 14.643C15 15.455 14.394 16.154 13.602 16.267L7.44098 17.004C7.16698 17.037 6.97098 17.286 7.00398 17.56C7.03598 17.834 7.28598 18.024 7.55998 17.997L13.733 17.258C14.754 17.112 15.577 16.38 15.878 15.434L20.374 10.494C20.645 10.196 21.017 10.021 21.42 10.002C21.818 9.98395 22.209 10.122 22.508 10.395C23.117 10.95 23.166 11.901 22.618 12.517L22.617 12.516Z" fill="currentColor"></path></g></svg>
                <div class="process-detail">
                  <div class="large-paragraph process-card-title">${t("money_back_guarantee_478")}</div>
                  <p class="process-card-para">${t("not_satisfied_just_return_it_to_us_479")}</p></div></div></div>
            
            </div></div></section><slot data-part="Footer"></slot></div></div></div>

`;
}
