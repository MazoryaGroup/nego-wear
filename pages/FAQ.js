// Translation keys are shared with the existing Persian and English dictionaries.
const questions = [
  [
    "what_is_your_return_policy_415",
    "we_accept_returns_within_30_days_of__416",
  ],
  [
    "do_you_offer_international_shipping_417",
    "yes_we_ship_worldwide_shipping_rates_418",
  ],
  [
    "how_long_will_my_order_take_to_arriv_419",
    "orders_are_processed_within_1_2_busi_420",
  ],
  ["what_materials_do_you_use_421", "we_use_premium_ethically_sourced_mat_422"],
  ["how_can_i_track_my_order_423", "once_your_order_ships_you_ll_receive_424"],
];

function renderQuestion([question, answer], t) {
  // Native disclosure controls avoid double toggles from the legacy FAQ handler.
  return `<details class="faq-entry">
    <summary class="faq-question">
      <span class="large-paragraph faq-header-title">${t(question)}</span>
      <span class="faq-symbol" aria-hidden="true"></span>
    </summary>
    <div class="faq-answer-wrap">
      <p class="faq-ans-para">${t(answer)}</p>
    </div>
  </details>`;
}

export default function FAQ(t) {
  return `<div class="page FAQ">
    <div class="page-wrapper">
      <div class="main-wrapper">
        <slot data-part="Header"></slot>
        <section class="faq-section" aria-labelledby="faq-title">
          <div class="container">
            <div class="wrapper faq-wrapper">
              <div class="faq-block">
                <h1 class="faq-title" id="faq-title">${t("faq_414")}</h1>
                <div class="faq-list">
                  ${questions.map((pair) => renderQuestion(pair, t)).join("")}
                </div>
              </div>
            </div>
          </div>
        </section>
        <slot data-part="Footer"></slot>
      </div>
    </div>
  </div>`;
}
