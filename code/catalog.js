// Preview only. date is a relative day number and reviews is a sample count.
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
    category: "women",
    date: 6,
    reviews: 15,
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
    category: "women",
    date: 8,
    reviews: 32,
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
    category: "men",
    date: 7,
    reviews: 8,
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
    category: "men",
    date: 5,
    reviews: 42,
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
    category: "kids",
    date: 4,
    reviews: 12,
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
    category: "men",
    date: 9,
    reviews: 16,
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
    category: "men",
    date: 2,
    reviews: 25,
  },
  {
    slug: "leather-hand-bag",
    name: "leather_hand_bag_463",
    image: "/assets/688671eb33737df846e0a5c7_hand-bag-1.png",
    price: "800_00_usd_464",
    category: "accessories",
    date: 3,
    reviews: 10,
  },
  {
    slug: "jewellery-bag",
    name: "jewellery_bag_465",
    image: "/assets/688672dd7ebe3a3c0e546ab8_and-bag-2.png",
    price: "400_00_usd_466",
    category: "accessories",
    date: 1,
    reviews: 19,
  },
];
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

function productCard(p, t) {
  const id = `shop-${p.slug}`;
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
              min="1" value="1" class="w-commerce-commerceaddtocartquantityinput quantity">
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
          ${p.discount ? `<del class="discount-price">${t(p.price)}</del><div class="product-line"></div>` : ""}
          <div class="product-price">${t(p.discount ?? p.price)}</div>
        </div>
      </div>
    </div>
  </div>`;
}

export { products, variants, productCard };
