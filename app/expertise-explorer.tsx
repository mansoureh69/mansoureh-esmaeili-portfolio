"use client";

import { useState, type CSSProperties } from "react";
import { MotionConfig, motion } from "framer-motion";
import { expertise } from "./data";

const tones: Record<string, string> = {
  mint: "var(--mint)",
  pink: "var(--pink)",
  blue: "var(--blue)",
};

export function ExpertiseExplorer() {
  const [active, setActive] = useState(0);
  const select = (next: number) => {
    setActive(next);
    document.getElementById(`exp-tab-${next}`)?.focus();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="exp-layout">
        <div className="exp-index" role="tablist" aria-label="Areas of expertise" aria-orientation="vertical">
          {expertise.map((item, index) => (
            <button
              key={item.id}
              id={`exp-tab-${index}`}
              className="exp-tab"
              role="tab"
              type="button"
              style={{ "--tone": tones[item.tone] } as CSSProperties}
              aria-selected={active === index}
              aria-controls={`exp-panel-${index}`}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onPointerEnter={event => {
                if (event.pointerType === "mouse") setActive(index);
              }}
              onKeyDown={event => {
                const n = expertise.length;
                const map: Record<string, number> = {
                  ArrowDown: (active + 1) % n,
                  ArrowRight: (active + 1) % n,
                  ArrowUp: (active + n - 1) % n,
                  ArrowLeft: (active + n - 1) % n,
                  Home: 0,
                  End: n - 1,
                };
                if (event.key in map) {
                  event.preventDefault();
                  select(map[event.key]);
                }
              }}
            >
              <span className="n">0{index + 1}</span>
              <span className="t">{item.title}</span>
              <span className="dot" />
            </button>
          ))}
        </div>

        {/* All panels stay in the HTML so every technology is readable without interaction. */}
        {expertise.map((item, index) => {
          const open = active === index;
          const body = (
            <>
              <h3>{item.title}</h3>
              <p>{item.builds}</p>

              <p className="exp-label">Production experience</p>
              <ul className="exp-core">
                {item.production.map((tool, i) => (
                  <motion.li
                    key={tool}
                    initial={open ? { opacity: 0, scale: 0.94 } : false}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.03 * i }}
                  >
                    {tool}
                  </motion.li>
                ))}
              </ul>

              <p className="exp-label">Independent projects &amp; currently exploring</p>
              <ul className="exp-core exp-exploring">
                {item.exploring.map((tool, i) => (
                  <motion.li
                    key={tool}
                    initial={open ? { opacity: 0, scale: 0.94 } : false}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.03 * (item.production.length + i) }}
                  >
                    {tool}
                  </motion.li>
                ))}
              </ul>

              <p className="supporting">
                <strong>Where I’ve applied it:</strong> {item.applied}
              </p>
            </>
          );

          return (
            <div
              key={item.id}
              id={`exp-panel-${index}`}
              className="exp-panel"
              role="tabpanel"
              aria-labelledby={`exp-tab-${index}`}
              tabIndex={0}
              hidden={!open}
              style={{ "--tone": tones[item.tone], background: tones[item.tone] } as CSSProperties}
            >
              {open ? (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {body}
                </motion.div>
              ) : (
                <div>{body}</div>
              )}
            </div>
          );
        })}
      </div>
    </MotionConfig>
  );
}
