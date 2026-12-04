import { useState, useEffect } from "react";
import { validarFormularioProducto } from "../form-validaciones/FormValidaciones";
import styles from "./FormularioStockProducto.module.css";
import {ImagenProducto} from "../handle-imagen-producto/ImagenProducto"

export function FormularioStockProducto({
  datosForm,
  manejarCambio,
  manejarEnvio,
  manejarCambioImagen,
  modoEdicion,
  cancelarEdicion,
}) {
  const [errores, setErrores] = useState({});
  const [archivoSeleccionado, setArchivoSeleccionado] = useState(null);

  useEffect(() => {
    setErrores({});
    setArchivoSeleccionado(null);
  }, [modoEdicion, datosForm.id]);

  const handleInputChange = (e) => {
    const { name } = e.target;
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: undefined }));
    }
    manejarCambio(e);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setArchivoSeleccionado(file);
    if (errores.image) {
      setErrores((prev) => ({ ...prev, image: undefined }));
    }
    manejarCambioImagen(e);
  };

  const handleSubmitValidado = (e) => {
    e.preventDefault();

    const {
      esValido,
      errores: nuevosErrores,
      datosSanitizados,
    } = validarFormularioProducto(datosForm, modoEdicion, archivoSeleccionado);

    if (!esValido) {
      setErrores(nuevosErrores);
      return;
    }

    setErrores({});

    manejarEnvio(e, datosSanitizados);
  };

  return (
    <form
      className={styles.formulario}
      onSubmit={handleSubmitValidado}
      noValidate
    >
      <h3 className={styles.tituloForm}>
        {modoEdicion ? "Editar Producto" : "Agregar Nuevo Producto"}
      </h3>

      <div className={styles.filaDoble}>
        <div className={styles.campo}>
          <label htmlFor="id">ID</label>
          <input
            id="id"
            min={0}
            step={1}
            type="number"
            name="id"
            value={datosForm.id}
            onChange={handleInputChange}
            disabled={modoEdicion}
            required
          />
          {errores.id && <span className={styles.errorText}>{errores.id}</span>}
        </div>

        <div className={styles.campo}>
          <label htmlFor="stars">Puntuación</label>
          <select
            id="stars"
            name="stars"
            value={datosForm.stars}
            onChange={handleInputChange}
            required
          >
            <option value="" disabled>
              Elegir
            </option>
            <option value={1}>⭐</option>
            <option value={2}>⭐⭐</option>
            <option value={3}>⭐⭐⭐</option>
            <option value={4}>⭐⭐⭐⭐</option>
            <option value={5}>⭐⭐⭐⭐⭐</option>
          </select>
          {errores.stars && (
            <span className={styles.errorText}>{errores.stars}</span>
          )}
        </div>
      </div>

      <div className={styles.campo}>
        <label htmlFor="title">Título del Juego</label>
        <input
          id="title"
          type="text"
          placeholder="Ej: EA SPORTS FC 24 PS4"
          name="title"
          value={datosForm.title}
          onChange={handleInputChange}
          required
        />
        {errores.title && (
          <span className={styles.errorText}>{errores.title}</span>
        )}
      </div>

      <div className={styles.campo}>
        <label htmlFor="image">
          {modoEdicion ? "Cambiar carátula (opcional)" : "Carátula"}
        </label>
        <input
          id="image"
          type="file"
          accept="image/*"
          name="image"
          onChange={handleFileChange}
          required={!modoEdicion}
        />
        {errores.image && (
          <span className={styles.errorText}>{errores.image}</span>
        )}
        {modoEdicion && datosForm.image && (
          <div className={styles.previewContainer}>
            <ImagenProducto src={datosForm.image}
              alt={datosForm.title}
              className={styles.previewImg}/>
            
            <span className={styles.previewTexto}>Carátula actual cargada</span>
          </div>
        )}
      </div>

      <div className={styles.campo}>
        <label htmlFor="descripcion">Descripción</label>
        <textarea
          id="descripcion"
          placeholder="Descripción original del juego..."
          name="descripcion"
          rows={3}
          value={datosForm.descripcion}
          onChange={handleInputChange}
          required
        />
        {errores.descripcion && (
          <span className={styles.errorText}>{errores.descripcion}</span>
        )}
      </div>

      <div className={styles.filaDoble}>
        <div className={styles.campo}>
          <label htmlFor="categoria">Categoría</label>
          <select
            id="categoria"
            name="categoria"
            value={datosForm.categoria}
            onChange={handleInputChange}
            required
          >
            <option value="" disabled>
              Seleccionar
            </option>
            <option value="deportes">Deportes</option>
            <option value="guerra-shooter">Guerra / Shooter</option>
            <option value="suspenso-terror">Suspenso / Terror</option>
            <option value="accion-aventura">Acción / Aventura</option>
            <option value="accion">Acción</option>
            <option value="simulacion">Simulación</option>
          </select>
          {errores.categoria && (
            <span className={styles.errorText}>{errores.categoria}</span>
          )}
        </div>

        <div className={styles.campo}>
          <label htmlFor="status">Status (opcional)</label>
          <select
            id="status"
            name="status"
            value={datosForm.status}
            onChange={handleInputChange}
          >
            <option value="">Ninguno</option>
            <option value="masVendido">Más Vendido</option>
            <option value="preventa">Preventa</option>
            <option value="ofertas">Ofertas</option>
          </select>
          {errores.status && (
            <span className={styles.errorText}>{errores.status}</span>
          )}
        </div>
      </div>

      <div className={styles.filaDoble}>
        <div className={styles.campo}>
          <label htmlFor="price">Precio ($)</label>
          <input
            id="price"
            type="number"
            min={0}
            step="0.01"
            name="price"
            value={datosForm.price}
            onChange={handleInputChange}
            required
          />
          {errores.price && (
            <span className={styles.errorText}>{errores.price}</span>
          )}
        </div>

        <div className={styles.campo}>
          <label htmlFor="stock">Stock</label>
          <input
            id="stock"
            type="number"
            min={0}
            placeholder="0"
            name="stock"
            value={datosForm.stock}
            onChange={handleInputChange}
            required
          />
          {errores.stock && (
            <span className={styles.errorText}>{errores.stock}</span>
          )}
        </div>
      </div>

      <div className={styles.grupoBotones}>
        <button type="submit" className={styles.btnSubmit}>
          {modoEdicion ? "Actualizar Producto" : "Guardar Producto"}
        </button>

        {modoEdicion && (
          <button
            type="button"
            onClick={cancelarEdicion}
            className={styles.btnCancelar}
          >
            Cancelar Edición
          </button>
        )}
      </div>
    </form>
  );
}
