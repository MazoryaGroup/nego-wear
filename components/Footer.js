import "../css/footer.css";

const groups = [
  {
    title: "main_pages_5",
    links: [
      ["#/", "homepage_6"],
      ["#/categories", "categories_7"],
      ["#/shop", "shop_page_8"],
      ["#/our-story", "our_story_9"],
      ["#/faq", "faq_page_10"],
      ["#/blog", "blogs_11"],
      ["#/contact-us", "contact_12"],
    ],
  },
  {
    title: "inner_pages_13",
    links: [
      ["#/product/leather-oxford-jacket", "product_details_14"],
      ["#/sign-up", "sign_up_page_15"],
      ["#/login", "sign_in_page_16"],
      [
        "#/blog-posts/top-5-wardrobe-essentials-for-every-season",
        "blog_details_17",
      ],
      ["#/utility-pages/refund-policy", "policy_page_18"],
      ["#/404", "404_page_19"],
    ],
  },
  {
    title: "utility_pages_20",
    links: [
      ["#/utility-pages/license", "license_page_21"],
      ["#/utility-pages/style-guide", "style_guide_22"],
      ["#/utility-pages/changelog", "changelog_23"],
    ],
  },
];
const details = [
  ["store_location_29", "52_mercer_street_soho_ny_30"],
  ["open_hours_31", "mon_sat_10_00_am_5_00_pm_32"],
];
const socials = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/pixoora",
    paths: [
      "M16 8.54883C16 12.5415 13.0707 15.8515 9.24667 16.4522V10.8768H11.106L11.46 8.57016H9.24667V7.07349C9.24667 6.44216 9.556 5.8275 10.5467 5.8275H11.5527V3.86349C11.5527 3.86349 10.6393 3.70749 9.76667 3.70749C7.944 3.70749 6.75333 4.81216 6.75333 6.81149V8.5695H4.72733V10.8762H6.75333V16.4515C2.93 15.8502 0 12.5408 0 8.54883C0 4.13083 3.582 0.548828 8 0.548828C12.418 0.548828 16 4.13016 16 8.54883Z",
    ],
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/company/pixoora",
    paths: [
      "M13.6305 14.1316H11.2601V10.4195C11.2601 9.5342 11.2443 8.39511 10.0272 8.39511C8.79268 8.39511 8.60349 9.3592 8.60349 10.3556V14.1316H6.23387V6.49767H8.50968V7.54059H8.54122C9.00552 6.74756 9.86792 6.2738 10.7863 6.30769C13.189 6.30769 13.6313 7.88823 13.6313 9.94333L13.6305 14.1316ZM3.55917 5.45397C2.79925 5.45397 2.18359 4.8383 2.18359 4.07838C2.18359 3.31846 2.79925 2.7028 3.55917 2.7028C4.31909 2.7028 4.93475 3.31846 4.93475 4.07838C4.93475 4.8383 4.31909 5.45397 3.55917 5.45397ZM4.74398 14.1316H2.3712V6.49767H4.74398V14.1316ZM14.8121 0.501873H1.18008C0.536043 0.494778 0.00788299 1.01111 0 1.65515V15.3432C0.00788299 15.988 0.536043 16.5043 1.18008 16.4972H14.8121C15.4578 16.5051 15.9883 15.9888 15.9969 15.3432V1.65437C15.9875 1.00875 15.457 0.492413 14.8121 0.501084",
    ],
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/pixoora_agency",
    paths: [
      "M8 1.94133C10.136 1.94133 10.3893 1.94933 11.2327 1.988C12.1047 2.028 13.0027 2.22667 13.638 2.862C14.2793 3.50333 14.472 4.39267 14.512 5.26733C14.5507 6.11067 14.5587 6.364 14.5587 8.5C14.5587 10.636 14.5507 10.8893 14.512 11.7327C14.4727 12.6 14.2693 13.5067 13.638 14.138C12.9967 14.7793 12.108 14.972 11.2327 15.012C10.3893 15.0507 10.136 15.0587 8 15.0587C5.864 15.0587 5.61067 15.0507 4.76733 15.012C3.90667 14.9727 2.988 14.7647 2.362 14.138C1.724 13.5 1.528 12.602 1.488 11.7327C1.44933 10.8893 1.44133 10.636 1.44133 8.5C1.44133 6.364 1.44933 6.11067 1.488 5.26733C1.52733 4.40333 1.73267 3.49133 2.362 2.862C3.002 2.222 3.89467 2.028 4.76733 1.988C5.61067 1.94933 5.864 1.94133 8 1.94133ZM8 0.5C5.82733 0.5 5.55467 0.509333 4.70133 0.548C3.46467 0.604667 2.23667 0.948667 1.34267 1.84267C0.445333 2.74 0.104667 3.96533 0.048 5.20133C0.00933333 6.05467 0 6.32733 0 8.5C0 10.6727 0.00933333 10.9453 0.048 11.7987C0.104667 13.034 0.45 14.2653 1.34267 15.1573C2.23933 16.054 3.46667 16.3953 4.70133 16.452C5.55467 16.4907 5.82733 16.5 8 16.5C10.1727 16.5 10.4453 16.4907 11.2987 16.452C12.5347 16.3953 13.764 16.0507 14.6573 15.1573C15.5553 14.2593 15.8953 13.0347 15.952 11.7987C15.9907 10.9453 16 10.6727 16 8.5C16 6.32733 15.9907 6.05467 15.952 5.20133C15.8953 3.96467 15.5507 2.736 14.6573 1.84267C13.762 0.947333 12.5313 0.604 11.2987 0.548C10.4453 0.509333 10.1727 0.5 8 0.5Z",
      "M7.9996 4.3916C5.73094 4.3916 3.8916 6.23094 3.8916 8.4996C3.8916 10.7683 5.73094 12.6076 7.9996 12.6076C10.2683 12.6076 12.1076 10.7683 12.1076 8.4996C12.1076 6.23094 10.2683 4.3916 7.9996 4.3916ZM7.9996 11.1663C6.52694 11.1663 5.33294 9.97227 5.33294 8.4996C5.33294 7.02694 6.52694 5.83294 7.9996 5.83294C9.47227 5.83294 10.6663 7.02694 10.6663 8.4996C10.6663 9.97227 9.47227 11.1663 7.9996 11.1663Z",
      "M12.2705 5.18953C12.8007 5.18953 13.2305 4.75972 13.2305 4.22953C13.2305 3.69934 12.8007 3.26953 12.2705 3.26953C11.7404 3.26953 11.3105 3.69934 11.3105 4.22953C11.3105 4.75972 11.7404 5.18953 12.2705 5.18953Z",
    ],
  },
];
function socialIcon({ name, url, paths }) {
  return `<a href="${url}" class="social-link w-inline-block" target="_blank" rel="noopener noreferrer" aria-label="${name}">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 17" fill="currentColor" aria-hidden="true" class="social-svg">
    ${paths.map((d) => `<path d="${d}"/>`).join("")}
  </svg>
 </a>`;
}
function linkGroup({ title, links }, t) {
  return `<nav class="footer-pages-links" aria-labelledby="footer-${title}">
  <div class="pages-title" id="footer-${title}">${t(title)}</div>
  <div class="pages-link-flex">
   ${links.map(([href, key]) => `<a class="page-link" href="${href}">${t(key)}</a>`).join("")}
  </div>
 </nav>`;
}
export default function Footer(t) {
  return `<footer class="footer nego-footer">
  <div class="container">
   <div class="wrapper footer-wrapper">
    <div class="footer-top">
     <div class="footer-left">${groups.map((group) => linkGroup(group, t)).join("")}</div>
     <div class="footer-right">
          <div class="subscribe-text" id="footer-newsletter-title">${t("subscribe_our_newsletter_24")}</div>
          <div class="form-block-subscribe w-form">
            <form id="wf-form-Subcribe-Form" name="wf-form-Subcribe-Form" data-name="Subcribe Form" method="post" class="form-subscribe">
              <input class="text-field-subscribe w-input" maxlength="256" name="Subscribe-Email" data-name="Subscribe Email" placeholder="${t("dip_stynra_com_25")}" type="email" id="Subscribe-Email" required="" dir="ltr" autocomplete="email" aria-labelledby="footer-newsletter-title">
              <input type="submit" class="subscribe-button w-button" value="${t("subscribe_26")}">
            </form>
            <div class="success-message-subscribe w-form-done" role="status">
              <div>${t("thank_you_your_submission_has_been_r_27")}</div>
            </div>
            <div class="error-message-subscribe w-form-fail" role="alert">
              <div>${t("oops_something_went_wrong_while_subm_28")}</div>
            </div>
          </div>
          <div class="footer-informations">${details.map(([title, text]) => `<div class="footer-info-flex"><div class="pages-title">${t(title)}</div><div class="address">${t(text)}</div></div>`).join("")}</div>
        </div>
    </div>
    <div class="footer-bottom">
     <div class="footer-copyright-contents">
          <div class="left-footer">
            <div class="social-block">${socials.map(socialIcon).join("")}</div>
            <div class="copyright-flex">
              <div class="copyright-text">
                ${t("all_rights_reserved_by_stynra_powere_33")}
              </div>
              <a href="https://webflow.com" target="_blank" class="outside-link w-inline-block" rel="noopener noreferrer">
                <div>${t("webflow_34")}</div>
                <div class="outside-line"></div></a>
            </div>
          </div>
          <div class="right-footer">
            <div class="copyright-flex">
              <div class="copyright-text-dark">${t("design_developed_by_35")}</div>
              <a href="https://www.pixoora.com/" target="_blank" class="outside-link w-inline-block" rel="noopener noreferrer">
                <div>${t("pixoora_36")}</div>
                <div class="outside-line"></div></a>
            </div>
          </div>
        </div>
    </div>
   </div>
  </div>
 </footer>`;
}
