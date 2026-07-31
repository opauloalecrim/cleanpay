import { Reveal } from "./Reveal";

export function FinalCta() {
  return (
    <section id="contato" className="relative overflow-hidden py-28 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px]"
        style={{
          background:
            "radial-gradient(50% 70% at 50% 100%, color-mix(in oklab, var(--glow) 20%, transparent), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <h2 className="text-gradient text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
            Vamos construir sua próxima parceria?
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base text-muted-foreground">
            Conte com uma gestão preparada para conectar criadores e marcas com método e
            resultado.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
