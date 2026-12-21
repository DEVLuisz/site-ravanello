import type { ImgHTMLAttributes } from "react";

export type ImageSource = string | ResponsivePicture;

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src: ImageSource;
  /** Largura que a imagem ocupa na tela — ajuda o navegador a escolher o arquivo certo. */
  sizes?: string;
}

/**
 * Renderiza <picture> com AVIF e WebP em várias larguras quando a imagem foi
 * importada com "?responsive"; caso contrário, um <img> comum.
 */
const ResponsiveImage = ({ src, sizes = "100vw", alt = "", ...imgProps }: Props) => {
  if (typeof src === "string") {
    return <img src={src} alt={alt} {...imgProps} />;
  }

  return (
    <picture>
      {Object.entries(src.sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img src={src.img.src} width={src.img.w} height={src.img.h} alt={alt} {...imgProps} />
    </picture>
  );
};

export default ResponsiveImage;
