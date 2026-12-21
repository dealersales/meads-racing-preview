/* Meads Racing — site script.
 *
 * Analytics is deliberately opt-in and consent-aware: nothing loads until a
 * measurement ID is set below AND the visitor has accepted analytics cookies.
 * The old site had no analytics at all (audit finding C1), so this is the
 * placeholder that has to be filled in with the real GA4 property ID.
 */
(function () {
  "use strict";

  // ---- CONFIG: set the GA4 measurement ID before going live -------------
  var MEADS_GA4_ID = ""; // e.g. "G-XXXXXXXXXX" — leave blank in the preview

  function consentGiven() {
    try { return localStorage.getItem("meads_consent") === "analytics"; }
    catch (e) { return false; }
  }

  function loadGA4() {
    if (!MEADS_GA4_ID || !consentGiven()) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + MEADS_GA4_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", MEADS_GA4_ID, { anonymize_ip: true });
  }

  // ---- Conversion events (the four clicks that matter) -------------------
  function track(name) {
    if (typeof window.gtag === "function") window.gtag("event", name);
  }
  function wire() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a");
      if (!a) return;
      var href = a.getAttribute("href") || "";
      if (href.indexOf("tel:") === 0) track("click_phone");
      if (href.indexOf("wa.me") > -1) track("click_whatsapp");
      if (href.indexOf("mailto:") === 0) track("click_email");
    });
    document.querySelectorAll("form.enquiry").forEach(function (f) {
      f.addEventListener("submit", function () { track("enquiry_submit"); });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
  loadGA4();
})();
