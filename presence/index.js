/* ============================================================
   LifeExpEngine – Presence Layer Loader
   Phase 0
   ============================================================ */

window.Presence = (function () {
  function init() {
    console.log("%cLifeExpEngine Presence Layer online", "color:#7dff6a;font-weight:bold");
    console.log("Jack:", typeof Jack !== "undefined" ? "ready" : "missing");
    console.log("A Bot (Her):", typeof Her !== "undefined" ? "ready" : "missing");
    console.log("Pearo:", typeof Pearo !== "undefined" ? "ready" : "missing");

    LifeExpBus.emit("presence:ready", {
      jack: typeof Jack !== "undefined",
      abot: typeof Her !== "undefined",
      pearo: typeof Pearo !== "undefined"
    });
  }

  function status() {
    return {
      jack: typeof Jack !== "undefined" ? Jack.status() : null,
      abot: typeof Her !== "undefined" ? Her.status() : null,
      pearo: typeof Pearo !== "undefined" ? Pearo.status() : null
    };
  }

  return { init, status };
})();