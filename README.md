# 🧴 Perfumería Napoli — Simulador de E-commerce

Simulador interactivo de tienda online para **Perfumería Napoli** (productos de higiene personal y limpieza del hogar), desarrollado en **JavaScript Vanilla**, **HTML5** y **CSS3** como proyecto final para el curso de JavaScript de Coderhouse.

---

## ✨ Funcionalidades principales

* **Catálogo dinámico desde JSON:** Carga asíncrona de productos mediante `fetch` + `async/await`, aplicando automáticamente cálculo de IVA (21%) y descuento promocional (10% OFF).
* **Buscador en tiempo real:** Filtrado instantáneo de productos por nombre mediante eventos de teclado (`input`).
* **Gestión de carrito de compras:**
  * Agregar productos respetando el stock disponible.
  * Incrementar o disminuir cantidades directamente desde el carrito.
  * Eliminar productos individuales o vaciar el carrito completo.
  * Contador dinámico de unidades en la barra de navegación.
* **Persistencia con Web Storage:** Sincronización automática tanto del catálogo actualizado como del carrito en `localStorage`.
* **Alta de nuevos productos:** Formulario validado para incorporar nuevos artículos al catálogo en tiempo real.
* **Flujo de compra simulado:** Checkout asíncrono con pantalla de carga, generación de número de orden aleatorio, descuento automático de stock y manejo de errores mediante `try / catch / finally`.
* **Interfaz moderna y alertas personalizadas:** Reemplazo total de cuadros nativos (`alert`, `prompt`, `confirm`) por **SweetAlert2** y animaciones con **Animate.css**.

---

## 🛠️ Tecnologías y librerías utilizadas

* **HTML5** (estructura semántica multipágina)
* **CSS3** (variables CSS, Flexbox, CSS Grid y diseño responsivo)
* **JavaScript (ES6+):**
  * Manipulación dinámica del DOM y eventos
  * Programación orientada a objetos (`class Producto`)
  * Funciones de orden superior (`map`, `filter`, `find`, `reduce`)
  * Sintaxis moderna (destructuring, operador ternario y operador lógico `||`)
  * Asincronismo (`fetch`, `async/await`, `Promise`, `setTimeout`)
  * Almacenamiento local (`localStorage` con `JSON.stringify` / `JSON.parse`)
* **[SweetAlert2](https://github.io):** Notificaciones tipo *toast*, alertas de validación y modales de confirmación de compra.
* **[Animate.css](https://animate.style):** Animaciones de entrada en la interfaz.

---

## 📁 Estructura del proyecto

```text
├── assets/
│   └── img/               # Imágenes del banner, hero y productos
├── css/
│   └── style.css          # Estilos globales y responsivos
├── data/
│   └── productos.json     # Base de datos simulada del catálogo
├── js/
│   ├── productos.js       # Modelo de Producto, carga desde JSON y renderizado del catálogo
│   ├── carrito.js         # Lógica del carrito, stock, localStorage y checkout simulado
│   └── main.js            # Inicialización, buscador, formulario de alta y banner promocional
├── pages/
│   └── carrito.html       # Vista dedicada al carrito de compras y finalización del pedido
├── index.html             # Página principal (catálogo, buscador y alta de productos)
└── README.md              # Documentación del proyecto
```

---

## 🚀 Cómo ejecutar el proyecto localmente

Debido a que el proyecto utiliza `fetch()` para leer el archivo `data/productos.json`, **no debe abrirse haciendo doble clic directo sobre `index.html`** (protocolo `file://`), ya que el navegador bloqueará la petición por políticas de seguridad (CORS).

Para probarlo correctamente:

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com
   ```
2. **Abrir con un servidor local:**
   * **Opción A (VS Code):** Instala la extensión **Live Server**, haz clic derecho sobre `index.html` y selecciona *"Open with Live Server"*.
   * **Opción B (GitHub Pages):** Accede directamente desde la URL desplegada en la sección *Deployments / Pages* del repositorio.

---

## 👨‍💻 Autor

Desarrollado para el curso de **JavaScript — Coderhouse (2026)**.
