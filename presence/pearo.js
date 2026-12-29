/* ============================================================
   LifeExpEngine – Pearo (Story Guide / Hologramette)
   Phase 0 – Stub based on PEARO-FILE references
   ============================================================ */

window.Pearo = (function () {
  const S = () => LifeExpState.get().characters.pearo;

  function speak(text) {
    LifeExpState.addActivity({ actor: "Pearo", type: "speak", text });
    if (window.speechSynthesis) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.pitch = 1.45;
      u.rate = 1.0;
      speechSynthesis.speak(u);
    }
    LifeExpBus.emit("pearo:spoke", text);
    return text;
  }

  function status() {
    return { ...S() };
  }

  function light() {
    speak("Candle lit. Follow the glow.");
    LifeExpState.addActivity({ actor: "Pearo", type: "light" });
    LifeExpBus.emit("pearo:light");
    return "candle-on";
  }

  function missionInfo() {
    const p = S();
    return {
      id: `PR-001-PEAR-00${p.mission}`,
      name: p.missionName,
      zone: p.zone,
      signal: p.signal,
      clearance: p.clearance,
      mood: p.mood,
      inventory: p.inventory
    };
  }

  function followPath() {
    speak("The old walls remember. Each light shows the next step.");
    LifeExpState.addActivity({ actor: "Pearo", type: "follow-path" });
    return missionInfo();
  }

  function setMood(mood) {
    LifeExpState.updateCharacter("pearo", { mood });
    speak(`Mood set to ${mood}`);
  }

  return {
    speak,
    light,
    followPath,
    missionInfo,
    setMood,
    status,
    name: "Pearo"
  };
})();