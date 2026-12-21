import { Link } from "react-router-dom";
import { linkContato } from "@/lib/contato";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import postoIpiranga from "@/assets/posto-ipiranga-matriz.jpg?responsive";
import postoRavanello from "@/assets/posto-ravanello.jpeg?responsive";
import carretao2 from "@/assets/posto-carretao2.jpg?responsive";
import ceresMatriz from "@/assets/ceres-index.jpg?responsive";
import motorOil from "@/assets/motor-oil.jpeg?responsive";
import hotel from "@/assets/hotel.jpg?responsive";
import srZeca from "@/assets/sr-zeca.jpg?responsive";
import ipirangaAntigo from "@/assets/ipiranga-antigo-nao-colorido.jpg.jpeg?responsive";
import UnitCard from "@/components/site/UnitCard";
import ResponsiveImage from "@/components/site/ResponsiveImage";
import SectionHeader from "@/components/site/SectionHeader";
import AnimatedStat from "@/components/site/AnimatedStat";
import { ANOS_DE_HISTORIA } from "@/lib/anos";

// (0,47em de diâmetro ocupando 0,6em de largura).
const Bolinha = () => (
  <span aria-hidden="true" className="inline-block size-[0.47em] shrink-0 rounded-full bg-brand mx-[0.065em]" />
);

