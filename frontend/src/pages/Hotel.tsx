import { Link } from "react-router-dom";
import { linkContato } from "@/lib/contato";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import FullScreenSection from "@/components/site/FullScreenSection";
import AnimatedStat from "@/components/site/AnimatedStat";
import hotel from "@/assets/hotel.jpg?responsive";
import hotel2 from "@/assets/hotel2.jpg?responsive";
import ouroverde from "@/assets/ouroverde.jpg?responsive";

const accommodations = [
  {
    eyebrow: "Quarto com 1 cama de casal",
    title: "Aconchegante",
    city: "Hotel 10",
    address: "Cama de casal · TV · Ar-condicionado · Wi-Fi · Conforto",
    description:
      "Conforto essencial para quem viaja a trabalho ou está só de passagem. Tudo que importa para uma boa noite de sono — sem firulas, com cuidado.",
    highlight: "Confortável e prático",
    services: [
      "Conforto essencial",
      "Ar-condicionado silencioso",
      "Wi-Fi alta velocidade",
      "Café da manhã de cortesia",
      "Estacionamento gratuito",
    ],
    image: hotel,
  },
  {
    eyebrow: "Quarto com 2 camas de casal",
    title: "Espaçoso",
    city: "Hotel 10",
    address:
      "Espaço ampliado · Mesa de trabalho · Ar-condicionado · Conforto essencial",
    description:
      "Para estadias mais longas ou para quem trabalha do quarto. Mais espaço, mesa de trabalho dedicada e os mesmos detalhes de cuidado da casa.",
    highlight: "Ideal para business",
    services: [
      "Conforto amplificado",
      "Ar-condicionado silencioso",
      "Wi-Fi alta velocidade",
      "Café da manhã de cortesia",
      "Estacionamento gratuito",
    ],
    image: hotel2,
  },
  {
    eyebrow: "Centro de Eventos Ouro Verde",
    title: "Ouro Verde",
    city: "Centro de Eventos · Anexo ao Hotel 10",
    address: "Salão principal · Salões modulares · Foyer",
    description:
      "Espaço completo para casamentos, formaturas, congressos e convenções. Estrutura técnica, gastronomia integrada e equipe que entende o peso de cada momento.",
    highlight: "Até 500 pessoas",
    services: [
      "Churrasqueira e Bar",
      "Limpo e Organizado",
      "Pista de dança",
      "Ambiente climatizado",
      "Estacionamento próprio",
      "Decoração personalizável",
    ],
    image: ouroverde,
  },
];

const Hotel = () => {
  return (
    <>
      <PageHero
        eyebrow="Hotel 10 & Centro de Eventos"
        title={
          <>
            Onde o cuidado da Ravanello <br className="hidden md:inline" />vira hospitalidade.
          </>
        }
        description="Acomodações para todo tipo de viagem e um centro de eventos completo para os momentos que merecem ser bem recebidos."
        image={hotel}
        footer={
          <>
            <div className="mb-12 flex items-center gap-4">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">Em números</span>
            </div>

            <div className="grid grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-16">
              <AnimatedStat
                end={64}
                pad={2}
                label="quartos disponíveis"
                light
              />
              <AnimatedStat end={500} label="pessoas por evento" light />
              <AnimatedStat end={4} pad={2} label="salões disponíveis" light />
              <AnimatedStat
                end={24}
                suffix="h"
                label="recepção & concierge"
                light
              />
            </div>
          </>
        }
      />

      {accommodations.map((a, i) => (
        <FullScreenSection
          key={a.eyebrow}
          index={String(i + 1).padStart(2, "0")}
          total={String(accommodations.length).padStart(2, "0")}
          eyebrow={a.eyebrow}
          title={a.title}
          city={a.city}
          address={a.address}
          description={a.description}
          image={a.image}
          services={a.services}
          highlight={a.highlight}
          reverse={i % 2 === 1}
        />
      ))}

      <section className="py-28 lg:py-40 bg-carbon text-carbon-foreground border-t border-background/10">
        <div className="container-edge text-center max-w-3xl mx-auto">
          <p className="font-display text-3xl lg:text-5xl leading-tight mb-10">
            Receber um hóspede também é uma forma de servir.
          </p>
          <Link to={linkContato("Contato", "Hotel 10")} className="btn-ghost-light">
            Reservar ou solicitar evento <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Hotel;
