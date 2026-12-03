import { FormularioStockProducto } from "./FormularioStockProducto";
import { useState, useEffect } from "react";
import { db } from "../../firestore/config";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { Spinner } from "../spinner/Spinner";
import { Alert } from "react-bootstrap";

const apiKey = import.meta.env.VITE_API_KEY_IMGBB;

const estadoInicial = {
  id: "",
  stars: "",
  title: "",
  price: "",
  status: "",
  stock: "",
  categoria: "",
  descripcion: "",
  image: "",
};

export function FormularioStockContainer({
  productoAEditar,
  limpiarEdicion,
  recargarProductos,
}) {
  const [datosForm, setDatosForm] = useState(estadoInicial);
  const [cargando, setCargando] = useState(false);

  const [imagenFile, setImagenFile] = useState(null);
  const [alerta, setAlerta] = useState(null);
  const modoEdicion = Boolean(productoAEditar);

  useEffect(() => {
    if (productoAEditar) {
      setDatosForm(productoAEditar);
    } else {
      setDatosForm(estadoInicial);
    }
    setImagenFile(null);
  }, [productoAEditar]);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatosForm({
      ...datosForm,
      [name]: name === "stars" ? Number(value) : value,
    });
  };

  const manejarCambioImagen = (evento) => {
    setImagenFile(evento.target.files[0]);
  };

  const cancelarEdicion = () => {
    setDatosForm(estadoInicial);
    setImagenFile(null);
    limpiarEdicion();
  };

  const subirImagenImgbb = async (archivo) => {
    const formData = new FormData();
    formData.append("image", archivo);
    const respuesta = await fetch(
      `https://api.imgbb.com/1/upload?key=${apiKey}`,
      {
        method: "POST",
        body: formData,
      },
    );
    const datos = await respuesta.json();
    if (!datos.success)
      throw new Error("La subida de la imagen a Imgbb falló.");
    return datos.data.url;
  };

  const manejarEnvio = async (evento, datosSanitizados) => {
    evento.preventDefault();
    const datosFinales = datosSanitizados || datosForm;
    const idLimpio = datosFinales.id;

    setCargando(true);
    try {
      const productoRef = doc(db, "productos", idLimpio);

      if (modoEdicion) {
        let urlImagenFinal = datosFinales.image;

        if (imagenFile) {
          urlImagenFinal = await subirImagenImgbb(imagenFile);
        }

        const datosActualizados = {
          ...datosFinales,
          image: urlImagenFinal,
        };

        await updateDoc(productoRef, datosActualizados);
        setAlerta("¡Producto actualizado con éxito!");
        setTimeout(() => setAlerta(null), 2000);

        limpiarEdicion();
      } else {
        const docSnap = await getDoc(productoRef);
        if (docSnap.exists()) {
          setAlerta(`El ID "${idLimpio}" ya está en uso. Elegí otro.`);
          setTimeout(() => setAlerta(null), 2000);
          return;
        }

        const urlImagenNueva = await subirImagenImgbb(imagenFile);

        const productoCompleto = {
          ...datosFinales,
          image: urlImagenNueva,
        };

        await setDoc(productoRef, productoCompleto);
        setAlerta("¡Producto agregado con éxito!");
        setTimeout(() => setAlerta(null), 2000);
      }

      setDatosForm(estadoInicial);
      setImagenFile(null);
      evento.target.reset();
      recargarProductos();
    } catch (error) {
      console.error("Error en el proceso de envío:", error);
      setAlerta("Hubo un error al guardar el producto.");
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
      <FormularioStockProducto
        datosForm={datosForm}
        manejarCambio={manejarCambio}
        manejarEnvio={manejarEnvio}
        manejarCambioImagen={manejarCambioImagen}
        modoEdicion={modoEdicion}
        cancelarEdicion={cancelarEdicion}
      />
    </>
  );
}
