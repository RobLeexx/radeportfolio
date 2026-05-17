import { initRevealMotion } from "./motion/reveal.js";
import { initEditorialWord } from "./motion/editorial-word.js";
import { initTypewriter } from "./motion/typewriter.js";

document.documentElement.classList.add("motion-enhanced");

initRevealMotion();
initTypewriter();
initEditorialWord();
