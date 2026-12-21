import ResponsiveImage, { type ImageSource } from "./ResponsiveImage";

interface Props {
  index: string;          // "01"
  total: string;          // "06"
  eyebrow: string;        // "Posto Centro"
  title: string;          // "Posto Ravanello — Centro"
  city: string;           // "União da Vitória — PR"
  address: string;
  description: string;
  image: ImageSource;
  services: string[];     // ["Loja de Conveniência", "Estação Café", ...]
  highlight?: string;     // optional unique line ("Loja Estação Café 24h")
  reverse?: boolean;
}

const FullScreenSection = ({
  index, total, eyebrow, title, city, address, description, image, services, highlight, reverse,
}: Props) => {
  return (
    <section className="min-h-screen bg-background text-foreground flex items-stretch border-t border-foreground/10">
      <div className={`grid lg:grid-cols-2 w-full ${reverse ? "lg:[direction:rtl]" : ""}`}>
        {/* Imagens */}
        <div className="relative min-h-[60vh] lg:aspect-auto lg:min-h-screen overflow-hidden bg-carbon [direction:ltr]">
          <ResponsiveImage
            src={image}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt={title}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-contain transition-transform [transition-duration:1500ms] hover:scale-105"
          />
          {/* Mudar para object-cover (na tag ClassName da imagem) quando tiver imagens dos postos em 1920x1080 */}
          <div className="absolute inset-0 bg-gradient-to-t from-carbon/60 via-transparent to-transparent" />
          <div className="absolute top-8 left-8 right-8 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-background/80">
            <span>{eyebrow}</span>
            <span>{index} / {total}</span>
          </div>
          {highlight && (
            <div className="absolute bottom-8 left-8 bg-brand text-brand-foreground px-5 py-3 font-mono text-[10px] uppercase tracking-[0.25em]">
              {highlight}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex items-center px-8 md:px-16 lg:px-20 py-20 lg:py-32 [direction:ltr]">
          <div className="max-w-xl">
            <div className="font-display text-[10px] uppercase tracking-[0.3em] text-foreground/50 mb-6">
              Capítulo {index}
            </div>
            <h2 className="font-display leading-[0.95] tracking-tight text-5xl lg:text-7xl mb-8">
              {title}
            </h2>
            <div className="flex flex-col gap-2 mb-8 font-mono text-xs uppercase tracking-[0.2em] text-foreground/70">
              <span>{city}</span>
              <span className="text-foreground/50 normal-case tracking-normal font-body text-sm">
                {address}
              </span>
            </div>
            <p className="text-lg text-foreground/75 leading-relaxed mb-10">{description}</p>

            <div className="border-t border-foreground/15 pt-6">
              <div className="eyebrow text-foreground/50 mb-4">Serviços disponíveis</div>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
                {services.map((s) => (
                  <li key={s} className="flex items-center gap-3 text-sm">
                    <span className="w-1.5 h-1.5 bg-brand shrink-0" />
                    <span className="text-foreground/85">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FullScreenSection;
