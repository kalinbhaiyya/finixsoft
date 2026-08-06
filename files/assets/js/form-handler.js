(function () {
  "use strict";

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function fieldIsValid(field) {
    if (!field.hasAttribute("required")) return true;
    if (field.type === "file") return field.files && field.files.length > 0;
    var value = (field.value || "").trim();
    if (!value) return false;
    if (field.type === "email") return isValidEmail(value);
    return true;
  }

  function setFieldError(field, hasError) {
    var wrapper = field.closest(".comment-form__input-box") || field.closest(".footer-widget__newsletter-input-box");
    if (!wrapper) return;
    wrapper.classList.toggle("has-error", hasError);
  }

  function validateForm(form) {
    var fields = form.querySelectorAll("input[required], select[required], textarea[required]");
    var valid = true;
    fields.forEach(function (field) {
      var ok = fieldIsValid(field);
      setFieldError(field, !ok);
      if (!ok) valid = false;
    });
    return valid;
  }

  function showMessage(form, type) {
    var successEl = form.querySelector(".form-success-message");
    var errorEl = form.querySelector(".form-error-message");
    if (successEl) successEl.classList.toggle("is-visible", type === "success");
    if (errorEl) errorEl.classList.toggle("is-visible", type === "error");
  }

  function hideMessages(form) {
    var successEl = form.querySelector(".form-success-message");
    var errorEl = form.querySelector(".form-error-message");
    if (successEl) successEl.classList.remove("is-visible");
    if (errorEl) errorEl.classList.remove("is-visible");
  }

  function submitForm(form) {
    var config = window.FINIXSOFT_FORM_CONFIG || {};
    var endpoint = config.FORM_ENDPOINT;
    var submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    if (!endpoint) {
      // Demo mode: no backend configured yet, simulate a successful send.
      setTimeout(function () {
        showMessage(form, "success");
        form.reset();
        if (submitBtn) submitBtn.disabled = false;
      }, 400);
      return;
    }

    var formData = new FormData(form);
    fetch(endpoint, {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (res.ok) {
          showMessage(form, "success");
          form.reset();
        } else {
          showMessage(form, "error");
        }
      })
      .catch(function () {
        showMessage(form, "error");
      })
      .finally(function () {
        if (submitBtn) submitBtn.disabled = false;
      });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var forms = document.querySelectorAll(".js-validated-form");
    forms.forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        hideMessages(form);
        if (validateForm(form)) {
          submitForm(form);
        } else {
          showMessage(form, "error");
        }
      });

      form.querySelectorAll("input, select, textarea").forEach(function (field) {
        field.addEventListener("input", function () {
          if (fieldIsValid(field)) setFieldError(field, false);
        });
        field.addEventListener("change", function () {
          if (fieldIsValid(field)) setFieldError(field, false);
        });
      });
    });

    // Newsletter forms (footer, all pages) - simple email-only validation.
    document.querySelectorAll(".footer-widget__newsletter-form").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = form.querySelector('input[type="email"]');
        if (!input || !isValidEmail(input.value.trim())) {
          setFieldError(input, true);
          return;
        }
        setFieldError(input, false);
        var config = window.FINIXSOFT_FORM_CONFIG || {};
        if (config.FORM_ENDPOINT) {
          fetch(config.FORM_ENDPOINT, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" }
          }).catch(function () {});
        }
        input.value = "";
        input.placeholder = "Thanks, you're subscribed!";
        setTimeout(function () {
          input.placeholder = "Email address";
        }, 4000);
      });
    });
  });
})();
