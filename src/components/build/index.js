import React, { useEffect, useRef, useState } from "react";
import { layers } from "../../content_option";
import { calm, clamp, mouse, onPaint, scrollBehavior } from "../../lib/motion";
import { drawings } from "./drawings";
import "./style.css";

// Height of the sticky header, the same as --nav in index.css.
const NAV = 64;

// A pinned section: scrolling pulls the stack apart and steps through its layers.
export function Build() {
  const section = useRef(null);
  const stack = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(
    () =>
      onPaint(() => {
        const box = section.current.getBoundingClientRect();
        const progress = clamp((NAV - box.top) / (box.height - window.innerHeight), 0, 1);
        const current = Math.min(layers.length - 1, Math.floor(progress * layers.length));
        const open = calm ? 1 : clamp(progress * layers.length + 0.25, 0, 1);
        const size = stack.current.offsetWidth;
        const turn = calm ? -45 : -55 + progress * 26 + mouse.x * 14;
        stack.current.style.transform = `translateY(${size * 0.06}px) rotateX(${58 - mouse.y * 8}deg) rotateZ(${turn}deg)`;
        [...stack.current.children].forEach((layer, i) => {
          const height = ((layers.length - 1) / 2 - i) * size * (0.1 + 0.22 * open);
          const out = i === current ? size * 0.2 : 0;
          layer.style.transform = `translateZ(${height}px) translate(${out}px, ${out}px)`;
        });
        setActive(current);
      }),
    []
  );

  const goTo = (i) => {
    const { top, height } = section.current.getBoundingClientRect();
    const distance = height - window.innerHeight;
    window.scrollTo({
      top: window.scrollY + top - NAV + (distance * (i + 0.5)) / layers.length,
      behavior: scrollBehavior,
    });
  };

  return (
    <section className="build" id="build" ref={section}>
      <div className="build__pin">
        <div className="wrap build__grid">
          <div>
            <h2>Scroll to take a product apart</h2>
            <div className="build__steps">
              {layers.map((layer, i) => (
                <button
                  key={layer.name}
                  className={i === active ? "is-on" : ""}
                  aria-current={i === active}
                  onClick={() => goTo(i)}
                >
                  <strong>{layer.name}</strong>
                  <span>
                    <span>{layer.text}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="build__scene" aria-hidden="true">
            <div className="build__stack" ref={stack}>
              {layers.map((layer, i) => (
                <div key={layer.name} className={`build__layer ${i === active ? "is-on" : ""}`}>
                  {drawings[i]}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
