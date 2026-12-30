import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import shark from "../assets/footer-shark.webp";
import "./FooterPoster.css";

function PosterLayer({ lit = false }) {
  return (
    <div className={`poster-layer${lit ? " poster-lit" : ""}`}>
      <span>HOUSSAM</span>
      <img src={shark} loading="lazy" alt="" draggable={false} />
    </div>
  );
}

export default function FooterPoster() {
  const poster = useRef(null);
  const light = useRef({ left: 50, top: 50, frame: 0 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const state = light.current;
    return () => cancelAnimationFrame(state.frame);
  }, []);

  function aim(left, top, active) {
    const element = poster.current;
    const state = light.current;
    element.dataset.active = active;
    state.targetLeft = left;
    state.targetTop = top;
    if (state.frame) return;

    let previous = performance.now();
    function illuminate(now) {
      const horizontal = state.targetLeft - state.left;
      const vertical = state.targetTop - state.top;
      const done = reduced || Math.hypot(horizontal, vertical) < 0.03;
      const frames = Math.max(0, now - previous) / (1000 / 60);
      previous = now;
      const amount = done ? 1 : 1 - (1 - 0.08) ** frames;
      state.left += horizontal * amount;
      state.top += vertical * amount;
      element.style.setProperty("--mouse-x", `${state.left}%`);
      element.style.setProperty("--mouse-y", `${state.top}%`);
      state.frame = done ? 0 : requestAnimationFrame(illuminate);
    }
    state.frame = requestAnimationFrame(illuminate);
  }

  function follow(event) {
    event.stopPropagation();
    if (!event.isPrimary) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    aim(
      ((event.clientX - bounds.left) / bounds.width) * 100,
      ((event.clientY - bounds.top) / bounds.height) * 100,
      true,
    );
  }

  function reset() {
    aim(50, 50, false);
  }

  return (
    <div
      ref={poster}
      className="footer-poster"
      aria-hidden="true"
      onPointerDown={follow}
      onPointerMove={follow}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onPointerUp={(event) => event.pointerType !== "mouse" && reset()}
    >
      <PosterLayer />
      <PosterLayer lit />
    </div>
  );
}
