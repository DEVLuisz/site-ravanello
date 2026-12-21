import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-carbon text-carbon-foreground">
      <div className="container-edge py-20 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <Link to="/" className="flex items-center gap-3 group">
                <img
                  src={logo}
                  alt="Logo Grupo Ravanello"
                  className="w-20 h-20 object-contain group-hover:rotate-12 transition-transform"
                />
              </Link>
              <div>
                <div className="font-display text-2xl">Grupo Ravanello</div>
                <div className="eyebrow opacity-60 mt-1">
                  Cuidar e servir sempre
                </div>
              </div>
            </div>
            <p className="font-display text-3xl lg:text-4xl leading-tight max-w-md">
              Mais de meio século cuidando de quem segue em frente.
            </p>
            <Link to="/contato" className="btn-ghost-light mt-10">
              Fale com a gente <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Links */}
          <div className="lg:col-span-3 lg:col-start-7">
            <div className="eyebrow opacity-60 mb-6">Unidades</div>
            <ul className="space-y-3 font-display text-xl">
              <li>
                <Link
                  to="/postos"
                  className="hover:text-brand transition-colors"
                >
                  Postos de Combustíveis
                </Link>
              </li>
              <li>
                <Link
                  to="/postos"
                  className="hover:text-brand transition-colors"
                >
                  Conveniências
                </Link>
              </li>
              <li>
                <Link
                  to="/ceres"
                  className="hover:text-brand transition-colors"
                >
                  TRRs
                </Link>
              </li>
              <li>
                <Link
                  to="/lubrificantes"
                  className="hover:text-brand transition-colors"
                >
                  Lubrificantes Ravanello
                </Link>
              </li>
              <li>
                <Link
                  to="/hotel"
                  className="hover:text-brand transition-colors"
                >
                  Hotel 10 & Eventos
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="eyebrow opacity-60 mb-6">Contato</div>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 text-brand shrink-0" />
                <span>
                  R. Industrial Francisco Fernandes Luís, 685 - São Joaquim,
                  União da Vitória - PR, 84605-168
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-1 text-brand shrink-0" />
                <span>(42) 3135-4500</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-1 text-brand shrink-0" />
                <span>recrutamento@gruporavanello.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between gap-4 font-display text-[10px] uppercase tracking-[0.2em] opacity-50">
          <div>
            © {new Date().getFullYear()} Grupo Ravanello — Todos os direitos
            reservados
          </div>
          <div>Est. 1972 · União da Vitória · PR</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
