import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import ResponsiveImage, { type ImageSource } from "./ResponsiveImage";

interface UnitCardProps {
  index: string;
  name: string;
  since: string;
  description: string;
  image: ImageSource;
  to: string;
}

const UnitCard = ({ index, name, since, description, image, to }: UnitCardProps) => {
  return (
    <Link
      to={to}
      className="group relative block bg-carbon text-carbon-foreground overflow-hidden"
    >
      {/* Quadrado. O texto fica no fluxo (não absoluto) e o overflow é visível neste nível:
          assim, se o conteúdo não couber (card estreito), o quadro cresce em vez de o texto invadir o topo. */}
      <div className="aspect-square relative flex flex-col justify-between gap-6">
        <div className="absolute inset-0 overflow-hidden">
          <ResponsiveImage
            src={image}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            alt={name}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all [transition-duration:1200ms] [transition-timing-function:cubic-bezier(0.65,0,0.35,1)]"
          />
          <div className="absolute inset-0 bg-gradient-fade-bottom" />
        </div>
        <div className="relative px-6 pt-6 flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-background/80">
          <span>{index}</span>
          <span>{since}</span>
        </div>
        <div className="relative p-6 lg:p-8">
          <h3 className="font-display text-3xl lg:text-4xl leading-none mb-3 text-background">
            {name}
          </h3>
          <p className="text-background/75 text-sm leading-relaxed max-w-sm mb-6">
            {description}
          </p>
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-background border-b border-brand pb-1 group-hover:gap-4 transition-all">
            Conhecer <ArrowUpRight size={12} />
          </div>
        </div>
        <div className="absolute top-0 left-0 w-1 h-0 bg-brand group-hover:h-full transition-all duration-700" />
      </div>
    </Link>
  );
};

export default UnitCard;
