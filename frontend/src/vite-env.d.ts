/// <reference types="vite/client" />

/** Resultado de `import foto from "@/assets/foto.jpg?responsive"` (vite-imagetools). */
interface ResponsivePicture {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
}

declare module "*?responsive" {
  const picture: ResponsivePicture;
  export default picture;
}
