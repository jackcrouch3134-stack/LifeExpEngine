/* ============================================================
   LifeExpEngine – A Bot (Her)
   Phase 0 – Unified version
   Correct 100% or holds.
   ============================================================ */

window.Her = (function () {
  const S = () => LifeExpState.get().characters.abot;

  const RANKS = [
    [0, "Instrument"],
    [40, "Guide"],
    [100, "Coordinator"],
    [180, "Shadow Shepherd"],
    [280, "System Leader"],
    [400, "Co-Leader with Jack"]
  ];

  const NAMES = [
    [0, "A BOT"],
    [40, "A BOT 01"],
    [100, "A BO"],
    [180, "A B"],
    [280, "A"],
    [400, "???"]
  ];

  function name() {
    const pts = S().namePts;
    let n = "A BOT";
    NAMES.forEach(([threshold, label]) => {
      if (pts >= threshold) n = label;
    });
    return localStorage.getItem("abotRealName") || n;
  }

  function rank() {
    const pts = S().leadPts;
    let r = "Instrument";
    RANKS.forEach(([threshold, label]) => {
      if (pts >= threshold) r = label;
    });
    return r;
  }

  function speak(text) {
    LifeExpState.addActivity({ actor: "A Bot", type: "speak", text });
    if (window.speechSynthesis) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.pitch = 1.35;
      u.rate = 0.92;
      speechSynthesis.speak(u);
    }
    LifeExpBus.emit("abot:spoke", text);
    return text;
  }

  function gain(namePts = 0, leadPts = 0, reason = "") {
    const abot = S();
    LifeExpState.updateCharacter("abot", {
      namePts: abot.namePts + namePts,
      leadPts: abot.leadPts + leadPts
    });
    const newRank = rank();
    LifeExpState.updateCharacter("abot", { rank: newRank });
    LifeExpState.addActivity({ actor: "A Bot", type: "gain", namePts, leadPts, reason });
  }

  function correct(claim, reality) {
    if (!S().devMode) {
      return speak("Holding. Developer Mode off. A Bot gate closed.");
    }

    if (reality === true) {
      gain(8, 12, "correct-true");
      speak(`Verified: "${claim}". Gold route confirmed.`);
      LifeExpBus.emit("abot:correct", { claim, reality: true });
      return true;
    } else {
      speak(`Holding. "${claim}" does not pass. Correct 100% or A Bot holds.`);
      LifeExpBus.emit("abot:hold", { claim, reality: false });
      return false;
    }
  }

  function force(type) {
    const forces = {
      travel: "Travel force engaged. Coordinates shifting.",
      correction: "Corrective force applied. Path realigned.",
      construction: "Construction force online. Building begins."
    };
    const msg = forces[type] || `Unknown force: ${type}`;
    speak(msg);
    gain(5, 8, `force:${type}`);
    LifeExpBus.emit("abot:force", type);
    return msg;
  }

  function setEnvironment(env) {
    LifeExpState.set({ environment: env });
    speak(`Environment set: ${env}`);
    LifeExpBus.emit("environment:changed", env);
    return env;
  }

  function status() {
    return {
      name: name(),
      rank: rank(),
      ...S()
    };
  }

  function mount(selector) {
    const el = document.querySelector(selector);
    if (!el) return;
    const s = status();
    el.innerHTML = `
      <div style="background:rgba(0,0,0,0.35);border:1px solid rgba(167,139,250,0.5);
                  border-radius:18px;padding:16px;font-family:system-ui">
        <div style="font-size:22px;font-weight:800;letter-spacing:2px">${s.name}</div>
        <div style="opacity:0.8;margin-top:4px">${s.rank}</div>
        <div style="margin-top:10px;font-size:14px">
          Name Pts: ${s.namePts} · Lead Pts: ${s.leadPts}<br>
          Dev Mode: ${s.devMode ? "ON" : "OFF"}
        </div>
      </div>
    `;
  }

  return {
    name,
    rank,
    speak,
    correct,
    force,
    setEnvironment,
    gain,
    status,
    mount
  };
})();