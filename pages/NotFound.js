export default function NotFound(t) {
  return `<main class="page NotFound">
    <div class="utility-page-wrap">
      <div class="utility-page-content error">
        <img class="error-image" src="/assets/6894dfb3174a288aea80e554_404.webp"
             width="1840" height="752" alt="404">
        <h1 class="error-text">${t("oops_something_is_not_right_let_s_ge_37")}</h1>
        <a href="#/" class="button-01 v-2 back w-button">${t("back_to_home_38")}</a>
      </div>
    </div>
  </main>`;
}
