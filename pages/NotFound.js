import "../css/pages/notFound.css";

export default function NotFound(t) {
  const fa = document.documentElement.lang === "fa";
  return `<main class="page NotFound">
    <div class="nf-bar">
      <a href="#/" dir="ltr">NEGO WEAR</a>
      <button type="button" data-lang lang="${fa ? "en" : "fa"}">${t("switch")}</button>
    </div>
    <div class="nf-content">
      <div class="nf-code" dir="ltr" aria-hidden="true">
        <span>4</span>
        <img src="/assets/nego/item-0.webp" width="627" height="627" alt="" fetchpriority="high">
        <span>4</span>
      </div>
      <h1><span dir="ltr">404</span>${fa ? "صفحه پیدا نشد" : "Page not found"}</h1>
      <p>${fa ? "ممکنه آدرس اشتباه باشه یا صفحه جابه‌جا شده باشه." : "The link may be incorrect or the page may have moved."}</p>
      <nav aria-label="${fa ? "مسیرهای پیشنهادی" : "Suggested links"}">
        <a href="#/">${t("back_to_home_38")} <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="${fa ? "M13 13 3 3m0 9V3h9" : "M3 13 13 3m-9 0h9v9"}"/></svg></a>
        <a href="#/shop">${t("shop_48")}</a>
      </nav>
    </div>
  </main>`;
}
