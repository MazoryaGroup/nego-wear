import { layers } from "./prints.js";
export const fresh = () => ({
  model: 0,
  color: 0,
  size: 1,
  qty: 1,
  art: 0,
  side: 0,
  x: 0,
  y: 0,
  scale: 78,
});
export const s = {
  user: null,
  d: fresh(),
  cart: [],
  orders: [],
  saved: [],
  addresses: [],
  profile: { name: "", phone: "" },
  images: new Map(),
  category: -1,
  edit: -1,
  next: "",
  receipt: null,
};
export const isDashboard = (path) =>
  path === "/dashboard" || path.startsWith("/dashboard/");
export async function persist(patch) {
  const data = await api("workspace", patch);
  Object.assign(s, data);
}
export const escape = (v) =>
  String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("{", "&#123;")
    .replaceAll('"', "&quot;");

// Demo files and personal details are held only in this page's memory.
const localArt = new Map();
let nextArt = 1;
const demoUser = {
  id: 0,
  get name() {
    return document.documentElement.lang === "en" ? "Hossein" : "حسین";
  },
};
const demoOrders = import.meta.env.DEV
  ? [
      {
        id: 1048,
        date: Date.now() - 86400000 * 2,
        items: [{ ...fresh(), model: 1, art: 2, size: 2 }],
      },
      {
        id: 1036,
        date: Date.now() - 86400000 * 8,
        items: [{ ...fresh(), color: 1, art: 4, qty: 2 }],
      },
    ]
  : [];
export async function api(path, body, method = body ? "POST" : "GET") {
  if (import.meta.env.DEV) {
    const key = "nego.demo.cart";
    if (path === "me") return demoUser;
    if (path === "orders" && method === "GET") return demoOrders;
    if (path === "art") {
      if (method === "POST") {
        const id = nextArt++;
        localArt.set(id, body);
        return id;
      }
      return [...localArt.keys()].map((id) => ({ id }));
    }
    if (path.startsWith("art/")) {
      const id = Number(path.slice(4));
      return method === "DELETE" ? localArt.delete(id) : localArt.get(id);
    }
    if (path === "workspace") {
      if (method === "POST") {
        if (body.cart)
          sessionStorage.setItem(
            key,
            JSON.stringify(
              body.cart.filter((i) => !layers(i).some((p) => p.art < 0)),
            ),
          );
        return body;
      }
      const cart = s.cart.some((i) => layers(i).some((p) => p.art < 0))
        ? s.cart
        : JSON.parse(sessionStorage.getItem(key) || "[]");
      return {
        cart: cart.filter((i) => !i.expiresAt || i.expiresAt > Date.now()),
      };
    }
    throw Error("Preview only");
  }
  const r = await fetch("/api/" + path, {
    method,
    headers: { "X-Nego": "1", "X-Owner": String(s.user?.id || 0) },
    body: body instanceof Blob ? body : JSON.stringify(body),
  });
  if (!r.ok) {
    if (r.status === 401) clear();
    throw Error(String(r.status));
  }
  return r.headers.get("content-type")?.includes("image/png")
    ? r.blob()
    : r.json();
}
export const ready = api("me")
  .then((u) => (s.user = u))
  .catch(() => null);
function clear() {
  for (const url of s.images.values()) URL.revokeObjectURL(url);
  s.images.clear();
  Object.assign(s, {
    user: null,
    orders: [],
    saved: [],
    addresses: [],
    profile: { name: "", phone: "" },
    d: fresh(),
    cart: [],
    edit: -1,
    receipt: null,
    next: "",
  });
}
export async function refresh() {
  const owner = s.user;
  const [list, orders, workspace] = await Promise.all([
    api("art"),
    api("orders"),
    api("workspace"),
  ]);
  if (s.user !== owner) return;
  s.orders = orders;
  Object.assign(s, workspace);
  for (const [id, url] of s.images)
    if (!list.some((row) => row.id === id)) {
      URL.revokeObjectURL(url);
      s.images.delete(id);
    }
  await Promise.all(
    list.map(async ({ id }) => {
      if (s.images.has(id)) return;
      const data = await api("art/" + id);
      if (owner === s.user && !s.images.has(id))
        s.images.set(id, URL.createObjectURL(data));
    }),
  );
}
const channel = new BroadcastChannel("nego-account");
channel.onmessage = () => {
  clear();
  location.reload();
};
export async function logout() {
  if (import.meta.env.DEV) {
    localArt.clear();
    sessionStorage.removeItem("nego.demo.cart");
    clear();
    s.user = demoUser;
    location.hash = "/login";
    return;
  }
  await api("logout", {});
  clear();
  channel.postMessage(0);
  location.hash = "/login";
}
export async function authenticate(form, signup) {
  const { Username, Email, Password } = Object.fromEntries(new FormData(form));
  const user = await api(signup ? "signup" : "login", {
    Username,
    Email,
    Password,
  });
  if (s.user && s.user.id !== user.id) clear();
  s.user = user;
  channel.postMessage(1);
  location.hash =
    s.next || sessionStorage.getItem("nego.return") || "/dashboard";
  sessionStorage.removeItem("nego.return");
  s.next = "";
}
