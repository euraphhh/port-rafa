import Image from "next/image";
import Sprig from "./components/Sprig";
import Flower from "./components/Flower";
import Motion from "./components/Motion";
import { perfil, sobre, valores, trajetoria, formacao, virada, convite } from "./content";

import fotoHero from "@/public/images/rafa/banco-sorriso.webp";
import fotoSobre from "@/public/images/rafa/banco-perfil.webp";
import fotoCaminhada from "@/public/images/rafa/caminhada.webp";
import fotoContato from "@/public/images/rafa/campo.webp";

const corValor = { sage: "bg-sage", butter: "bg-butter", rose: "bg-rose" } as const;

/*
 * Cada <section data-scene> é uma cena. Sem JavaScript (ou com "menos movimento"
 * ligado no sistema) elas aparecem como seções normais. Com movimento, a classe
 * html.js-story transforma cada cena em tela cheia e o story.ts conduz a rolagem.
 */
export default function Page() {
  return (
    <Motion>
      <header className="no-print fixed inset-x-0 top-0 z-50 bg-paper/70 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <a href="#inicio" className="display text-lg">Rafaela Santana</a>
          <a href={perfil.curriculo} target="_blank" rel="noopener" className="pill !min-h-10 !px-4 !py-1.5 text-sm">
            Currículo
          </a>
        </div>
      </header>

      {/* ramo de progresso na lateral */}
      <div className="story-progress no-print" aria-hidden="true"><span data-progress /></div>

      <main>
        {/* CENA 1 · A janela que se abre */}
        <section id="inicio" data-scene="open" className="scene-open relative pt-20 pb-20">
          <div className="wrap grid items-center gap-8 md:grid-cols-[1.15fr_.85fr] md:gap-16">
            <div className="open-media frame relative order-first aspect-[5/4] w-full md:order-last md:aspect-[4/5]" data-open-media>
              <Image src={fotoHero} alt="Rafaela sorrindo, sentada num banco de praça cercada de plantas" fill priority sizes="100vw" placeholder="blur" />
              <span className="open-shade" data-open-shade />
            </div>
            <div className="open-text min-w-0" data-open-text>
              <p className="eyebrow" data-hero-fade>{perfil.papel}</p>
              <h1 className="display mt-5 text-[clamp(3.2rem,11vw,7rem)] font-[350]" data-hero-title>{perfil.nome}</h1>
              <p className="display mt-7 max-w-[24ch] text-[clamp(1.45rem,3.4vw,2.1rem)] leading-snug text-butter" data-hero-quote>
                {perfil.frase}
              </p>
              <div className="hero-cta mt-10 flex flex-wrap gap-3" data-hero-fade>
                <a href={perfil.instagram.url} target="_blank" rel="noopener" className="pill solid">{perfil.instagram.handle}</a>
                <a href="#conversar" className="pill">Vamos conversar</a>
              </div>
            </div>
          </div>
          <p className="open-hint" aria-hidden="true" data-open-hint>role devagar</p>
        </section>

        {/* CENA 2 · A frase que se lê sozinha */}
        <section id="sobre" data-scene="about" className="border-t border-line py-24 md:py-36">
          <div className="wrap">
            <p className="eyebrow" data-reveal>Quem sou eu</p>
            <p className="display mt-8 max-w-[22ch] text-[clamp(2.1rem,5.6vw,4.4rem)]" data-scrub-text>{sobre.destaque}</p>
          </div>
          <div className="wrap mt-16 grid gap-12 md:mt-24 md:grid-cols-[.8fr_1.2fr] md:gap-20">
            <div className="frame soft relative aspect-[4/5] w-full max-w-sm" data-reveal-photo>
              <Image src={fotoSobre} alt="Rafaela sorrindo, de suéter verde, num banco de praça" fill sizes="(min-width: 768px) 30vw, 100vw" placeholder="blur" data-parallax-img />
            </div>
            <div className="grid content-center gap-5 text-lg text-muted">
              {sobre.paragrafos.map((p) => (
                <p key={p} className="max-w-[58ch]" data-reveal>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* CENA 3 · Três cores, três valores */}
        <section id="valores" data-scene="values" className="scene-values border-t border-line py-20">
          <p className="eyebrow values-label wrap">O que me move</p>
          <div className="values-stage wrap mt-8 grid gap-4">
            {valores.map((v, i) => (
              <article key={v.nome} data-value data-color={v.hex} className={`value ${corValor[v.cor]} rounded-[2rem] p-8 text-deep md:p-14`}>
                <span className="value-count text-sm opacity-70">{String(i + 1).padStart(2, "0")} / 03</span>
                <h2 className="display value-name mt-2 text-[clamp(3rem,10vw,6rem)]" data-value-name>{v.nome}</h2>
                <p className="value-text mt-4 max-w-[34ch] text-lg md:text-2xl" data-value-text>{v.texto}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CENA 4 · A caminhada */}
        <section id="trajetoria" data-scene="walk" className="scene-walk border-t border-line pb-24">
          <div className="walk-media frame soft relative mx-auto aspect-[4/3] w-[calc(100%-40px)] max-w-[76rem] md:aspect-[21/9]">
            <Image src={fotoCaminhada} alt="Rafaela caminhando ao pôr do sol e olhando para trás, sorrindo" fill sizes="100vw" placeholder="blur" data-walk-img />
            <span className="walk-shade" />
          </div>
          <div className="walk-head wrap mt-14">
            <p className="eyebrow">Minha trajetória</p>
            <h2 className="display mt-4 text-[clamp(2.2rem,5vw,3.6rem)]">Crescer dentro de casa</h2>
          </div>
          <div className="walk-body wrap mt-10">
            <span className="walk-line" aria-hidden="true"><span data-walk-line /></span>
            <ol className="walk-steps grid gap-10">
              {trajetoria.map((t) => (
                <li key={t.cargo} data-step className="walk-step">
                  <p className="text-sm tracking-wide text-butter">{t.periodo}</p>
                  <h3 className="display mt-1 text-[clamp(1.8rem,4.5vw,3.2rem)]">{t.cargo}</h3>
                  <p className="mt-1 font-medium text-sage">{t.lugar}</p>
                  <p className="mt-3 max-w-[52ch] text-muted">{t.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CENA 5 · A virada de rumo */}
        <section id="rumo" data-scene="turn" className="scene-turn border-t border-line py-24 md:py-36">
          <Sprig className="turn-leaf turn-leaf-1" />
          <Sprig className="turn-leaf turn-leaf-2" />
          <Sprig className="turn-leaf turn-leaf-3" />
          <div className="turn-inner wrap grid gap-14">
            <p className="display max-w-[16ch] text-[clamp(2.4rem,7vw,5.5rem)]" data-turn-a>{virada.antes}</p>
            <div data-turn-b>
              <p className="eyebrow">{virada.rotulo}</p>
              <p className="display turn-word mt-2 text-[clamp(3.6rem,15vw,11rem)] text-butter" data-turn-word>{virada.palavra}</p>
              <p className="mt-6 max-w-[46ch] text-lg text-muted md:text-xl" data-turn-text>{virada.texto}</p>
            </div>
          </div>
        </section>

        {/* CENA 6 · Formação (respiro) */}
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

        {/* CENA 7 · Convite final */}
        <section id="conversar" data-scene="invite" className="scene-invite border-t border-line py-24 md:py-36">
          <div className="wrap grid items-center gap-12 md:grid-cols-[1.1fr_.9fr] md:gap-20">
            <div className="invite-text min-w-0" data-invite-text>
              <p className="eyebrow">Vamos conversar</p>
              <h2 className="display mt-6 text-[clamp(2.6rem,7vw,5rem)]">{convite.titulo}</h2>
              <p className="mt-6 max-w-[44ch] text-lg">{convite.texto}</p>
              <div className="mt-10 grid gap-3 sm:flex sm:flex-wrap">
                <a href={perfil.instagram.url} target="_blank" rel="noopener" className="pill solid justify-center">Instagram</a>
                <a href={perfil.linkedin} target="_blank" rel="noopener" className="pill justify-center">LinkedIn</a>
                <a href={`mailto:${perfil.email}`} className="pill justify-center break-all">{perfil.email}</a>
                <a href={perfil.curriculo} target="_blank" rel="noopener" className="pill justify-center">Currículo em PDF</a>
              </div>
            </div>
            <div className="invite-media frame relative aspect-[4/5] w-full" data-invite-media>
              <Image src={fotoContato} alt="Rafaela de suéter rosa, encostada num muro em frente a um campo" fill sizes="100vw" placeholder="blur" />
              <span className="invite-shade" />
            </div>
          </div>
          <Flower className="invite-flower" />
        </section>
      </main>

      <footer className="border-t border-line py-10 text-sm text-muted">
        <div className="wrap flex flex-col gap-2 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Rafaela Santana · {perfil.local}</p>
          <p>Desenvolvido por <a className="underline underline-offset-4" href="https://github.com/euraphhh">Raphael Xavier</a></p>
        </div>
      </footer>
    </Motion>
  );
}
