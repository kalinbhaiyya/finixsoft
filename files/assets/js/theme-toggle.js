(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var btns = document.querySelectorAll(".theme-toggle");
    var mode = document.getElementById("jssMode");
    if (!btns.length || !mode) return;

    function currentTheme() {
      return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    }

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      mode.setAttribute("href", theme === "dark" ? "assets/css/notech-dark.css" : "assets/css/notech-light.css");
      btns.forEach(function (btn) {
        btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      });
      try {
        localStorage.setItem("notech-theme", theme === "dark" ? "notech-dark" : "notech-light");
      } catch (e) {}
    }

    btns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", currentTheme() === "dark" ? "true" : "false");
      btn.addEventListener("click", function () {
        applyTheme(currentTheme() === "dark" ? "light" : "dark");
      });
    });
  });
})();
