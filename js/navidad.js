/* =========================================
   NAVIDAD - GUIRNALDA DE CATEGORÍAS
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const categorias = document.getElementById("categorias");

  if (!categorias) return;

  const guirnalda = document.createElement("div");

  guirnalda.className = "navidad-guirnalda-categorias";
  guirnalda.setAttribute("aria-hidden", "true");

  categorias.insertAdjacentElement("afterend", guirnalda);
});
