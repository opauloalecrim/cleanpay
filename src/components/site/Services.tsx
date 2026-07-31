import { Users, Megaphone, Handshake, TrendingUp, Building2, LayoutGrid } from "lucide-react";
import { Reveal } from "./Reveal";

const items = [
  { icon: Users, title: "Gestão de Influenciadores", desc: "Carreira conduzida com método." },
  { icon: Megaphone, title: "Campanhas Publicitárias", desc: "Do briefing à entrega final." },
  { icon: Handshake, title: "Negociação Comercial", desc: "Contratos e valores justos." },
  { icon: TrendingUp, title: "Estratégia de Crescimento", desc: "Decisões guiadas por dados." },
  { icon: Building2, title: "Relacionamento com Marcas", desc: "Parcerias duradouras." },
  { icon: LayoutGrid, title: "Gestão Completa", desc: "Operação ponta a ponta." },
];

export function Services() {
  return (
    <section id="servicos" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-xs tracking-[0.22em] text-primary-light uppercase">O que fazemos</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.025em] text-balance sm:text-4xl">
            Uma operação completa entre criadores e marcas.
          </h2>
        </Reveal>

        <div className="mt-14 grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="group h-full border-b border-border px-1 py-8 transition-colors duration-300 sm:px-7 sm:[&:not(:nth-child(3n))]:border-r">
                <item.icon
                  size={20}
                  className="text-primary-light transition-transform duration-300 group-hover:scale-[1.08]"
                  aria-hidden
                />
                <h3 className="mt-5 text-base font-medium text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
