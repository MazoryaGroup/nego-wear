import{w as S,x as O,e as c,d as x,p as A}from"./index-CYtps31R.js";/* empty css                          */function _(e,r){const d=new Intl.DisplayNames(r,{type:"region"});return e.map((o,a)=>`<bdi>${c(a===e.length-1&&/^[A-Z]{2}$/.test(o)?d.of(o):o)}</bdi>`).join(" · ")}customElements.get("nego-receipt")||customElements.define("nego-receipt",class extends HTMLElement{connectedCallback(){this.onclick=e=>{e.target.closest("[data-print-receipt]")&&window.print()}}});function M(e){const r=document.documentElement.lang,d=r==="fa",o=(t,n)=>d?t:n,a=location.hash.split("?")[0]==="#/dashboard/receipt",i=a?S:O,$=`<a class="oc-action" href="#/shop">${o("ادامهٔ خرید","Continue shopping")} <span aria-hidden="true">${d?"↖":"↗"}</span></a>`,u=`<a href="#/dashboard/cart">${o("بازگشت به سبد","Back to bag")}</a>`;if(!i)return`<main class="OrderConfirmation oc-blank"><h1>${o("رسیدی برای نمایش نیست","No receipt to display")}</h1>
 <p>${o("برای دیدن رسید آزمایشی، از سبد خرید به تسویه‌حساب برو.","Go to checkout from your bag to preview an order.")}</p>${u}${$}</main>`;const l=a?i.items:[i.item],g=l.reduce((t,n)=>t+n.total,0),f=new Intl.NumberFormat(r,{style:"currency",currency:"USD"}),m=t=>t.toLocaleString(r),p=t=>`<bdi>${a?m(t)+" "+e("nw_toman"):f.format(t/100)}</bdi>`,v=new Intl.DateTimeFormat(d?"fa-IR":"en-GB",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Tehran"}).format(i.createdAt),s=(t,n)=>`<div class="oc-line"><dt>${t}</dt><dd>${n}</dd></div>`;function w(t){const n=t.stock,y=a?n?c(n[r]):e("nw_model"+t.model):e(t.product.name),b=a?n==null?void 0:n.image:t.product.image,h=a?[n?c(d?n.color:n.shade):e("nw_shade"+t.color),`<bdi>${c(t.sizeLabel)}</bdi>`]:t.options.map(([k,C])=>e(k)+" "+e(C));return a&&!n&&h.push(x(t,e)),h.push(e("quantity_442")+" "+m(t.qty)),`<article class="oc-item">
  ${b?`<img alt="" src="${c(b)}">`:A(t)}
  <div><h3>${y}${t.expiresAt?' <span dir="ltr">DROP</span>':""}</h3>
  <p>${h.join(" · ")}</p></div>${p(t.total)}</article>`}return`<nego-receipt class="OrderConfirmation">
 <header><div><h1>${o("پیش‌نمایش سفارش","Order preview")}</h1>
 <time datetime="${new Date(i.createdAt).toISOString()}">${v} · ${o("به وقت تهران","Tehran time")}</time></div>
 <button type="button" data-print-receipt><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 13h12v8H6zM17 11h2"/></svg>${o("چاپ رسید","Print receipt")}</button></header>
 <p class="oc-note">${e("checkout_preview")}</p>
 <div class="oc-grid"><div>
 <section><h2>${e("items_in_order_394")} <small>${m(l.reduce((t,n)=>t+n.qty,0))} ${o("عدد","pcs")}</small></h2>
 ${l.map(w).join("")}</section>
 <section><h2>${e("customer_information_491")}</h2><dl class="oc-contact">
 ${i.phone?s(e("phone_number_410"),`<bdi dir="ltr">${c(i.phone)}</bdi>`):""}
 ${s(e("email_130"),`<bdi dir="ltr">${c(i.email)}</bdi>`)}
 ${s(e("shipping_address_132"),_(i.shipping,r))}
 ${s(e("billing_address_393"),!i.billing||i.billing===i.shipping?o("همان نشانی ارسال","Same as shipping"):_(i.billing,r))}
 </dl></section></div>
 <aside><h2>${e("order_summary_397")}</h2>
 <dl>${s(e("shipping_method_386"),e("checkout_standard"))}
 ${s(e("payment_info_388"),o("پرداختی انجام نشده","No payment made"))}
 ${s(e("subtotal_66"),p(g))}
 ${s(e("checkout_shipping"),i.shippingCost?p(i.shippingCost):o("رایگان","Free"))}
 ${s(e("total_398"),p(g+i.shippingCost))}</dl>
 <nav>${$}${u}</nav></aside></div>
 </nego-receipt>`}export{M as default};
