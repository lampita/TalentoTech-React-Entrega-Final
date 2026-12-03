import styles from "./FormularioCupones.module.css";
import { Cupon } from "../cupon/Cupon";
import { useState } from "react";
import { validarFormularioCupon } from "../form-validaciones/FormValidaciones";

export function FormularioCupones({ datosForm, manejarCambio, manejarEnvio }) {
  const [porcentaje, setPorcentaje] = useState("");
  const [errores, setErrores] = useState({});
  const [estiloPorMonto, setEstiloPorMonto] = useState({
    fondo: "#A9A9A9",
    texto: "#FFFFFF",
  });

  const actualizarEstilo = (valor) => {
    const num = Number(valor);
    if (!valor || num <= 0) {
      setEstiloPorMonto({ fondo: "#A9A9A9", texto: "#FFFFFF" });
    } else if (num >= 20) {
      setEstiloPorMonto({ fondo: "#D4AF37", texto: "#2C2208" });
    } else if (num >= 10) {
      setEstiloPorMonto({ fondo: "#FF4757", texto: "#FFFFFF" });
    } else {
      setEstiloPorMonto({ fondo: "#9C6F44", texto: "#FFFFFF" });
    }
  };

  const handleInputChange = (e) => {
    const { name } = e.target;
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: undefined }));
    }
    manejarCambio(e);
  };

  const handleDescuento = (e) => {
    const nuevoValor = e.target.value;
    setPorcentaje(nuevoValor);
    if (errores.descuento) {
      setErrores((prev) => ({ ...prev, descuento: undefined }));
    }
    manejarCambio(e);
    actualizarEstilo(nuevoValor);
  };

  const generarCodigoUnico = () => {
    return Date.now().toString(36).slice(-6).toUpperCase();
  };
  const [codigoUnico, setCodigoUnico] = useState(generarCodigoUnico());

  const onSubmitLocal = (e) => {
    e.preventDefault();

    const {
      esValido,
      errores: nuevosErrores,
      datosSanitizados,
    } = validarFormularioCupon(datosForm, codigoUnico);

    if (!esValido) {
      setErrores(nuevosErrores);
      return;
    }

    setErrores({});
    manejarEnvio(e, datosSanitizados.codigo, datosSanitizados);

    setCodigoUnico(generarCodigoUnico());
    setPorcentaje("");
    actualizarEstilo("");
  };

  return (
    <form className={styles.formulario} onSubmit={onSubmitLocal} noValidate>
      <h3 className={styles.tituloForm}>Agregar Nuevo Cupon</h3>

      <div className={styles.filaDoble}>
        <div className={styles.campo}>
          <label htmlFor="idAu">ID (Automatico)</label>
          <input
            id="idAu"
            type="text"
            name="idAu"
            value={codigoUnico}
            disabled
            required
          />
        </div>

        <div className={styles.campo}>
          <label htmlFor="codigo">ID (Descriptivo)</label>
          <input
            id="codigo"
            type="text"
            name="codigo"
            placeholder="Ej: NAVIDAD"
            value={datosForm.codigo}
            onChange={handleInputChange}
            required
          />
          {errores.codigo && (
            <span className={styles.errorText}>{errores.codigo}</span>
          )}
        </div>
      </div>

      <div className={styles.campo}>
        <label htmlFor="descripcion">Descripcion</label>
        <input
          id="descripcion"
          type="text"
          placeholder="Ej: Descuento Segundo Producto"
          name="descripcion"
          value={datosForm.descripcion}
          onChange={handleInputChange}
          required
        />
        {errores.descripcion && (
          <span className={styles.errorText}>{errores.descripcion}</span>
        )}
      </div>

      <div className={styles.campo}>
        <Cupon
          descuento={porcentaje}
          diagonal={true}
          colorFondo={estiloPorMonto.fondo}
          colorTexto={estiloPorMonto.texto}
        />
      </div>

      <div className={styles.filaDoble}>
        <div className={styles.campo}>
          <label htmlFor="descuento">Descuento (%)</label>
          <input
            id="descuento"
            type="number"
            min={0}
            max={100}
            step="0.1"
            name="descuento"
            value={datosForm.descuento}
            onChange={handleDescuento}
            required
          />
          {errores.descuento && (
            <span className={styles.errorText}>{errores.descuento}</span>
          )}
        </div>

        <div className={styles.campo}>
          <label htmlFor="vencimiento">Vencimiento</label>
          <input
            id="vencimiento"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            name="vencimiento"
            value={datosForm.vencimiento}
            onChange={handleInputChange}
            required
          />
          {errores.vencimiento && (
            <span className={styles.errorText}>{errores.vencimiento}</span>
          )}
        </div>
      </div>

      <div className={styles.grupoBotones}>
        <button type="submit" className={styles.btnSubmit}>
          Guardar Cupon
        </button>
      </div>
    </form>
  );
}
