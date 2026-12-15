"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
  Progressive enhancement for the server-rendered home page: content is fully readable
  without this component. Pinning and scrubbing run only on desktop with motion allowed.
*/
export function ScrollScenes() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1024px)" }, context => {
      const { motion, desktop } = context.conditions as { motion: boolean; desktop: boolean };
      if (!motion) return;
      let cleanup = () => {};

      // Subtle hero transition on desktop scroll without obscuring content prematurely.
      const hero = document.querySelector("[data-hero]");
      if (hero && desktop) {
        gsap
          .timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 } })
          .to("[data-hero] .hero-copy", { yPercent: -12, opacity: 0.3, ease: "none" }, 0)
          .to("[data-hero] .hero-visual", { yPercent: 10, scale: 0.94, ease: "none" }, 0);
      }

      // Pinned horizontal project gallery (desktop only; mobile & tablet keep natural vertical scroll).
      const gallery = document.querySelector<HTMLElement>("[data-gallery]");
      const track = gallery?.querySelector<HTMLElement>(".gallery-track");
      if (desktop && gallery && track) {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: gallery,
            start: "center center",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        // Keep keyboard focus visible: scroll to the panel that receives focus.
        const onFocus = (event: FocusEvent) => {
          const st = tween.scrollTrigger;
          const panel = (event.target as HTMLElement).closest<HTMLElement>(".panel, .panel-end");
          if (!st || !panel || distance() === 0) return;
          const progress = Math.min(
            1,
            Math.max(0, (panel.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft)) / distance()),
          );
          window.scrollTo({ top: st.start + progress * (st.end - st.start), behavior: "auto" });
        };
        track.addEventListener("focusin", onFocus);
        cleanup = () => track.removeEventListener("focusin", onFocus);
      }

      // Section entrances.
      gsap.set("[data-reveal]", { opacity: 0, y: 28 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: batch =>
          gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, stagger: 0.07, ease: "power3.out", overwrite: true }),
      });

      // Engineering approach timeline.
      const steps = document.querySelector<HTMLElement>("[data-steps]");
      if (steps) {
        steps.classList.add("is-enhanced");
        gsap.fromTo(
          steps.querySelector(".steps-rail i"),
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: steps, start: "top 60%", end: "bottom 60%", scrub: true },
          },
        );
        steps.querySelectorAll(".step").forEach(step =>
          ScrollTrigger.create({
            trigger: step,
            start: "top 62%",
            end: "bottom 38%",
            toggleClass: "is-active",
          }),
        );
      }

      // Career timeline progress and contact gradient drift.
      const career = document.querySelector<HTMLElement>("[data-career]");
      if (career) {
        gsap.fromTo(
          career.querySelector(".career-rail i"),
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: career, start: "top 70%", end: "bottom 70%", scrub: true },
          },
        );
      }

      const glow = document.querySelector("[data-glow]");
      if (glow) {
        gsap.fromTo(
          glow,
          { xPercent: -10, yPercent: 5 },
          {
            xPercent: 10,
            yPercent: -5,
            ease: "none",
            scrollTrigger: { trigger: glow.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      }

      return () => {
        cleanup();
        steps?.classList.remove("is-enhanced");
      };
    });

    return () => mm.revert();
  });

  return null;
}
