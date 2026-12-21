import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
import { temNovidadeNoAr } from "@/lib/novidades";

const AREA_CLIENTE = "/area-do-cliente";

/** Bolinha vermelha piscando: há comunicado no ar na Área do Cliente. */
const Bolinha = ({ className = "" }: { className?: string }) => (
  <span className={`pointer-events-none flex h-2.5 w-2.5 ${className}`} aria-hidden="true">
    <span className="absolute inline-flex h-full w-full rounded-full bg-brand opacity-75 animate-ping motion-reduce:hidden" />
    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand ring-2 ring-background" />
  </span>
);

const links = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "História" },
  { to: "/postos", label: "Postos" },
  { to: "/ceres", label: "Ceres TRR" },
  { to: "/lubrificantes", label: "Lubrificantes" },
  { to: "/hotel", label: "Hotel 10" },
  { to: "/onde-estamos", label: "Onde estamos" },
  { to: "/trabalhe-conosco", label: "Carreiras" },
  { to: "/contato", label: "Contato" },
  { to: "/area-do-cliente", label: "Área do Cliente" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const novidade = temNovidadeNoAr();

  // Com comunicado no ar, o menu leva direto à seção de novidades.
  const comBolinha = (to: string) => to === AREA_CLIENTE && novidade;
  const destino = (to: string) => (comBolinha(to) ? `${AREA_CLIENTE}#novidades` : to);
  const rotuloAcessivel = (to: string, label: string) =>
    comBolinha(to) ? `${label} (há novidade)` : undefined;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        transparent
          ? "bg-transparent text-background"
          : "bg-background/95 backdrop-blur-md text-foreground border-b border-foreground/10"
      }`}
    >
      <div className="container-edge flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="Logo Grupo Ravanello"
            className="w-20 h-20 object-contain group-hover:rotate-12 transition-transform"
          />

          {/* Entre 1280px e 1536px o nome some para caber o menu completo */}
          <div className="hidden sm:block xl:hidden 2xl:block leading-none">
            <div className="font-display text-lg tracking-tight">
              Grupo Ravanello
            </div>

            <div className="font-mono text-[9px] uppercase tracking-[0.3em] opacity-70 mt-1">
              Desde 1972
            </div>
          </div>
        </Link>

        {/* 10 links não cabem em 1024px: o menu completo aparece a partir de 1280px (xl) */}
        <nav className="hidden xl:flex items-center gap-5 2xl:gap-8" aria-label="Menu principal">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={destino(l.to)}
              end={l.to === "/"}
              aria-label={rotuloAcessivel(l.to, l.label)}
              className={({ isActive }) =>
                `relative font-mono uppercase text-[11px] tracking-[0.15em] 2xl:tracking-[0.2em] transition-colors hover:text-brand ${
                  isActive ? "text-brand" : ""
                }`
              }
            >
              {l.label}
              {comBolinha(l.to) && <Bolinha className="absolute -top-2 -right-3" />}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="relative xl:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label={
            (open ? "Fechar menu" : "Abrir menu") +
            (novidade ? " (há novidade na Área do Cliente)" : "")
          }
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
          {!open && novidade && <Bolinha className="absolute top-1 right-1" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="xl:hidden bg-carbon text-carbon-foreground border-t border-background/10">
          <nav className="container-edge py-8 flex flex-col gap-5" aria-label="Menu principal">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={destino(l.to)}
                end={l.to === "/"}
                aria-label={rotuloAcessivel(l.to, l.label)}
                className={({ isActive }) =>
                  `relative self-start font-display text-2xl ${isActive ? "text-brand" : ""}`
                }
              >
                {l.label}
                {comBolinha(l.to) && <Bolinha className="absolute top-0 -right-4" />}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
