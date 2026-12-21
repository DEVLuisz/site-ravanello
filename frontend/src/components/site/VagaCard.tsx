// ATENÇÃO: este arquivo existe igual em dois lugares:
//   - site:   frontend/src/components/site/VagaCard.tsx
//   - portal: web/src/components/VagaCard.tsx
// A pré-visualização do portal usa este card para mostrar a vaga exatamente
// como ela aparece no site. Ao mudar um, copie para o outro.
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { BriefcaseBusiness, MapPin, X, ZoomIn } from "lucide-react";

export type VagaCardDados = {
  titulo: string;
  unidade: string;
  endereco: string;
  cidade: string;
  descricao: string;
  imagemUrl: string | null;
};

type Props = {
  vaga: VagaCardDados;
  /** Botão no rodapé do card (no site: "Candidatar-se"). */
  acao?: ReactNode;
};

// Imagem em tela cheia. Fecha no X, no Esc ou clicando fora da imagem.
const ImagemAmpliada = ({ src, alt, onFechar }: { src: string; alt: string; onFechar: () => void }) => {
  const fecharRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const anterior = document.activeElement as HTMLElement | null;
    fecharRef.current?.focus();
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") onFechar();
    };
    document.addEventListener("keydown", tecla);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = overflow;
      anterior?.focus();
    };
  }, [onFechar]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onFechar}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-10"
    >
      <img
        src={src}
        alt={alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-full max-w-full object-contain shadow-2xl"
      />
      <button
        ref={fecharRef}
        type="button"
        onClick={onFechar}
        aria-label="Fechar imagem"
        className="absolute right-4 top-4 inline-flex size-12 items-center justify-center bg-white/10 text-white transition-colors hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <X size={22} />
      </button>
    </div>,
    document.body,
  );
};

const VagaCard = ({ vaga, acao }: Props) => {
  const [aberta, setAberta] = useState(false);
  const [cortada, setCortada] = useState(false);
  const textoRef = useRef<HTMLParagraphElement>(null);
  const [ampliada, setAmpliada] = useState(false);
  // Lupa no hover (só com mouse): a imagem cresce a partir do ponto do cursor.
  const [lupa, setLupa] = useState(false);
  const [origem, setOrigem] = useState("50% 50%");
  const fecharAmpliada = useCallback(() => setAmpliada(false), []);

  const moverLupa = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setOrigem(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
    setLupa(true);
  };

  const altImagem = `Imagem da vaga ${vaga.titulo || ""}`.trim();

  // Só mostra "Ler mais" quando a descrição passa das 4 linhas.
  useLayoutEffect(() => {
    const el = textoRef.current;
    if (!el || aberta) return;
    const medir = () => setCortada(el.scrollHeight > el.clientHeight + 1);
    medir();
    const obs = new ResizeObserver(medir);
    obs.observe(el);
    return () => obs.disconnect();
  }, [vaga.descricao, aberta]);

  return (
    <article className="group flex h-full flex-col bg-surface text-foreground border border-foreground/10">
      {/* 4:5 (ex.: 1080×1350, formato de post do Instagram). object-contain
          nunca corta a arte: imagens em outro formato ganham faixas escuras. */}
      <div className="relative aspect-[4/5] overflow-hidden bg-carbon">
        {vaga.imagemUrl ? (
          <button
            type="button"
            onClick={() => setAmpliada(true)}
            onPointerMove={moverLupa}
            onPointerLeave={() => setLupa(false)}
            aria-label={`Ampliar ${altImagem.charAt(0).toLowerCase()}${altImagem.slice(1)}`}
            className="group/img block size-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
          >
            <img
              src={vaga.imagemUrl}
              alt=""
              loading="lazy"
              draggable={false}
              style={{ transform: lupa ? "scale(1.8)" : "scale(1)", transformOrigin: origem }}
              className="size-full object-contain transition-transform duration-300 ease-out"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 right-4 inline-flex size-10 items-center justify-center bg-black/60 text-white transition-opacity group-hover/img:opacity-0"
            >
              <ZoomIn size={18} />
            </span>
          </button>
        ) : (
          <div className="flex size-full items-center justify-center bg-gradient-brand">
            <BriefcaseBusiness size={56} strokeWidth={1.25} className="text-white/80" aria-hidden="true" />
          </div>
        )}
        <span className="pointer-events-none absolute left-4 top-4 bg-brand px-3 py-1.5 eyebrow text-brand-foreground">
          Vaga aberta
        </span>
      </div>
      {ampliada && vaga.imagemUrl && (
        <ImagemAmpliada src={vaga.imagemUrl} alt={altImagem} onFechar={fecharAmpliada} />
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="eyebrow text-brand mb-3 break-words">{vaga.unidade || "Unidade"}</div>

        <h3 className="font-display font-bold text-2xl leading-tight mb-4 break-words">
          {vaga.titulo || "Nome da vaga"}
        </h3>

        {(vaga.endereco || vaga.cidade) && (
          <p className="flex items-start gap-2 text-sm text-foreground/60 mb-5">
            <MapPin size={14} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
            <span className="break-words">
              {vaga.endereco}
              {vaga.endereco && vaga.cidade && <br />}
              {vaga.cidade}
            </span>
          </p>
        )}

        <p
          ref={textoRef}
          className={`text-foreground/75 leading-relaxed whitespace-pre-line break-words ${aberta ? "" : "line-clamp-4"}`}
        >
          {vaga.descricao || "Descrição da vaga."}
        </p>

        {(cortada || aberta) && (
          <button
            type="button"
            onClick={() => setAberta((v) => !v)}
            aria-expanded={aberta}
            className="mt-3 self-start text-sm font-bold text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            {aberta ? "Ler menos" : "Ler mais"}
          </button>
        )}

        {acao && <div className="mt-auto pt-8">{acao}</div>}
      </div>
    </article>
  );
};

export default VagaCard;
