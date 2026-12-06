/* Prestigia Group Consulting — site behavior (no dependencies) */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");

  /* Header state on scroll */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile navigation */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("primary-nav");
  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 961px)").addEventListener("change", function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* Subtle reveal on scroll */
  var items = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* Contact form: composes a message in the visitor's own email application.
     Nothing is transmitted to or stored by this website. */
  var form = document.getElementById("inquiry-form");
  if (form) {
    var TO = "wilmane@prestigiaconsulting.com";
    var status = document.getElementById("form-status");
    var topic = new URLSearchParams(window.location.search).get("topic");
    var select = form.querySelector("#inquiry-type");
    if (topic === "partnership" && select) select.value = "Industry partner / teaming";

    function check(field) {
      var wrap = field.closest(".field");
      var ok = field.value.trim().length > 0;
      wrap.classList.toggle("has-error", !ok);
      field.setAttribute("aria-invalid", String(!ok));
      return ok;
    }
    form.querySelectorAll("[required]").forEach(function (f) {
      f.addEventListener("blur", function () { if (f.value) check(f); });
      f.addEventListener("input", function () {
        if (f.closest(".field").classList.contains("has-error")) check(f);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var required = Array.prototype.slice.call(form.querySelectorAll("[required]"));
      var valid = required.map(check).every(Boolean);
      if (!valid) {
        var first = form.querySelector(".has-error input, .has-error textarea");
        if (first) first.focus();
        status.textContent = "Please complete the required fields.";
        return;
      }
      var v = function (id) { var el = form.querySelector("#" + id); return el ? el.value.trim() : ""; };
      var type = v("inquiry-type");
      var subject = "Website Inquiry" + (type ? " — " + type : "") + (v("organization") ? " — " + v("organization") : "");
      var lines = [
        v("message"),
        "",
        "—",
        "Name: " + v("full-name"),
        v("organization") ? "Organization: " + v("organization") : "",
        v("phone") ? "Phone: " + v("phone") : "",
        type ? "Inquiry type: " + type : ""
      ].filter(function (l, i) { return l !== "" || i < 2; });
      var href = "mailto:" + TO + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      status.textContent = "Your email application should now open with this message ready to send. If it does not, email " + TO + " directly.";
      window.location.href = href;
    });
  }
})();
