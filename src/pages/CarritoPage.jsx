import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import marioImg from "../assets/images/cart/mariokart.webp";
import { BotonTriangulo } from "../components/botones-mando/BotonTriangulo";
import { BotonEquis } from "../components/botones-mando/BotonEquis";
import { BotonCuadrado } from "../components/botones-mando/BotonCuadrado";
import { BotonCirculo } from "../components/botones-mando/BotonCirculo";
import { Tooltip } from "react-tooltip";
import Alert from "react-bootstrap/Alert";
import { Spinner } from "../components/spinner/Spinner";
import { ImagenProducto } from "../components/handle-imagen-producto/ImagenProducto";
import styles from "./CarritoPage.module.css";

export const CarritoPage = () => {
  const {
    cart,
    totalPrice,
    addToCart,
    decreaseQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const navigate = useNavigate();
  const [alerta, setAlerta] = useState(null);
  const [procesandoPago, setProcesandoPago] = useState(false);
  const [mensajeDePago, setMensajeDePago]=useState(true)
  const primerMensaje="Tu Pago fue Rechazado por falta de fondos...";
  const segundoMensaje="No insistas. No tenés fondos...";

  if (cart.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <img src={marioImg} alt="Carrito Vacío" className={styles.marioImage} />
        <h2>Carrito vacío !</h2>

        <button
          className={styles.goBackBtn}
          onClick={() => navigate("/productos")}
        >
          Ir a Productos
        </button>
      </div>
    );
  }

  return (
    <div className={styles.cartPageContainer}>
      <div>{procesandoPago && <Spinner />}</div>
      <div>
        {alerta && (
          <Alert variant="danger" dismissible onClose={() => setAlerta(null)}>
            {alerta}
          </Alert>
        )}
      </div>

      <div className={styles.cartContent}>
        <div className={styles.itemsList}>
          {cart.map((item) => (
            <div key={item.id} className={styles.cartItem}>
              <div className={styles.itemImageContainer}>
                <ImagenProducto
                  src={item.image}
                  alt={item.title}
                  className={styles.itemImage}
                />
              </div>

              <div className={styles.itemDetails}>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <span className={styles.itemPrice}>
                  $ {item.price.toLocaleString("es-AR")} c/u
                </span>
                <div className={styles.quantityDisplay}>
                  <span>
                    Cantidad: <strong>{item.quantity}</strong>
                  </span>
                </div>
              </div>

              <div className={styles.itemSubtotalSection}>
                <span className={styles.subtotalValue}>
                  $ {(item.price * item.quantity).toLocaleString("es-AR")}
                </span>
              </div>

              <div className={styles.dpadContainer}>
                <BotonTriangulo
                  className={`${styles.dpadBtn} ${styles.topBtn}`}
                  onClick={() => addToCart(item)}
                  data-tooltip-id="mando-tooltip"
                  data-tooltip-content="Uno más"
                />

                <BotonCuadrado
                  className={`${styles.dpadBtn} ${styles.leftBtn}`}
                  onClick={() => removeItem(item.id)}
                  data-tooltip-id="mando-tooltip"
                  data-tooltip-content="Eliminar del carrito"
                />

                <BotonCirculo
                  className={`${styles.dpadBtn} ${styles.rightBtn}`}
                  onClick={() => navigate("/productos")}
                  data-tooltip-id="mando-tooltip"
                  data-tooltip-content="Volver a productos"
                />

                <BotonEquis
                  className={`${styles.dpadBtn} ${styles.bottomBtn}`}
                  onClick={() => decreaseQuantity(item.id)}
                  data-tooltip-id="mando-tooltip"
                  data-tooltip-content="Uno menos"
                />
              </div>
            </div>
          ))}

          <button className={styles.clearCartBtn} onClick={clearCart}>
            Vaciar Carrito 🗑️
          </button>
        </div>

        <div className={styles.summaryCard}>
          <h3 className={styles.summaryTitle}>Resumen del Pedido</h3>

          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>${totalPrice.toLocaleString("es-AR")}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Envío</span>
            <span className={styles.freeShipping}>
              {totalPrice > 20000 ? "Gratis" : "$ 12.000"}
            </span>
          </div>

          <div className={styles.divider}></div>

          <div className={styles.totalRow}>
            <span>Total General:</span>
            <span className={styles.totalAmount}>
              {totalPrice > 20000
                ? totalPrice.toLocaleString("es-AR")
                : totalPrice + 12000}
            </span>
          </div>

          <button
            className={styles.checkoutBtn}
            onClick={() => {
              setProcesandoPago(true);

              setTimeout(
                () => mensajeDePago ? setAlerta(primerMensaje):setAlerta(segundoMensaje),
                1000,
              );
              setMensajeDePago(!mensajeDePago)
              setTimeout(() => setAlerta(null), 3500);
              setTimeout(() => setProcesandoPago(false), 3500);
            }}
          >
            Finalizar Compra
          </button>
        </div>
      </div>

      <Tooltip
        id="mando-tooltip"
        place="top"
        style={{
          backgroundColor: "#121926",
          color: "#ffffff",
          border: "1px solid #0072ce",
          borderRadius: "8px",
          fontFamily: "Plus Jakarta Sans, sans-serif",
          fontSize: "0.85rem",
          boxShadow: "0 4px 15px rgba(0, 114, 206, 0.3)",
          zIndex: 999,
        }}
      />
    </div>
  );
};
