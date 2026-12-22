import "../css/footer.css";
import { DROP } from "./Header.js";

const arrow = (path) =>
  `<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="${path}"/></svg>`;

export default function Footer(t) {
  const fa = document.documentElement.lang === "fa";
  const groups = [
    [
      t("shop_48"),
      [
        ["#/", t("home_45")],
        ["#/shop", fa ? "محصولات" : "Products"],
        [DROP.path, fa ? "دراپ" : "Drop"],
      ],
    ],
    [
      t("nw_studio"),
      [
        ["#/dashboard/garments", t("nw_pick")],
        ["#/dashboard/gallery", t("nw_gallery")],
        ["#/dashboard/upload", t("nw_upload")],
      ],
    ],
    [
      t("nw_account"),
      [
        ["#/dashboard", fa ? "داشبورد" : "Dashboard"],
        ["#/dashboard/saved", t("nw_saved")],
        ["#/dashboard/orders", t("nw_orders")],
      ],
    ],
    [
      fa ? "راهنما" : "Help",
      [
        ["#/faq", fa ? "سؤالات متداول" : "FAQ"],
        ["#/contact-us", t("contact_12")],
      ],
    ],
  ];
  return `<footer class="nf"><div class="nf-inner">
  <div class="nf-top">
    <div class="nf-id">
      <a class="nf-brand wordmark" dir="ltr" href="#/">NEGO WEAR</a>
      <a class="nf-start" href="#/dashboard/garments">${t("nw_new")}${arrow(fa ? "M16 16 4 4m0 12V4h12" : "M4 16 16 4M4 4h12v12")}</a>
    </div>
    ${groups.map(([label, links]) => `<nav aria-label="${label}"><h3>${label}</h3>${links.map(([url, text]) => `<a href="${url}">${text}</a>`).join("")}</nav>`).join("")}
  </div>
  <div class="nf-base">
      <bdi dir="ltr">© ${new Date().getFullYear()} NEGO WEAR</bdi>
      <span class="nf-credit">${fa ? "طراحی توسط" : "Designed by"}
        <a href="https://mazoryagroup.com/" dir="ltr" lang="en" target="_blank" rel="noopener noreferrer">Mazorya Group</a>
      </span>
  </div>
 </div></footer>`;
}
