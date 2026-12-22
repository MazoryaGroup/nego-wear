import {
  fees,
  unit,
  price,
  prepare,
  formats,
  cm,
  zones,
  tr,
  description,
  sideOf,
} from "./prints.js";
import { s, escape } from "./state.js";
import { picture, artwork, colors } from "./visuals.js";
const sizes = ["S", "M", "L", "XL", "XXL"];
const cost = (d) => unit(d) * d.qty;
const num = (n) => n.toLocaleString(document.documentElement.lang);
export function render(t) {
  const l = (k) => t("nw_" + k),
    money = (n) => num(n) + " " + l("toman"),
    d = s.d;
  const [path, q] = location.hash.slice(1).split("?");
  const link = (to, label, cl = "") =>
    `<a class="${cl}" href="#/${to}">${label}</a>`;
  const btn = (action, label, val = "", cl = "") =>
    `<button type="button" class="${cl}" data-do="${action}" data-value="${val}">${label}</button>`;
  const row = (k, v) =>
    `<div class="st-row"><span>${k}</span><bdi>${v}</bdi></div>`;
  const pick = (key, labels) =>
    `<div class="st-options">${labels.map((a, i) => btn(key, a, i, d[key] === i ? "on" : "")).join("")}</div>`;
  const title = (k) => `<h1>${l(k)}</h1>`;
  const intro = `<small>${l("demo")}</small>`;
  const gallery = (mini = false) =>
    `<div class="st-tiles ${mini ? "mini" : ""}">${Array.from(
      { length: 20 },
      (_, i) => i,
    )
      .filter((i) =>
        mini
          ? i < 3 || i === Math.max(3, d.art)
          : s.category < 0 || Math.floor(i / 2) === s.category,
      )
      .map((i) =>
        btn(
          "art",
          `<img src="${artwork(i)}" alt="${l("cat" + Math.floor(i / 2))} ${num(i + 1)}">${mini ? "" : `<span>${l("cat" + Math.floor(i / 2))} / ${num(i + 1)}</span>`}`,
          i,
          d.art === i ? "chosen" : "",
        ),
      )
      .join("")}</div>`;
  function stepper(item, i) {
    const max = item.stock?.stock?.[item.size] ?? 99;
    const step = (key, label, disabled) =>
      `<button type="button" data-do="${key}" data-value="${i}" aria-label="${label} ${t("quantity_442")}" ${disabled ? "disabled" : ""}>${label}</button>`;
    return `<div class="st-step" dir="ltr">${step("less", "−", item.qty <= 1)}<b>${num(item.qty)}</b>${step("more", "+", item.qty >= max)}</div>`;
  }
  function items(list, edit = false) {
    return (
      list
        .map((item, i) =>
          item.stock
            ? `<article class="st-item">
<img style="width:100%;max-width:112px" src="${escape(item.stock.image)}" alt="">
<div><h3>${escape(item.stock[document.documentElement.lang])} · ${sizes[item.size]}</h3>
<p>${escape(document.documentElement.lang === "fa" ? item.stock.color : item.stock.shade)} · ${t("quantity_395")} ${num(item.qty)}</p>
${edit ? `<div class="st-actions">${stepper(item, i)}${btn("remove", t("remove_65"), i)}</div>` : ""}</div><b>${money(cost(item))}</b></article>`
            : `<article class="st-item">${picture(item)}<div>
 <h3>${l("model" + item.model)} · ${l("shade" + item.color)} · ${sizes[item.size]}</h3>
 <p>${description(item, t)}<br>${t("quantity_395")} ${num(item.qty)}</p>
 ${edit ? `<div class="st-actions">${stepper(item, i)}${btn("edit", l("edit"), i)}${btn("remove", t("remove_65"), i)}</div>` : ""}</div>
 <b>${money(cost(item))}</b></article>`,
        )
        .join("") +
      `<div class="st-total">${row(t("total_398"), money(list.reduce((n, it) => n + cost(it), 0)))}</div>`
    );
  }
  const panel = (content) => content;
  const orderLink = (o) =>
    link(
      "dashboard/order?id=" + o.id,
      `<b dir="ltr">#NW-${o.id}</b><span>${l("status")}</span><span>${new Date(o.date).toLocaleDateString(document.documentElement.lang)}</span><b>${money(o.items.reduce((v, i) => v + cost(i), 0))}</b><span>${l("detail")} ↗</span>`,
      "st-order",
    );
  switch (path) {
    case "/dashboard/studio": {
      const current = prepare(d);
      const thumb = (p) => (p.art < 0 ? s.images.get(-p.art) : artwork(p.art));
      const labels = zones();
      const choice = (key, i, name, on, disabled = false) =>
        `<button type="button" data-do="${key}" data-value="${i}" aria-pressed="${on}" ${disabled ? "disabled" : ""}>${name}</button>`;

      return `<div class="st-studio">
 <section class="st-canvas">
 ${pick("side", [l("front"), l("back")])}
 ${picture(d, true)}
 <div class="st-caption">${sideOf(current) === d.side ? l("move") : tr("برای چاپ در این سمت، طرح اضافه کن.", "Add a print on this side.")}</div>
 </section>
 <section class="st-controls">
 ${title("studio")}
 <div class="st-group"><h2><i>01</i>${l("pick")}</h2>
 ${pick(
   "model",
   fees.map((_, i) => l("model" + i)),
 )}
 <div class="st-swatches">${colors.map((c, i) => btn("color", `<span style="background:${c}"></span><em>${l("shade" + i)}</em>`, i, i === d.color ? "chosen" : "")).join("")}<span>${l("shade" + d.color)}</span></div>
 ${pick("size", sizes)}
 </div>
 <div class="st-group mp-list">
 <h2><i>02</i>${tr("چاپ‌های لباس", "Prints")} (${num(d.prints.length)}) ${btn("addLayer", tr("＋ افزودن طرح", "＋ Add print"))}</h2>
 ${d.prints
   .map(
     (p, i) => `<div class="mp-row">
 ${choice("layer", i, `<img src="${thumb(p) || ""}" alt=""><span>${labels[p.zone]}<br><bdi>${cm(p)}</bdi></span><bdi>${money(price(p))}</bdi>`, d.active === i)}
 ${d.prints.length > 1 ? `<button type="button" data-do="removeLayer" data-value="${i}" aria-label="${t("remove_65")} ${num(i + 1)}">×</button>` : ""}</div>`,
   )
   .join("")}
 <div class="st-source">${link("dashboard/gallery", l("gallery"))}${link("dashboard/designs", l("mine"))}${link("dashboard/upload", l("upload"))}</div>
 ${gallery(true)}
 </div>
 <div class="st-group mp-place"><h2><i>03</i>${tr("محل چاپ", "Print placement")} ${btn("center", l("center"))}</h2>
 <div class="mp-options">${labels.map((v, i) => choice("zone", i, v, current.zone === i)).join("")}</div>
 <h3>${tr("ابعاد چاپ (سانتی‌متر)", "Print size (cm)")}</h3>
 <div class="mp-options" dir="ltr">${formats.map((f, i) => choice("format", i, f.join(" × "), current.format === i, current.zone >= 2 && i > 1)).join("")}</div>
 ${current.zone >= 2 ? `<small>${tr("روی آستین فقط دو اندازهٔ کوچک قابل چاپه.", "Sleeves support the two smallest sizes.")}</small>` : ""}
 <div class="st-sliders">${["x", "y"].map((k) => `<label>${l(k)}<input type="range" dir="ltr" data-range="${k}" min="-100" max="100" value="${current[k]}"></label>`).join("")}</div></div>
 <div class="st-line">${row(l("garment"), money(fees[d.model]))}${row(l("print") + " × " + num(d.prints.length), money(unit(d) - fees[d.model]))}</div>
 <div class="st-actions">${stepper(d, -1)}${btn("add", (s.edit < 0 ? t("add_to_cart_443") : l("save")) + " · " + money(cost(d)), "", "primary")}</div>
 ${btn("saveDesign", l("saveArt"), "", "db-save")}${intro}</section></div>`;
    }
    case "/dashboard/gallery":
      return (
        title("gallery") +
        `<div class="st-source">${link("dashboard/studio", l("studio"))}${link("dashboard/designs", l("mine"))}</div><div class="st-tabs">${Array.from({ length: 11 }, (_, i) => btn("category", l(i ? "cat" + (i - 1) : "allArt"), i - 1, s.category === i - 1 ? "on" : "")).join("")}</div>` +
        gallery()
      );
    case "/dashboard/saved":
      return (
        title("saved") +
        (s.saved.length
          ? `<div class="db-grid">${s.saved.map((item, i) => `<article>${picture(item)}<h3>${l("model" + item.model)} · ${sizes[item.size]}</h3><p>${description(item, t)}</p><div class="st-source">${btn("restore", l("edit"), i)}${btn("unsave", t("remove_65"), i)}</div></article>`).join("")}</div>`
          : `<p>${l("emptySaved")}</p>` +
            link("dashboard/studio", l("studio"), "primary"))
      );
    case "/dashboard/garments":
      return (
        title("pick") +
        `<div class="db-grid db-pick">${fees.map((price, model) => link("dashboard/studio?model=" + model, `<img alt="" src="/assets/nego/category-${model}.webp">` + row(l("model" + model), money(price)))).join("")}</div>` +
        intro
      );
    case "/dashboard": {
      const fa = document.documentElement.lang === "fa";
      const tr = (a, b) => (fa ? a : b);
      const arrow =
        '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 16 16 4M4 4h12v12"/></svg>';
      return `<div class="db-home">
      <div class="db-greeting"><h1>${tr("سلام،", "Hello,")} <bdi>${escape(s.profile.name || s.user.name)}</bdi></h1>
      <a href="#/dashboard/upload">${tr("آپلود طرح خودم", "Upload artwork")} ${arrow}</a></div>
      <section class="db-cover">
      <img src="/assets/nego/crane.webp" alt="" fetchpriority="high">
      <div><small dir="ltr">NEGO STUDIO</small>
      <h2>${tr("لباست رو طراحی کن", "Design your own")}</h2>
      <p>${tr("از طرح‌های آماده انتخاب کن یا طرح خودت رو روی لباس ببین.", "Choose a print or try your own artwork on a garment.")}</p>
      <a href="#/dashboard/garments">${l("new")} ${arrow}</a></div></section>
      <div class="db-section"><h2>${tr("انتخاب لباس", "Choose a garment")}</h2>${link("dashboard/gallery", l("gallery") + arrow)}</div>
      <div class="db-models">${fees.map((price, i) => `<a href="#/dashboard/studio?model=${i}"><img src="/assets/nego/category-${i}.webp" alt=""><div><h3>${l("model" + i)}</h3><span>${tr("از", "From")} ${money(price)}</span></div>${arrow}</a>`).join("")}</div>
      <div class="db-section"><h2>${l("latest")}</h2>${link("dashboard/orders", tr("همهٔ سفارش‌ها", "View orders") + arrow)}</div>
      <div class="db-history">${s.orders.length ? s.orders.slice(0, 3).map(orderLink).join("") : `<p>${l("emptyOrders")}</p>`}</div>
      ${intro}</div>`;
    }
    case "/dashboard/upload":
      return panel(
        title("upload") +
          `<p>${import.meta.env.DEV ? (document.documentElement.lang === "fa" ? "طرح‌های آزمایشی فقط در این صفحه می‌مانند و با بازخوانی پاک می‌شوند." : "Demo uploads stay in this page and disappear on reload.") : l("privacy")}</p><label class="st-drop"><input type="file" accept="image/png,image/jpeg"><span>${l("upload")} ＋</span><small>${l("uploadHelp")}</small></label>` +
          link("dashboard/designs", l("mine")),
      );
    case "/dashboard/designs":
      return panel(
        title("mine") +
          `<p>${import.meta.env.DEV ? (document.documentElement.lang === "fa" ? "طرح‌های آزمایشی فقط در این صفحه می‌مانند و با بازخوانی پاک می‌شوند." : "Demo uploads stay in this page and disappear on reload.") : l("privacy")}</p>${link("dashboard/upload", l("upload") + " ＋", "primary")}` +
          (s.images.size
            ? `<div class="st-my">${[...s.images]
                .sort(([a], [b]) => b - a)
                .map(
                  ([id, url]) =>
                    `<article><img src="${url}" alt="#${id}"><div>${btn("art", l("use"), -id)}${btn("delete", t("remove_65"), id)}</div></article>`,
                )
                .join("")}</div>`
            : `<p>${l("emptyArt")}</p>`),
      );
    case "/dashboard/orders":
      return panel(
        title("orders") +
          (s.orders.length
            ? s.orders.map(orderLink).join("")
            : `<p>${l("emptyOrders")}</p>` +
              link("dashboard/studio", l("custom"), "primary")) +
          intro,
      );
    case "/dashboard/order": {
      const o = s.orders.find(
        (o) => o.id === Number(new URLSearchParams(q).get("id")),
      );
      return panel(
        title("detail") +
          (o
            ? "#NW-" + o.id + " · " + l("status") + items(o.items)
            : l("emptyOrders")) +
          link("dashboard/orders", l("orders")) +
          intro,
      );
    }
    case "/dashboard/cart":
      return `<div class="st-narrow"><h1>${t("your_cart_62")}</h1>${s.cart.length ? items(s.cart, true) + `<div class="st-actions">${btn("new", l("addMore"), "", "secondary")}${link("dashboard/checkout", l("checkout"), "primary")}</div>` : link("dashboard/studio", l("custom"), "primary")}${intro}</div>`;
    case "/dashboard/checkout":
      return `<div class="st-narrow"><h1>${t("checkout_title")}</h1>${s.cart.length ? `<div class="st-check"><form id="st-check"><p>${l("testAddress")}</p>${s.addresses.length ? `<select aria-label="${l("addresses")}" id="db-select">${s.addresses.map((a, i) => `<option value="${i}">${escape(a.address)}</option>`).join("")}<option value="-1">${l("blank")}</option></select>` : ""}${["recipient", "address"].map((k) => `<label>${l(k)}<input name="${k}" value="${escape(s.addresses[0]?.[k] || "").replaceAll('"', "&quot;")}" required maxlength="200" pattern=".*\\S.*" autocomplete="off"></label>`).join("")}${intro}<button class="primary">${l("submitDemo")}</button>${link("dashboard/cart", l("edit"))}</form><div>${items(s.cart)}</div></div>` : link("dashboard/studio", l("custom"))}</div>`;
    case "/dashboard/receipt":
      return `<div class="st-narrow">${s.receipt ? title("done") + (s.receipt.id ? "#NW-" + s.receipt.id : l("guest")) + items(s.receipt.items) + (s.user ? link("dashboard/orders", l("orders"), "secondary") : "") : ""}${link("dashboard/studio", l("custom"), "primary")}${intro}</div>`;
  }
}