const Index = () => {
  return (
    <>
      <section className="relative flex flex-col min-h-screen min-h-[100svh] bg-carbon text-carbon-foreground overflow-hidden">
        <ResponsiveImage
          src={postoIpiranga}
          alt="Posto de combustível Ravanello ao entardecer"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-carbon/70 via-carbon/30 to-carbon" />

        {/* Side rail - trilho lateral */}
        <div className="hidden md:flex absolute left-6 lg:left-12 top-0 bottom-0 flex-col justify-between py-32 z-10">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-background/60 [writing-mode:vertical-rl] rotate-180">
            União da Vitória — Paraná
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-background/60 [writing-mode:vertical-rl] rotate-180">
            Est. 1972 — {ANOS_DE_HISTORIA} anos
          </div>
        </div>

        {/* pt reserva o espaço do menu fixo (80px): o título nunca fica atrás da logo */}
        <div className="container-edge relative w-full flex-1 flex flex-col justify-end pt-[calc(80px+3vh)] pb-[9vh] z-10">
          <div className="flex items-center gap-4 mb-[3vh]">
            <div className="h-px w-12 bg-brand" />
            <span className="eyebrow text-brand">Grupo Ravanello</span>
          </div>

          <h1 className="heading-mega max-w-[14ch]">
            Cuidar
            <br />
            e servir
            <br />
            <span className="text-brand">sempre.</span>
          </h1>

          <div className="mt-[5vh] grid md:grid-cols-2 gap-[4vh] md:gap-10 items-end max-w-5xl">
            <p className="text-background/75 text-lg lg:text-xl leading-relaxed max-w-md">
              Mais de meio século movendo o sul do Brasil — combustíveis,
              transporte, lubrificantes e hospitalidade sob um mesmo nome de
              família.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/sobre" className="btn-ghost-light">
                Nossa história <ArrowUpRight size={14} />
              </Link>
              <Link
                to="/contato"
                className="text-background/80 inline-flex items-center gap-3 px-2 py-4 font-mono uppercase text-xs tracking-[0.2em] hover:text-brand transition-colors"
              >
                Falar conosco <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          <div className="absolute bottom-[3vh] right-6 lg:right-12 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-background/60 animate-pulse">
            <ArrowDown size={14} /> Role para descobrir
          </div>
        </div>
      </section>

      {/* MARQUEE NUMBERS ================================================ */}
      <section className="bg-carbon text-carbon-foreground border-t border-background/10 py-12 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-16 pr-16 font-display text-4xl lg:text-5xl text-background/40"
            >
              <span>1972 — Postos</span>
              <Bolinha />
              <span>1985 — Ceres TRR</span>
              <Bolinha />
              <span>2001 — Lubrificantes</span>
              <Bolinha />
              <span>Hotel 10 & Eventos</span>
              <Bolinha />
            </div>
          ))}
        </div>
      </section>

      {/* MANIFESTO ===================================================== */}
      <section className="py-28 lg:py-40 bg-background">
        <div className="container-edge grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">Manifesto</span>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/50 mb-2">
              Capítulo 01
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="font-display text-3xl md:text-4xl lg:text-5xl leading-[1.15] text-foreground">
              Há {ANOS_DE_HISTORIA} anos abastecemos máquinas e — sobretudo —
              relações. Cada litro entregue, cada hóspede recebido, cada
              manutenção feita carrega o mesmo gesto:{" "}
              <span className="text-brand">
                cuidar de quem confia na gente
              </span>
              .
            </p>
            <div className="mt-12 grid sm:grid-cols-4 gap-8">
              <AnimatedStat end={ANOS_DE_HISTORIA} label="anos de história" />
              <AnimatedStat end={5} pad={2} label="frentes de negócio" />
              <AnimatedStat end={6} pad={2} label="postos em operação" />
              <AnimatedStat end={26} pad={2} label="empresas no grupo" />
            </div>
          </div>
        </div>
      </section>

      {/* UNIDADES ==================================================== */}
      <section className="bg-carbon text-carbon-foreground py-28 lg:py-40">
        <div className="container-edge">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <SectionHeader
              eyebrow="Cinco frentes, um propósito"
              title={
                <>
                  Os negócios do Grupo Ravanello
                  .
                </>
              }
              light
            />
            <Link to="/sobre" className="btn-ghost-light shrink-0">
              Conheça o grupo <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-1">
            <div className="md:col-span-1 lg:col-span-2">
              <UnitCard
                index="01 / 05"
                since="Desde 1972"
                name="Postos de Combustíveis"
                description="Combustível com controle de qualidade rigoroso e atendimento que você reconhece de longe."
                image={postoRavanello}
                to="/postos"
              />
            </div>

            <div className="md:col-span-1 lg:col-span-2">
              <UnitCard
                index="02 / 05"
                since="Desde 1972"
                name="Conveniência & Serviços"
                description="Loja de conveniência e atendimento personalizado para cada cliente."
                image={carretao2}
                to="/postos"
              />
            </div>

            <div className="md:col-span-1 lg:col-span-2">
              <UnitCard
                index="03 / 05"
                since="Desde 1985"
                name="Ceres TRR"
                description="Diesel para indústria, transporte e agronegócio — entrega pontual, atendimento próximo."
                image={ceresMatriz}
                to="/ceres"
              />
            </div>

            <div className="md:col-span-1 md:col-start-1 lg:col-span-2 lg:col-start-2">
              <UnitCard
                index="04 / 05"
                since="Desde 2001"
                name="Lubrificantes Ravanello"
                description="Linha completa de lubrificantes automotivos para revendas, oficinas e frotas."
                image={motorOil}
                to="/lubrificantes"
              />
            </div>

            <div className="md:col-span-1 lg:col-span-2">
              <UnitCard
                index="05 / 05"
                since="Hotel 10"
                name="Hospedagem & Eventos"
                description="Hotel 10 e Centro de Eventos Ouro Verde — o mesmo cuidado, agora em hospitalidade."
                image={hotel}
                to="/hotel"
              />
            </div>
          </div>
        </div>
      </section>

      {/* HISTÓRIA ================================================= */}
      <section className="py-28 lg:py-40 bg-background">
        <div className="container-edge grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <ResponsiveImage
                src={ipirangaAntigo}
                sizes="(min-width: 1024px) 40vw, 100vw"
                alt="Foto histórica do primeiro posto Ravanello em 1972"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-brand text-brand-foreground p-6 font-mono">
                <div className="text-[10px] uppercase tracking-[0.25em] opacity-80 mb-2">
                  Capítulo Zero
                </div>
                <div className="text-5xl font-display">1972</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">Origem</span>
            </div>
            <h2 className="heading-section mb-8">
              Uma família, uma palavra.
            </h2>
            <p className="text-lg text-foreground/75 leading-relaxed mb-6">
              Em 1972, a família Ravanello abriu seu primeiro posto em União da
              Vitória, no interior do Paraná. O combinado era simples — atender
              bem, entregar qualidade e estar perto do cliente. Cinco décadas
              depois, o combinado continua o mesmo.
            </p>
            <p className="text-lg text-foreground/75 leading-relaxed mb-10">
              O que mudou foi o tamanho da operação. O que ficou foi o nome na
              fachada e a palavra dada.
            </p>
            <Link to="/sobre" className="btn-outline">
              Linha do tempo completa <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* CARD SR ZECA===================================================== */}
      <section className="relative bg-carbon text-carbon-foreground overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-square lg:aspect-auto lg:min-h-[700px]">
            <ResponsiveImage
              src={srZeca}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt="Sr. Zeca sorrindo no posto"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div className="flex items-center p-12 lg:p-20">
            <div>
              <div className="text-brand font-display text-8xl leading-none mb-6">
                "
              </div>
              <p className="font-display text-3xl lg:text-4xl leading-tight mb-10">
                A gente não vende só combustível. A gente atende a vida que
                passa pelo posto — quem vai trabalhar, quem volta pra casa, quem
                está em viagem. Isso é o que importa.
              </p>
              <div className="flex items-center gap-4">
                <div className="h-px w-10 bg-brand" />
                <div>
                  <div className="font-display text-xs uppercase tracking-[0.2em]">
                    Família Ravanello
                  </div>
                  <div className="font-display text-[10px] uppercase tracking-[0.2em] text-background/50 mt-1">
                    Sobre o jeito de fazer
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA ============================================================ */}
      <section className="py-28 lg:py-40 bg-background">
        <div className="container-edge text-center max-w-4xl mx-auto">
          <div className="flex justify-center items-center gap-4 mb-8">
            <div className="h-px w-12 bg-brand" />
            <span className="eyebrow text-brand">Próximo passo</span>
            <div className="h-px w-12 bg-brand" />
          </div>
          <h2 className="heading-display mb-10">
            Vamos conversar sobre{" "}
            como podemos servir você?
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contato" className="btn-primary">
              Entrar em contato <ArrowUpRight size={14} />
            </Link>
            <Link to={linkContato("Trabalhe Conosco")} className="btn-outline">
              Trabalhe conosco <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};


export default Index;
