const modes = {
  "/login": ["Login", "login_482", "login_now_488"],
  "/sign-up": ["SignUp", "sign_up_51", "sign_up_51"],
  "/forgot-password": ["ForgotPassword", "forgot_password_487", "auth_send"],
};

function field(t, id, label, placeholder, type, autocomplete) {
  const secret = type === "password";
  return `<div class="login-block">
   <label for="${id}" class="text-small field-label-login">${t(label)}</label>
   <div class="auth-input">
     <input class="text-field-login w-input" maxlength="256" id="${id}" name="${id}"
       type="${type}" autocomplete="${autocomplete}" placeholder="${secret ? "••••••••" : t(placeholder)}"
       ${type === "email" ? 'dir="ltr" spellcheck="false" autocapitalize="none"' : ""}
       aria-describedby="${id}-error" required>
     ${
       secret
         ? `<button type="button" class="auth-eye" aria-controls="${id}" aria-label="${t("auth_show")}" aria-pressed="false">
       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.2"/><path class="slash" d="M3 3L21 21"/>
       </svg>
     </button>`
         : ""
     }
   </div>
   <span id="${id}-error" class="auth-error"></span>
 </div>`;
}

function checks(t, register) {
  return `<div class="login-check-field">
   <label class="checkbox-field">
    <input type="checkbox" id="checkbox" name="${register ? "privacy" : "remember"}" ${register ? 'required aria-describedby="checkbox-error"' : ""}>
    <span>${t(register ? "agree_with_our_privacy_policy_581" : "remember_me_486")}</span>
   </label>
   ${register ? "" : '<a class="forget-password-text" href="#/forgot-password">' + t("forgot_password_487") + "</a>"}
 </div><span class="auth-error" id="checkbox-error"></span>`;
}

export default function Auth(t) {
  const [mode, title, submit] =
    modes[location.hash.slice(1).split("?")[0]] || modes["/login"];
  const register = mode === "SignUp",
    forgot = mode === "ForgotPassword";
  const messages = [
    "auth_required",
    "auth_consent",
    "auth_email",
    "auth_mismatch",
    "auth_show",
    "auth_hide",
  ];
  return `<div class="page Auth ${mode}">
  <div class="page-wrapper">
   <div class="main-wrapper">
    <section class="login-section ${register ? "sign-up" : ""}" aria-labelledby="auth-heading">
     <img src="/assets/6894976d2dc3bfec07bf3d1d_Group-123-1-.avif" alt="" class="login-banner" fetchpriority="high">
     <div class="login-information">
      <div class="auth-head">
       <a href="#/" class="wordmark" dir="ltr">NEGO WEAR</a>
       <button type="button" data-lang>${t("switch")}</button>
      </div>
      <nego-auth class="form-block-login w-form" ${messages.map((key) => `data-${key.slice(5)}="${t(key)}"`).join(" ")}>
       <h1 class="login-title" id="auth-heading">${t(title)}</h1>
       ${forgot ? `<p class="auth-help">${t("auth_forgot_help")}</p>` : ""}
       <form method="post" class="login-form" aria-labelledby="auth-heading" novalidate>
        ${forgot ? "" : field(t, "Username", register ? "username_579" : "username_or_email_483", "username_484", "text", "username")}
        ${register || forgot ? field(t, "Email", "email_404", "email_130", "email", "email") : ""}
        ${forgot ? "" : field(t, "Password", "password_485", null, "password", register ? "new-password" : "current-password")}
        ${register ? field(t, "Repeat-Password", "repeat_password_580", null, "password", "new-password") : ""}
        ${forgot ? "" : checks(t, register)}
        <button type="submit" class="button-01 login-button w-button">${t(submit)}</button>
        <p role="status" class="auth-status" hidden>${t(forgot ? "auth_forgot_preview" : "preview")}</p>
       </form>
       <div class="account">
        ${forgot ? "" : t(register ? "already_have_an_account_582" : "don_t_have_an_account_have_yet_489")}
        <a class="account-link" href="${forgot || register ? "#/login" : "#/sign-up"}">${t(forgot ? "auth_back" : register ? "log_in_583" : "sign_up_490")}</a>
       </div>
      </nego-auth>
     </div>
    </section>
   </div>
  </div>
 </div>`;
}

class AuthForm extends HTMLElement {
  connectedCallback() {
    this.controller?.abort();
    this.controller = new AbortController();
    const { signal } = this.controller;
    const form = this.querySelector("form");
    const status = this.querySelector(".auth-status");
    const validate = (input) => {
      const error = this.querySelector("#" + input.id + "-error");
      let message = "";
      if (input.validity.valueMissing)
        message =
          input.type === "checkbox"
            ? this.dataset.consent
            : this.dataset.required;
      else if (input.id === "Username" && !input.value.trim())
        message = this.dataset.required;
      else if (input.validity.typeMismatch) message = this.dataset.email;
      else if (
        input.id === "Repeat-Password" &&
        input.value !== form.elements.Password.value
      )
        message = this.dataset.mismatch;
      error.textContent = message;
      input.setAttribute("aria-invalid", String(!!message));
      return !message;
    };
    form.addEventListener(
      "input",
      ({ target }) => {
        status.hidden = true;
        if (target.matches("[aria-invalid=true]")) validate(target);
        const repeat = form.elements.namedItem("Repeat-Password");
        if (target.id === "Password" && repeat?.value) validate(repeat);
      },
      { signal },
    );
    form.querySelectorAll(".auth-eye").forEach((button) =>
      button.addEventListener(
        "click",
        () => {
          const input = form.elements.namedItem(
            button.getAttribute("aria-controls"),
          );
          const reveal = input.type === "password";
          input.type = reveal ? "text" : "password";
          button.setAttribute("aria-pressed", String(reveal));
          button.setAttribute(
            "aria-label",
            reveal ? this.dataset.hide : this.dataset.show,
          );
        },
        { signal },
      ),
    );
    // Keep credentials inside the form until the authentication API is configured.
    this.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        event.stopPropagation();
        const invalid = Array.from(
          form.querySelectorAll("input[required]"),
        ).filter((input) => !validate(input));
        status.hidden = invalid.length > 0;
        if (invalid.length) invalid[0].focus();
      },
      { capture: true, signal },
    );
  }
  disconnectedCallback() {
    this.controller?.abort();
  }
}
if (!customElements.get("nego-auth"))
  customElements.define("nego-auth", AuthForm);
