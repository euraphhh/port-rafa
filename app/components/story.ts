import type gsapType from "gsap";
import type { ScrollTrigger as ST } from "gsap/ScrollTrigger";
import type { SplitText as SPT } from "gsap/SplitText";

/**
 * O storytelling do site inteiro. Fica num arquivo separado e sem React para poder
 * ser reaproveitado na prévia estática. Só roda quando o sistema não pede menos movimento.
 */
export function buildStory(gsap: typeof gsapType, ScrollTrigger: typeof ST, SplitText: typeof SPT, root: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => Array.from(root.querySelectorAll<T>(s));
  const mm = gsap.matchMedia(root);

  mm.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    },
    (ctx) => {
      const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
      if (!motion) return;

      // 1. Chegada: a foto se abre de baixo para cima, o ramo se desenha, o nome sobe.
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .fromTo("[data-hero-photo]", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.out", clearProps: "clipPath" }, 0)
        .from("[data-hero-photo] img", { scale: 1.25, duration: 1.8, ease: "expo.out" }, 0);
      const stem = q<SVGPathElement>("[data-stem]")[0];
      if (stem) {
        const len = stem.getTotalLength();
        intro.fromTo(stem, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: "power1.inOut" }, 0.5);
      }
      intro.from("[data-sprig] .lf", { scale: 0, transformOrigin: "50% 100%", duration: 0.7, stagger: 0.18, ease: "back.out(1.7)" }, 0.9);

      SplitText.create("[data-hero-title]", {
        type: "chars,words",
        mask: "words",
        autoSplit: true,
        onSplit: (self) => intro.from(self.chars, { yPercent: 110, duration: 1, stagger: 0.035 }, 0.35),
      });
      SplitText.create("[data-hero-quote]", {
        type: "words",
        autoSplit: true,
        onSplit: (self) => intro.from(self.words, { autoAlpha: 0, y: 14, filter: "blur(6px)", duration: 0.7, stagger: 0.05 }, 1),
      });
      intro.from("[data-hero-fade]", { autoAlpha: 0, y: 16, duration: 0.8, stagger: 0.15 }, 0.6);

      // Fotos: abrem com máscara ao entrar e têm um leve parallax enquanto rolam.
      q("[data-reveal-photo]").forEach((frame) => {
        gsap.fromTo(frame, { clipPath: "inset(18% 12% 18% 12%)" }, {
          clipPath: "inset(0% 0% 0% 0%)",
          clearProps: "clipPath",
          duration: 1.3,
          ease: "expo.out",
          scrollTrigger: { trigger: frame, start: "top 85%" },
        });
      });
      q("[data-parallax-img]").forEach((img) => {
        gsap.set(img, { scale: 1.15 });
        gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // 2. A frase de "Quem sou eu" acende palavra por palavra conforme a leitura.
      SplitText.create("[data-scrub-text]", {
        type: "words",
        autoSplit: true,
        onSplit: (self) =>
          gsap.fromTo(self.words, { opacity: 0.18 }, {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: "[data-scrub-text]", start: "top 80%", end: "bottom 45%", scrub: true },
          }),
      });

      // Entradas suaves de texto.
      ScrollTrigger.batch(q("[data-reveal]"), {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.from(els, { autoAlpha: 0, y: 28, duration: 0.9, stagger: 0.12, ease: "power2.out", overwrite: true }),
      });

      // 3. Valores: a seção fica fixa e os cartões se empilham, no celular e no desktop.
      const cards = q("[data-value]");
      const stage = q("[data-values-stage]")[0];
      if (stage && cards.length > 1) {
        const h = Math.max(...cards.map((c) => c.offsetHeight));
        const side = desktop ? 28 : 20;
        gsap.set(stage, { height: h + 40, display: "block", overflow: "hidden" });
        gsap.set(cards, { position: "absolute", left: side, right: side, top: 20, maxWidth: "64rem", marginInline: "auto", minHeight: h });
        gsap.set(cards.slice(1), { yPercent: 120, rotate: 3 });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: "[data-values]", start: desktop ? "top top" : "top 64px", end: `+=${cards.length * 80}%`, pin: true, scrub: 0.6, anticipatePin: 1 },
        });
        cards.slice(1).forEach((card, i) => {
          tl.to(card, { yPercent: 0, rotate: 0, ease: "power1.inOut" }, i).to(cards[i], { scale: 0.92, yPercent: -4, ease: "power1.inOut" }, i);
        });
        tl.to({}, { duration: 0.3 });
      }

      // 4. A linha da trajetória cresce e cada etapa brota quando a linha chega nela.
      gsap.fromTo("[data-journey-fill]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-journey]", start: "top 70%", end: "bottom 60%", scrub: true } });
      q("[data-journey-item]").forEach((item) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: item, start: "top 75%" } });
        tl.from(item.querySelector("[data-journey-dot]"), { scale: 0, rotate: -120, duration: 0.6, ease: "back.out(2)" })
          .from(Array.from(item.children).slice(1), { autoAlpha: 0, x: -24, duration: 0.7, stagger: 0.08, ease: "power2.out" }, 0.1);
      });

      // 5. Cursos entram em sequência.
      gsap.from("[data-course]", { autoAlpha: 0, y: 14, duration: 0.5, stagger: 0.07, ease: "power2.out", scrollTrigger: { trigger: "[data-course]", start: "top 88%" } });

      // 6. A flor desabrocha e gira devagar.
      const flower = { trigger: "[data-flower]", start: "top 85%" };
      gsap.from("[data-petal]", { scale: 0, transformOrigin: "50% 50%", duration: 0.9, stagger: 0.1, ease: "back.out(1.8)", scrollTrigger: flower });
      gsap.from("[data-core]", { scale: 0, transformOrigin: "50% 50%", duration: 0.6, delay: 0.5, scrollTrigger: flower });
      gsap.to("[data-flower]", { rotate: 90, ease: "none", scrollTrigger: { trigger: "[data-flower]", start: "top bottom", end: "bottom top", scrub: true } });
    }
  );

  return mm;
}
