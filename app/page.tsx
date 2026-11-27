import Image from "next/image";
import Sprig from "./components/Sprig";
import Flower from "./components/Flower";
import Motion from "./components/Motion";
import { perfil, sobre, valores, trajetoria, formacao } from "./content";

import fotoHero from "@/public/images/rafa/banco-sorriso.webp";
import fotoSobre from "@/public/images/rafa/banco-perfil.webp";
import fotoCaminhada from "@/public/images/rafa/caminhada.webp";
import fotoContato from "@/public/images/rafa/campo.webp";

const corValor = { sage: "bg-sage", butter: "bg-butter", rose: "bg-rose" } as const;

export default function Page() {
  return (
    <Motion>
      {/* Topo */}
      <header className="no-print fixed inset-x-0 top-0 z-50 bg-paper/80 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <a href="#inicio" className="display text-lg">Rafaela Santana</a>
          <a href={perfil.curriculo} target="_blank" rel="noopener" className="pill !min-h-10 !px-4 !py-1.5 text-sm">
            Currículo
          </a>
        </div>
      </header>

      <main>
        {/* 1. Chegada */}
        <section id="inicio" className="relative pt-20 pb-20 md:flex md:min-h-[100svh] md:items-center md:pb-16">
          <div className="wrap grid items-center gap-8 md:grid-cols-[1.15fr_.85fr] md:gap-16">
            <div className="relative order-first md:order-last">
              <div className="frame aspect-[5/4] w-full md:aspect-[4/5]" data-hero-photo>
                <Image src={fotoHero} alt="Rafaela sorrindo, sentada num banco de praça cercada de plantas" priority sizes="(min-width: 768px) 40vw, 100vw" placeholder="blur" data-parallax-img />
              </div>
              <Sprig className="absolute -bottom-8 -left-4 w-24 md:-left-12 md:w-36" />
            </div>
            <div className="min-w-0">
              <p className="eyebrow" data-hero-fade>{perfil.papel}</p>
              <h1 className="display mt-5 text-[clamp(3.2rem,11vw,7rem)] font-[350]" data-hero-title>
                {perfil.nome}
              </h1>
              <p className="display mt-7 max-w-[24ch] text-[clamp(1.45rem,3.4vw,2.1rem)] leading-snug text-butter" data-hero-quote>
                {perfil.frase}
              </p>
              <div className="mt-10 flex flex-wrap gap-3" data-hero-fade>
                <a href={perfil.instagram.url} target="_blank" rel="noopener" className="pill solid">
                  {perfil.instagram.handle}
                </a>
                <a href="#conversar" className="pill">Vamos conversar</a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Quem sou eu */}
        <section id="sobre" className="border-t border-line py-24 md:py-36">
          <div className="wrap grid gap-12 md:grid-cols-[.9fr_1.1fr] md:gap-20">
            <div className="frame soft aspect-[4/5] w-full max-w-md" data-reveal-photo>
              <Image src={fotoSobre} alt="Rafaela sorrindo, de suéter verde, num banco de praça" sizes="(min-width: 768px) 35vw, 100vw" placeholder="blur" data-parallax-img />
            </div>
            <div className="min-w-0 self-center">
              <p className="eyebrow" data-reveal>Quem sou eu</p>
              <p className="display mt-6 text-[clamp(1.8rem,4vw,2.8rem)]" data-scrub-text>{sobre.destaque}</p>
              <div className="mt-10 grid gap-5 text-lg text-muted">
                {sobre.paragrafos.map((p) => (
                  <p key={p} className="max-w-[60ch]" data-reveal>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. O que me move */}
        <section id="valores" className="overflow-hidden border-t border-line" data-values>
          <div className="wrap pt-20 md:pt-28">
            <p className="eyebrow" data-reveal>O que me move</p>
          </div>
          <div className="wrap relative grid gap-4 py-8" data-values-stage>
            {valores.map((v, i) => (
              <article
                key={v.nome}
                data-value
                className={`${corValor[v.cor]} flex min-h-[340px] flex-col justify-end rounded-[2rem] p-8 text-deep md:min-h-[440px] md:p-16`}
                style={{ zIndex: i + 1 }}
              >
                <span className="text-sm opacity-70">{String(i + 1).padStart(2, "0")} / 03</span>
                <h2 className="display mt-2 text-[clamp(2.8rem,9vw,6rem)]">{v.nome}</h2>
                <p className="mt-4 max-w-[38ch] text-lg md:text-xl">{v.texto}</p>
              </article>
            ))}
          </div>
          <div className="pb-12 md:pb-20" />
        </section>

        {/* 4. Minha trajetória */}
        <section id="trajetoria" className="border-t border-line py-24 md:py-36">
          <div className="wrap">
            <div className="frame soft aspect-[4/3] w-full md:aspect-[21/9]" data-reveal-photo>
              <Image src={fotoCaminhada} alt="Rafaela caminhando ao pôr do sol e olhando para trás, sorrindo" sizes="100vw" placeholder="blur" data-parallax-img />
            </div>
          </div>
          <div className="wrap mt-14 grid gap-12 md:mt-24 md:grid-cols-[.8fr_1.2fr] md:gap-20">
            <div className="min-w-0 md:sticky md:top-28 md:self-start">
              <p className="eyebrow" data-reveal>Minha trajetória</p>
              <h2 className="display mt-6 text-[clamp(2.2rem,5vw,3.6rem)]" data-reveal>Crescer dentro de casa</h2>
              <p className="mt-5 max-w-[40ch] text-muted" data-reveal>
                Na São Francisco Vida comecei como estagiária e fui efetivada como aplicadora terapêutica.
              </p>
            </div>
            <ol className="relative grid gap-12 pl-10" data-journey>
              <span className="absolute top-2 bottom-2 left-[7px] w-0.5 overflow-hidden rounded bg-line">
                <span className="absolute inset-0 origin-top bg-butter" data-journey-fill />
              </span>
              {trajetoria.map((t) => (
                <li key={t.cargo} className="relative" data-journey-item>
                  <span className={`leaf-dot absolute -left-10 top-1.5 ${t.atual ? "bg-butter" : "bg-sage"}`} data-journey-dot />
                  <p className="text-sm tracking-wide text-muted">{t.periodo}</p>
                  <h3 className="display mt-1 text-2xl md:text-3xl">{t.cargo}</h3>
                  <p className="mt-1 font-medium text-sage">{t.lugar}</p>
                  <p className="mt-3 max-w-[56ch] text-muted">{t.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. Formações */}
        <section id="formacao" className="border-t border-line py-24 md:py-36">
          <div className="wrap">
            <p className="eyebrow" data-reveal>Formação</p>
            <div className="mt-8 grid gap-5 md:grid-cols-[1fr_1.2fr]">
              <div className="flex flex-col rounded-[2rem] bg-rose p-8 text-deep md:p-12" data-reveal>
                <p className="text-sm opacity-75">{formacao.graduacao.periodo}</p>
                <h2 className="display mt-2 text-[clamp(2.4rem,6vw,4.2rem)]">{formacao.graduacao.curso}</h2>
                <p className="mt-2 text-lg">{formacao.graduacao.instituicao}</p>
                <p className="mt-auto pt-8 text-sm opacity-75">{formacao.graduacao.nota}</p>
              </div>
              <div className="rounded-[2rem] border border-line bg-surface p-7 md:p-9" data-reveal>
                <h3 className="display text-xl md:text-2xl">Cursos complementares</h3>
                <ul className="mt-5 divide-y divide-line">
                  {formacao.cursos.map((c) => (
                    <li key={c.titulo} className="flex items-baseline justify-between gap-4 py-3.5" data-course>
                      <span className="min-w-0">
                        <span className="block font-medium">{c.titulo}</span>
                        <span className="block text-sm text-muted">{c.instituicao}</span>
                      </span>
                      <span className="shrink-0 text-sm tabular-nums text-butter">{c.horas}h</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Vamos conversar */}
        <section id="conversar" className="border-t border-line py-24 md:py-36">
          <div className="wrap grid items-center gap-12 md:grid-cols-[1.1fr_.9fr] md:gap-20">
            <div className="min-w-0">
              <p className="eyebrow" data-reveal>Vamos conversar</p>
              <h2 className="display mt-6 text-[clamp(2.6rem,7vw,5rem)]" data-reveal>Que bom que você chegou até aqui.</h2>
              <p className="mt-6 max-w-[48ch] text-lg text-muted" data-reveal>
                Para conversar sobre oportunidades, trocar ideias ou só dizer oi, me chama por onde for mais confortável.
              </p>
              <div className="mt-10 grid gap-3 sm:flex sm:flex-wrap" data-reveal>
                <a href={perfil.instagram.url} target="_blank" rel="noopener" className="pill solid justify-center">Instagram</a>
                <a href={perfil.linkedin} target="_blank" rel="noopener" className="pill justify-center">LinkedIn</a>
                <a href={`mailto:${perfil.email}`} className="pill justify-center break-all">{perfil.email}</a>
                <a href={perfil.curriculo} target="_blank" rel="noopener" className="pill justify-center">Currículo em PDF</a>
              </div>
            </div>
            <div className="relative">
              <div className="frame aspect-[4/5] w-full" data-reveal-photo>
                <Image src={fotoContato} alt="Rafaela de suéter rosa, encostada num muro em frente a um campo" sizes="(min-width: 768px) 40vw, 100vw" placeholder="blur" data-parallax-img />
              </div>
              <Flower className="absolute -top-10 -right-2 w-28 md:-right-8 md:w-40" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-10 text-sm text-muted">
        <div className="wrap flex flex-col gap-2 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Rafaela Santana · {perfil.local}</p>
          <p>
            Desenvolvido por <a className="underline underline-offset-4" href="https://github.com/euraphhh">Raphael Xavier</a>
          </p>
        </div>
      </footer>
    </Motion>
  );
}
