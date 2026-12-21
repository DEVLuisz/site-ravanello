import { ArrowUpRight, Smartphone, FileText, Download } from "lucide-react";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { formatarData, novidadesNoAr } from "@/lib/novidades";
import PageHero from "@/components/site/PageHero";
import ResponsiveImage from "@/components/site/ResponsiveImage";
import AnimatedStat from "@/components/site/AnimatedStat";
import appFidelidade from "@/assets/app-fidelidade.jpeg?responsive";
import bannerAreaCliente from "@/assets/area-cliente-banner.jpg?responsive";
import frotaflex from "@/assets/frotaflex.jpg?responsive";

const WHATSAPP_AJUDA = "554298060025";
const MENSAGEM_AJUDA = "Olá! Preciso de ajuda com a Área do Cliente.";

const whatsappAjudaUrl = () => {
  const text = encodeURIComponent(MENSAGEM_AJUDA);
  const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  return isDesktop
    ? `https://web.whatsapp.com/send?phone=${WHATSAPP_AJUDA}&text=${text}`
    : `https://wa.me/${WHATSAPP_AJUDA}?text=${text}`;
};

const AreaCliente = () => {
  const { hash } = useLocation();
  const novidades = novidadesNoAr();

  // Vindo da bolinha do menu (/area-do-cliente#novidades), rola até a seção.
  useEffect(() => {
    if (hash !== "#novidades") return;
    const id = requestAnimationFrame(() =>
      document.getElementById("novidades")?.scrollIntoView({ block: "start" }),
    );
    return () => cancelAnimationFrame(id);
  }, [hash]);

  return (
    <>
    <PageHero
        eyebrow="Área do Cliente"
        title={
          <>
            Grupo Ravanello <br className="hidden md:inline" />Área do Cliente
          </>
        }
        description="Tenha acesso ao aplicativo de fidelidade e consulte suas informações de forma rápida, prática e segura."
        image={bannerAreaCliente}
        footer={
          <>
            <div className="mb-12 flex items-center gap-4">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">Em números</span>
            </div>

            <div className="grid grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-16">
              <AnimatedStat end={24} suffix="h" label="de acesso" light />
              <AnimatedStat end={8000} suffix="+" label="clientes cadastrados" light />
              <AnimatedStat
                end={115}
                suffix="M"
                label="pontos gerados"
                light
              />
              <AnimatedStat
                end={36}
                suffix="M"
                label="pontos resgatados"
                light
              />
            </div>
          </>
        }
      />

      {/* NOVIDADES =============================================== */}

      {novidades.length > 0 && (
        <section id="novidades" className="py-24 bg-muted/30 scroll-mt-20">
          <div className="container mx-auto px-6">
            {/* O título "Comunicados aos clientes" fica na coluna da esquerda e a
                prévia do comunicado mais recente começa na mesma altura, à direita. */}
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-12 bg-brand" />
                  <span className="eyebrow text-brand">Novidades</span>
                </div>

                <h2 className="heading-section mb-10">Comunicados aos clientes</h2>

                <div className="w-24 h-1 bg-primary rounded-full mt-6 mb-12" />

                <div className="space-y-16">
                  {novidades.map((n) => (
                    <article key={n.id}>
                      <time dateTime={n.data} className="eyebrow text-muted-foreground">
                        {formatarData(n.data)}
                      </time>

                      <h3 className="font-display text-3xl md:text-4xl mt-4 mb-6">{n.titulo}</h3>

                      <p className="text-lg text-foreground/75 leading-relaxed">{n.resumo}</p>

                      {n.passos && (
                        <ol className="mt-8 space-y-4">
                          {n.passos.map((passo, i) => (
                            <li key={passo} className="flex gap-4">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                                {i + 1}
                              </span>
                              <span className="pt-1 text-foreground/75 leading-relaxed">{passo}</span>
                            </li>
                          ))}
                        </ol>
                      )}

                      {n.aviso && (
                        <p className="mt-8 border-l-4 border-brand bg-muted/40 p-5 text-foreground/80 leading-relaxed">
                          <span className="font-bold">Importante: </span>
                          {n.aviso}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-5 mt-10">
                        <a
                          href={n.pdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                        >
                          <FileText size={22} />
                          Abrir comunicado
                          <ArrowUpRight size={18} />
                        </a>

                        <a href={n.pdf} download={n.arquivo} className="btn-outline">
                          <Download size={18} />
                          Baixar PDF
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Prévia do PDF mais recente: só no desktop (no celular o navegador não exibe PDF embutido).
                  A altura acompanha a tela (descontando o menu fixo) e a largura sai da proporção A4. */}
              <div className="hidden lg:block lg:sticky lg:top-24 justify-self-center h-[calc(100vh-8rem)] max-h-[60rem] max-w-full aspect-[595/842] overflow-hidden rounded-3xl shadow-2xl border border-foreground/10">
                <iframe
                  src={`${novidades[0].pdf}#toolbar=0&navpanes=0&view=Fit`}
                  title={`Comunicado: ${novidades[0].titulo}`}
                  loading="lazy"
                  className="block h-full w-full"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* APP FIDELIDADE ========================================== */}

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">Aplicativo</span>
              </div>

              <h2 className="heading-section mb-10">
              Programa de Fidelidade
              </h2>

              <div className="w-24 h-1 bg-primary rounded-full mt-6 mb-8" />

              <p className="text-lg text-foreground/75 leading-relaxed">
                Baixe nosso aplicativo e acompanhe seus benefícios,
                promoções exclusivas, saldo de pontos e novidades
                diretamente pelo seu smartphone.
              </p>

              <p className="text-muted-foreground leading-8 mt-6">
                Disponível para Android e iOS.
              </p>

              <div className="flex flex-wrap gap-5 mt-10">

                <a
                  href="https://play.google.com/store/apps/details?id=br.com.promoflex.ravanello&hl=pt_BR&pli=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-12"
                >
                  <Smartphone size={22} />

                  Google Play

                  <ArrowUpRight size={18} />
                </a>

                <a
                  href="https://apps.apple.com/br/app/ravanello-abastece/id6446960166"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-12"
                >
                  <Smartphone size={22} />

                  App Store

                  <ArrowUpRight size={18} />
                </a>

              </div>
            </div>

            <div>

              <div className="overflow-hidden">

                <ResponsiveImage
                  src={appFidelidade}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt="Aplicativo Fidelidade"
                  className="w-full h-[60vh] lg:h-[80vh] object-contain"
                />

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* FROTAFLEX =============================================== */}

      <section className="py-24 bg-muted/30">

        <div className="container mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div className="order-2 lg:order-1">

              <div className="overflow-hidden rounded-3xl shadow-2xl">

                <ResponsiveImage
                  src={frotaflex}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt="Portal Frotaflex"
                  className="w-full h-full object-cover"
                />

              </div>

            </div>

            <div className="order-1 lg:order-2">

              <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">Frotaflex</span>
              </div>

              <h2 className="heading-section mb-10">
              Acompanhe suas Faturas
              </h2>

              <div className="w-24 h-1 bg-primary rounded-full mt-6 mb-8" />

              <p className="text-lg text-foreground/75 leading-relaxed">
                Consulte suas faturas, acompanhe vencimentos e tenha
                acesso às informações do seu contrato de forma
                totalmente online.
              </p>

              <p className="text-muted-foreground leading-8 mt-6">
                O acesso é realizado diretamente pelo portal
                Frotaflex.
              </p>

              <a
                href="https://ravanello.frotaflex.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-12"
              >
                <FileText size={22} />

                Acessar Frotaflex

                <ArrowUpRight size={18} />
              </a>

            </div>
          </div>
                  </div>
      </section>

      {/* DÚVIDAS =============================================== */}

      <section className="py-24 bg-background">

        <div className="container mx-auto px-6">

          <div className="max-w-5xl mx-auto rounded-3xl bg-primary text-white p-10 md:p-16">

            <div className="text-center">

              <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-white/70" />
              <span className="eyebrow text-white/70">Precisa de ajuda?</span>
              </div>

              <h2 className="heading-section mb-10">
              Estamos prontos para atender você
              </h2>

              <p className="text-lg text-white/80 leading-relaxed">
                Ficou com alguma dúvida sobre o aplicativo, seus pontos
                ou suas faturas? Fale com a nossa equipe pelo formulário
                de contato ou pelo telefone.
              </p>

              <div className="flex flex-wrap justify-center gap-5 mt-10">

                <Link
                  to="/contato"
                  className="btn-primary mt-12 border border-white text-white"
                >
                  Fale Conosco
                </Link>

                <a
                  href={whatsappAjudaUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Falar pelo WhatsApp: (42) 9806-0025 (abre em nova guia)"
                  className="btn-primary mt-12 border border-white text-white"
                >
                  (42) 9806-0025
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>
    </>
  );
};

export default AreaCliente;
