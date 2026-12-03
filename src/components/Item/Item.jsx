import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { IconoEstrellaVacia } from "../icons/IconoEstrellaVacia";
import { IconoEstrellaRellena } from "../icons/IconoEstrellaRellena";
import { ImagenRota } from "../imagen-rota/ImagenRota";
import styles from "./Item.module.css";

export const Item = ({ game }) => {
  const { id, title, price, image, stock } = game;
  const { addToCart, favoritos, toggleFavorito } = useCart();

  const [isAdding, setIsAdding] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  },);

  const isFavorite = favoritos.includes(id);
  const sinStock = !stock || Number(stock) <= 0;

  const handleAddToCart = () => {
    if (sinStock) return;

    setIsAdding(true);
    addToCart(game);

    setTimeout(() => {
      setIsAdding(false);
    }, 800);
  };

  return (
    <div className={`${styles.gameCard} ${sinStock ? styles.cardSinStock : ""}`}>
      <Link to={`/producto/${id}`} className={styles.gameImageLink}>
        <div className={styles.gameImageContainer}>
          {!image || imgError ? (
            <ImagenRota className={styles.gameImage} alt={title} />
          ) : (
            <img
              src={image}
              alt={title}
              className={styles.gameImage}
              onError={() => setImgError(true)}
            />
          )}

          {sinStock && <span className={styles.badgeSinStock}>Sin Stock</span>}
        </div>
      </Link>

      <div className={styles.gameInfo}>
        <div className={styles.titleContainer}>
          <button
            className={styles.favoriteBtn}
            onClick={() => toggleFavorito(id)}
            data-tooltip-id="estrella-tooltip"
            data-tooltip-content={
              isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"
            }
          >
            {isFavorite ? (
              <IconoEstrellaRellena isActive={true} />
            ) : (
              <IconoEstrellaVacia isActive={false} />
            )}
          </button>

          <h3 className={styles.gameTitle}>{title}</h3>
        </div>

        <div className={styles.gameFooter}>
          <div className={styles.priceContainer}>
            <span className={styles.currentPrice}>
              $ {price ? price.toLocaleString("es-AR") : " N/D "}
            </span>
          </div>

          <button
            className={`${styles.addToCartBtn} ${
              sinStock ? styles.btnSinStock : ""
            }`}
            onClick={handleAddToCart}
            disabled={isAdding || sinStock}
          >
            {sinStock ? "Sin Stock" : isAdding ? "Agregado!" : "Agregar"}
          </button>
        </div>
      </div>
    </div>
  );
};
