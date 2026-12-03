const CATEGORIAS_VALIDAS = [
  "deportes",
  "guerra-shooter",
  "suspenso-terror",
  "accion-aventura",
  "accion",
  "simulacion",
];

const STATUS_VALIDOS = ["", "masVendido", "preventa", "ofertas"];

export const validarFormularioProducto = (
  datosForm,
  modoEdicion,
  archivoImagen,
) => {
  const errores = {};
  const idLimpio = String(datosForm.id ?? "").trim();

  if (!modoEdicion) {
    const idNum = Number(idLimpio);
    if (!idLimpio || isNaN(idNum) || idNum < 0 || !Number.isInteger(idNum)) {
      errores.id = "El ID debe ser un número entero mayor o igual a 0.";
    }
  }

  const starsNum = Number(datosForm.stars);
  if (
    !datosForm.stars ||
    isNaN(starsNum) ||
    starsNum < 1 ||
    starsNum > 5 ||
    !Number.isInteger(starsNum)
  ) {
    errores.stars = "Seleccioná una puntuación válida entre 1 y 5.";
  }

  const tituloLimpio = datosForm.title?.trim() || "";
  if (tituloLimpio.length < 3) {
    errores.title = "El título debe tener al menos 3 caracteres válidos.";
  }

  if (!modoEdicion && !archivoImagen && !datosForm.image) {
    errores.image = "Debés seleccionar una carátula para el juego.";
  } else if (archivoImagen) {
    const tiposPermitidos = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];
    if (!tiposPermitidos.includes(archivoImagen.type)) {
      errores.image = "Formato no soportado. Usá JPG, PNG, WEBP o GIF.";
    } else if (archivoImagen.size > 5 * 1024 * 1024) {
      errores.image = "La imagen no puede superar los 5 MB.";
    }
  }

  const descLimpia = datosForm.descripcion?.trim() || "";
  if (descLimpia.length < 10) {
    errores.descripcion = "La descripción debe tener al menos 10 caracteres.";
  }

  if (!CATEGORIAS_VALIDAS.includes(datosForm.categoria)) {
    errores.categoria = "Seleccioná una categoría válida de la lista.";
  }

  const statusActual = datosForm.status || "";
  if (!STATUS_VALIDOS.includes(statusActual)) {
    errores.status = "El status seleccionado no es válido.";
  }

  const precioNum = Number(datosForm.price);
  if (datosForm.price === "" || isNaN(precioNum) || precioNum <= 0) {
    errores.price = "El precio debe ser mayor a $0.";
  }

  const stockNum = Number(datosForm.stock);
  if (
    datosForm.stock === "" ||
    isNaN(stockNum) ||
    stockNum < 0 ||
    !Number.isInteger(stockNum)
  ) {
    errores.stock = "El stock debe ser un número entero igual o mayor a 0.";
  }

  const datosSanitizados = {
    ...datosForm,
    id: idLimpio,
    stars: starsNum,
    title: tituloLimpio,
    descripcion: descLimpia,
    categoria: datosForm.categoria,
    status: statusActual,
    price: Number(precioNum.toFixed(2)),
    stock: stockNum,
  };

  return {
    esValido: Object.keys(errores).length === 0,
    errores,
    datosSanitizados,
  };
};

export const validarFormularioCupon = (datosForm, codigoUnico) => {
  const errores = {};

  const parteDescriptiva = String(datosForm.codigo ?? "")
    .trim()
    .toUpperCase();

  if (parteDescriptiva.length < 3) {
    errores.codigo = "El ID descriptivo debe tener al menos 3 caracteres.";
  } else if (!/^[A-Z0-9_-]+$/.test(parteDescriptiva)) {
    errores.codigo =
      "Solo se permiten letras, números, guiones (-) o guiones bajos (_).";
  }

  const descLimpia = datosForm.descripcion?.trim() || "";
  if (descLimpia.length < 5) {
    errores.descripcion = "La descripción debe tener al menos 5 caracteres.";
  }

  const descuentoNum = Number(datosForm.descuento);
  if (
    datosForm.descuento === "" ||
    isNaN(descuentoNum) ||
    descuentoNum <= 0 ||
    descuentoNum > 100
  ) {
    errores.descuento = "El descuento debe ser mayor a 0% y hasta 100%.";
  }

  if (!datosForm.vencimiento) {
    errores.vencimiento = "Seleccioná una fecha de vencimiento.";
  } else {
    const hoy = new Date();
    const yyyy = hoy.getFullYear();
    const mm = String(hoy.getMonth() + 1).padStart(2, "0");
    const dd = String(hoy.getDate()).padStart(2, "0");
    const fechaHoyStr = `${yyyy}-${mm}-${dd}`;

    if (datosForm.vencimiento < fechaHoyStr) {
      errores.vencimiento =
        "La fecha de vencimiento no puede ser anterior a hoy.";
    }
  }

  const codigoFinal = `${codigoUnico}-${parteDescriptiva}`;

  const datosSanitizados = {
    codigo: codigoFinal,
    descripcion: descLimpia,
    descuento: Number(descuentoNum.toFixed(1)),
    vencimiento: datosForm.vencimiento,
  };

  return {
    esValido: Object.keys(errores).length === 0,
    errores,
    datosSanitizados,
  };
};
