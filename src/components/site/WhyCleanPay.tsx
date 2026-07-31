import { Reveal } from "./Reveal";

const pillars = ["Estratégia", "Performance", "Relacionamento", "Crescimento"];

export function WhyCleanPay() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-3xl px-8 py-14 shadow-[var(--shadow-elevated)] sm:px-14 sm:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[70%] -translate-x-1/2 rounded-full blur-3xl"
              style={{ background: "color-mix(in oklab, var(--primary) 22%, transparent)" }}
            />
            <h2 className="relative text-3xl font-semibold tracking-[-0.025em] text-balance sm:text-4xl">
              Por que escolher a CleanPay
            </h2>

            <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((p) => (
                <div key={p} className="border-t border-border pt-4">
                  <span className="text-base font-medium text-foreground">{p}</span>
                </div>
              ))}
            </div>

            <p className="relative mt-12 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Unimos gestão comercial séria e leitura estratégica de mercado para transformar
              audiência em parcerias consistentes — com clareza em cada etapa.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
