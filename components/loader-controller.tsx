"use client";

import { useEffect } from "react";

// Removes the server-rendered loading screen once the app has hydrated.
export default function LoaderController() {
  useEffect(() => {
    const loader = document.getElementById("app-loader");
    if (!loader) return;

    let frame = 0;
    let removeTimer = 0;

    // Wait one frame so the hydrated page is painted before the fade starts.
    frame = window.requestAnimationFrame(() => {
      loader.classList.add("is-hidden");
      removeTimer = window.setTimeout(() => loader.remove(), 400);
    });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      if (removeTimer) window.clearTimeout(removeTimer);
    };
  }, []);

  return null;
}
