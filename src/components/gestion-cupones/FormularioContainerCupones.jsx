import { FormularioCupones } from "./FormularioCupones";
import { useState } from "react";
import { db } from "../../firestore/config";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Spinner } from "../spinner/Spinner";
import { Alert } from "react-bootstrap";

const estadoInicial = {
  codigo: "",
  descripcion: "",
  descuento: "",
  vencimiento: "",
};

export function FormularioContainerCupones({ recargarCupones }) {
  const [datosForm, setDatosForm] = useState(estadoInicial);
  const [cargando, setCargando] = useState(false);
  const [alerta, setAlerta] = useState(null);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatosForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const manejarEnvio = async (evento, codigoFinal, datosSanitizados) => {
    evento.preventDefault();

    const cuponCompleto = datosSanitizados || {
      codigo: String(codigoFinal || "")
        .trim()
        .toUpperCase(),
      descripcion: datosForm.descripcion.trim(),
      descuento: Number(datosForm.descuento),
      vencimiento: datosForm.vencimiento,
    };

    setCargando(true);
    try {
      const cuponRef = doc(db, "cupones", cuponCompleto.codigo);

      const docSnap = await getDoc(cuponRef);
      if (docSnap.exists()) {
        setAlerta(
          `El cupón "${cuponCompleto.codigo}" ya existe. Intentá nuevamente.`,
        );
        setTimeout(() => setAlerta(null), 2000);
        return;
      }

      await setDoc(cuponRef, cuponCompleto);

      setAlerta("¡Cupón agregado con éxito!");
      setTimeout(() => setAlerta(null), 2000);

      setDatosForm(estadoInicial);

      if (recargarCupones) {
        recargarCupones();
      }
    } catch (error) {
      console.error("Error al guardar el cupón:", error);
      setAlerta("Hubo un error al guardar el cupón.");
      setTimeout(() => setAlerta(null), 2000);
    } finally {
      setCargando(false);
    }
  };

  if (cargando) {
    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxSizing: "border-box",
        }}
      >
        <Spinner />
      </div>
    );
  }

  return (
    <>
      <div>
        {alerta && (
          <Alert variant="danger" dismissible onClose={() => setAlerta(null)}>
            {alerta}
          </Alert>
        )}
      </div>
      <FormularioCupones
        datosForm={datosForm}
        manejarCambio={manejarCambio}
        manejarEnvio={manejarEnvio}
      />
    </>
  );
}
