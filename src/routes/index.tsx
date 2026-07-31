import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Methodology } from "@/components/site/Methodology";
import { WhyCleanPay } from "@/components/site/WhyCleanPay";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";

const title = "CleanPay — Gestão de influenciadores e campanhas";
const description =
  "A CleanPay conecta criadores de conteúdo às melhores oportunidades com estratégia, gestão comercial e relacionamento com marcas.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Methodology />
        <WhyCleanPay />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
