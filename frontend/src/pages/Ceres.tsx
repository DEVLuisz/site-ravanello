import { Link } from "react-router-dom";
import { linkContato } from "@/lib/contato";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import FullScreenSection from "@/components/site/FullScreenSection";
import AnimatedStat from "@/components/site/AnimatedStat";
import { anosDesde } from "@/lib/anos";
import ceres from "@/assets/ceres.jpg?responsive";
import ceresBJ from "@/assets/ceres-bom-jesus.jpg?responsive";
import ceresCVV from "@/assets/ceres-cvv.jpg?responsive";

const bases = [
  {
    eyebrow: "Base Matriz - TRR Ceres",
    title: "União da Vitória",
    city: "União da Vitória — PR",
    address: "R. Industrial Francisco Fernandes Luís, 685 - São Joaquim",
    description:
      "Onde tudo começou em 1985. Tanques, frota dedicada e equipe técnica para atender indústria, transporte e agronegócio em todo o Vale do Iguaçu.",
    highlight: "Sede · Desde 1985",
    services: [
      "Diesel S-10",
      "Diesel S-500",
      "Frota dedicada",
      "Análise de qualidade",
      "Logística regional",
    ],
    image: ceres,
  },
  {
    eyebrow: "TRR Ceres - Coronel Vivida",
    title: "Coronel Vivida",
    city: "Coronel Vivida — PR",
    address: "BR 373, S/N KM 96 Parque Industrial João Agnolin - Flor da Serra",
    description:
      "Combustível na lavoura, na hora certa. Atendemos cooperativas, fazendas e operações sazonais com previsibilidade total.",
    highlight: "Lavoura & Safra",
    services: [
      "Diesel S-10",
      "Diesel S-500",
      "Frota própria",
      "Janelas programadas",
      "Gestão por contrato",
    ],
    image: ceresCVV,
  },
  {
    eyebrow: "TRR Ceres - Bom Jesus",
    title: "Bom Jesus",
    city: "Bom Jesus - SC",
    address: "Rod. SC 155, S/N, KM 38",
    description:
      "Estrutura para atender indústrias e frotistas catarinenses com pontualidade que dispensa apresentação.",
    highlight: "Cobertura SC",
    services: [
      "Diesel para maquinário",
      "Envio em SC e região",
      "Janela de safra",
      "Entrega em fazendas",
      "Cooperativas",
    ],
    image: ceresBJ,
  },
];

const Ceres = () => {
  return (
    <>
      <PageHero
        eyebrow="Ceres TRR · Desde 1985"
        title={
          <>
            Diesel{" "}
            <span>
              com a força <br className="hidden md:inline" />de quem entende de operação
            </span>
            .
          </>
        }
        description="Três bases operacionais distribuindo diesel para indústria, transporte, agronegócio e construção — com a mesma palavra do grupo desde 1972."
        image={ceres}
        footer={
          <>
            <div className="mb-12 flex items-center gap-4">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">Em números</span>
            </div>

            <div className="grid grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-16">
              <AnimatedStat end={anosDesde(1985)} label="anos como TRR" light />
              <AnimatedStat end={178} label="cidades atendidas/ano" light />
              <AnimatedStat
                end={4000}
                suffix="+"
                label="clientes ativos"
                light
              />
              <AnimatedStat
                end={60}
                suffix="+"
                label="milhões de litros entregues/ano"
                light
              />
            </div>
          </>
        }
      />

      {bases.map((b, i) => (
        <FullScreenSection
          key={b.eyebrow}
          index={String(i + 1).padStart(2, "0")}
          total={String(bases.length).padStart(2, "0")}
          eyebrow={b.eyebrow}
          title={b.title}
          city={b.city}
          address={b.address}
          description={b.description}
          image={b.image}
          services={b.services}
          highlight={b.highlight}
          reverse={i % 2 === 1}
        />
      ))}

      <section className="py-28 lg:py-40 bg-carbon text-carbon-foreground border-t border-background/10">
        <div className="container-edge text-center max-w-3xl mx-auto">
          <p className="font-display text-3xl lg:text-5xl leading-tight mb-10">
            Combustível é uma promessa de pontualidade.
          </p>
          <Link to={linkContato("Contato", "TRR Ceres Matriz")} className="btn-ghost-light">
            Solicitar cotação <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Ceres;
