import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import FullScreenSection from "@/components/site/FullScreenSection";
import AnimatedStat from "@/components/site/AnimatedStat";
import { ANOS_DE_HISTORIA } from "@/lib/anos";
import postoIpiranga from "@/assets/posto-ipiranga.jpg?responsive";
import postoCarretao from "@/assets/posto-carretao.jpeg?responsive";
import postoDragao from "@/assets/posto-dragao.jpg?responsive";
import postoRavanello from "@/assets/posto-ravanello.jpeg?responsive";
import postoCarretao2 from "@/assets/posto-carretao2.jpg?responsive";
import postoCosta from "@/assets/posto-costa.jpeg?responsive";

const stations = [
  {
    eyebrow: "Posto Ipiranga",
    title: "Posto Ipiranga",
    city: "União da Vitória — PR",
    address: "Av. Interventor Manoel Ribas, 988 - Centro",
    description:
      "O posto onde tudo começou em 1972. Mais de cinco décadas atendendo a mesma vizinhança — quem chega aqui é tratado pelo nome.",
    highlight: "Posto - Centro · 24h",
    services: [
      "Loja de Conveniência",
      "Troca de Óleo",
      "Calibragem de Pneus",
      "Lavagem Rápida",
      "Aspiragem Self-Service",
      "Atendimento de Qualidade",
      "Fraldário",
      "Banheiro Acessível",
      "Espaço Kids",
      "Wi-fi Gratuito",
    ],
    image: postoIpiranga,
  },
  {
    eyebrow: "Posto Carretão",
    title: "Posto Carretão",
    city: "Paula Freitas — PR",
    address: "BR-476 KM 344 - Rondinha, Paula Freitas",
    description:
      "Estrutura completa para caminhoneiros e viajantes. Pátio amplo, atendimento 24 horas e o melhor café da rodovia.",
    highlight: "Diesel S-10/S-500 · 24h",
    services: [
      "Loja de Conveniência",
      "Estação Café",
      "Diesel S-10 / S-500",
      "Pátio para Caminhões",
      "Banheiros e Duchas",
      "Wi-Fi Gratuito",
      "Troca de Óleo",
      "Completo Serviço de Pista",
      "Loja de Produtos, Acessórios e Utilidades",
      "Barbearia",
      "Farmácia",
      "Lavanderia 24 horas",
      "Loja Direto da fábrica da Erva Mate São José",
      "Recarga para veículos elétricos com recarga rápida",
      "Loja de peças da Cotrasa Concessionária Scania",
      "Borracharia",
    ],
    image: postoCarretao,
  },
  {
    eyebrow: "Posto Dragão",
    title: "Posto Dragão",
    city: "Paula Freitas — PR",
    address: "BR 476 - Rod. Transbrasiliana, Rod. do Xisto - Rondinha",
    description:
      "Para o dia a dia da vizinhança. Combustível confiável, manutenção honesta e a Estação Café como ponto de encontro.",
    highlight: "Atendimento de Qualidade",
    services: [
      "Loja de Conveniência",
      "Estação Café Ravanello",
      "Calibragem",
      "Aditivos & Fluidos",
    ],
    image: postoDragao,
  },
  {
    eyebrow: "Posto Ravanello",
    title: "Posto Ravanello",
    city: "Palmeira — PR",
    address: "Rod. do Café, BR 376 - KM 548 - Colônia Witmarsum",
    description:
      "Pensado para frotas e operações de empresas. Abastecimento ágil, gestão de combustível e conveniência para o time",
    highlight: "Loja & Café",
    services: [
      "Serviços de Mecânica",
      "Serviços de Troca de Óleo",
      "Serviços de Lubrificação para Veículos",
      "Loja de Conveniência e Restaurante",
      "Eletroposto - Carregamento rápido",
      "Parada de Caminhão",
      "Estacionamento Monitorado",
      "Atendimento 24 horas",
      "Banheiro de Acessibilidade",
      "Banheiros com Suítes Privativas",
      "Área de Acesso Pet"
    ],
    image: postoRavanello,
  },
  {
    eyebrow: "Posto Carretão 2",
    title: "Posto Carretão 2",
    city: "Papanduva - SC",
    address: "BR-116, Rod. Régis Bittencourt, km 52 - Passo Ruim",
    description:
      "Atravessamos a divisa para servir o lado catarinense da nossa região. Mesma palavra, mesma qualidade.",
    highlight: "Estrutura com a nova Interface · Estação Café",
    services: [
      "Abastecimento de Combustíveis",
      "Arla 32",
      "Loja de Conveniência",
      "Lanches, Refeições e Porções",
      "Produtos Automotivos",
      "Banho"
    ],
    image: postoCarretao2,
  },
  {
    eyebrow: "Posto Costa Brava",
    title: "Posto Costa Brava",
    city: "Quatro Barras — PR",
    address: "Rodovia Régis Bittencourt, Km 67, s/n",
    description:
      "Nossa unidade mais recente, levando o jeito Ravanello de atender para mais uma cidade da região.",
    highlight: "Inaugurado · 2023",
    services: [
      "Estação Café Ravanello",
      "Troca de Óleo",
      "Calibragem",
      "Aditivos Premium",
      "Banho",
      "Lubrificação",
    ],
    image: postoCosta,
  },
];

const Postos = () => {
  return (
    <>
<PageHero
  eyebrow="Postos de Combustíveis · Desde 1972"
  title={
    <>
      O posto onde <br className="hidden md:inline" />a Ravanello começou.
    </>
  }
  description="Seis unidades espalhadas pela região do Vale do Iguaçu — todas com o mesmo cuidado de família, controle rigoroso de combustível e a Estação Café Ravanello como ponto de encontro."
  image={postoIpiranga}
  footer={
    <>
      <div className="mb-12 flex items-center gap-4">
        <div className="h-px w-12 bg-brand" />
        <span className="eyebrow text-brand">Em números</span>
      </div>

      <div className="grid grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-16">
        <AnimatedStat
          end={ANOS_DE_HISTORIA}
          label="anos de história"
          light
        />

        <AnimatedStat
          end={6}
          pad={2}
          label="postos em operação"
          light
        />

        <AnimatedStat
          end={2}
          pad={2}
          label="estados atendidos"
          light
        />

        <AnimatedStat
          end={24}
          suffix="h"
          label="atendimento contínuo"
          light
        />
      </div>
    </>
  }
/>


      {stations.map((s, i) => (
        <FullScreenSection
          key={s.eyebrow}
          index={String(i + 1).padStart(2, "0")}
          total={String(stations.length).padStart(2, "0")}
          eyebrow={s.eyebrow}
          title={s.title}
          city={s.city}
          address={s.address}
          description={s.description}
          image={s.image}
          services={s.services}
          highlight={s.highlight}
          reverse={i % 2 === 1}
        />
      ))}

      {/* CTA */}
      <section className="py-28 lg:py-40 bg-carbon text-carbon-foreground border-t border-background/10">
        <div className="container-edge text-center max-w-3xl mx-auto">
          <p className="font-display text-3xl lg:text-5xl leading-tight mb-10">
            Ainda não conhece um dos nossos postos? Venha tomar um café com a
            gente.
          </p>
          <Link to="/onde-estamos" className="btn-ghost-light">
            Ver mapa completo <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Postos;
