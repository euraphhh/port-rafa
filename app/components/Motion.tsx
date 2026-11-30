"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { buildStory } from "./story";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/** Camada de animação. O conteúdo vem renderizado do servidor e é legível sem JavaScript. */
export default function Motion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = buildStory(gsap, ScrollTrigger, SplitText, root.current!, Lenis);
    return () => mm.revert();
  }, { scope: root });

  return <div ref={root}>{children}</div>;
}
