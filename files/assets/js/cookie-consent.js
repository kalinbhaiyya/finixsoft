// Lightweight, dependency-free cookie consent banner.
// Stores the visitor's choice in localStorage so the banner only shows once.
(function () {
  var STORAGE_KEY = "finixsoft-cookie-consent";
  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  if (saved) return;

  function inject() {
    var style = document.createElement("style");
    style.textContent =
      ".cookie-consent{position:fixed;left:20px;bottom:20px;z-index:1000;max-width:360px;background:var(--notech-card-bg,#fff);border:1px solid var(--notech-bdr-color,#e3e1dc);border-radius:16px;padding:22px;box-shadow:0 20px 50px rgba(16,24,40,.25);font-family:var(--notech-font,'Kumbh Sans',sans-serif);transform:translateY(140%);opacity:0;transition:transform .5s ease,opacity .5s ease;}" +
      ".cookie-consent.is-visible{transform:translateY(0);opacity:1;}" +
      ".cookie-consent__icon{width:38px;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(232,163,61,.15);color:var(--notech-primary,#e8a33d);margin-bottom:12px;font-size:16px;}" +
      ".cookie-consent__text{font-size:13.5px;line-height:21px;margin:0 0 16px;color:var(--notech-gray,#5b6472);}" +
      ".cookie-consent__text a{color:var(--notech-base,#1d3a70);font-weight:600;text-decoration:underline;}" +
      ".cookie-consent__actions{display:flex;gap:10px;flex-wrap:wrap;}" +
      ".cookie-consent__btn{flex:1 1 auto;border:none;cursor:pointer;padding:10px 16px;border-radius:8px;font-size:13px;font-weight:700;font-family:inherit;transition:opacity .2s ease;}" +
      ".cookie-consent__btn:hover{opacity:.85;}" +
      ".cookie-consent__btn--accept{background:var(--notech-base,#1d3a70);color:#fff;}" +
      ".cookie-consent__btn--reject{background:transparent;color:var(--notech-gray,#5b6472);border:1px solid var(--notech-bdr-color,#e3e1dc);}" +
      "[data-theme=\"dark\"] .cookie-consent__text{color:var(--notech-gray,#a6adbb);}" +
      "@media (max-width:575px){.cookie-consent{left:16px;right:16px;bottom:16px;max-width:none;}}";
    document.head.appendChild(style);

    var el = document.createElement("div");
    el.className = "cookie-consent";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "Cookie consent");
    el.innerHTML =
      '<div class="cookie-consent__icon"><i class="fas fa-cookie-bite" aria-hidden="true"></i></div>' +
      '<p class="cookie-consent__text">We use cookies for essential site functionality and, with your consent, to understand how visitors use our site. See our <a href="cookie-policy.html">Cookie Policy</a> for details.</p>' +
      '<div class="cookie-consent__actions">' +
        '<button type="button" class="cookie-consent__btn cookie-consent__btn--reject" data-choice="rejected">Reject non-essential</button>' +
        '<button type="button" class="cookie-consent__btn cookie-consent__btn--accept" data-choice="accepted">Accept all</button>' +
      "</div>";
    document.body.appendChild(el);

    setTimeout(function () { el.classList.add("is-visible"); }, 700);

    var buttons = el.querySelectorAll("[data-choice]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (evt) {
        try { localStorage.setItem(STORAGE_KEY, evt.currentTarget.getAttribute("data-choice")); } catch (e) {}
        el.classList.remove("is-visible");
        setTimeout(function () { el.remove(); }, 400);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inject);
  } else {
    inject();
  }
})();
