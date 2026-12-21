import { Suspense, useEffect } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { SITE_URL, notFoundMeta, pageMeta } from "@/lib/pageMeta";

const setMeta = (selector: string, attr: "content" | "href", value: string) => {
  document.querySelector(selector)?.setAttribute(attr, value);
};

/** Atualiza título, descrição, canonical e Open Graph a cada troca de página. */
const usePageMeta = (pathname: string) => {
  useEffect(() => {
    const meta = pageMeta[pathname] ?? notFoundMeta;
    const url = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('link[rel="canonical"]', "href", url);
  }, [pathname]);
};

const PageFallback = () => <div className="min-h-screen bg-carbon" aria-busy="true" />;

const SiteLayout = () => {
  const { pathname } = useLocation();
  usePageMeta(pathname);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
};

export default SiteLayout;
