function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function animate(node, keyframes, options) {
  const animation = node.animate(keyframes, options);
  return animation.finished.catch(() => undefined);
}

function splitCharacters(word) {
  return [...word].map((character) => {
    const span = document.createElement("span");
    span.className = "team-editorial-char";
    span.textContent = character;
    return span;
  });
}

function createWordLayer(word, effect) {
  const layer = document.createElement("span");
  layer.className = `team-editorial-layer team-editorial-layer--${effect}`;
  layer.dataset.effect = effect;

  if (effect === "soft-blur-in" || effect === "bottom-up-letters" || effect === "top-down-letters") {
    splitCharacters(word).forEach((char) => layer.append(char));
    return layer;
  }

  const whole = document.createElement("span");
  whole.className = "team-editorial-whole";
  whole.textContent = word;
  layer.append(whole);
  return layer;
}

async function enterCharacters(chars, effect) {
  const config =
    effect === "soft-blur-in"
      ? {
          duration: 900,
          stagger: 25,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          from: { opacity: 0, transform: "translateY(16px)", filter: "blur(12px)" },
          to: { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
        }
      : effect === "bottom-up-letters"
        ? {
            duration: 400,
            stagger: 88,
            easing: "cubic-bezier(0.18, 1, 0.32, 1)",
            from: { opacity: 0, transform: "translateY(46px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          }
        : {
            duration: 400,
            stagger: 88,
            easing: "cubic-bezier(0.18, 1, 0.32, 1)",
            from: { opacity: 0, transform: "translateY(-46px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          };

  await Promise.all(
    chars.map((char, index) => {
      char.style.opacity = "0";
      return animate(char, [config.from, config.to], {
        duration: config.duration,
        delay: index * config.stagger,
        easing: config.easing,
        fill: "forwards",
      });
    })
  );
}

async function exitCharacters(chars, effect) {
  const config =
    effect === "soft-blur-in"
      ? {
          duration: 600,
          stagger: 15,
          easing: "cubic-bezier(0.64, 0, 0.78, 0)",
          from: { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
          to: { opacity: 0, transform: "translateY(-16px)", filter: "blur(12px)" },
          reverse: true,
        }
      : effect === "bottom-up-letters"
        ? {
            duration: 280,
            stagger: 28,
            easing: "cubic-bezier(0.7, 0, 0.84, 0)",
            from: { opacity: 1, transform: "translateY(0)" },
            to: { opacity: 0, transform: "translateY(-14px)" },
            reverse: false,
          }
        : {
            duration: 280,
            stagger: 28,
            easing: "cubic-bezier(0.7, 0, 0.84, 0)",
            from: { opacity: 1, transform: "translateY(0)" },
            to: { opacity: 0, transform: "translateY(14px)" },
            reverse: false,
          };

  const ordered = config.reverse ? [...chars].reverse() : chars;

  await Promise.all(
    ordered.map((char, index) =>
      animate(char, [config.from, config.to], {
        duration: config.duration,
        delay: index * config.stagger,
        easing: config.easing,
        fill: "forwards",
      })
    )
  );
}

async function enterWhole(node, effect) {
  const configs = {
    "spring-scale-in": {
      keyframes: [{ opacity: 0, transform: "scale(0.7)" }, { opacity: 1, transform: "scale(1)" }],
      options: { duration: 360, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)", fill: "forwards" },
    },
    "mask-reveal-up": {
      keyframes: [
        { opacity: 0, transform: "translateY(30px)", filter: "blur(6px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
      ],
      options: { duration: 760, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
    },
    "line-by-line-slide": {
      keyframes: [{ opacity: 0, transform: "translateX(-48px)" }, { opacity: 1, transform: "translateX(0)" }],
      options: { duration: 900, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
    },
    "scale-down-fade": {
      keyframes: [
        { opacity: 0, transform: "translateY(8px) scale(1.04)" },
        { opacity: 1, transform: "translateY(0) scale(1)" },
      ],
      options: { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
    },
  };

  const config = configs[effect];
  if (!config) return;
  await animate(node, config.keyframes, config.options);
}

async function exitWhole(node, effect) {
  const configs = {
    "spring-scale-in": {
      keyframes: [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(0.8)" }],
      options: { duration: 200, easing: "cubic-bezier(0.7, 0, 0.84, 0)", fill: "forwards" },
    },
    "mask-reveal-up": {
      keyframes: [
        { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
        { opacity: 0, transform: "translateY(-22px)", filter: "blur(6px)" },
      ],
      options: { duration: 520, easing: "cubic-bezier(0.64, 0, 0.78, 0)", fill: "forwards" },
    },
    "line-by-line-slide": {
      keyframes: [{ opacity: 1, transform: "translateX(0)" }, { opacity: 0, transform: "translateX(48px)" }],
      options: { duration: 600, easing: "cubic-bezier(0.64, 0, 0.78, 0)", fill: "forwards" },
    },
    "scale-down-fade": {
      keyframes: [
        { opacity: 1, transform: "translateY(0) scale(1)" },
        { opacity: 0, transform: "translateY(-8px) scale(0.94)" },
      ],
      options: { duration: 380, easing: "cubic-bezier(0.64, 0, 0.78, 0)", fill: "forwards" },
    },
  };

  const config = configs[effect];
  if (!config) return;
  await animate(node, config.keyframes, config.options);
}

async function runRotator(host, words, effects) {
  const stage = host.querySelector(".team-editorial-stage");
  let index = 0;
  let previousEffect = "";

  while (true) {
    const word = words[index];
    const available = effects.filter((effect) => effect !== previousEffect);
    const effect = available[Math.floor(Math.random() * available.length)];
    const layer = createWordLayer(word, effect);
    stage.replaceChildren(layer);

    if (effect === "soft-blur-in" || effect === "bottom-up-letters" || effect === "top-down-letters") {
      const chars = Array.from(layer.querySelectorAll(".team-editorial-char"));
      await enterCharacters(chars, effect);
      await wait(500);
      await exitCharacters(chars, effect);
    } else {
      const whole = layer.querySelector(".team-editorial-whole");
      await enterWhole(whole, effect);
      await wait(500);
      await exitWhole(whole, effect);
    }

    previousEffect = effect;
    index = (index + 1) % words.length;
    await wait(140);
  }
}

export function initEditorialWord() {
  const host = document.querySelector("[data-editorial-word]");
  if (!host) return;

  let words = [];
  try {
    words = JSON.parse(host.dataset.words ?? "[]");
  } catch {
    words = [];
  }
  if (!words.length) return;

  host.style.setProperty("--team-word-width", `${Math.max(...words.map((word) => word.length)) + 1}ch`);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stage = host.querySelector(".team-editorial-stage");
  if (!stage) return;

  if (reduceMotion) {
    stage.textContent = words[0];
    return;
  }

  runRotator(host, words, [
    "soft-blur-in",
    "spring-scale-in",
    "mask-reveal-up",
    "line-by-line-slide",
    "scale-down-fade",
    "bottom-up-letters",
    "top-down-letters",
  ]);
}
