import { Reveal } from "./Reveal";

const steps = [
  { n: "01", title: "Análise", desc: "Entendemos audiência, números e potencial." },
  { n: "02", title: "Planejamento", desc: "Definimos posicionamento e metas claras." },
  { n: "03", title: "Execução", desc: "Campanhas e negociações conduzidas por nós." },
  { n: "04", title: "Resultados", desc: "Acompanhamento contínuo e ajustes finos." },
];

export function Methodology() {
  return (
    <section id="sobre" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <p className="text-xs tracking-[0.22em] text-primary-light uppercase">Nossa metodologia</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-balance sm:text-4xl">
            Um processo simples, aplicado com rigor.
          </h2>
        </Reveal>

        <ol className="mt-16 space-y-14">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06}>
              <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 sm:gap-10">
                <div className="flex flex-col items-center">
                  <span className="text-sm font-medium tracking-widest text-primary-light">
                    {s.n}
                  </span>
                  {i < steps.length - 1 ? (
                    <span
                      aria-hidden
                      className="mt-4 w-px flex-1 bg-gradient-to-b from-border to-transparent"
                    />
                  ) : null}
                </div>
                <div className="min-w-0 pb-2">
                  <h3 className="text-xl font-medium text-foreground sm:text-2xl">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground sm:text-base">{s.desc}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
