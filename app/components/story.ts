import type gsapType from "gsap";
import type { ScrollTrigger as ST } from "gsap/ScrollTrigger";
import type { SplitText as SPT } from "gsap/SplitText";

import type LenisType from "lenis";
type LenisCtor = typeof LenisType;

/**
 * O storytelling do site: sete cenas conduzidas pela rolagem.
 * Fica sem React para ser reaproveitado na prévia estática.
 * O layout de tela cheia vem do CSS (html.js-story); aqui fica só o movimento.
 */
export function buildStory(
  gsap: typeof gsapType,
  ScrollTrigger: typeof ST,
  SplitText: typeof SPT,
  root: HTMLElement,
  Lenis?: LenisCtor
) {
  const html = document.documentElement;
  const q = <T extends Element = HTMLElement>(s: string, el: ParentNode = root) => Array.from(el.querySelectorAll<T>(s));
  const one = <T extends Element = HTMLElement>(s: string, el: ParentNode = root) => el.querySelector<T>(s)!;
  const mm = gsap.matchMedia(root);

  mm.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    },
    (ctx) => {
      const { motion, desktop: D } = ctx.conditions as { motion: boolean; desktop: boolean };
      if (!motion) {
        html.classList.remove("js-story");
        return;
      }
      html.classList.add("js-story");
      (window as unknown as { __storyReady: boolean }).__storyReady = true;
      ScrollTrigger.refresh();

      // Rolagem suave só no desktop; no celular a nativa já é boa.
      let lenis: InstanceType<LenisCtor> | undefined;
      let tick: ((t: number) => void) | undefined;
      if (D && Lenis) {
        lenis = new Lenis({ lerp: 0.09, anchors: true });
        lenis.on("scroll", ScrollTrigger.update);
        tick = (t: number) => lenis!.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
      }

      const len = (D ? 1 : 0.75); // cenas mais curtas no celular
      const pinCfg = (trigger: Element, dist: number) => ({ trigger, start: "top top", end: `+=${dist * len * 100}%`, pin: true, scrub: 1, anticipatePin: 1 });

      // Progresso
      gsap.to("[data-progress]", { scaleY: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      /* ---------- CENA 1 · a janela que se abre ---------- */
      const open = one('[data-scene="open"]');
      const media = one("[data-open-media]", open);
      const winOpen = D ? "inset(14% 6% 14% 56% round 999px 999px 32px 32px)" : "inset(58% 6% 7% 6% round 999px 999px 26px 26px)";
      const winClosed = D ? "inset(86% 6% 14% 56% round 999px 999px 32px 32px)" : "inset(93% 6% 7% 6% round 999px 999px 26px 26px)";
      const winFull = "inset(0% 0% 0% 0% round 0px 0px 0px 0px)";

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .fromTo(media, { clipPath: winClosed }, { clipPath: winOpen, duration: 1.5, ease: "expo.out" }, 0.2)
        .fromTo(q("img", media), { scale: 1.35, xPercent: D ? 24 : 0, yPercent: D ? 0 : 24 }, { scale: 1.12, xPercent: D ? 24 : 0, yPercent: D ? 0 : 24, duration: 2, ease: "expo.out" }, 0.2);
      SplitText.create("[data-hero-title]", {
        type: "chars,words",
        mask: "words",
        autoSplit: true,
        onSplit: (s) => intro.from(s.chars, { yPercent: 110, duration: 1, stagger: 0.035 }, 0.1),
      });
      SplitText.create("[data-hero-quote]", {
        type: "words",
        autoSplit: true,
        onSplit: (s) => intro.from(s.words, { autoAlpha: 0, y: 14, filter: "blur(6px)", duration: 0.7, stagger: 0.05 }, 0.8),
      });
      intro.from("[data-hero-fade]", { autoAlpha: 0, y: 16, duration: 0.8, stagger: 0.15 }, 0.5);
      intro.from("[data-open-hint]", { autoAlpha: 0, duration: 1 }, 1.6);
      gsap.to("[data-open-hint]", { y: 6, repeat: -1, yoyo: true, duration: 1.2, ease: "sine.inOut", delay: 2.6 });

      gsap
        .timeline({ scrollTrigger: pinCfg(open, 1.3) })
        .fromTo(media, { clipPath: winOpen }, { clipPath: winFull, ease: "power2.inOut", immediateRender: false }, 0)
        .to(q("img", media), { scale: 1, xPercent: 0, yPercent: 0, ease: "none" }, 0)
        .to("[data-open-text]", { yPercent: -18, autoAlpha: 0, ease: "power1.in", duration: 0.55 }, 0)
        .to("[data-open-hint]", { autoAlpha: 0, duration: 0.2 }, 0)
        .to("[data-open-shade]", { opacity: 1, ease: "none" }, 0.4);

      /* ---------- CENA 2 · a frase que se lê sozinha ---------- */
      SplitText.create("[data-scrub-text]", {
        type: "words",
        autoSplit: true,
        onSplit: (s) =>
          gsap.fromTo(s.words, { opacity: 0.15 }, {
            opacity: 1, stagger: 0.1, ease: "none",
            scrollTrigger: { trigger: "[data-scrub-text]", start: "top 82%", end: "bottom 40%", scrub: true },
          }),
      });
      q("[data-reveal-photo]").forEach((f) =>
        gsap.fromTo(f, { clipPath: "inset(18% 12% 18% 12%)" }, { clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath", duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: f, start: "top 85%" } })
      );
      q("[data-parallax-img]").forEach((img) => {
        gsap.set(img, { scale: 1.15 });
        gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      ScrollTrigger.batch(q("[data-reveal]"), {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.from(els, { autoAlpha: 0, y: 28, duration: 0.9, stagger: 0.12, ease: "power2.out", overwrite: true }),
      });

      /* ---------- CENA 3 · três cores, três valores ---------- */
      const values = one('[data-scene="values"]');
      const cards = q("[data-value]", values);
      const colors = cards.map((c) => c.dataset.color!);
      gsap.set(values, { backgroundColor: colors[0] });
      gsap.set(cards.slice(1), { autoAlpha: 0 });
      const vt = gsap.timeline({ scrollTrigger: pinCfg(values, cards.length * 1.1) });
      cards.forEach((card, i) => {
        const name = one("[data-value-name]", card);
        const split = SplitText.create(name, { type: "chars", mask: "chars" });
        const rest = [one("[data-value-text]", card), one(".value-count", card)];
        if (i > 0) {
          const prev = cards[i - 1];
          vt.to(prev, { autoAlpha: 0, y: -60, duration: 0.5, ease: "power2.in" })
            .to(values, { backgroundColor: colors[i], duration: 0.6, ease: "none" }, "<")
            .set(card, { autoAlpha: 1 });
        }
        vt.from(split.chars, { yPercent: 110, duration: 0.6, stagger: 0.04, ease: "power3.out" }, i ? ">-0.1" : 0)
          .from(rest, { autoAlpha: 0, y: 24, duration: 0.4, stagger: 0.1 }, "<+0.3")
          .to({}, { duration: 0.7 }); // pausa para ler
      });

      /* ---------- CENA 4 · a caminhada ---------- */
      const walk = one('[data-scene="walk"]');
      const steps = q("[data-step]", walk);
      gsap.set(steps.slice(1), { autoAlpha: 0 });
      const wt = gsap.timeline({ scrollTrigger: pinCfg(walk, steps.length * 1) });
      wt.fromTo("[data-walk-img]", { scale: 1.02 }, { scale: 1.2, ease: "none", duration: steps.length * 1.4 }, 0)
        .fromTo("[data-walk-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", duration: steps.length * 1.4 }, 0)
        .from(".walk-head", { autoAlpha: 0, y: -20, duration: 0.4 }, 0)
        .from(Array.from(steps[0].children), { autoAlpha: 0, y: 30, stagger: 0.08, duration: 0.4 }, 0.1);
      steps.slice(1).forEach((step, i) => {
        const at = (i + 1) * 1.4;
        wt.to(steps[i], { autoAlpha: 0, y: -30, duration: 0.35 }, at - 0.3)
          .set(step, { autoAlpha: 1 }, at)
          .from(Array.from(step.children), { autoAlpha: 0, y: 30, stagger: 0.08, duration: 0.4 }, at);
      });

      /* ---------- CENA 5 · a virada ---------- */
      const turn = one('[data-scene="turn"]');
      const a = one("[data-turn-a]", turn);
      const b = one("[data-turn-b]", turn);
      const aSplit = SplitText.create(a, { type: "words" });
      const wSplit = SplitText.create("[data-turn-word]", { type: "chars", mask: "chars" });
      gsap.set(b, { autoAlpha: 0 });
      const stems = q<SVGPathElement>("[data-stem]", turn);
      stems.forEach((p) => gsap.set(p, { strokeDasharray: p.getTotalLength(), strokeDashoffset: p.getTotalLength() }));
      gsap.set(q(".lf", turn), { scale: 0, transformOrigin: "50% 100%" });
      gsap
        .timeline({ scrollTrigger: pinCfg(turn, 1.8) })
        .fromTo(aSplit.words, { opacity: 0.12 }, { opacity: 1, stagger: 0.12, duration: 0.3 })
        .to({}, { duration: 0.4 })
        .to(a, { autoAlpha: 0, y: -50, duration: 0.4, ease: "power2.in" })
        .to(turn, { backgroundColor: "#152018", duration: 0.6 }, "<")
        .set(b, { autoAlpha: 1 })
        .from(wSplit.chars, { yPercent: 110, stagger: 0.05, duration: 0.6, ease: "power3.out" })
        .from("[data-turn-word]", { scale: 0.8, transformOrigin: "0% 100%", duration: 0.9, ease: "power2.out" }, "<")
        .to(stems, { strokeDashoffset: 0, duration: 0.9, stagger: 0.1, ease: "none" }, "<")
        .to(q(".lf", turn), { scale: 1, duration: 0.5, stagger: 0.04, ease: "back.out(1.8)" }, "<+0.3")
        .from([one(".eyebrow", b), one("[data-turn-text]", b)], { autoAlpha: 0, y: 20, duration: 0.5, stagger: 0.1 }, "<")
        .to({}, { duration: 0.6 });

      /* ---------- CENA 6 · formação ---------- */
      gsap.from("[data-course]", { autoAlpha: 0, y: 14, duration: 0.5, stagger: 0.07, ease: "power2.out", scrollTrigger: { trigger: "[data-course]", start: "top 88%" } });

      /* ---------- CENA 7 · convite ---------- */
      const invite = one('[data-scene="invite"]');
      const card = D ? "inset(14% 22% 14% 22% round 40px)" : "inset(16% 8% 16% 8% round 32px)";
      gsap
        .timeline({ scrollTrigger: pinCfg(invite, 1.2) })
        .fromTo("[data-invite-media]", { clipPath: card }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1, ease: "power2.inOut" })
        .fromTo("[data-invite-media] img", { scale: 1.2 }, { scale: 1, duration: 1, ease: "power2.out" }, 0)
        .from(Array.from(one("[data-invite-text]", invite).children), { autoAlpha: 0, y: 40, stagger: 0.12, duration: 0.5 }, 0.6)
        .from(q("[data-petal]", invite), { scale: 0, transformOrigin: "50% 50%", stagger: 0.08, duration: 0.5, ease: "back.out(1.8)" }, 0.7)
        .from(q("[data-core]", invite), { scale: 0, transformOrigin: "50% 50%", duration: 0.4 }, 1.1)
        .to("[data-flower]", { rotate: 60, duration: 1.4, ease: "none" }, 0.7);

      ScrollTrigger.refresh();

      return () => {
        if (tick) gsap.ticker.remove(tick);
        lenis?.destroy();
      };
    }
  );

  return mm;
}
