const lockIcon = `<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 41 40" fill="none" class="password-icon"><path d="M32.1654 14.04V11.6667C32.1654 8.57247 30.9362 5.60501 28.7483 3.41709C26.5604 1.22916 23.5929 0 20.4987 0C17.4045 0 14.437 1.22916 12.2491 3.41709C10.0612 5.60501 8.83203 8.57247 8.83203 11.6667V14.04C7.34763 14.6878 6.08419 15.7542 5.1962 17.1087C4.30821 18.4632 3.83416 20.0471 3.83203 21.6667V31.6667C3.83468 33.876 4.7135 35.9941 6.27573 37.5563C7.83796 39.1185 9.95604 39.9974 12.1654 40H28.832C31.0414 39.9974 33.1594 39.1185 34.7217 37.5563C36.2839 35.9941 37.1627 33.876 37.1654 31.6667V21.6667C37.1632 20.0471 36.6892 18.4632 35.8012 17.1087C34.9132 15.7542 33.6498 14.6878 32.1654 14.04ZM12.1654 11.6667C12.1654 9.45653 13.0433 7.33691 14.6061 5.77411C16.1689 4.21131 18.2886 3.33333 20.4987 3.33333C22.7088 3.33333 24.8285 4.21131 26.3913 5.77411C27.9541 7.33691 28.832 9.45653 28.832 11.6667V13.3333H12.1654V11.6667ZM33.832 31.6667C33.832 32.9927 33.3052 34.2645 32.3676 35.2022C31.4299 36.1399 30.1581 36.6667 28.832 36.6667H12.1654C10.8393 36.6667 9.56751 36.1399 8.62983 35.2022C7.69215 34.2645 7.16536 32.9927 7.16536 31.6667V21.6667C7.16536 20.3406 7.69215 19.0688 8.62983 18.1311C9.56751 17.1934 10.8393 16.6667 12.1654 16.6667H28.832C30.1581 16.6667 31.4299 17.1934 32.3676 18.1311C33.3052 19.0688 33.832 20.3406 33.832 21.6667V31.6667Z" fill="currentColor"></path><path d="M20.4987 23.3333C20.0567 23.3333 19.6327 23.5089 19.3202 23.8215C19.0076 24.134 18.832 24.558 18.832 25V28.3333C18.832 28.7753 19.0076 29.1993 19.3202 29.5118C19.6327 29.8244 20.0567 30 20.4987 30C20.9407 30 21.3646 29.8244 21.6772 29.5118C21.9898 29.1993 22.1654 28.7753 22.1654 28.3333V25C22.1654 24.558 21.9898 24.134 21.6772 23.8215C21.3646 23.5089 20.9407 23.3333 20.4987 23.3333Z" fill="currentColor"></path></svg>`;

export default function Password(t) {
  return `<div class="page Password">
    <div class="utility-page-wrap password">
      <div class="password-bar">
        <a class="wordmark" href="#/" dir="ltr">NEGO WEAR</a>
        <button type="button" data-lang>${t("switch")}</button>
      </div>
      <nego-password class="utility-page-content password w-form">
        <form class="utility-page-form" method="post" aria-labelledby="gate-title" novalidate>
          <div class="password-icon-block">${lockIcon}</div>
          <h1 id="gate-title">${t("password_0")}</h1>
          <p id="gate-help">${t("this_page_is_password_protected_if_y_1")}</p>
          <div class="password-fields">
            <div class="gate-control">
              <input class="text-field-login w-input" id="pass" type="password" maxlength="256" required
                name="pass" autocomplete="current-password" placeholder="••••••••"
                aria-labelledby="gate-title" aria-describedby="gate-help gate-error">
              <button type="button" class="gate-eye" aria-controls="pass" aria-label="${t("auth_show")}"
                data-show="${t("auth_show")}" data-hide="${t("auth_hide")}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                  <path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.2"/>
                  <path class="gate-slash" d="M3 3L21 21"/>
                </svg>
              </button>
            </div>
            <div id="gate-error" class="error-message-password" role="alert" hidden>${t("auth_required")}</div>
            <button type="submit" class="button-01 password-button w-button">${t("enter_now_3")}</button>
            <div class="gate-status" role="status" hidden>${t("preview")}</div>
          </div>
        </form>
      </nego-password>
    </div>
    <slot data-part="Footer"></slot>
  </div>`;
}

class PasswordGate extends HTMLElement {
  connectedCallback() {
    this.listeners?.abort();
    this.listeners = new AbortController();
    const { signal } = this.listeners;
    const field = this.querySelector("#pass");
    const toggle = this.querySelector(".gate-eye");
    const error = this.querySelector("#gate-error");
    const status = this.querySelector(".gate-status");
    toggle.addEventListener(
      "click",
      () => {
        const reveal = field.type === "password";
        field.type = reveal ? "text" : "password";
        toggle.setAttribute(
          "aria-label",
          reveal ? toggle.dataset.hide : toggle.dataset.show,
        );
      },
      { signal },
    );
    field.addEventListener(
      "input",
      () => {
        error.hidden = status.hidden = true;
        field.removeAttribute("aria-invalid");
      },
      { signal },
    );
    // Preview only. Access must be verified by the server before serving protected content.
    this.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        event.stopPropagation();
        const missing = field.validity.valueMissing;
        error.hidden = !missing;
        status.hidden = missing;
        field.setAttribute("aria-invalid", String(missing));
        if (missing) field.focus();
      },
      { capture: true, signal },
    );
  }
  disconnectedCallback() {
    this.listeners?.abort();
  }
}
if (!customElements.get("nego-password"))
  customElements.define("nego-password", PasswordGate);
