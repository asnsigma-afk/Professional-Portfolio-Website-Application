"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    particlesJS?: (tagId: string, params: Record<string, unknown>) => void;
  }
}

const PURPLE = "#c084fc";

export default function ParticlesBackground() {
  useEffect(() => {
    let cancelled = false;

    // Skip the animation for users who ask for less motion.
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    import("particles.js").then(() => {
      if (cancelled || !window.particlesJS) return;
      if (document.querySelector("#particles-js canvas")) return;

      const isMobile = window.innerWidth < 768;

      window.particlesJS("particles-js", {
        particles: {
          number: {
            value: isMobile ? 45 : 110,
            density: { enable: true, value_area: isMobile ? 700 : 900 },
          },
          color: { value: PURPLE },
          shape: { type: "circle" },
          opacity: {
            value: 0.85,
            random: true,
            anim: { enable: false },
          },
          size: {
            value: 3.5,
            random: true,
            anim: { enable: false },
          },
          line_linked: {
            enable: true,
            distance: isMobile ? 110 : 150,
            color: PURPLE,
            opacity: 0.55,
            width: 1.2,
          },
          move: {
            enable: true,
            speed: 1.4,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out",
            bounce: false,
            attract: { enable: false },
          },
        },
        interactivity: {
          detect_on: "canvas",
          events: {
            onhover: { enable: false },
            onclick: { enable: false },
            resize: true,
          },
        },
        // Sharp particles on large screens only. Mobile keeps 1x for speed.
        retina_detect: !isMobile,
      });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      id="particles-js"
      className="particles-bg fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
