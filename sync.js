/* Cumilla trip — Google Sheet sync (shared by index.html + admin.html)
   ================================================================
   SETUP: after deploying the Apps Script web app (see
   GOOGLE-SHEET-SYNC-SETUP.md), paste its /exec URL between the
   quotes on the next line. That is the ONLY place to fill in.
   Until then the placeholder keeps sync OFF and the site simply
   uses each phone's local settings, exactly as before.          */
window.CUMILLA_SYNC_URL = "https://script.google.com/macros/s/AKfycby7PTyoJHW6omD8Qgw1Tocwcp-zR2RA5T6YPdG0V3gVonBcqF2Q0wXiM0eEisCaSGii/exec";

(function () {
  "use strict";
  var KEY = "cumillaAdminConfig";
  var url = String(window.CUMILLA_SYNC_URL || "");
  var enabled = /^https:\/\/script\.google\.com\//.test(url);

  function valid(c) {
    return !!(c && typeof c === "object" && c.train && Array.isArray(c.places));
  }
  function localCfg() {
    try { return JSON.parse(localStorage.getItem(KEY) || "null"); }
    catch (e) { return null; }
  }
  function store(c) {
    try {
      localStorage.setItem(KEY, JSON.stringify(c));
      if (c.train) localStorage.setItem("cumillaLiveDay",
        JSON.stringify({ delay: +c.train.delay || 0, at: Date.now() }));
    } catch (e) {}
  }
  /* Order-independent-enough fingerprint: configs are always written
     by the admin panel with the same key order, so JSON text compare
     is reliable here; savedAt is stripped so a re-save of identical
     settings does not trigger a pointless reload. */
  function fingerprint(c) {
    if (!valid(c)) return "";
    var copy = JSON.parse(JSON.stringify(c));
    delete copy.savedAt;
    return JSON.stringify(copy);
  }

  function fetchConfig() {
    if (!enabled) return Promise.resolve(null);
    return fetch(url + (url.indexOf("?") < 0 ? "?" : "&") + "t=" + Date.now(),
                 { method: "GET", cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (j) { return (j && j.ok && valid(j.config)) ? j.config : null; })
      .catch(function () { return null; });
  }

  function saveConfig(cfg, password) {
    if (!enabled) return Promise.resolve({ ok: false, error: "sync-off" });
    /* text/plain avoids a CORS preflight, which Apps Script cannot answer */
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ password: password, config: cfg })
    }).then(function (r) { return r.json(); })
      .catch(function () { return { ok: false, error: "network" }; });
  }

  /* Main site: pull on load, then every 60s. The page reads its
     config once while rendering, so a changed remote config is
     stored locally and applied with one reload. A session guard
     stops any reload loop if storage is unavailable. */
  function watch(onRemote) {
    if (!enabled) return;
    function check() {
      if (document.hidden) return;
      fetchConfig().then(function (remote) {
        if (!remote) return;
        if (fingerprint(remote) === fingerprint(localCfg())) return;
        if (onRemote) { onRemote(remote); return; }
        var fp = fingerprint(remote), guard = "";
        try { guard = sessionStorage.getItem("cumillaSyncApplied") || ""; } catch (e) {}
        if (guard === fp) return;
        try { sessionStorage.setItem("cumillaSyncApplied", fp); } catch (e) {}
        store(remote);
        location.reload();
      });
    }
    check();
    setInterval(check, 60000);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) check();
    });
  }

  window.CumillaSync = {
    enabled: enabled,
    fetchConfig: fetchConfig,
    saveConfig: saveConfig,
    watch: watch,
    store: store,
    fingerprint: fingerprint
  };
})();
