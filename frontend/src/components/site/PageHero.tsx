import { ReactNode } from "react";
import ResponsiveImage, { type ImageSource } from "./ResponsiveImage";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  image?: ImageSource;
  /** object-position da imagem de fundo (ex.: "50% 85%"); padrão: centro */
  imagePosition?: string;
  /** Espaço extra acima do título no banner de tela cheia (ex.: "12vh"); desce o texto pela metade disso */
  contentOffset?: string;
  footer?: ReactNode;
}

const PageHero = ({
  eyebrow,
  title,
  description,
  image,
  imagePosition,
  contentOffset,
  footer,
}: PageHeroProps) => {
  return (
    <section
      className={`relative overflow-hidden bg-carbon text-carbon-foreground ${
        footer
          ? "min-h-screen min-h-[100svh] flex flex-col"
          : "pt-32 pb-20 lg:pt-44 lg:pb-32"
      }`}
    >
      {image && (
        <>
          {/* Imagem de fundo decorativa: alt vazio para leitores de tela */}
          <ResponsiveImage
            src={image}
            alt=""
            aria-hidden="true"
            sizes="100vw"
            className="absolute inset-0 h-full w-full object-cover"
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-carbon/80 via-carbon/55 to-carbon/20" />
        </>
      )}

      <div
        className={`container-edge relative z-10 w-full ${
          footer
            ? // 80px = altura do menu fixo; o restante do espaço é proporcional à altura da tela
              "flex flex-1 flex-col justify-center pt-[calc(80px+4vh)] pb-[3vh]"
            : ""
        }`}
        style={footer && contentOffset ? { paddingTop: `calc(80px + 4vh + ${contentOffset})` } : undefined}
      >
        {/* Mantém o conteúdo na posição e largura */}
        <div className="w-full max-w-5xl text-left">
          <div className={`flex items-center gap-4 ${footer ? "mb-[3vh]" : "mb-8"}`}>
            <div className="h-px w-12 shrink-0 bg-brand" />

            <span className="eyebrow text-brand">
              {eyebrow}
            </span>
          </div>

          {footer ? (
            // Banner de tela cheia: tamanhos limitados pela altura da tela
            <h1 className="hero-title max-w-5xl font-display tracking-tight">{title}</h1>
          ) : (
            <h1 className="max-w-5xl font-display text-5xl leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
              {title}
            </h1>
          )}

          {description && (
            // max-w-[52ch]: ~55–65 caracteres por linha, medida confortável de leitura
            <p
              className={`max-w-[52ch] text-left leading-relaxed text-background/70 [text-wrap:pretty] ${
                footer ? "hero-description mt-[3.5vh]" : "mt-10 text-lg lg:text-xl"
              }`}
            >
              {description}
            </p>
          )}
        </div>
      </div>

      {footer && (
        <div className="container-edge relative z-10 w-full pb-[4vh] [&>div:first-child]:!mb-[3vh] [&_.grid]:!gap-y-[3vh]">
          {footer}
        </div>
      )}
    </section>
  );
};

export default PageHero;
