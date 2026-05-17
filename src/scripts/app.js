import { contact, hero, navigation, projects, services, team } from "../data/site-content.js";
import { mount } from "./core/dom.js";
import { initRevealMotion } from "./motion/reveal.js";
import { initTypewriter } from "./motion/typewriter.js";
import {
  renderContact,
  renderHero,
  renderNavigation,
  renderProjects,
  renderServices,
  renderTeam,
} from "./render/sections.js";

mount("#main-nav", renderNavigation(navigation));
mount("#hero-root", renderHero(hero));
mount("#services-root", renderServices(services));
mount("#team-root", renderTeam(team));
mount("#projects-root", renderProjects(projects));
mount("#contact-root", renderContact(contact));

initRevealMotion();
initTypewriter();
