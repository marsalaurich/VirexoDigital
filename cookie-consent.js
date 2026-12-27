(function () {
  "use strict";

  var language = (document.documentElement.lang || "ca").slice(0, 2).toLowerCase();
  var copy = {
    ca: {
      label: "Preferències de cookies", title: "Primer, tu decideixes.", close: "Tanca les preferències",
      intro: "Tria si autoritzes l’analítica i el mesurament publicitari. Si aquestes eines s’activen, poden incloure Google Analytics, les conversions de Google Ads i Meta Pixel. No s’ha d’iniciar aquest mesurament sense el teu consentiment. Abans d’activar-les, detallarem aquí els serveis i les cookies exactes.",
      accept: "Acceptar les opcionals", reject: "Rebutjar les opcionals", settings: "Configurar",
      analytics: "Analítica", analyticsInfo: "Mesurar visites i ús del web amb Google Analytics.",
      ads: "Mesurament publicitari", adsInfo: "Mesurar conversions amb Google Ads i Meta Pixel.",
      save: "Desar preferències", essential: "Necessàries", essentialInfo: "Recordar la preferència de cookies en aquest dispositiu. No es pot desactivar des d’aquest panell.",
      policy: "Llegeix la política de cookies", saved: "Preferències desades en aquest dispositiu.",
      manage: "Preferències de cookies"
    },
    es: {
      label: "Preferencias de cookies", title: "Tú decides primero.", close: "Cerrar preferencias",
      intro: "Elige si autorizas la analítica y la medición publicitaria. Si se activan estas herramientas, pueden incluir Google Analytics, las conversiones de Google Ads y Meta Pixel. Esta medición no debe iniciarse sin tu consentimiento. Antes de activarlas, detallaremos aquí los servicios y las cookies concretas.",
      accept: "Aceptar las opcionales", reject: "Rechazar las opcionales", settings: "Configurar",
      analytics: "Analítica", analyticsInfo: "Medir visitas y uso de la web con Google Analytics.",
      ads: "Medición publicitaria", adsInfo: "Medir conversiones con Google Ads y Meta Pixel.",
      save: "Guardar preferencias", essential: "Necesarias", essentialInfo: "Recordar la preferencia de cookies en este dispositivo. No se puede desactivar desde este panel.",
      policy: "Lee la política de cookies", saved: "Preferencias guardadas en este dispositivo.",
      manage: "Preferencias de cookies"
    },
    en: {
      label: "Cookie preferences", title: "Your choice comes first.", close: "Close preferences",
      intro: "Choose whether to allow analytics and ad measurement. If enabled, these tools may include Google Analytics, Google Ads conversion measurement and the Meta Pixel. This measurement must not start without your consent. We will list the exact services and cookies here before enabling them.",
      accept: "Accept optional", reject: "Reject optional", settings: "Settings",
      analytics: "Analytics", analyticsInfo: "Measure visits and website use with Google Analytics.",
      ads: "Ad measurement", adsInfo: "Measure conversions with Google Ads and Meta Pixel.",
      save: "Save preferences", essential: "Necessary", essentialInfo: "Remember your cookie preference on this device. This cannot be turned off here.",
      policy: "Read the cookie policy", saved: "Preferences saved on this device.",
      manage: "Cookie preferences"
    }
  };
  var T = copy[language] || copy.ca;
  var KEY = "virexo_cookie_preferences_v1";
  var VERSION = 1;
  var MAX_AGE = 180 * 24 * 60 * 60 * 1000;
  var current = null;

  function read() {
    try {
      var value = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!value || value.version !== VERSION || Date.now() - value.updatedAt > MAX_AGE) return null;
      return value;
    } catch (error) { return null; }
  }

  function save(analytics, advertising) {
    current = { version: VERSION, necessary: true, analytics: !!analytics, advertising: !!advertising, updatedAt: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(current)); } catch (error) { /* Keep this choice for the current page only. */ }
    window.dispatchEvent(new CustomEvent("virexo:consent-change", { detail: current }));
    close();
  }

  function runWhenAllowed(category, callback) {
    if (current && current[category] === true) {
      callback();
      return;
    }
    function onChoice(event) {
      if (event.detail && event.detail[category] === true) {
        window.removeEventListener("virexo:consent-change", onChoice);
        callback();
      }
    }
    window.addEventListener("virexo:consent-change", onChoice);
  }

  current = read();
  window.virexoCookieConsent = {
    get: function () { return current; },
    allows: function (category) { return !!current && current[category] === true; },
    runWhenAllowed: runWhenAllowed
  };

  var banner = document.createElement("section");
  banner.className = "cookie-panel";
  banner.setAttribute("role", "region");
  banner.setAttribute("aria-labelledby", "cookie-panel-title");
  banner.hidden = !!current;
  banner.innerHTML =
    '<div class="cookie-panel-heading">' +
      '<span class="cookie-art" aria-hidden="true"><svg viewBox="0 0 72 72" fill="none"><path d="M17 28c3-9 12-15 22-15 6 0 11 2 15 6-1 6 2 11 8 13 0 10-6 21-16 26-13 6-29 1-35-12-3-6-2-13 1-18Z" fill="#F1C779" stroke="#F8DFA8" stroke-width="2"/><circle cx="53" cy="15" r="9" fill="#0c131d"/><circle cx="61" cy="29" r="7" fill="#0c131d"/><circle cx="56" cy="44" r="7" fill="#0c131d"/><circle cx="27" cy="30" r="3" fill="#0877DF"/><circle cx="42" cy="24" r="2.5" fill="#0877DF"/><circle cx="37" cy="42" r="3.5" fill="#0877DF"/><circle cx="23" cy="47" r="2" fill="#0877DF"/><circle cx="49" cy="49" r="2.5" fill="#0877DF"/></svg></span>' +
      '<div class="cookie-panel-copy"><p class="cookie-panel-eyebrow">' + T.label + '</p>' +
      '<h2 id="cookie-panel-title">' + T.title + '</h2></div>' +
    '</div>' +
    '<div class="cookie-panel-copy">' +
      '<p class="cookie-panel-intro">' + T.intro + '</p>' +
      '<a class="cookie-policy-link" href="cookies.html?lang=' + language + '">' + T.policy + ' ↗</a>' +
    '</div>' +
    '<div class="cookie-panel-actions">' +
      '<button class="cookie-button cookie-button-primary" type="button" data-cookie-accept>' + T.accept + '</button>' +
      '<button class="cookie-button" type="button" data-cookie-reject>' + T.reject + '</button>' +
      '<button class="cookie-settings-toggle" type="button" aria-expanded="false" aria-controls="cookie-preferences">' + T.settings + '</button>' +
    '</div>' +
    '<div class="cookie-preferences" id="cookie-preferences" hidden>' +
      '<div class="cookie-choice"><div><strong>' + T.essential + '</strong><p>' + T.essentialInfo + '</p></div><span class="cookie-required">✓</span></div>' +
      '<label class="cookie-choice"><span><strong>' + T.analytics + '</strong><small>' + T.analyticsInfo + '</small></span><input type="checkbox" data-cookie-analytics></label>' +
      '<label class="cookie-choice"><span><strong>' + T.ads + '</strong><small>' + T.adsInfo + '</small></span><input type="checkbox" data-cookie-advertising></label>' +
      '<button class="cookie-button cookie-button-primary cookie-save" type="button" data-cookie-save>' + T.save + '</button>' +
    '</div>' +
    '<p class="cookie-saved" role="status" aria-live="polite" hidden>' + T.saved + '</p>';
  document.body.appendChild(banner);

  function close() {
    banner.hidden = true;
    document.querySelectorAll("[data-cookie-open]").forEach(function (button) { button.setAttribute("aria-expanded", "false"); });
  }

  function open() {
    banner.hidden = false;
    var pref = banner.querySelector(".cookie-preferences");
    pref.hidden = true;
    banner.querySelector(".cookie-settings-toggle").setAttribute("aria-expanded", "false");
    var saved = banner.querySelector(".cookie-saved");
    saved.hidden = true;
    banner.querySelector("[data-cookie-analytics]").checked = !!(current && current.analytics);
    banner.querySelector("[data-cookie-advertising]").checked = !!(current && current.advertising);
  }

  banner.querySelector("[data-cookie-accept]").addEventListener("click", function () { save(true, true); });
  banner.querySelector("[data-cookie-reject]").addEventListener("click", function () { save(false, false); });
  banner.querySelector(".cookie-settings-toggle").addEventListener("click", function () {
    var pref = banner.querySelector(".cookie-preferences");
    pref.hidden = !pref.hidden;
    this.setAttribute("aria-expanded", String(!pref.hidden));
  });
  banner.querySelector("[data-cookie-save]").addEventListener("click", function () {
    save(banner.querySelector("[data-cookie-analytics]").checked, banner.querySelector("[data-cookie-advertising]").checked);
  });
  document.querySelectorAll("[data-cookie-open]").forEach(function (button) {
    button.textContent = T.manage;
    button.addEventListener("click", function () {
      button.setAttribute("aria-expanded", "true");
      open();
    });
  });
})();
