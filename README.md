#  **Proyecto Talento Tech Entrega Final.** 

Front End utilizando React. Simulacion de un e-commerce de venta de juegos para PS4. 

Tecnologías empleadas: Node.js, React, Firestore, React-Bootstrap, React-Bootstrap-Icons, React-Tooltip.

Para utlizar: Tener instalado node.js y correr npm install en la carpeta del proyecto (donde está guardado el archivo package.json). Luego de instaladas las dependencias, correr npm run dev (asegurarse de estar nuevamente en la carpeta raiz). Para acceder a las funciones administrativas es necesario contar con un storage en Firebase Firestore, una API-KEY em imgBB (renombrar .env.example por .env y pegar la KEY obtenida durante el registro).

## 📌 **Requerimiento #1: CRUD de productos con Firebase-FireStore. CRUD de Cupones.**

**Objetivo:** Permitir la administración completa del catálogo de productos mediante operaciones de creación, lectura, actualización y eliminación en React con Firebase.

### **CRUD de productos con Firebase-FireStore.**

✅ **Read de productos en Inicio**, por ej. Productos en Oferta, con ItemListContainer que aplica filtro por el campo “oferta: True“.

👍 **El Read se implementó en la page Productos.** 

**Permite el filtrado por diferentes opciones, incluyendo los productos en oferta. También selecciona los marcados como favoritos durante el scrolleo de  productos (útil para una "preselección").**

**Se implementó un buscador por palabras clave en los títulos disponibles.**

<img width="1258" height="775" alt="image" src="https://github.com/user-attachments/assets/c72b9901-5a2c-448b-9fb9-67cad2748075" />

✅ **Read de productos en Productos**, con ItemListContainer que muestra Todos los productos.

👍 **Implementado.** 

**También se puede ver la descripción de cada producto con un click sobre la tarjeta (ruteo dinámico).** 

✅ **Formulario para Agregar productos nuevos o Editar productos existentes.**

