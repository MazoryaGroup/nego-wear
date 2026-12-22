import { escape } from "../studio/state.js";

// Preview content. Replace with localized contact settings from the API.
const sample = {
  phone: "+98 21 0000 0000",
  email: "hello@negowear.example",
  image: "/assets/nego/contact.webp",
  workshop: "/assets/nego/print.webp",
  fa: {
    heading: "تماس با ما",
    intro: "برای انتخاب سایز، چاپ طرح یا پیگیری سفارش، اینجا برامون بنویس.",
    topic: "موضوع پیام",
    topics: ["چاپ اختصاصی", "انتخاب سایز", "پیگیری سفارش", "همکاری", "سایر"],
    choose: "انتخاب موضوع",
    info: "راه‌های ارتباطی",
    location: "تهران، خیابان نمونه، پلاک ۱۰",
    hours: "شنبه تا پنجشنبه، ۱۰ تا ۱۸",
    faq: "سؤالات متداول",
    strip: ["چاپ اختصاصی", "گالری طرح‌ها", "پیگیری سفارش"],
    required: "این قسمت رو تکمیل کن.",
    emailError: "آدرس ایمیل رو کامل وارد کن.",
    preview: "فرم تکمیل شد. در نسخهٔ نمایشی پیامی ارسال نمی‌شه.",
    pause: "توقف نوار",
    play: "پخش نوار",
  },
  en: {
    heading: "Contact us",
    intro: "Ask us about sizing, custom prints or an order you’ve placed.",
    topic: "Subject",
    topics: [
      "Custom printing",
      "Sizing",
      "Order tracking",
      "Partnerships",
      "Other",
    ],
    choose: "Choose a subject",
    info: "Get in touch",
    location: "10 Sample Street, Tehran",
    hours: "Sat–Thu, 10 am–6 pm",
    faq: "Frequently asked questions",
    strip: ["Custom printing", "Artwork gallery", "Track your order"],
    required: "Please complete this field.",
    emailError: "Enter a complete email address.",
    preview: "Form complete. No message was sent in this preview.",
    pause: "Pause banner",
    play: "Play banner",
  },
};
function contactInfo(t, data, c) {
  const rows = [
    ["store_location_29", c.location],
    [
      "phone_number_410",
      data.phone,
      "tel:" + data.phone.replace(/[^+0-9]/g, ""),
    ],
    ["open_hours_411", c.hours],
    ["support_412", data.email, "mailto:" + data.email],
  ];
  return rows
    .map(
      ([key, value, link]) =>
        `<div><dt>${t(key).replace(/:$/, "")}</dt><dd>${link ? `<a dir="ltr" href="${escape(link)}">${escape(value)}</a>` : escape(value)}</dd></div>`,
    )
    .join("");
}
function promotion(c) {
  const line = c.strip
    .map((s) => `<span dir="auto">${escape(s)}</span>`)
    .join("");
  return `<div class="ct-ribbon"><div class="ct-track">${[0, 1, 2, 3].map((i) => `<div aria-hidden="${i > 0}">${line}</div>`).join("")}</div><button type="button" aria-label="${escape(c.pause)}" data-pause="${escape(c.pause)}" data-play="${escape(c.play)}">Ⅱ</button></div>`;
}
class ContactForm extends HTMLElement {
  connectedCallback() {
    this.events?.abort();
    this.events = new AbortController();
    const { signal } = this.events;
    const form = this.querySelector("form"),
      status = this.querySelector('[role="status"]');
    const fields = [...form.querySelectorAll("[required]")];
    const showError = (field) => {
      const message = !field.value.trim()
        ? form.dataset.required
        : field.validity.typeMismatch
          ? form.dataset.email
          : "";
      this.querySelector("#" + field.id + "-error").textContent = message;
      field.setAttribute("aria-invalid", String(!!message));
      return !!message;
    };
    form.addEventListener(
      "input",
      (e) => {
        status.textContent = "";
        if (e.target.getAttribute("aria-invalid") === "true")
          showError(e.target);
      },
      { signal },
    );
    // Intercept before the template's generic preview alert.
    this.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        event.stopPropagation();
        const invalid = fields.filter(showError);
        if (invalid.length) {
          invalid[0].focus();
          return;
        }
        status.textContent = form.dataset.preview;
      },
      { capture: true, signal },
    );
    const toggle = this.querySelector(".ct-ribbon button");
    toggle.onclick = () => {
      const paused =
        this.querySelector(".ct-track").classList.toggle("ct-paused");
      toggle.textContent = paused ? "▷" : "Ⅱ";
      toggle.setAttribute(
        "aria-label",
        paused ? toggle.dataset.play : toggle.dataset.pause,
      );
    };
  }
  disconnectedCallback() {
    this.events?.abort();
  }
}
if (!customElements.get("nego-contact-form"))
  customElements.define("nego-contact-form", ContactForm);

export default function ContactUs(t, data = sample) {
  const c = data[document.documentElement.lang === "fa" ? "fa" : "en"];
  const field = (id, label, html) =>
    `<div class="ct-field"><label for="${id}">${label.replace(/\s*\*$/, "")} <span aria-hidden="true">*</span></label>${html.replace("FIELD", `id="${id}" name="${id}" required aria-describedby="${id}-error"`)}<small id="${id}-error"></small></div>`;
  return `<div class="page ContactUs"><div class="page-wrapper"><div class="main-wrapper">
 <slot data-part="Header"></slot>
 <nego-contact-form class="ct">
 <section class="ct-pair" aria-labelledby="ct-title">
 <img src="${escape(data.image)}" alt="" fetchpriority="high">
 <div class="ct-pane"><div>
 <h1 id="ct-title">${escape(c.heading)}</h1><p>${escape(c.intro)}</p>
 <form method="post" aria-labelledby="ct-title" novalidate data-required="${escape(c.required)}" data-email="${escape(c.emailError)}" data-preview="${escape(c.preview)}">
 ${field("Contact-Name", t("full_name_402"), `<input FIELD type="text" autocomplete="name" maxlength="256" placeholder="${t("your_name_403")}">`)}
 ${field("Contact-Email", t("email_404"), '<input FIELD type="email" autocomplete="email" dir="ltr" maxlength="256" placeholder="name@example.com">')}
 ${field("Subject", escape(c.topic), `<select FIELD><option value="" disabled selected>${escape(c.choose)}</option>${c.topics.map((v, i) => `<option value="${["print", "size", "order", "partner", "other"][i]}">${escape(v)}</option>`).join("")}</select>`)}
 ${field("Message", t("message_405"), `<textarea FIELD rows="3" maxlength="5000" placeholder="${t("write_your_message_406")}"></textarea>`)}
 <button type="submit">${t("send_message_407")}<span aria-hidden="true">↗</span></button>
 <p role="status"></p></form></div></div></section>
 ${promotion(c)}
 <section class="ct-pair ct-info" aria-labelledby="ct-reach">
 <div class="ct-pane"><div><h2 id="ct-reach">${escape(c.info)}</h2>
 <dl>${contactInfo(t, data, c)}</dl><a class="ct-faq" href="#/faq">${escape(c.faq)} <span aria-hidden="true">↗</span></a>
 </div></div><img src="${escape(data.workshop)}" alt="" loading="lazy"></section>
 </nego-contact-form>
 <slot data-part="Footer"></slot></div></div></div>`;
}
