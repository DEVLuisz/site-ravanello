import { Link } from "react-router-dom";
import { linkContato } from "@/lib/contato";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import FullScreenSection from "@/components/site/FullScreenSection";
import AnimatedStat from "@/components/site/AnimatedStat";
import { anosDesde } from "@/lib/anos";
import lubrificacao from "@/assets/lubrificacao-motor-oil.jpg?responsive";
import limpeza from "@/assets/limpeza-motor-oil.jpg?responsive";
import acessorios from "@/assets/acessorios-motor-oil.jpg?responsive";
import carCare from "@/assets/car-care-motor-oil.jpg?responsive";
import aditivos from "@/assets/aditivos-motor-oil.jpg?responsive";
import manutencao from "@/assets/manutencao-motor-oil.jpg?responsive";
import motorOil from "@/assets/motor-oil.jpg?responsive";

const lines = [
  {
    eyebrow: "Grupo: Lubrificação",
    title: "Lubrificação",
    city: "Óleos · Graxas · Fluidos",
    address: "Proteção completa para motores e equipamentos",
    description:
      "Linha completa de lubrificantes e fluidos desenvolvidos para veículos leves, pesados, máquinas agrícolas e aplicações industriais, garantindo maior vida útil dos componentes e máxima eficiência.",
    highlight: "Performance · Durabilidade",
    services: [
      "Óleos Lubrificantes",
      "Graxas Industriais e Automotivas",
      "Fluidos Hidráulicos",
      "Óleo para Transmissão",
      "Óleo para Diferencial",
      "Fluido de Freio e Direção"
    ],
    image: lubrificacao,
  },

  {
    eyebrow: "Grupo: Aditivos",
    title: "Aditivos",
    city: "Redução de emissões",
    address: "Tecnologia para motores diesel modernos",
    description:
      "Produtos destinados à redução de emissões e ao correto funcionamento dos sistemas de pós-tratamento de motores a diesel, atendendo aos padrões ambientais vigentes.",
    highlight: "Diesel · SCR",
    services: [
      "ARLA 32",
      "Aditivos para Radiador",
      "Aditivos para Combustível",
      "Aditivos para Óleo",
      "Líquidos para Arrefecimento",
    ],
    image: aditivos,
  },

  {
    eyebrow: "Grupo: Manutenção",
    title: "Manutenção",
    city: "Reposição preventiva",
    address: "Peças essenciais para manutenção automotiva",
    description:
      "Produtos indispensáveis para revisões preventivas e corretivas, oferecendo qualidade, confiabilidade e excelente custo-benefício para oficinas, transportadoras e frotistas.",
    highlight: "Revisão · Oficina",
    services: [
      "Filtros de Óleo",
      "Filtros de Ar",
      "Filtros de Combustível",
      "Palhetas Limpadoras",
      "Discos de Tacógrafo",
      "Itens para manutenção preventiva"
    ],
    image: manutencao,
  },

  {
    eyebrow: "Grupo: Limpeza",
    title: "Limpeza",
    city: "Conservação e manutenção",
    address: "Produtos para limpeza profissional",
    description:
      "Linha desenvolvida para limpeza automotiva, industrial e de oficinas, proporcionando alto rendimento, praticidade e excelente poder de remoção de sujeiras e resíduos.",
    highlight: "Limpeza · Eficiência",
    services: [
      "Produtos de Limpeza",
      "Desengraxantes",
      "Aerossóis Técnicos",
      "Limpa Contato",
      "Estopas Industriais",
      "Panos de Limpeza"
    ],
    image: limpeza,
  },

  {
    eyebrow: "Grupo: Estética Automotiva",
    title: "Car Care",
    city: "Lavagem · Proteção · Acabamento",
    address: "Cuidados completos para o veículo",
    description:
      "Linha especializada em estética automotiva para profissionais e entusiastas, oferecendo soluções para limpeza, revitalização, proteção e conservação da pintura e do interior do veículo.",
    highlight: "Brilho · Proteção",
    services: [
      "Produtos para Lavagem",
      "Polidores e Compostos",
      "Ceras e Selantes",
      "Finalizadores e Acabamento",
      "Higienização Interna",
      "Proteção de Plásticos e Pneus"
    ],
    image: carCare,
  },

  {
    eyebrow: "Grupo: Acessórios",
    title: "Acessórios",
    city: "Ferramentas · Utilidades",
    address: "Itens para oficina e uso diário",
    description:
      "Portfólio completo de acessórios automotivos e ferramentas que agregam praticidade, organização e segurança para oficinas, centros automotivos e consumidores finais.",
    highlight: "Praticidade · Qualidade",
    services: [
      "Ferramentas Manuais",
      "Acessórios Automotivos",
      "Aromatizantes",
      "Funis e Galões",
      "Lanternas e Utilidades",
      "Organização para Oficina"
    ],
    image: acessorios,
  },
];

const Lubrificantes = () => {
  return (
    <>
      <PageHero
        eyebrow="Lubrificantes Ravanello · Desde 2001"
        title={
          // relative -top: sobe só o título 10px, sem mover o eyebrow nem a descrição
          <span className="relative -top-[10px]">
            O cuidado que <br className="hidden md:inline" />protege cada motor.
          </span>
        }
        description="Seis linhas completas de lubrificantes para revendas, oficinas, frotistas, indústrias e produtores rurais do Sul do Brasil."
        image={motorOil}
        imagePosition="58% 85%"
        contentOffset="12vh"
        footer={
          <>
            <div className="mb-12 flex items-center gap-4">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">Em números</span>
            </div>

            <div className="grid grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-16">
              <AnimatedStat end={anosDesde(2001)} label="anos no mercado" light />
              <AnimatedStat end={6} pad={2} label="linhas de produto" light />
              <AnimatedStat end={2400} suffix="+" label="produtos disponíveis" light />
              <AnimatedStat end={600} suffix="+" label="clientes ativos" light />
            </div>
          </>
        }
      />

      {lines.map((l, i) => (
        <FullScreenSection
          key={l.eyebrow}
          index={String(i + 1).padStart(2, "0")}
          total={String(lines.length).padStart(2, "0")}
          eyebrow={l.eyebrow}
          title={l.title}
          city={l.city}
          address={l.address}
          description={l.description}
          image={l.image}
          services={l.services}
          highlight={l.highlight}
          reverse={i % 2 === 1}
        />
      ))}

      <section className="py-28 lg:py-40 bg-carbon text-carbon-foreground border-t border-background/10">
        <div className="container-edge text-center max-w-3xl mx-auto">
          <p className="font-display text-3xl lg:text-5xl leading-tight mb-10">
            Cada linha existe para um tipo de motor — todas existem pelo mesmo motivo.
          </p>
          <Link to={linkContato("Contato", "Motor Oil")} className="btn-ghost-light">
            Falar com nossa equipe <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Lubrificantes;
