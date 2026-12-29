/* ============================================================
   LifeExpEngine – Jack (Protagonist)
   Phase 0 – Unified version
   ============================================================ */

window.Jack = (function () {
  const S = () => LifeExpState.get().characters.jack;

  function speak(text) {
    LifeExpState.addActivity({ actor: "Jack", type: "speak", text });
    if (window.speechSynthesis) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.pitch = 1.05;
      u.rate = 0.95;
      speechSynthesis.speak(u);
    }
    LifeExpBus.emit("jack:spoke", text);
    return text;
  }

  function walk(steps = 4) {
    const result = {
      steps,
      falls: 0,
      balance: "anti-stumble",
      ground: "flat"
    };
    LifeExpState.addActivity({ actor: "Jack", type: "walk", ...result });
    LifeExpBus.emit("jack:walked", result);
    return result;
  }

  function joke() {
    const jokes = [
      "I phased through the wall. It now respects my boundaries.",
      "My suit has two modes: Blue Soul and 'I meant to do that'.",
      "Survive first. Be happy second. Defend always."
    ];
    const j = jokes[Math.floor(Math.random() * jokes.length)];
    speak(j);
    return j;
  }

  function setSuit(suit) {
    if (!["blue", "shadow"].includes(suit)) return;
    LifeExpState.updateCharacter("jack", { suit });
    speak(suit === "blue" ? "Blue Soul Suit online. Flight ready." : "Shadow Suit online. Dreamscape open.");
    return S().suit;
  }

  function gain(exp = 10, reason = "") {
    const jack = S();
    LifeExpState.updateCharacter("jack", {
      exp: jack.exp + exp,
      bond: Math.min(100, jack.bond + Math.floor(exp / 5))
    });
    LifeExpState.addActivity({ actor: "Jack", type: "gain", exp, reason });
  }

  function status() {
    return { ...S() };
  }

  function defend(target = "self") {
    const msg = `Defending ${target}. Hyper-league etiquette engaged.`;
    speak(msg);
    gain(5, "defend");
    return msg;
  }

  return {
    speak,
    walk,
    joke,
    setSuit,
    gain,
    status,
    defend,
    name: "Jack John-Henry Crouch"
  };
})();