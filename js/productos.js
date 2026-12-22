const RUTA_BASE = window.location.pathname.includes("/pages/") ? ".." : ".";
let productoId = 0;
let productos = [];

class Producto {
  constructor(id, nombre, precio, categoria, imagen, descripcion, stock) {
    this.id = id;
    this.nombre = nombre;
    this.precio = parseFloat(precio);
    this.categoria = categoria;
    this.imagen = imagen || `${RUTA_BASE}/assets/img/placeholder.jpg`;
    this.descripcion = descripcion;
    this.stock = parseInt(stock);
  }

  sumarIva() {
    this.precio *= 1.21;
  }

  aplicarDescuento(descuento) {
    this.precio *= 1 - descuento / 100;
  }
}

async function obtenerProductosDesdeAPI() {
  const respuesta = await fetch(`${RUTA_BASE}/data/productos.json`);

  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status}: No se pudo cargar el catálogo.`);
  }

  return await respuesta.json();
}

async function inicializarTienda() {
  const containerProductos = document.getElementById("productos");

  if (containerProductos) {
    const mensajeCarga = document.createElement("p");
    mensajeCarga.id = "mensaje-carga";
    mensajeCarga.textContent = "Cargando productos...";
    containerProductos.innerHTML = "";
    containerProductos.append(mensajeCarga);
  }

  try {
    const productosGuardados = JSON.parse(localStorage.getItem("productos")) || [];

    if (productosGuardados.length > 0) {
      productos = productosGuardados.map((item) => {
        const { id, nombre, precio, categoria, imagen, descripcion, stock } = item;
        return new Producto(id, nombre, precio, categoria, imagen, descripcion, stock);
      });
    } else {
      const datosAPI = await obtenerProductosDesdeAPI();

      productos = datosAPI.map((item) => {
        const { id, nombre, precio, categoria, imagen, descripcion, stock } = item;
        const nuevoProd = new Producto(id, nombre, precio, categoria, imagen, descripcion, stock);
        nuevoProd.sumarIva();
        nuevoProd.aplicarDescuento(10);
        return nuevoProd;
      });

      localStorage.setItem("productos", JSON.stringify(productos));
    }

    productoId = productos.reduce((max, prod) => (prod.id > max ? prod.id : max), -1) + 1;
    if (containerProductos) {
      imprimirProductosEnHTML(productos);
    }
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error al cargar productos",
      text: error.message || "Ocurrió un fallo de red al obtener el catálogo.",
      confirmButtonText: "Reintentar"
    }).then((result) => {
      if (result.isConfirmed) {
        inicializarTienda();
      }
    });

    if (containerProductos) {
      containerProductos.innerHTML = `<p class="error-carga">No se pudo cargar el catálogo en este momento.</p>`;
    }
  } finally {
    document.getElementById("mensaje-carga")?.remove();
  }
}

function imprimirProductosEnHTML(listaProductos) {
  const containerProductos = document.getElementById("productos");
  if (!containerProductos) return;

  containerProductos.innerHTML = "";

  if (listaProductos.length === 0) {
    containerProductos.innerHTML = `<p>No se encontraron productos.</p>`;
    return;
  }

  for (const producto of listaProductos) {
    const { nombre, precio, imagen, descripcion, stock } = producto;
    const card = document.createElement("article");
    card.className = "card";
    const sinStock = stock <= 0;

    card.innerHTML = `
      <h3>${nombre}</h3>
      <img src="${imagen}" alt="${descripcion}" />
      <p>$${precio.toFixed(2)}</p>
      <p class="stock-info">Stock: ${stock}</p>
      <button class="card-boton" ${sinStock ? "disabled" : ""}>
        ${sinStock ? "Sin stock" : "Agregar al carrito"}
      </button>
    `;

    containerProductos.append(card);

    card.querySelector(".card-boton").addEventListener("click", () => {
      agregarAlCarrito(producto);
    });
  }
}
