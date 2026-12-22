let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function actualizarContadorCarrito() {
  const contador = document.getElementById("contador-carrito");
  if (!contador) return;
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  contador.textContent = totalUnidades > 0 ? `(${totalUnidades})` : "";
}

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  actualizarContadorCarrito();
}

function agregarAlCarrito(producto) {
  const itemExistente = carrito.find((item) => item.id === producto.id);

  if (itemExistente) {
    if (itemExistente.cantidad < producto.stock) {
      itemExistente.cantidad++;
    } else {
      Swal.fire({
        icon: "warning",
        title: "Stock máximo alcanzado",
        text: `No quedan más unidades disponibles de ${producto.nombre}.`,
        timer: 2000,
        showConfirmButton: false
      });
      return;
    }
  } else {
    const { id, nombre, precio } = producto;
    carrito.push({ id, nombre, precio, cantidad: 1 });
  }

  guardarCarrito();
  imprimirCarrito(carrito);

  Swal.fire({
    toast: true,
    position: "bottom-end",
    icon: "success",
    title: `${producto.nombre} agregado al carrito`,
    showConfirmButton: false,
    timer: 1500
  });
}

function modificarCantidad(id, cambio) {
  const itemCarrito = carrito.find((item) => item.id === id);
  const productoCatalogo = productos.find((prod) => prod.id === id);

  if (!itemCarrito || !productoCatalogo) return;

  const nuevaCantidad = itemCarrito.cantidad + cambio;

  if (nuevaCantidad <= 0) {
    eliminarDelCarrito(id);
    return;
  }

  if (nuevaCantidad > productoCatalogo.stock) {
    Swal.fire({
      toast: true,
      position: "bottom-end",
      icon: "warning",
      title: "Alcanzaste el límite de stock disponible",
      showConfirmButton: false,
      timer: 1500
    });
    return;
  }

  itemCarrito.cantidad = nuevaCantidad;
  guardarCarrito();
  imprimirCarrito(carrito);
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter((item) => item.id !== id);
  guardarCarrito();
  imprimirCarrito(carrito);
}

function vaciarCarrito(mostrarAviso = true) {
  carrito = [];
  localStorage.removeItem("carrito");
  actualizarContadorCarrito();
  imprimirCarrito(carrito);

  if (mostrarAviso) {
    Swal.fire({
      toast: true,
      position: "bottom-end",
      icon: "info",
      title: "Carrito vaciado",
      showConfirmButton: false,
      timer: 1500
    });
  }
}

function procesarPagoSimulado(totalCompra) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (totalCompra <= 0) {
        reject(new Error("El monto de la compra no es válido."));
      } else {
        const numeroOrden = Math.floor(100000 + Math.random() * 900000);
        resolve({
          orden: numeroOrden,
          mensaje: `Pago aprobado por $${totalCompra.toFixed(2)}.`
        });
      }
    }, 2000);
  });
}

async function finalizarCompra() {
  const btnFinalizar = document.getElementById("btn-finalizar");
  if (btnFinalizar) btnFinalizar.disabled = true;

  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  Swal.fire({
    title: "Procesando tu compra...",
    text: "Por favor, aguardá unos segundos.",
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    }
  });

  try {
    const resultado = await procesarPagoSimulado(total);

    for (const itemCarrito of carrito) {
      const productoCatalogo = productos.find((p) => p.id === itemCarrito.id);
      if (productoCatalogo) {
        productoCatalogo.stock -= itemCarrito.cantidad;
      }
    }

    localStorage.setItem("productos", JSON.stringify(productos));
    imprimirProductosEnHTML(productos);
    vaciarCarrito(false);

    Swal.fire({
      icon: "success",
      title: "¡Compra exitosa!",
      html: `<p>${resultado.mensaje}</p><p><strong>N° de orden: #${resultado.orden}</strong></p>`
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "No se pudo completar el pago",
      text: error.message
    });
  } finally {
    const botonActual = document.getElementById("btn-finalizar");
    if (botonActual) botonActual.disabled = false;
  }
}

function imprimirCarrito(array) {
  actualizarContadorCarrito();
  const contenedorCarrito = document.getElementById("carrito");
  if (!contenedorCarrito) return;

  contenedorCarrito.innerHTML = "";

  if (array.length === 0) {
    contenedorCarrito.innerHTML = '<p class="carrito-vacio">-- El carrito está vacío --</p>';
    return;
  }

  let total = 0;

  for (const elemento of array) {
    const { id, nombre, precio, cantidad } = elemento;
    const subtotal = precio * cantidad;
    total += subtotal;

    const div = document.createElement("div");
    div.className = "carrito-item";
    div.innerHTML = `
      <p>${nombre} - $${precio.toFixed(2)} c/u</p>
      <div class="controles-cantidad">
        <button class="btn-restar" aria-label="Restar unidad">-</button>
        <span>${cantidad}</span>
        <button class="btn-sumar" aria-label="Sumar unidad">+</button>
      </div>
      <p>Subtotal: <strong>$${subtotal.toFixed(2)}</strong></p>
      <button class="btn-eliminar">Eliminar</button>
    `;

    div.querySelector(".btn-restar").addEventListener("click", () => modificarCantidad(id, -1));
    div.querySelector(".btn-sumar").addEventListener("click", () => modificarCantidad(id, 1));
    div.querySelector(".btn-eliminar").addEventListener("click", () => eliminarDelCarrito(id));

    contenedorCarrito.append(div);
  }

  const footerCarrito = document.createElement("div");
  footerCarrito.className = "carrito-footer";
  footerCarrito.innerHTML = `
    <p><strong>Total: $${total.toFixed(2)}</strong></p>
    <button id="btn-finalizar">Finalizar compra</button>
    <button id="btn-vaciar">Vaciar carrito</button>
  `;

  footerCarrito.querySelector("#btn-finalizar").addEventListener("click", finalizarCompra);
  footerCarrito.querySelector("#btn-vaciar").addEventListener("click", () => vaciarCarrito(true));
  contenedorCarrito.append(footerCarrito);
}
