import { render } from "../studio/render.js";
import {
  geometry,
  prepare,
  select,
  layers,
  addLayer,
  sideOf,
} from "./prints.js";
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
        d[action] = v;
        break;
      case "layer":
        select(d, v);
        break;
      case "addLayer":
        addLayer(d);
        break;
      case "removeLayer":
        if (d.prints.length > 1) {
          d.prints.splice(v, 1);
          select(
            d,
            Math.min(d.active - (v < d.active ? 1 : 0), d.prints.length - 1),
          );
        }
        break;
      case "zone": {
        const p = prepare(d);
        if (p.zone !== v) {
          p.zone = v;
          p.x = p.y = 0;
          if (v >= 2) p.format = Math.min(1, p.format);
        }
        select(d, d.active);
        break;
      }
      case "format": {
        const p = prepare(d);
        if (p.zone < 2 || v < 2) p.format = v;
        select(d, d.active);
        break;
      }
      case "side": {
        const index = d.prints.findIndex((p) => sideOf(p) === v);
        if (index >= 0) select(d, index);
        else d.side = v;
        break;
      }

      case "center":
        prepare(d).x = prepare(d).y = 0;
        select(d, d.active);
        break;
      case "art":
        prepare(d).art = v;
        select(d, d.active);
        if (!root.querySelector(".st-canvas")) {
          location.hash = "/dashboard/studio";
          return;
        }
        break;
      case "less":
      case "more": {
        const item = v < 0 ? d : structuredClone(s.cart[v]);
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
        s.d = structuredClone(s.saved[v]);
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
          await persist({ saved: [structuredClone(d), ...s.saved] });
          location.hash = "/dashboard/saved";
        });
      case "add":
        if (layers(d).some((p) => p.art < 0 && !s.images.has(-p.art)))
          return alert(l("fileError"));
        return run(async () => {
          const cart = s.cart.slice();
          if (s.edit >= 0 && s.edit < cart.length)
            cart[s.edit] = structuredClone(d);
          else cart.push(structuredClone(d));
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
        s.d = structuredClone(s.cart[v]);
        location.hash = "/dashboard/studio";
        return;
      case "remove":
        return run(async () => {
          await persist({ cart: s.cart.filter((_, i) => i !== v) });
          s.edit = -1;
          draw();
        });
      case "delete":
        if (
          [...s.cart, ...s.saved].some((i) =>
            layers(i).some((p) => p.art === -v),
          )
        )
          return alert(l("inUse"));
        if (confirm(l("askDelete")))
          run(async () => {
            await api("art/" + v, undefined, "DELETE");
            URL.revokeObjectURL(s.images.get(v));
            s.images.delete(v);
            for (const p of layers(s.d)) if (p.art === -v) p.art = 0;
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
    const d = s.d,
      p = prepare(d);
    const el = root.querySelector(".st-canvas [data-layer='" + d.active + "']");
    if (el) el.style.cssText = geometry(d, p).style;
    root
      .querySelectorAll("[data-range]")
      .forEach((r) => (r.value = p[r.dataset.range]));
  }
  root.oninput = (e) => {
    const k = e.target.dataset.range;
    if (k === "x" || k === "y") {
      const p = prepare(s.d);
      p[k] = Number(e.target.value);
      if (s.d.side !== sideOf(p)) {
        s.d.side = sideOf(p);
        draw();
      } else update();
    }
  };
  let drag;
  root.onpointerdown = (e) => {
    const el = e.target.closest(".st-canvas [data-layer]");
    if (!el || drag || e.button !== 0) return;
    const d = s.d,
      i = Number(el.dataset.layer);
    const changed = d.active !== i;
    select(d, i);
    const p = prepare(d);
    const { dx, dy } = geometry(d, p);
    const ratio = el.parentElement.getBoundingClientRect().width / 500;
    drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      a: p.x,
      b: p.y,
      w: dx * ratio,
      h: dy * ratio,
      changed,
    };
    el.setPointerCapture(e.pointerId);
  };
  root.onpointermove = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const p = prepare(s.d);
    const clamp = (n) => Math.min(100, Math.max(-100, Math.round(n)));
    p.x = clamp(drag.a + (100 * (e.clientX - drag.x)) / drag.w);
    p.y = clamp(drag.b + (100 * (e.clientY - drag.y)) / drag.h);
    update();
  };
  root.onpointercancel = root.onpointerup = (e) => {
    if (drag?.id !== e.pointerId) return;
    if (drag.changed) draw();
    drag = null;
  };
}
