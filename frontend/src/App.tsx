import { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import SiteLayout from "@/components/site/SiteLayout";
import Index from "./pages/Index";

// As demais páginas são carregadas sob demanda (code splitting):
// quem abre a home não baixa o código das outras páginas na hora.
const paginas = {
  Sobre: () => import("./pages/Sobre"),
  Postos: () => import("./pages/Postos"),
  Ceres: () => import("./pages/Ceres"),
  Lubrificantes: () => import("./pages/Lubrificantes"),
  Hotel: () => import("./pages/Hotel"),
  OndeEstamos: () => import("./pages/OndeEstamos"),
  Carreiras: () => import("./pages/Carreiras"),
  Contato: () => import("./pages/Contato"),
  AreaCliente: () => import("./pages/AreaCliente"),
  NotFound: () => import("./pages/NotFound"),
};

const Sobre = lazy(paginas.Sobre);
const Postos = lazy(paginas.Postos);
const Ceres = lazy(paginas.Ceres);
const Lubrificantes = lazy(paginas.Lubrificantes);
const Hotel = lazy(paginas.Hotel);
const OndeEstamos = lazy(paginas.OndeEstamos);
const Carreiras = lazy(paginas.Carreiras);
const Contato = lazy(paginas.Contato);
const AreaCliente = lazy(paginas.AreaCliente);
const NotFound = lazy(paginas.NotFound);

// Depois que a página atual terminou de carregar, baixa em segundo plano o
// código das outras páginas: assim a troca de página não espera a rede.
// (São poucos KB; as imagens de cada página continuam sendo baixadas só quando abertas.)
const preCarregarPaginas = () => {
  const carregar = () => Object.values(paginas).forEach((importar) => importar().catch(() => {}));
  const quandoOcioso = () =>
    "requestIdleCallback" in window ? window.requestIdleCallback(carregar) : setTimeout(carregar, 1500);

  if (document.readyState === "complete") quandoOcioso();
  else window.addEventListener("load", quandoOcioso, { once: true });
};

preCarregarPaginas();

const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { path: "/", element: <Index /> },
      { path: "/sobre", element: <Sobre /> },
      { path: "/postos", element: <Postos /> },
      { path: "/ceres", element: <Ceres /> },
      { path: "/lubrificantes", element: <Lubrificantes /> },
      { path: "/hotel", element: <Hotel /> },
      { path: "/onde-estamos", element: <OndeEstamos /> },
      { path: "/trabalhe-conosco", element: <Carreiras /> },
      { path: "/contato", element: <Contato /> },
      { path: "/area-do-cliente", element: <AreaCliente /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

const App = () => (
  <>
    <Toaster />
    <RouterProvider router={router} />
  </>
);

export default App;
