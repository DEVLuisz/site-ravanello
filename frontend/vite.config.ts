import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { imagetools } from "vite-imagetools";

// Imagens importadas com "?responsive" viram <picture> com AVIF + WebP em
// várias larguras: o navegador baixa só o tamanho certo para a tela.
// (larguras maiores que a foto original não são geradas — withoutEnlargement)
const responsiveImages = imagetools({
  defaultDirectives: (url) => {
    if (!url.searchParams.has("responsive")) return new URLSearchParams();
    return new URLSearchParams({
      w: "640;1024;1600;1920;2560",
      format: "avif;webp",
      // 55: em AVIF fica visualmente igual ao 72 e com ~metade do tamanho.
      quality: "55",
      withoutEnlargement: "",
      as: "picture",
    });
  },
  // Cache das imagens já convertidas DENTRO do projeto (vai no zip de deploy).
  // Sem ele, a Hostinger reconverte tudo a cada deploy (~7 min num PC de 8 núcleos,
  // perto do limite de 15 min do build). A chave é o conteúdo da imagem + as
  // diretivas, então trocar foto ou qualidade gera entradas novas sozinho.
  cache: { dir: path.resolve(__dirname, ".cache/imagetools") },
});

// Endereço padrão do backend: o mesmo computador, porta 5000 (não depende do IP do servidor).
// Para trocar, defina API_PROXY_TARGET em frontend/.env — não precisa editar este arquivo.
const DEFAULT_API_PROXY_TARGET = "http://127.0.0.1:5000";

export default defineConfig(({ mode }) => {
  // Variáveis do backend (API_TOKEN) — nunca vão para o bundle do navegador.
  const backendEnv = loadEnv(mode, path.resolve(__dirname, "../backend"), "");
  // Variáveis do frontend (API_PROXY_TARGET).
  const frontendEnv = loadEnv(mode, __dirname, "");

  const apiProxy = {
    "/api": {
      target: frontendEnv.API_PROXY_TARGET || DEFAULT_API_PROXY_TARGET,
      changeOrigin: true,
      // Repassa o IP real do visitante (X-Forwarded-For) para o rate limit do backend.
      xfwd: true,
      // O token é injetado aqui, no servidor, e não fica exposto no JavaScript do site.
      headers: backendEnv.API_TOKEN ? { "x-api-key": backendEnv.API_TOKEN } : {},
    },
  };

  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
      proxy: apiProxy,
    },

    // `npm run build && npm run preview` serve a versão de produção com o mesmo proxy.
    preview: {
      host: "::",
      port: 8080,
      proxy: apiProxy,
    },

    plugins: [react(), responsiveImages],

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
      ],
    },
  };
});
