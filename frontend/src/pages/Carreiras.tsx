import { Link } from "react-router-dom";
import { linkContato } from "@/lib/contato";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import AnimatedStat from "@/components/site/AnimatedStat";
import srZeca from "@/assets/sr-zeca.jpg?responsive";

const benefits = [
  { t: "Plano de saúde", d: "Cobertura para você e seus dependentes." },
  { t: "Vale alimentação", d: "Benefício mensal em rede credenciada." },
  { t: "Programa de capacitação", d: "Cursos e treinamentos contínuos." },
  { t: "Cultura familiar", d: "Ambiente próximo, decisões humanas." },
];

const Carreiras = () => {
  return (
    <>
      <PageHero
        eyebrow="Trabalhe Conosco"
        title={<>Construa carreira em uma <br className="hidden md:inline" />empresa que cuida das pessoas.</>}
        description="No Grupo Ravanello, cuidar e servir começa de dentro pra fora. Procuramos pessoas comprometidas, honestas e dispostas a crescer com a gente."
        image={srZeca}
        footer={
          <>
            <div className="mb-12 flex items-center gap-4">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">Em números</span>
            </div>

            <div className="grid grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-16">
              <AnimatedStat end={400} suffix="+" label="colaboradores" light />
              <AnimatedStat end={1000} suffix="+" label="horas de capacitação" light />
              <AnimatedStat
                end={18}
                suffix="+"
                label="unidades para trabalhar"
                light
              />
              <AnimatedStat
                end={6}
                pad={2}
                suffix="+"
                label="benefícios para colaboradores"
                light
              />
            </div>
          </>
        }
      />

      <section className="py-28 lg:py-40 bg-background">
        <div className="container-edge grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">Por que aqui</span>
            </div>
            <h2 className="heading-section mb-8">
              Trabalhar com propósito, não só com tarefas.
            </h2>
            <p className="text-lg text-foreground/75 leading-relaxed">
              Somos uma empresa familiar com mais de cinco décadas de história e centenas de
              colaboradores. Aqui ninguém é número — cada pessoa é parte do nome na fachada.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 grid sm:grid-cols-2 gap-px bg-foreground/10">
            {benefits.map((b, i) => (
              <div key={b.t} className="bg-background p-8 min-h-[200px] flex flex-col justify-between">
                <div className="font-mono text-xs tracking-[0.25em] text-foreground/50">
                  0{i + 1}
                </div>
                <div>
                  <h3 className="font-display text-2xl mb-2">{b.t}</h3>
                  <p className="text-sm text-foreground/70">{b.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 lg:py-40 bg-carbon text-carbon-foreground">
        <div className="container-edge text-center max-w-4xl mx-auto">
          <div className="flex justify-center items-center gap-4 mb-8">
            <div className="h-px w-12 bg-brand" />
            <span className="eyebrow text-brand">Vagas abertas</span>
            <div className="h-px w-12 bg-brand" />
          </div>
          <h2 className="heading-display mb-8 text-background">
            Envie seu currículo e venha fazer parte.
          </h2>
          <p className="text-background/70 text-lg mb-10 max-w-2xl mx-auto">
            Mesmo que não haja uma vaga aberta para a sua área no momento, queremos te conhecer.
            Mantemos um banco de talentos sempre ativo.
          </p>
          <Link to={linkContato("Trabalhe Conosco")} className="btn-ghost-light">
            Enviar currículo <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Carreiras;
