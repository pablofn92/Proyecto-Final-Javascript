function mostrarAvisoPromocional() {
  setTimeout(() => {
    const bannerPromo = document.createElement("div");
    bannerPromo.className = "banner-promo";
    bannerPromo.innerHTML = `
      <p>🎉 <strong>¡Promo activa!</strong> Todos nuestros productos con un <strong>10% OFF</strong>.</p>
      <button id="cerrar-promo">Cerrar</button>
    `;

    document.body.prepend(bannerPromo);

    document.getElementById("cerrar-promo").addEventListener("click", () => {
      bannerPromo.remove();
    });
  }, 4000);
}

const formAgregarProducto = document.getElementById("form-agregar-producto");
formAgregarProducto?.addEventListener("submit", (event) => {
  event.preventDefault();

  const nombre = document.getElementById("input-nombre").value.trim();
  const precio = parseFloat(document.getElementById("input-precio").value);
  const imagen = document.getElementById("input-imagen").value.trim();
  const descripcion = document.getElementById("input-descripcion").value.trim();
  const stock = parseInt(document.getElementById("input-stock").value);
  const categoria = document.getElementById("input-categoria").value.trim();

  if (!nombre || isNaN(precio) || precio <= 0 || isNaN(stock) || stock < 0 || !categoria) {
    Swal.fire({
      icon: "error",
      title: "Datos inválidos",
      text: "Completá correctamente el nombre, categoría, precio mayor a 0 y stock."
    });
    return;
  }

  const nuevoProducto = new Producto(productoId++, nombre, precio, categoria, imagen, descripcion, stock);
  nuevoProducto.sumarIva();
  nuevoProducto.aplicarDescuento(10);

  productos.push(nuevoProducto);
  localStorage.setItem("productos", JSON.stringify(productos));

  imprimirProductosEnHTML(productos);
  formAgregarProducto.reset();

  Swal.fire({
    icon: "success",
    title: "Producto creado",
    text: `${nuevoProducto.nombre} se agregó al catálogo.`,
    timer: 2000,
    showConfirmButton: false
  });
});

const inputBusqueda = document.getElementById("input-busqueda");
inputBusqueda?.addEventListener("input", () => {
  const busqueda = inputBusqueda.value.trim().toLowerCase();
  const productosFiltrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda)
  );
  imprimirProductosEnHTML(productosFiltrados);
});

document.getElementById("form-busqueda")?.addEventListener("submit", (event) => {
  event.preventDefault();
});

inicializarTienda();
imprimirCarrito(carrito);
mostrarAvisoPromocional();
