import { render } from "../studio/render.js";
import { position } from "../studio/visuals.js";
import { s, api, logout, persist, fresh } from "../studio/state.js";
import "../css/studio.css";
async function convert(file) {
  if (file.size > 5242880 || !["image/png", "image/jpeg"].includes(file.type))
    throw Error("fileError");
  const img = await createImageBitmap(file).catch(() => {
    throw Error("fileError");
  });
  try {
    if (Math.max(img.width, img.height) > 4096) throw Error("fileError");
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    canvas.getContext("2d").drawImage(img, 0, 0);
    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/png"),
    );
    if (!blob || blob.size > 5242880) throw Error("fileError");
    return blob;
  } finally {
    img.close();
  }
}
export function attach(root, t) {
  const l = (k) => t("nw_" + k);
  let busy = false;
  const run = async (fn) => {
    if (busy) return;
    busy = true;
    root.inert = true;
    try {
      await fn();
    } catch (err) {
      if (err.message === "401") location.reload();
      else alert(l(err.message === "fileError" ? "fileError" : "error"));
    } finally {
      root.inert = false;
      busy = false;
    }
  };
  function draw() {
    root.innerHTML = render(t);
    document
      .querySelectorAll("[data-count]")
      .forEach(
        (el) =>
          (el.textContent = s.cart
            .reduce((n, i) => n + i.qty, 0)
            .toLocaleString(document.documentElement.lang)),
      );
  }
  root.onclick = (e) => {
    const b = e.target.closest("[data-do]");
    if (!b) return;
    const action = b.dataset.do,
      v = +b.dataset.value,
      d = s.d;
    switch (action) {
      case "category":
        s.category = v;
        break;
      case "color":
      case "size":
      case "model":
      case "side":
        d[action] = v;
        break;
      case "center":
        d.x = d.y = 0;
        break;
      case "art":
        d.art = v;
        if (!root.querySelector(".st-canvas")) {
          location.hash = "/dashboard/studio";
          return;
        }
        break;
      case "less":
      case "more": {
        const item = v < 0 ? d : { ...s.cart[v] };
        item.qty = Math.max(
          1,
          Math.min(99, item.qty + (action === "less" ? -1 : 1)),
        );
        if (v >= 0)
          return run(async () => {
            await persist({
              cart: s.cart.map((it, i) => (i === v ? item : it)),
            });
            draw();
          });
        break;
      }
      case "restore":
        s.d = { ...s.saved[v] };
        s.edit = -1;
        location.hash = "/dashboard/studio";
        return;
      case "unsave":
        return run(async () => {
          await persist({ saved: s.saved.filter((_, i) => i !== v) });
          draw();
        });
      case "saveDesign":
        return run(async () => {
          await persist({ saved: [{ ...d }, ...s.saved] });
          location.hash = "/dashboard/saved";
        });
      case "add":
        if (d.art < 0 && !s.images.has(-d.art)) return alert(l("fileError"));
        return run(async () => {
          const cart = s.cart.slice();
          if (s.edit >= 0 && s.edit < cart.length) cart[s.edit] = { ...d };
          else cart.push({ ...d });
          await persist({ cart });
          s.edit = -1;
          s.d = fresh();
          location.hash = "/dashboard/cart";
        });
      case "new":
        s.edit = -1;
        s.d = fresh();
        location.hash = "/dashboard/studio";
        return;
      case "edit":
        s.edit = v;
        s.d = { ...s.cart[v] };
        location.hash = "/dashboard/studio";
        return;
      case "remove":
        return run(async () => {
          await persist({ cart: s.cart.filter((_, i) => i !== v) });
          s.edit = -1;
          draw();
        });
      case "delete":
        if ([...s.cart, ...s.saved].some((i) => i.art === -v))
          return alert(l("inUse"));
        if (confirm(l("askDelete")))
          run(async () => {
            await api("art/" + v, undefined, "DELETE");
            URL.revokeObjectURL(s.images.get(v));
            s.images.delete(v);
            if (s.d.art === -v) s.d.art = 0;
            draw();
          });
        return;
      case "logout":
        return run(logout);
    }
    draw();
    root
      .querySelector(`[data-do="${action}"][data-value="${b.dataset.value}"]`)
      ?.focus({ preventScroll: true });
  };
  root.onchange = (e) => {
    if (e.target.id === "db-select") {
      const addr = s.addresses[+e.target.value];
      for (const key of ["recipient", "address"])
        e.target.form.elements[key].value = addr?.[key] || "";
    }
    if (e.target.type === "file" && e.target.files.length)
      run(async () => {
        const file = e.target.files[0];
        e.target.value = "";
        await api("art", await convert(file));
        location.hash = "/dashboard/designs";
      });
  };
  root.onsubmit = (e) => {
    if (e.target.id !== "st-check") return;
    e.preventDefault();
    run(async () => {
      const items = s.cart.map((i) => ({ ...i }));
      const id = s.user ? await api("orders", items) : null;
      s.receipt = { items, id };
      s.cart = [];
      s.edit = -1;
      s.d = fresh();
      location.hash = "/dashboard/receipt";
    });
  };
  function update() {
    const img = root.querySelector(".print-zone img");
    if (img) img.style.cssText = position(s.d);
    root
      .querySelectorAll("[data-range]")
      .forEach((r) => (r.value = s.d[r.dataset.range]));
  }
  root.oninput = (e) => {
    if (e.target.dataset.range) {
      s.d[e.target.dataset.range] = +e.target.value;
      update();
    }
  };
  let drag;
  root.onpointerdown = (e) => {
    if (!e.target.matches(".st-canvas .print-zone img")) return;
    const zone = e.target.parentNode.getBoundingClientRect();
    drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      a: s.d.x,
      b: s.d.y,
      w: (zone.width * (100 - s.d.scale)) / 200,
    };
    e.target.setPointerCapture(e.pointerId);
  };
  root.onpointermove = (e) => {
    if (!drag || drag.id !== e.pointerId || !drag.w) return;
    const clamp = (n) => Math.min(100, Math.max(-100, Math.round(n)));
    s.d.x = clamp(drag.a + (100 * (e.clientX - drag.x)) / drag.w);
    s.d.y = clamp(drag.b + (100 * (e.clientY - drag.y)) / drag.w);
    update();
  };
  root.onpointercancel = root.onpointerup = () => (drag = null);
}
