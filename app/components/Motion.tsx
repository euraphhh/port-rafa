"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * Toda a camada de animação do site. O conteúdo é renderizado no servidor e fica
 * legível sem JavaScript. Aqui só acrescentamos o movimento, e nada roda para quem
 * pediu menos movimento no sistema (prefers-reduced-motion).
 */
export default function Motion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
          if (!motion) return;

          // 1. Chegada: o ramo se desenha, as folhas brotam, o nome e a frase surgem.
          const stem = root.current!.querySelector<SVGPathElement>("[data-stem]");
          const len = stem?.getTotalLength() ?? 0;
          const intro = gsap.timeline({ defaults: { ease: "power2.out" } });
          if (stem) {
            intro.fromTo(stem, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.8, ease: "power1.inOut" }, 0);
          }
          intro.from("[data-sprig] .lf", { scale: 0, transformOrigin: "50% 100%", duration: 0.7, stagger: 0.2, ease: "back.out(1.6)" }, 0.5);

          SplitText.create("[data-hero-title]", {
            type: "words",
            mask: "words",
            autoSplit: true,
            onSplit: (self) =>
              intro.from(self.words, { yPercent: 100, duration: 1.1, stagger: 0.15, ease: "power3.out" }, 0.15),
          });
          SplitText.create("[data-hero-quote]", {
            type: "words",
            autoSplit: true,
            onSplit: (self) => intro.from(self.words, { autoAlpha: 0, y: 12, duration: 0.6, stagger: 0.05 }, 0.8),
          });
          intro.from("[data-hero-fade]", { autoAlpha: 0, y: 14, duration: 0.8, stagger: 0.15 }, 0.4);

          // Entradas suaves ao rolar.
          ScrollTrigger.batch("[data-reveal]", {
            start: "top 88%",
            once: true,
            onEnter: (els) => gsap.from(els, { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.12, ease: "power2.out", overwrite: true }),
          });

          // 4. A linha da trajetória cresce com o scroll.
          gsap.fromTo(
            "[data-journey-fill]",
            { scaleY: 0 },
            { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-journey]", start: "top 75%", end: "bottom 55%", scrub: true } }
          );

          // 6. A flor desabrocha no contato.
          gsap.from("[data-petal]", {
            scale: 0,
            transformOrigin: "50% 50%",
            duration: 0.8,
            stagger: 0.1,
            ease: "back.out(1.8)",
            scrollTrigger: { trigger: "[data-flower]", start: "top 85%" },
          });
          gsap.from("[data-core]", { scale: 0, transformOrigin: "50% 50%", duration: 0.6, delay: 0.5, scrollTrigger: { trigger: "[data-flower]", start: "top 85%" } });

          // 3. Valores: no desktop, a seção fica fixa e os cartões se empilham.
          //    No celular eles só aparecem em sequência (mais leve e sem prender a rolagem).
          if (desktop) {
            const cards = gsap.utils.toArray<HTMLElement>("[data-value]");
            const stage = root.current!.querySelector<HTMLElement>("[data-values-stage]");
            if (stage && cards.length > 1) {
              const h = Math.max(...cards.map((c) => c.offsetHeight));
              gsap.set(stage, { height: h + 80, display: "block", overflow: "hidden" });
              gsap.set(cards, { position: "absolute", left: 20, right: 20, top: 40, maxWidth: "64rem", marginInline: "auto", minHeight: h });
              gsap.set(cards.slice(1), { yPercent: 115 });
              const tl = gsap.timeline({
                scrollTrigger: { trigger: "[data-values]", start: "top top", end: `+=${cards.length * 70}%`, pin: true, scrub: 0.6 },
              });
              cards.slice(1).forEach((card, i) => {
                tl.to(card, { yPercent: 0, ease: "none" }, i).to(cards[i], { scale: 0.94, ease: "none" }, i);
              });
            }
          } else {
            gsap.from("[data-value]", {
              autoAlpha: 0,
              y: 30,
              duration: 0.8,
              stagger: 0.15,
              ease: "power2.out",
              scrollTrigger: { trigger: "[data-values-stage]", start: "top 85%" },
            });
          }
        }
      );
    },
    { scope: root }
  );

  return <div ref={root}>{children}</div>;
}
