import "../css/footer.css";
export default function Footer(t) {
  const fa = document.documentElement.lang === "fa";
  const groups = [
    [
      fa ? "فروشگاه" : "Shop",
      [
        ["/", t("home_45")],
        ["/shop", fa ? "محصولات" : "Products"],
        ["/dashboard/garments", fa ? "چاپ اختصاصی" : "Custom prints"],
      ],
    ],
    [
      t("nw_account"),
      [
        ["/dashboard", fa ? "داشبورد" : "Dashboard"],
        ["/dashboard/saved", fa ? "طرح‌های ذخیره‌شده" : "Saved designs"],
        ["/dashboard/orders", fa ? "سفارش‌های من" : "My orders"],
      ],
    ],
    [
      fa ? "راهنما" : "Help",
      [
        ["/faq", fa ? "سؤالات متداول" : "FAQ"],
        ["/contact-us", t("contact_12")],
      ],
    ],
  ];
  return `<footer class="nf"><div class="nf-inner"><div class="nf-top">
 <a href="#/" class="nf-brand" dir="ltr">NEGO WEAR</a>
 ${groups.map(([label, links]) => `<nav aria-label="${label}"><h3>${label}</h3>${links.map(([href, text]) => `<a href="#${href}">${text}</a>`).join("")}</nav>`).join("")}
 </div><div class="nf-base"><bdi dir="ltr">© ${new Date().getFullYear()} NEGO WEAR</bdi><button type="button" data-lang>${t("switch")}</button></div></div></footer>`;
}
