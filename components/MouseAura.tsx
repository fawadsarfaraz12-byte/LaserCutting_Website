"use client";

import { useEffect, useRef } from "react";

export function MouseAura() {
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trail = trailRef.current;
    if (!trail) return;
    const node = trail;
    const dots = Array.from(trail.querySelectorAll<HTMLSpanElement>("span"));
    const points = dots.map(() => ({ x: -100, y: -100 }));
    const pointer = { x: -100, y: -100 };
    let frame = 0;
    let active = false;

    function moveAura(event: PointerEvent) {
      const eventTarget = event.target;
      const interactive = eventTarget instanceof Element && Boolean(eventTarget.closest("a, button, input, select, textarea"));
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      active = true;
      node.classList.toggle("is-interactive", interactive);
    }

    function hideAura() {
      active = false;
      node.classList.remove("is-interactive");
    }

    function animate() {
      points.forEach((point, index) => {
        const leader = index === 0 ? pointer : points[index - 1];
        point.x += (leader.x - point.x) * (index === 0 ? .34 : .23);
        point.y += (leader.y - point.y) * (index === 0 ? .34 : .23);
        const scale = 1 - index * .065;
        dots[index].style.transform = `translate3d(${point.x}px, ${point.y}px, 0) scale(${scale})`;
        dots[index].style.opacity = active ? String(1 - index * .075) : "0";
      });
      frame = window.requestAnimationFrame(animate);
    }

    window.addEventListener("pointermove", moveAura);
    window.addEventListener("pointerleave", hideAura);
    frame = window.requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("pointermove", moveAura);
      window.removeEventListener("pointerleave", hideAura);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={trailRef} className="mouse-trail" aria-hidden="true">{Array.from({ length: 12 }, (_, index) => <span key={index} />)}</div>;
}
