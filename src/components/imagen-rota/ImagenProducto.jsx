import { useState } from "react";
import { ImagenRota } from "./ImagenRota";

export const ImagenProducto = ({
  src,
  alt = "Imagen del producto",
  className = "",
  ...props
}) => {
  const [failedUrl, setFailedUrl] = useState(null);

  // Falla si no hay URL o si la URL actual ya fue marcada como fallida
  const hasError = !src || failedUrl === src;

  const handleImageLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.target;

    // Detecta el cartel de error 404 de ibb.co (180x180)
    if (
      src?.includes("ibb.co") &&
      naturalWidth === 180 &&
      naturalHeight === 180
    ) {
      setFailedUrl(src);
    }
  };

  if (hasError) {
    return <ImagenRota className={className} alt={alt} {...props} />;
  }

  return (
    <img
      key={src}
      src={src}
      alt={alt}
      className={className}
      onLoad={handleImageLoad}
      onError={() => setFailedUrl(src)}
      {...props}
    />
  );
};
