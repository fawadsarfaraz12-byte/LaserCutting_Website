"use client";

import { useEffect } from "react";

const selector = "h1, h2, h3, .brand-name strong, .kicker, .text-link";

export function TextMagnet() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    const elements = () => Array.from(document.querySelectorAll<HTMLElement>(selector));
    let frame = 0;
    let pointer = { x: -1000, y: -1000 };

    function reset() {
      elements().forEach((element) => {
        element.style.removeProperty("--magnet-x");
        element.style.removeProperty("--magnet-y");
        element.classList.remove("text-magnet-active");
      });
    }

    function animate() {
      elements().forEach((element) => {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distanceX = pointer.x - centerX;
        const distanceY = pointer.y - centerY;
        const distance = Math.hypot(distanceX, distanceY);
        const strength = Math.max(0, 1 - distance / 150);

        if (strength > 0) {
          element.style.setProperty("--magnet-x", `${distanceX * strength * 0.025}px`);
          element.style.setProperty("--magnet-y", `${distanceY * strength * 0.025}px`);
          element.classList.add("text-magnet-active");
        } else {
          element.style.removeProperty("--magnet-x");
          element.style.removeProperty("--magnet-y");
          element.classList.remove("text-magnet-active");
        }
      });
      frame = window.requestAnimationFrame(animate);
    }

    function move(event: PointerEvent) {
      pointer = { x: event.clientX, y: event.clientY };
    }

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerleave", reset);
    frame = window.requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", reset);
      window.cancelAnimationFrame(frame);
      reset();
    };
  }, []);

  return null;
}
