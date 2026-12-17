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

  /* Near-instant sync: poll the Sheet every 5s (backing off to 30s
     while fetches fail), plus an immediate check when the tab becomes
     visible, regains focus, or comes back online. A change saved from
     any device therefore shows up here within a few seconds.
     Admin passes onRemote and re-renders in place (it defers while
     there are unsaved edits or a field is being edited). The public
     page reads its config once while rendering, so it applies a
     change with one reload that restores scroll position, packing
     ticks and open schedules — and waits while a popup/lightbox is
     open so nothing vanishes from under the reader. */
  var POLL_MS = 5000, POLL_MAX_MS = 30000;

  function uiBusy() {
    var pop = document.getElementById("placePop");
    if (pop && !pop.hidden) return true;
    return !!document.querySelector("#lb.open,#bpLb.open");
  }
  function saveRestore() {
    try {
      var pack = [];
      document.querySelectorAll('#pack input[type="checkbox"][data-i]').forEach(function (c) {
        if (c.checked) pack.push(c.dataset.i);
      });
      var open = [];
      ["dOut", "dBack"].forEach(function (id) {
        var d = document.getElementById(id);
        if (d && d.open) open.push(id);
      });
      sessionStorage.setItem("cumillaSyncRestore",
        JSON.stringify({ y: window.scrollY || 0, pack: pack, open: open }));
    } catch (e) {}
  }
  function applyRestore() {
    var raw = null;
    try {
      raw = sessionStorage.getItem("cumillaSyncRestore");
      if (raw) sessionStorage.removeItem("cumillaSyncRestore");
    } catch (e) {}
    if (!raw) return;
    var st;
    try { st = JSON.parse(raw); } catch (e) { return; }
    function go() {
      (st.open || []).forEach(function (id) {
        var d = document.getElementById(id);
        if (d) d.open = true;
      });
      (st.pack || []).forEach(function (i) {
        var c = document.querySelector('#pack input[type="checkbox"][data-i="' + i + '"]');
        if (c && !c.checked) {
          c.checked = true;
          c.dispatchEvent(new Event("change", { bubbles: true }));
        }
      });
      if (st.y) window.scrollTo(0, st.y);
    }
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", function () { go(); setTimeout(go, 350); });
    else { go(); setTimeout(go, 350); }
  }

  function watch(onRemote) {
    if (!enabled) return;
    if (!onRemote) applyRestore();
    var delay = POLL_MS, timer = null, busy = false;
    function schedule(ms) {
      clearTimeout(timer);
      timer = setTimeout(check, ms);
    }
    function check() {
      if (busy) { schedule(POLL_MS); return; }
      if (document.hidden) { schedule(POLL_MS); return; }
      busy = true;
      fetchConfig().then(function (remote) {
        busy = false;
        if (!remote) { /* offline / Sheet hiccup: back off, keep trying */
          delay = Math.min(POLL_MAX_MS, delay * 2);
          schedule(delay);
          return;
        }
        delay = POLL_MS;
        schedule(POLL_MS);
        var local = localCfg();
        /* never roll back to an older save (e.g. a poll that raced
           this device's own save and got the pre-save config) */
        if (local && remote.savedAt && local.savedAt &&
            +remote.savedAt < +local.savedAt) return;
        var fp = fingerprint(remote);
        if (fp === fingerprint(local)) return;
        if (onRemote) { onRemote(remote, fp); return; }
        if (uiBusy()) return; /* popup open: next poll applies it */
        /* reload-loop guard: at most 2 reloads per config version in
           a session (storage failure would otherwise loop forever);
           a version that legitimately returns later still applies */
        var guard = {}, n = 0, h = 2166136261;
        for (var i = 0; i < fp.length; i++) { h ^= fp.charCodeAt(i); h = Math.imul(h, 16777619); }
        h = (h >>> 0).toString(36) + ":" + fp.length;
        try { guard = JSON.parse(sessionStorage.getItem("cumillaSyncApplied") || "{}"); } catch (e) {}
        n = guard[h] || 0;
        if (n >= 2) return;
        guard[h] = n + 1;
        try { sessionStorage.setItem("cumillaSyncApplied", JSON.stringify(guard)); } catch (e) {}
        store(remote);
        saveRestore();
        location.reload();
      });
    }
    check();
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) schedule(0);
    });
    window.addEventListener("focus", function () { schedule(0); });
    window.addEventListener("online", function () { delay = POLL_MS; schedule(0); });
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
