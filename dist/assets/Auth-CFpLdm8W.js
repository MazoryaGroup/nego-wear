const u={"/login":["Login","login_482","login_now_488"],"/sign-up":["SignUp","sign_up_51","sign_up_51"],"/forgot-password":["ForgotPassword","forgot_password_487","auth_send"]};function c(t,a,l,n,s,o){const e=s==="password";return`<div class="login-block">
   <label for="${a}" class="text-small field-label-login">${t(l)}</label>
   <div class="auth-input">
     <input class="text-field-login w-input" maxlength="256" id="${a}" name="${a}"
       type="${s}" autocorrect="off" autocomplete="${o}" placeholder="${e?"••••••••":s==="email"?"name@example.com":t(n)}"
       ${s==="email"?'dir="ltr" spellcheck="false" autocapitalize="none"':""}
       aria-describedby="${a}-error" required>
     ${e?`<button type="button" class="auth-eye" aria-controls="${a}" aria-label="${t("auth_show")}" aria-pressed="false">
       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.2"/><path class="slash" d="M3 3L21 21"/>
       </svg>
     </button>`:""}
   </div>
   <span id="${a}-error" class="auth-error" aria-live="polite"></span>
 </div>`}function h(t,a){return`<div class="login-check-field">
   <label class="checkbox-field">
    <input type="checkbox" id="checkbox" name="${a?"privacy":"remember"}" ${a?'required aria-describedby="checkbox-error"':""}>
    <span>${t(a?"agree_with_our_privacy_policy_581":"remember_me_486")}</span>
   </label>
   ${a?"":'<a class="forget-password-text" href="#/forgot-password">'+t("forgot_password_487")+"</a>"}
 </div><span class="auth-error" aria-live="polite" id="checkbox-error"></span>`}function m(t){const[a,l,n]=u[location.hash.slice(1).split("?")[0]]||u["/login"],s=a==="SignUp",o=a==="ForgotPassword",e=document.documentElement.lang==="fa",r=o?t("auth_forgot_help"):s?e?"برای ذخیرهٔ طرح‌ها و پیگیری سفارش‌ها حساب بساز.":"Create an account to save designs and track orders.":e?"برای دیدن طرح‌ها و سفارش‌هات وارد شو.":"Sign in to see your designs and orders.",i=["auth_required","auth_consent","auth_email","auth_mismatch","auth_show","auth_hide"];return`<div class="page Auth ${a}">
  <div class="page-wrapper">
   <div class="main-wrapper">
    <section class="login-section ${s?"sign-up":""}" aria-labelledby="auth-heading">
     <img src="/assets/nego/category-${s?0:o?2:1}.webp" alt="" class="login-banner" fetchpriority="high">
     <div class="login-information">
      <div class="auth-head">
       <a href="#/" class="wordmark" dir="ltr">NEGO WEAR</a>
       <button type="button" data-lang>${t("switch")}</button>
      </div>
      <nego-auth class="form-block-login w-form" ${i.map(d=>`data-${d.slice(5)}="${t(d)}"`).join(" ")}>
       <h1 class="login-title" id="auth-heading">${t(l)}</h1>
       <p class="auth-help">${r}</p>
       <form method="post" class="login-form" aria-labelledby="auth-heading" novalidate>
        ${o?"":c(t,"Username",s?"username_579":"username_or_email_483","username_484","text","username")}
        ${s||o?c(t,"Email","email_404","email_130","email","email"):""}
        ${o?"":c(t,"Password","password_485",null,"password",s?"new-password":"current-password")}
        ${s?c(t,"Repeat-Password","repeat_password_580",null,"password","new-password"):""}
        ${o?"":h(t,s)}
        <button type="submit" class="button-01 login-button w-button">${t(n)}</button>
        <p role="status" class="auth-status" hidden>${t(o?"auth_forgot_preview":"preview")}</p>
       </form>
       <div class="account">
        ${o?"":t(s?"already_have_an_account_582":"don_t_have_an_account_have_yet_489")}
        <a class="account-link" href="${o||s?"#/login":"#/sign-up"}">${t(o?"auth_back":s?"log_in_583":"sign_up_490")}</a>
       </div>
      
      </nego-auth>
     </div>
    </section>
   </div>
  </div>
 </div>`}class p extends HTMLElement{connectedCallback(){var o;(o=this.controller)==null||o.abort(),this.controller=new AbortController;const{signal:a}=this.controller,l=this.querySelector("form"),n=this.querySelector(".auth-status"),s=e=>{const r=this.querySelector("#"+e.id+"-error");let i="";return e.validity.valueMissing?i=e.type==="checkbox"?this.dataset.consent:this.dataset.required:e.type!=="checkbox"&&!e.value.trim()?i=this.dataset.required:e.validity.typeMismatch?i=this.dataset.email:e.id==="Repeat-Password"&&e.value!==l.elements.Password.value&&(i=this.dataset.mismatch),r.textContent=i,e.setAttribute("aria-invalid",String(!!i)),!i};l.addEventListener("input",({target:e})=>{n.hidden=!0,e.matches("[aria-invalid=true]")&&s(e);const r=l.elements.namedItem("Repeat-Password");e.id==="Password"&&(r!=null&&r.value)&&s(r)},{signal:a}),l.querySelectorAll(".auth-eye").forEach(e=>e.addEventListener("click",()=>{const r=l.elements.namedItem(e.getAttribute("aria-controls")),i=r.type==="password";r.type=i?"text":"password",e.setAttribute("aria-pressed",String(i)),e.setAttribute("aria-label",i?this.dataset.hide:this.dataset.show)},{signal:a})),this.addEventListener("submit",e=>{e.preventDefault(),e.stopPropagation();const r=Array.from(l.querySelectorAll("input[required]")).filter(i=>!s(i));if(n.hidden=r.length>0,r.length)return r[0].focus()},{capture:!0,signal:a})}disconnectedCallback(){var a;(a=this.controller)==null||a.abort()}}customElements.get("nego-auth")||customElements.define("nego-auth",p);export{m as default};
