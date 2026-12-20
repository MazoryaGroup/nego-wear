function promotion(t) {
  const message = t("20_off_on_sms_or_email_sign_up_408");
  const item = `<span class="marquee-text" dir="auto">${message}</span>`;
  const track = `<div class="marquee-wrap" aria-hidden="true">${item.repeat(8)}</div>`;
  return `<section class="marquee-section" tabindex="0" aria-label="${message}">
    <div class="marquee-main-wrap">${track.repeat(2)}</div>
  </section>`;
}

function contactInfo(t) {
  const phone = t("01_888_777_999_42");
  const email = t("support_stynra_com_413");
  const rows = [
    ["store_location_29", t("52_mercer_street_soho_ny_30")],
    ["phone_number_410", phone, "tel:" + phone.replace(/[^+0-9]/g, "")],
    ["open_hours_411", t("mon_sat_10_00_am_5_00_pm_32")],
    ["support_412", email, "mailto:" + email],
  ];
  return rows
    .map(
      ([label, value, href]) => `
    <div class="info-detail">
      <dt class="large-paragraph location-text">${t(label)}</dt>
      <dd>${
        href
          ? `<a href="${href}" class="contact-address phone" dir="ltr">${value}</a>`
          : `<span class="contact-address">${value}</span>`
      }</dd>
    </div>`,
    )
    .join("");
}

// Keep validation local. The shared interactions module handles preview submissions.
if (!customElements.get("nego-contact-form")) {
  customElements.define(
    "nego-contact-form",
    class extends HTMLElement {
      connectedCallback() {
        this.oninput = ({ target }) => {
          if (
            target.matches("textarea,input[type=text]") &&
            target.value &&
            !target.value.trim()
          ) {
            target.value = "";
          }
        };
      }
    },
  );
}

export default function ContactUs(t) {
  return `<div class="page ContactUs">
    <div class="page-wrapper">
      <div class="main-wrapper">
        <slot data-part="Header"></slot>
        <section class="contact-section" aria-labelledby="contact-title">
          <img class="contact-banner" src="/assets/6894aae3db76144b63edbeb4_Group-124.avif" alt="" fetchpriority="high">
          <div class="contact-information">
            <nego-contact-form class="form-block-login w-form">
              <h1 class="login-title" id="contact-title">${t("contact_us_401")}</h1>
              <form method="post" id="wf-form-Contact-Form" class="login-form" aria-labelledby="contact-title">
                <div class="login-block">
                  <label for="Contact-Name" class="text-small field-label-login">${t("full_name_402")}</label>
                  <input class="text-field-login w-input" maxlength="256" name="Contact-Name" placeholder="${t("your_name_403")}"
                    type="text" id="Contact-Name" autocomplete="name" required>
                </div>
                <div class="login-block">
                  <label for="Contact-Email" class="text-small field-label-login">${t("email_404")}</label>
                  <input class="text-field-login w-input" maxlength="256" name="Contact-Email" placeholder="${t("dip_stynra_com_25")}"
                    type="email" id="Contact-Email" autocomplete="email" dir="ltr" required>
                </div>
                <div class="login-block message">
                  <label for="Message" class="text-small field-label-login">${t("message_405")}</label>
                  <textarea id="Message" name="Message" maxlength="5000" placeholder="${t("write_your_message_406")}"
                    required class="text-field-login text-area w-input"></textarea>
                </div>
                <button type="submit" class="button-01 login-button w-button">${t("send_message_407")}</button>
              </form>
              <div role="status" class="success-message-login w-form-done">${t("thank_you_your_submission_has_been_r_27")}</div>
              <div role="alert" class="error-message-login w-form-fail">${t("oops_something_went_wrong_while_subm_28")}</div>
            </nego-contact-form>
          </div>
        </section>
        ${promotion(t)}
        <section class="contact-information-section" aria-labelledby="reach-title">
          <div class="contact-information-details">
            <div class="reach-detail">
              <h2 id="reach-title">${t("reach_out_us_409")}</h2>
              <dl class="contact-info-grid">${contactInfo(t)}</dl>
            </div>
          </div>
          <img class="contact-banner" src="/assets/6894c445cb85d44e9790b6ce_Group-126.avif" alt="" loading="lazy">
        </section>
        <slot data-part="Footer"></slot>
      </div>
    </div>
  </div>`;
}
