import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

let registered = false;

export function initGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  registered = true;
}

export const NAVBAR_OFFSET = 72;

export function scrollToSection(
  target: string | HTMLElement,
  duration = 1.2
) {
  initGsap();

  const element =
    typeof target === "string"
      ? document.getElementById(target.replace("#", ""))
      : target;

  if (!element) return;

  gsap.to(window, {
    duration,
    scrollTo: { y: element, offsetY: NAVBAR_OFFSET, autoKill: true },
    ease: "power3.inOut",
  });
}

export { gsap, ScrollTrigger };

if (typeof window !== "undefined") {
  initGsap();
}
