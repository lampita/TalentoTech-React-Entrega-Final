import { useState } from "react";
import { ImagenRota } from "./ImagenRota";

export const ImagenProducto = ({
  src,
  alt = "Imagen del producto",
  className = "",
  ...props
}) => {
  const [failedUrl, setFailedUrl] = useState(null);

  const hasError = !src || failedUrl === src;

  const handleImageLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.target;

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
