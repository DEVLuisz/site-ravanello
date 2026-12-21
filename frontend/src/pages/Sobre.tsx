import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import ResponsiveImage from "@/components/site/ResponsiveImage";
import ipirangaAntigo from "@/assets/ipiranga-antigo.jpg.jpeg?responsive";
import srZeca from "@/assets/sr-zeca.jpg?responsive";
import AnimatedStat from "@/components/site/AnimatedStat";
import { ANOS_DE_HISTORIA } from "@/lib/anos";

const timeline = [
  { year: "1972", title: "O primeiro posto", text: "A família Ravanello abre o primeiro posto de combustíveis em União da Vitória, Paraná. Nasce o compromisso com qualidade e atendimento próximo." },
  { year: "1985", title: "Nasce a Ceres TRR", text: "O grupo expande para o transporte e revenda retalhista de diesel, atendendo indústria, transporte e agronegócio da região." },
  { year: "2001", title: "Lubrificantes Ravanello", text: "Inicia a operação no segmento de lubrificantes automotivos, ampliando a presença em revendas, oficinas e frotistas." },
  { year: "2010", title: "Hotel 10 & Eventos", text: "O grupo entra no setor de hospitalidade com o Hotel 10 e o Centro de Eventos Ouro Verde — o mesmo cuidado, em outro setor." },
  { year: "Hoje", title: `${ANOS_DE_HISTORIA} anos depois`, text: "Cinco frentes de negócio, centenas de colaboradores e uma palavra mantida: cuidar e servir sempre." },
];

const values = [
  { n: "01", t: "Cuidado", d: "Antes do produto vem a pessoa. Cada cliente, cada colaborador, cada parceiro." },
  { n: "02", t: "Palavra", d: `O que combinamos, cumprimos. Há ${ANOS_DE_HISTORIA} anos é assim e seguirá assim.` },
  { n: "03", t: "Qualidade", d: "Combustível, óleo, hospedagem ou serviço — sempre auditado, sempre o melhor." },
  { n: "04", t: "Proximidade", d: "Somos do interior, e isso é o nosso orgulho. Conhecemos quem atendemos." },
];

const Sobre = () => {
  return (
    <>
      <PageHero
        eyebrow="Nossa história"
        title={<>Cinco décadas <br className="hidden md:inline" />contadas em uma só palavra: <br className="hidden md:inline" />cuidado.</>}
        description="O Grupo Ravanello é uma empresa familiar do interior do Paraná que cresceu sem perder o jeito de quem começou pequeno. Esta é a nossa história."
        image={ipirangaAntigo}
        footer={
          <>
            <div className="mb-12 flex items-center gap-4">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">Em números</span>
            </div>

            <div className="grid grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-16">
              {/* Números alinhados com o restante do site (Início e Carreiras) */}
              <AnimatedStat end={ANOS_DE_HISTORIA} label="anos de história" light />
              <AnimatedStat end={5} pad={2} label="frentes de negócio" light />
              <AnimatedStat end={26} pad={2} label="empresas no grupo" light />
              <AnimatedStat end={400} suffix="+" label="colaboradores" light />
            </div>
          </>
        }
      />

      {/* TIMELINE */}
      <section className="py-28 lg:py-40 bg-background">
        <div className="container-edge">
          <div className="grid lg:grid-cols-12 gap-12 mb-20">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-brand" />
                <span className="eyebrow text-brand">Linha do tempo</span>
              </div>
            </div>
            <div className="lg:col-span-8">
              <h2 className="heading-section">
                De um posto em União da Vitória a um grupo com cinco frentes de negócio.
              </h2>
            </div>
          </div>

          <div className="space-y-0">
            {timeline.map((t, i) => (
              <div
                key={t.year}
                className="grid lg:grid-cols-12 gap-8 py-10 border-t border-foreground/15 group hover:bg-bone/40 transition-colors"
              >
                <div className="lg:col-span-3">
                  <div className="font-display text-6xl lg:text-7xl leading-none text-brand">
                    {t.year}
                  </div>
                </div>
                <div className="lg:col-span-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/50 mb-3">
                    Capítulo {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-display text-2xl">{t.title}</h3>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-foreground/75 text-lg leading-relaxed">{t.text}</p>
                </div>
              </div>
            ))}
            <div className="border-t border-foreground/15" />
          </div>
        </div>
      </section>

      {/* VALORES */}
      <section className="py-28 lg:py-40 bg-carbon text-carbon-foreground">
        <div className="container-edge">
          <div className="max-w-3xl mb-20">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">No que acreditamos</span>
            </div>
            <h2 className="heading-section text-background">
              Quatro valores que não negociam.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-background/10">
            {values.map((v) => (
              <div key={v.n} className="bg-carbon p-8 lg:p-10 min-h-[320px] flex flex-col justify-between group hover:bg-brand transition-colors duration-500">
                <div className="font-mono text-xs tracking-[0.2em] text-background/50 group-hover:text-background transition-colors">
                  {v.n}
                </div>
                <div>
                  <h3 className="font-display text-3xl mb-4">{v.t}</h3>
                  <p className="text-background/70 group-hover:text-background/95 leading-relaxed text-sm">{v.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTRAIT QUOTE */}
      <section className="py-28 lg:py-40 bg-background">
        <div className="container-edge grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <ResponsiveImage src={srZeca} sizes="(min-width: 1024px) 40vw, 100vw" alt="Sr. Zeca sorrindo no posto" loading="lazy" className="w-full aspect-[3/4] object-cover" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="text-brand font-display text-8xl leading-none mb-4">"</div>
            <p className="font-display text-3xl lg:text-4xl leading-tight mb-10">
              Crescer sem perder o jeito de quem começou pequeno. Esse é o segredo, se é que existe um.
            </p>
            <div className="flex items-center gap-4">
              <div className="h-px w-10 bg-brand" />
              <div className="font-mono text-xs uppercase tracking-[0.2em]">Família Ravanello</div>
            </div>
            <Link to="/contato" className="btn-primary mt-12">
              Conheça o grupo de perto <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Sobre;
