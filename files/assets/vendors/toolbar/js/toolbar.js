/* Demo style-switcher widget (index2-one-page.html only) */
jQuery(function ($) {
  var $switcher = $(".style-switcher");
  var $mode = $("#jssMode");

  $("#switcher-toggler").on("click", function (e) {
    e.preventDefault();
    $switcher.toggleClass("open");
  });

  var savedTheme = window.Cookies ? Cookies.get("notech-theme") : null;
  if (savedTheme === "notech-dark") {
    $mode.attr("href", "assets/css/notech-dark.css");
  }

  $(".dark-switcher, .light-switcher").on("click", function (e) {
    e.preventDefault();
    var theme = $(this).data("theme");
    $mode.attr("href", "assets/css/" + theme + ".css");
    if (window.Cookies) {
      Cookies.set("notech-theme", theme, { expires: 365 });
    }
  });

  $(".boxed-switcher").on("click", function () {
    $(".page-wrapper").toggleClass("boxed-wrapper");
  });
});
