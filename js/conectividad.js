// ========================================
// MI-MAYO - DETECCIÓN DE CONECTIVIDAD
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  let aviso = null;
  let temporizador = null;

  const mostrarAviso = (estado) => {
    if (!aviso) {
      aviso = document.createElement("div");
      aviso.id = "avisoConectividad";
      aviso.setAttribute("role", "status");
      aviso.setAttribute("aria-live", "polite");
      document.body.appendChild(aviso);
    }

    // Cancela cualquier ocultamiento pendiente.
    window.clearTimeout(temporizador);

    aviso.className = estado;

    if (estado === "sin-conexion") {
      aviso.textContent =
        "No hay conexión a Internet. El catálogo necesita conexión para cargar productos y consultar precios actualizados.";
    } else {
      aviso.textContent = "Conexión restablecida.";
    }

    aviso.classList.add("visible");

    if (estado === "conectado") {
      temporizador = window.setTimeout(() => {
        aviso.classList.remove("visible");
      }, 3500);
    }
  };

  if (!navigator.onLine) {
    mostrarAviso("sin-conexion");
  }

  window.addEventListener("offline", () => {
    mostrarAviso("sin-conexion");
  });

  window.addEventListener("online", () => {
    mostrarAviso("conectado");
  });
});
