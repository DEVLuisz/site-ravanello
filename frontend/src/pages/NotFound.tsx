import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: rota inexistente:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-carbon text-carbon-foreground flex items-center pt-32 pb-20">
      <div className="container-edge text-center max-w-3xl mx-auto">
        <div className="font-display text-[12rem] leading-none text-brand">404</div>
        <div className="eyebrow text-background/60 mb-8">Página não encontrada</div>
        <p className="font-display text-3xl lg:text-4xl mb-12">
          O caminho que você procurou não existe por aqui.
        </p>
        <Link to="/" className="btn-ghost-light">
          Voltar ao início <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
