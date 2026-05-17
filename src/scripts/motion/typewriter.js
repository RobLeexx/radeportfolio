function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function runTypewriter(node, words, settings) {
  let index = 0;

  while (true) {
    const word = words[index];

    for (let count = 1; count <= word.length; count += 1) {
      node.textContent = word.slice(0, count);
      await wait(settings.typeSpeed);
    }

    await wait(settings.hold);

    for (let count = word.length - 1; count >= 0; count -= 1) {
      node.textContent = word.slice(0, count);
      await wait(settings.deleteSpeed);
    }

    await wait(settings.gap);
    index = (index + 1) % words.length;
  }
}

export function initTypewriter() {
  const node = document.querySelector("[data-typewriter]");

  if (!node) {
    return;
  }

  let words = [];

  try {
    words = JSON.parse(node.dataset.words ?? "[]");
  } catch {
    words = [];
  }

  if (!words.length) {
    return;
  }

  const longestWord = words.reduce((max, word) => Math.max(max, word.length), 0);
  node.style.setProperty("--typewriter-width", `${longestWord + 0.5}ch`);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    node.textContent = words[0];
    return;
  }

  node.textContent = "";

  runTypewriter(node, words, {
    typeSpeed: Number(node.dataset.typeSpeed ?? 46),
    deleteSpeed: Number(node.dataset.deleteSpeed ?? 26),
    hold: Number(node.dataset.hold ?? 1320),
    gap: Number(node.dataset.gap ?? 180),
  });
}
