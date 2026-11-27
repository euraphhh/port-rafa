import Sprig from "./components/Sprig";
import Flower from "./components/Flower";
import Motion from "./components/Motion";
import { perfil, sobre, valores, trajetoria, formacao } from "./content";

const corValor = { sage: "bg-sage", butter: "bg-butter", rose: "bg-rose" } as const;

export default function Page() {
  return (
    <Motion>
      {/* Topo */}
      <header className="no-print fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] bg-paper/85 backdrop-blur-md">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <a href="#inicio" className="display text-lg">Rafaela Santana</a>
          <a href={perfil.curriculo} target="_blank" rel="noopener" className="pill !min-h-10 !py-1.5 !px-4 text-sm">
            Currículo
          </a>
        </div>
      </header>

      <main>
        {/* 1. Chegada */}
        <section id="inicio" className="relative flex min-h-[100svh] items-center pt-24 pb-16">
          <div className="wrap grid items-center gap-10 md:grid-cols-[1.4fr_.6fr]">
            <div className="min-w-0">
              <p className="eyebrow" data-hero-fade>{perfil.papel}</p>
              <h1 className="display mt-5 text-[clamp(3.2rem,11vw,7.5rem)] font-[350]" data-hero-title>
                {perfil.nome}
              </h1>
              <p className="display mt-7 max-w-[24ch] text-[clamp(1.45rem,3.4vw,2.2rem)] leading-snug" data-hero-quote>
                {perfil.frase}
              </p>
              <div className="mt-10 flex flex-wrap gap-3" data-hero-fade>
                <a href={perfil.instagram.url} target="_blank" rel="noopener" className="pill solid">
                  {perfil.instagram.handle}
                </a>
                <a href="#conversar" className="pill">Vamos conversar</a>
              </div>
            </div>
            <Sprig className="order-first w-32 justify-self-end md:order-none md:w-full md:max-w-xs md:justify-self-center" />
          </div>
        </section>

        {/* 2. Quem sou eu */}
        <section id="sobre" className="border-t border-line py-24 md:py-36">
          <div className="wrap grid gap-12 md:grid-cols-2 md:gap-20">
            <div className="min-w-0">
              <p className="eyebrow" data-reveal>Quem sou eu</p>
              <p className="display mt-6 text-[clamp(1.8rem,4vw,3rem)]" data-reveal>{sobre.destaque}</p>
            </div>
            <div className="grid content-end gap-5 text-lg text-muted md:pt-16">
              {sobre.paragrafos.map((p) => (
                <p key={p} className="max-w-[60ch]" data-reveal>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* 3. O que me move */}
        <section id="valores" className="overflow-hidden" data-values>
          <div className="wrap pt-24 md:pt-32">
            <p className="eyebrow" data-reveal>O que me move</p>
          </div>
          <div className="wrap relative grid gap-4 py-10" data-values-stage>
            {valores.map((v, i) => (
              <article
                key={v.nome}
                data-value
                className={`${corValor[v.cor]} rounded-[2rem] p-8 text-[#26321F] md:flex md:min-h-[420px] md:flex-col md:justify-end md:p-16`}
                style={{ zIndex: i + 1 }}
              >
                <span className="text-sm opacity-70">{String(i + 1).padStart(2, "0")} / 03</span>
                <h2 className="display mt-2 text-[clamp(2.6rem,8vw,6rem)]">{v.nome}</h2>
                <p className="mt-4 max-w-[38ch] text-lg md:text-xl">{v.texto}</p>
              </article>
            ))}
          </div>
          <div className="pb-14 md:pb-24" />
        </section>

        {/* 4. Minha trajetória */}
        <section id="trajetoria" className="border-t border-line py-24 md:py-36">
          <div className="wrap grid gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-20">
            <div className="min-w-0 md:sticky md:top-28 md:self-start">
              <p className="eyebrow" data-reveal>Minha trajetória</p>
              <h2 className="display mt-6 text-[clamp(2.2rem,5vw,3.6rem)]" data-reveal>Crescer dentro de casa</h2>
              <p className="mt-5 max-w-[40ch] text-muted" data-reveal>
                Na São Francisco Vida comecei como estagiária e fui efetivada como aplicadora terapêutica.
              </p>
            </div>
            <ol className="relative grid gap-12 pl-10" data-journey>
              <span className="absolute top-2 bottom-2 left-[7px] w-0.5 overflow-hidden rounded bg-line">
                <span className="absolute inset-0 origin-top bg-leaf" data-journey-fill />
              </span>
              {trajetoria.map((t) => (
                <li key={t.cargo} className="relative" data-reveal>
                  <span className={`leaf-dot absolute -left-10 top-1.5 ${t.atual ? "bg-butter" : "bg-sage"}`} />
                  <p className="text-sm tracking-wide text-muted">{t.periodo}</p>
                  <h3 className="display mt-1 text-2xl md:text-3xl">{t.cargo}</h3>
                  <p className="mt-1 font-medium text-leaf">{t.lugar}</p>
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
            <div className="mt-8 grid gap-5 md:grid-cols-[1.2fr_1fr]">
              <div className="rounded-[2rem] bg-sage p-8 text-[#26321F] md:p-12" data-reveal>
                <p className="text-sm opacity-75">{formacao.graduacao.periodo}</p>
                <h2 className="display mt-2 text-[clamp(2.4rem,6vw,4.2rem)]">{formacao.graduacao.curso}</h2>
                <p className="mt-2 text-lg">{formacao.graduacao.instituicao}</p>
                <p className="mt-8 text-sm opacity-75">{formacao.graduacao.nota}</p>
              </div>
              <div className="rounded-[2rem] border border-line bg-surface p-7 md:p-9" data-reveal>
                <h3 className="display text-xl md:text-2xl">Cursos complementares</h3>
                <ul className="mt-5 divide-y divide-line">
                  {formacao.cursos.map((c) => (
                    <li key={c.titulo} className="flex items-baseline justify-between gap-4 py-3.5">
                      <span className="min-w-0">
                        <span className="block font-medium">{c.titulo}</span>
                        <span className="block text-sm text-muted">{c.instituicao}</span>
                      </span>
                      <span className="shrink-0 text-sm tabular-nums text-leaf">{c.horas}h</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Vamos conversar */}
        <section id="conversar" className="border-t border-line py-24 md:py-36">
          <div className="wrap grid items-center gap-12 md:grid-cols-[1fr_auto]">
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
            <Flower className="mx-auto w-36 md:w-56" />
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
