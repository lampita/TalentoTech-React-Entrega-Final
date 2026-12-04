import { useState, useEffect } from "react";
import { db } from "../../firestore/config";
import { FormularioStockContainer } from "./FormularioStockContainer";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import styles from "./GestionStock.module.css";
import { Tooltip } from "react-tooltip";
import { Alert, Modal, Button } from "react-bootstrap";
import { ImagenProducto } from "../handle-imagen-producto/ImagenProducto";

const GestionStock = () => {
  const [productos, setProductos] = useState([]);
  const [idAEliminar, setIdAEliminar] = useState(null);
  const [productoAEditar, setProductoAEditar] = useState(null);
  const [alerta, setAlerta] = useState(null);

  const obtenerProductos = async () => {
    const productosRef = collection(db, "productos");
    const resp = await getDocs(productosRef);
    const lista = resp.docs.map((doc) => ({ ...doc.data(), id: doc.id }));

    lista.sort((a, b) => Number(b.id) - Number(a.id));
    setProductos(lista);
  };

  const solicitarEliminacion = (id) => {
    setIdAEliminar(id);
  };

  useEffect(() => {
    obtenerProductos();
  }, []);

  const confirmarEliminacion = async () => {
    if (!idAEliminar) return;

    try {
      await deleteDoc(doc(db, "productos", idAEliminar));
      setProductos((prev) => prev.filter((prod) => prod.id !== idAEliminar));
      if (productoAEditar?.id === idAEliminar) setProductoAEditar(null);
      setIdAEliminar(null);
      setAlerta("Producto Eliminado");
      setTimeout(() => setAlerta(null), 3000);
    } catch (error) {
      console.error("Error al eliminar el producto:", error);
      setIdAEliminar(null);
      setAlerta("Error. No se pudo eliminar el producto");
      setTimeout(() => setAlerta(null), 3000);
    }
  };

  return (
    <section className={styles.contenedorPrincipal}>
      <Modal
        show={idAEliminar !== null}
        onHide={() => setIdAEliminar(null)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Confirmar eliminación</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Está seguro de que desea eliminar este producto? Esta acción no se
          puede deshacer.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setIdAEliminar(null)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={confirmarEliminacion}>
            Eliminar
          </Button>
        </Modal.Footer>
      </Modal>

      <header className={styles.headerTitulo}>
        <h2>Gestión de Stock</h2>
      </header>
      <div>
        {alerta && (
          <Alert variant="danger" dismissible onClose={() => setAlerta(null)}>
            {alerta}
          </Alert>
        )}
      </div>
      <div className={styles.layoutGrid}>
        <aside className={styles.columnaFormulario}>
          <FormularioStockContainer
            productoAEditar={productoAEditar}
            limpiarEdicion={() => setProductoAEditar(null)}
            recargarProductos={obtenerProductos}
          />
        </aside>

        <div className={styles.columnaLista}>
          {productos.map((prod) => (
            <article key={prod.id} className={styles.tarjetaHorizontal}>
              <ImagenProducto
                src={prod.image}
                alt={prod.title}
                className={styles.caratula}
              />

              <div className={styles.infoJuego}>
                <div className={styles.filaSuperior}>
                  <span className={styles.badgeId}>#{prod.id}</span>
                  <h4 className={styles.tituloJuego}>{prod.title}</h4>
                </div>

                <p
                  className={styles.descripcionCorta}
                  data-tooltip-id="descri-tooltip"
                  data-tooltip-content={prod.descripcion}
                >
                  {prod.descripcion}
                </p>

                <div className={styles.metaDatos}>
                  <span className={styles.precio}>
                    ${Number(prod.price).toLocaleString("es-AR")}
                  </span>
                  <span
                    className={
                      prod.stock <= 5 ? styles.stockBajo : styles.stock
                    }
                  >
                    Stock: {prod.stock} u.
                  </span>
                </div>
              </div>

              <div className={styles.acciones}>
                <button
                  type="button"
                  onClick={() => setProductoAEditar(prod)}
                  className={styles.btnEditar}
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => solicitarEliminacion(prod.id)}
                  className={styles.btnEliminar}
                >
                  Eliminar
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <Tooltip
        id="descri-tooltip"
        place="bottom"
        style={{
          maxWidth: "50vh",
          backgroundColor: "#121926",
          color: "#ffffff",
          border: "1px solid #0072ce",
          borderRadius: "8px",
          fontFamily: "Plus Jakarta Sans, sans-serif",
          fontSize: "0.85rem",
          boxShadow: "0 4px 15px rgba(0, 114, 206, 0.3)",
          textAlignLast: "left",
          zIndex: 999,
        }}
      />
    </section>
  );
};

export default GestionStock;
