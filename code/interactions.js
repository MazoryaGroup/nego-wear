import { previewCheckout } from "../pages/Checkout.js";
export default function interactions(app, t, lang) {
  const $ = (s, root = app) => root.querySelector(s);
  const all = (s, root = app) => [...root.querySelectorAll(s)];
  const timers = [];
  const controller = new AbortController();
  const { signal } = controller;
  function toggle(node, fn) {
    if (!node) return;
    node.tabIndex = 0;
    if (node.tagName === "DIV") node.setAttribute("role", "button");
    node.onclick = (e) => {
      e.preventDefault();
      fn(e);
    };
    node.onkeydown = (e) => {
      if (e.target === node && ["Enter", " "].includes(e.key)) {
        e.preventDefault();
        node.click();
      }
    };
  }
  all(".w-slider").forEach((slider) => {
    const slides = all(".w-slide", slider),
      dots = $(".w-slider-nav", slider);
    let index = 0;
    const buttons = slides.map((slide, i) => {
      const b = document.createElement("button");
      b.className = "w-slider-dot";
      b.ariaLabel = String(i + 1);
      b.onclick = () => show(i);
      dots?.append(b);
      return b;
    });
    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, j) => {
        s.classList.toggle("active", j === index);
        s.inert = j !== index;
        buttons[j].classList.toggle("w-active", j === index);
      });
    }
    show(0);
    toggle($(".w-slider-arrow-left", slider), () => show(index - 1));
    toggle($(".w-slider-arrow-right", slider), () => show(index + 1));
    let x;
    slider.ontouchstart = (e) => (x = e.touches[0].clientX);
    slider.ontouchend = (e) => {
      const delta = x - e.changedTouches[0].clientX;
      if (Math.abs(delta) > 50) show(index + Math.sign(delta));
    };
    if (
      slider.dataset.autoplay === "true" &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      timers.push(
        setInterval(
          () => {
            if (!slider.matches(":focus-within,:hover")) show(index + 1);
          },
          Number(slider.dataset.delay) || 5000,
        ),
      );
  });
  all(".w-tabs").forEach((group) => {
    const tabs = all(".w-tab-link", group),
      panes = all(".w-tab-pane", group);
    tabs.forEach((tab, i) =>
      toggle(tab, () => {
        tabs.forEach((b, j) => b.classList.toggle("w--current", j === i));
        panes.forEach((b, j) => b.classList.toggle("w--tab-active", j === i));
      }),
    );
    tabs[0]?.click();
  });
  all(".faq-item").forEach((item) =>
    toggle($(".faq-question-wrap", item), () =>
      item.classList.toggle("expanded"),
    ),
  );
  all(".button-product").forEach((b) => {
    b.tabIndex = 0;
    b.onclick = () =>
      all(".button-product", b.parentNode).forEach((o) =>
        o.setAttribute("aria-checked", String(o === b)),
      );
    b.onkeydown = (e) => {
      if (["Enter", " "].includes(e.key)) {
        e.preventDefault();
        b.click();
      }
    };
  });
  toggle($(".menu-button"), () => $(".w-nav-menu").classList.toggle("open"));
  all(".w-dropdown-toggle").forEach((b) =>
    toggle(b, () =>
      $(".w-dropdown-list", b.parentNode).classList.toggle("w--open"),
    ),
  );
  const search = $(".search-main-block .nav-2-search-wrap");
  toggle($(".search-flex"), () => {
    search.classList.toggle("open");
    $("input", search).focus();
  });
  toggle($(".cross-icon"), () => search.classList.remove("open"));
  const cart = $(".w-commerce-commercecartcontainerwrapper");
  const close = () => {
    all(".open,.w--open").forEach((n) => n.classList.remove("open", "w--open"));
    if (cart) cart.style.display = "none";
  };
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape") close();
    },
    { signal },
  );
  document.addEventListener(
    "click",
    (e) => {
      if (!e.target.closest(".w-dropdown"))
        all(".w--open").forEach((n) => n.classList.remove("w--open"));
      if (!e.target.closest(".search-main-block"))
        search?.classList.remove("open");
      if (e.target === cart || e.target.closest('a[href^="#/"]')) close();
    },
    { signal },
  );
  toggle($(".cart-button"), () => (cart.style.display = "flex"));
  toggle($(".w-commerce-commercecartcloselink"), close);
  all(".product-item-block").forEach((card) => {
    const link = $(".product-name", card),
      image = $(".product-image", card);
    if (link && image) toggle(image, () => (location.hash = link.hash));
  });
  // Pass only product choices to checkout. The catalog supplies the price.
  all('form[data-product] a[href="#/checkout"]').forEach((link) => {
    const form = link.closest("form");
    function updateCheckoutLink() {
      const data = new FormData(form);
      const params = new URLSearchParams({ product: form.dataset.product });
      for (const key of ["colors", "sizes"]) {
        if (data.get(key)) params.set(key, data.get(key));
      }
      params.set("qty", data.get("commerce-add-to-cart-quantity-input") || "1");
      link.href = "#/checkout?" + params;
    }
    updateCheckoutLink();
    form.addEventListener("input", updateCheckoutLink, { signal });
    link.addEventListener(
      "click",
      (event) => {
        if (!form.reportValidity()) event.preventDefault();
        else updateCheckoutLink();
      },
      { signal },
    );
  });
  const checkout = $("form[data-checkout]");
  if (checkout) {
    const toggleBilling = $("#billing-address-toggle", checkout);
    const billing = $("#checkout-billing", checkout);
    const status = $(".co-status", checkout);
    function syncBilling() {
      billing.hidden = billing.disabled = toggleBilling.checked;
    }
    syncBilling();
    toggleBilling.addEventListener("change", syncBilling, { signal });
    checkout.addEventListener(
      "input",
      () => {
        status.hidden = true;
      },
      { signal },
    );
    checkout.onsubmit = (event) => {
      event.preventDefault();
      if (!checkout.reportValidity()) return;
      if (previewCheckout(checkout)) return;
      status.hidden = false;
      status.focus();
    };
  }
  all("form:not([data-checkout],#st-check,.db-form)").forEach(
    (form) =>
      (form.onsubmit = (e) => {
        e.preventDefault();
        if (form.matches(".main-search")) {
          location.hash =
            "/shop?q=" + encodeURIComponent(form.elements.query.value);
          close();
        } else alert(t("preview"));
      }),
  );
  const q = new URLSearchParams(location.hash.split("?")[1])
    .get("q")
    ?.trim()
    .toLowerCase();
  if (q && $(".shop-tabs")) {
    let count = 0;
    all(".w-tab-pane:first-child .collection-item-product").forEach((item) => {
      if (!$(".product-name", item)?.textContent.toLowerCase().includes(q))
        item.style.display = "none";
      else count++;
    });
    const message = document.createElement("p");
    message.textContent = count ? q : t("no_items_found_69");
    $(".shop-tabs").prepend(message);
  }
  return () => {
    timers.forEach(clearInterval);
    controller.abort();
  };
}
