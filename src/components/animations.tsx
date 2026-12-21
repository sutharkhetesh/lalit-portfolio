"use client";

import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Animations() {
  const path = usePathname();
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = document.querySelector("[data-hero]");
      if (hero) {
        gsap.from(hero.querySelectorAll("[data-hero-copy]"), { y: 22, duration: .7, stagger: .1, ease:"power2.out", clearProps:"all" });
        gsap.from(hero.querySelectorAll("[data-hero-image]"), { clipPath:"inset(0 0 10% 0)", duration:1.1, ease:"power3.out", clearProps:"clipPath" });
      }
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(element => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        gsap.from(element, { y: 24, duration:.85, ease:"power2.out", scrollTrigger:{trigger:element,start:"top 92%",once:true},clearProps:"all" });
      });
    });
    return () => media.revert();
  }, { dependencies:[path], revertOnUpdate:true });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    let cleanup = () => {};
    function setup() {
      cleanup();
      if (!media.matches) return;
      const lenis = new Lenis({duration: 1, anchors:true, smoothWheel:true});
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time:number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      cleanup = () => {gsap.ticker.remove(tick); lenis.destroy();};
    }
    setup();
    media.addEventListener("change",setup);
    return () => {media.removeEventListener("change",setup);cleanup();};
  }, []);
  return null;
}