- No incluye [imgbb.com](http://imgbb.com) (opcional)
- Validaciones: por ej. nombre obligatorio, precio > 0, cantidad ≤ stock, etc.
- Funcionalidad para editar

👍 **Implementado.** 

**Utiliza las validaciones del browser en los inputs y hay una segunda capa de validaciones básicas por seguridad.** 

**Se implementó imgBB para alojar las imágenes y obtener sus URLs. Permite Agregar nuevos productos y editarlos.**

✅ **Read en Lista de Productos**

- Con los botones Editar y Eliminar, por cada producto.

👍 **Implementado.**

✅ **Delete de productos**

- Eliminar productos existentes desde el Listado de Productos.

👍 **Implementado.**

✅ **Manejo de estados y errores**

- Mostrar indicadores de carga (*spinners opcional*) mientras se obtienen los datos de la API.
- Gestionar y mostrar mensajes de error al usuario si la comunicación con la API falla.

👍 **Implementado.**

<img width="963" height="480" alt="image" src="https://github.com/user-attachments/assets/98a827ca-ecbf-487f-81fc-8079c90954f9" />

<img width="1049" height="544" alt="image" src="https://github.com/user-attachments/assets/3c597515-8f94-4b4e-a458-130aa6e50a86" />

<img width="1006" height="455" alt="image" src="https://github.com/user-attachments/assets/b802ce86-0126-4ec4-8dc1-21201ba930ee" />

<img width="955" height="407" alt="image" src="https://github.com/user-attachments/assets/0c568156-a74e-49dd-9a0d-e4ed03dc1672" />

### **CRUD de Cupones con Firebase-FireStore.**

✅ **Gestión de Cupones: Create y Delete.**

- Ejercicio práctico de la Clase 10 del Aula Virtual

👍 **Implementado.**

<img width="936" height="612" alt="image" src="https://github.com/user-attachments/assets/1a9da0c4-dbdc-4833-8dfc-c8a4294651d6" />


### **Read de Equipo con Firebase-FireStore.**

✅ **Menú Nosotros que muestra el Equipo con un Read de Firestore**

👍**Implementado. En el Footer.**

<img width="1106" height="481" alt="image" src="https://github.com/user-attachments/assets/5921faa8-9954-4548-ab3e-0e9f91e75b33" />


## 📌 **Requerimiento #2: Gestión del carrito y Autenticación de usuarios**

**Objetivo:** Implementar un carrito de compras funcional y restringir el acceso a secciones privadas mediante autenticación de usuarios.

👍 **Implementado.**


✅ **Carrito de Compras con Context API**

- Implementar un **CarritoContext** que gestione los productos agregados.
- Permitir **agregar** desde la card del producto, y **eliminar** producto en el carrito **y vaciar el carrito**.
- Mantener el estado global con Context API.

👍 **Implementado.** 

**El carrito de compras es funcional.** 

**Permite la manipulación de las cantidades de productos (agregar cantidades, eliminar ítems o vaciar el carrito).** 

**Se implementaron Tooltips de ayuda para los botones.**

**Calcula el monto total a partir del subtotal + el costo del envío.**

 **En este caso se estableció arbitrariamente en "Gratis" para compras superiores a $20.000, caso contrario se suman $12.000 de Envío.**

**Adicionalmente se implementó la funcionalidad LocalStorage para una mejor US/UX.**

**También se agregó la funcionalidad de "bloqueo de agregado al carrito" si el stock de firestone es igual a 0.**

<img width="1042" height="654" alt="image" src="https://github.com/user-attachments/assets/8dfd413b-a2f8-4646-a3d2-399cc8a874dd" />

<img width="972" height="433" alt="image" src="https://github.com/user-attachments/assets/888486b7-f75d-4d57-b202-1ce1c4e50d93" />


✅ **Autenticación de Usuarios**

- Crear un **AuthContext** para manejar el estado de autenticación (usuario logueado/no logueado).
- Implementar un **formulario de login** y registro que se comunique con **Firebase Authentication.**
- Proteger rutas como el panel de gestión o el perfil, permitiendo el acceso solo a usuarios autenticados.

👍 **Implementado.**

**Se implementaron rutas protegidas para el acceso al control de Stocks de productos y para el control de Cupones. Se implementaron 2 niveles de usuarios con distintos permisos.**

**Usuario Admin: puede acceder al CRUD de Productos y el Usuario: Boss accede al CRUD de Productos y al de Cupones.**

**El Header cambia dinámicamente la disponibilidad de los botones de acceso,  de acuerdo al Usuario Logueado.**

<img width="1086" height="248" alt="image" src="https://github.com/user-attachments/assets/1c994ecc-38db-42c1-93c1-4d2885751511" />

## 📌 **Requerimiento #3: Optimización de diseño y responsividad**

**Objetivo:** Mejorar la apariencia y la accesibilidad del sitio.

✅ **Diseño Responsivo**

- Utilizar display flex, flex-wrap: wrap, como mínimo para que no se rompa el diseño.

👍 **Implementado.** 
**No exaustivo (Testeado en DEVTools y en dispositivos fisicos: PC, iPhone12 y GalaxyTab S9).**

## 📌 **Requerimiento #4: Preparación para el despliegue**

**Objetivo:** Ajustar los últimos detalles para que la aplicación esté lista para ser publicada en un servidor.

✅ **Pruebas de compatibilidad**

- Verificar el correcto funcionamiento en los principales navegadores.
- Revisar y optimizar el código para eliminar cualquier elemento innecesario o redundante.

👍 **Verificado para los browsers principales. No exaustivo. (https://www.browserstack.com/)**

✅ **Documentación básica**

- Incluir un archivo [README.md](http://README.md) detallado en el repositorio de GitHub, explicando cómo instalar y ejecutar el proyecto en un entorno local.

👍 **Implementado.**

**IMPORTANTE:
 Esta entrega representa el cierre del proyecto y debe reflejar un producto funcional, bien estructurado y con una experiencia de usuario optimizada.**

> **¡Éxitos en la presentación final! 🚀**

# Forma de Entrega

En el Espacio de Entrega del Aula Virtual:

1. Link de Netlify o Vercel
2. Link de Github
3. Usuario Admin y clave, para poder ver Gestión de Productos y Cupones

👍 **Entregado.**
