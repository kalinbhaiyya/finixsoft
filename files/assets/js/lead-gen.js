(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var banner = document.getElementById("consultBanner");
    if (!banner) return;

    var closeBtn = banner.querySelector(".consult-banner__close");
    var dismissKey = "finixsoft-consult-banner-dismissed";
    var shown = false;

    function alreadyDismissed() {
      try {
        return sessionStorage.getItem(dismissKey) === "1";
      } catch (e) {
        return false;
      }
    }

    function dismiss() {
      banner.classList.remove("is-visible");
      try {
        sessionStorage.setItem(dismissKey, "1");
      } catch (e) {}
    }

    function maybeShow() {
      if (shown || alreadyDismissed()) return;
      var scrolled = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      var pct = scrolled / docHeight;
      if (pct > 0.4) {
        shown = true;
        banner.classList.add("is-visible");
      }
    }

    if (!alreadyDismissed()) {
      window.addEventListener("scroll", maybeShow, { passive: true });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", dismiss);
    }

    // Exit-intent on desktop: cursor leaves toward the top of the viewport
    document.addEventListener("mouseout", function (e) {
      if (shown || alreadyDismissed()) return;
      if (!e.relatedTarget && e.clientY <= 0) {
        shown = true;
        banner.classList.add("is-visible");
      }
    });
  });
})();
