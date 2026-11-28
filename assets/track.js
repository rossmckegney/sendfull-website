/* Click and form events for GA4. No-op if gtag is missing. */
(function () {
  function send(name, params) {
    try {
      if (typeof window.gtag === "function") window.gtag("event", name, params || {});
    } catch (e) {}
  }
  document.addEventListener("click", function (e) {
    var link = e.target.closest ? e.target.closest("[data-ga-event]") : null;
    if (!link) return;
    var params = { link_url: link.href || "" };
    var label = link.getAttribute("data-event-label");
    if (label) params.event_label = label;
    var code = link.getAttribute("data-discount-code");
    if (code) params.discount_code = code;
    send(link.getAttribute("data-ga-event"), params);
  });
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form || !form.getAttribute || !form.getAttribute("data-ga-event")) return;
    send(form.getAttribute("data-ga-event"), { form_id: form.id || "" });
  });
})();
