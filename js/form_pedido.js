const formulario = document.getElementById("formPedido");

formulario.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Usuario que inició sesión
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (!usuario) {
    alert("Debe iniciar sesión.");
    window.location.href = "login.html";
    return;
  }

  // Obtener el producto seleccionado según el # de la URL
  const productoSeleccionado = document.querySelector(
    ".tarjeta-producto-animada:target",
  );

  if (!productoSeleccionado) {
    alert("No se encontró el producto.");
    return;
  }

  // Nombre del producto
  const producto = productoSeleccionado.querySelector("h2").textContent;

  // Precio
  const textoPrecio =
    productoSeleccionado.querySelector(".precio-badge").textContent;

  const precio = parseFloat(
    textoPrecio.replace("S/.", "").replace("S/", "").trim(),
  );

  // Cantidad
  const cantidad = Number(document.getElementById("cantidad").value);

  // Hora
  const hora_recojo = document.getElementById("time-recogida").value;

  // Método de pago
  const metodo_pago = document.querySelector(
    'input[name="pago"]:checked',
  ).value;

  const respuesta = await fetch("http://localhost:3000/pedido", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      usuario_id: usuario.id,
      producto,
      precio,
      cantidad,
      metodo_pago,
      hora_recojo,
    }),
  });

  const data = await respuesta.json();

  if (data.ok) {
    alert("Pedido registrado correctamente");
    window.location.href = "pedidos.html";
  } else {
    alert(data.mensaje);
  }
});

const comprobante = document.getElementById("sel-comprobante");

comprobante.addEventListener("change", () => {
  console.log(comprobante.value);
});