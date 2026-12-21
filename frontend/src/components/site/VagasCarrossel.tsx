// ATENÇÃO: este arquivo existe igual em dois lugares:
//   - site:   frontend/src/components/site/VagasCarrossel.tsx
//   - portal: web/src/components/VagasCarrossel.tsx
// Ao mudar um, copie para o outro.
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import VagaCard, { type VagaCardDados } from "./VagaCard";

type Item = VagaCardDados & { id: number | string };

type Props = {
  vagas: Item[];
  acao?: (vaga: Item) => ReactNode;
};

const pad = (n: number) => String(n).padStart(2, "0");

// Carrossel com rolagem nativa (arrastar no celular, setas no computador).
// Sem biblioteca: scroll-snap do CSS segura cada card no lugar.
const VagasCarrossel = ({ vagas, acao }: Props) => {
  const trilhoRef = useRef<HTMLDivElement>(null);
  const [estado, setEstado] = useState({ anterior: false, proximo: false, atual: 1, visiveis: 1 });

  const medir = useCallback(() => {
    const el = trilhoRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const passo = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth;
    const visiveis = Math.max(1, Math.round(el.clientWidth / passo));
    const noFim = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atual = noFim ? vagas.length : Math.min(vagas.length, Math.round(el.scrollLeft / passo) + 1);
    setEstado({ anterior: el.scrollLeft > 4, proximo: !noFim, atual, visiveis });
  }, [vagas.length]);

  useEffect(() => {
    const el = trilhoRef.current;
    if (!el) return;
    medir();
    const obs = new ResizeObserver(medir);
    obs.observe(el);
    el.addEventListener("scroll", medir, { passive: true });
    return () => {
      obs.disconnect();
      el.removeEventListener("scroll", medir);
    };
  }, [medir]);

  const rolar = (direcao: 1 | -1) => {
    const el = trilhoRef.current;
    if (!el) return;
    el.scrollBy({ left: direcao * el.clientWidth, behavior: "smooth" });
  };

  const temSetas = estado.anterior || estado.proximo;
  const ultimoVisivel = Math.min(vagas.length, estado.atual + estado.visiveis - 1);

  return (
    <div>
      <div
        ref={trilhoRef}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Vagas abertas"
        tabIndex={0}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {vagas.map((vaga, i) => (
          <div
            key={vaga.id}
            role="group"
            aria-roledescription="vaga"
            aria-label={`${i + 1} de ${vagas.length}`}
            className="snap-start shrink-0 w-[85%] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
          >
            <VagaCard vaga={vaga} acao={acao?.(vaga)} />
          </div>
        ))}
      </div>

      {temSetas && (
        <div className="mt-10 flex items-center justify-between gap-6">
          <div className="eyebrow text-foreground/50" aria-live="polite">
            {pad(estado.atual)}
            {ultimoVisivel > estado.atual && `–${pad(ultimoVisivel)}`} / {pad(vagas.length)}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => rolar(-1)}
              disabled={!estado.anterior}
              aria-label="Vagas anteriores"
              className="inline-flex size-12 items-center justify-center border border-foreground/30 transition-colors hover:border-brand hover:text-brand disabled:opacity-30 disabled:hover:border-foreground/30 disabled:hover:text-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => rolar(1)}
              disabled={!estado.proximo}
              aria-label="Próximas vagas"
              className="inline-flex size-12 items-center justify-center border border-foreground/30 transition-colors hover:border-brand hover:text-brand disabled:opacity-30 disabled:hover:border-foreground/30 disabled:hover:text-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VagasCarrossel;
