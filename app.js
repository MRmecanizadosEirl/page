/* Lógica de la página. No necesitas tocar este archivo para editar productos. */
(function () {
  "use strict";

  var WA = "51943702583";
  var SIN_FOTO = "img/sin-foto.svg";
  var TODAS = "Todos";

  var grid = document.getElementById("grid");
  var filtrosEl = document.getElementById("filtros");
  var buscarEl = document.getElementById("buscar");
  var conteoEl = document.getElementById("conteo");
  var vacioEl = document.getElementById("vacio");

  var visor = document.getElementById("visor");
  var visorImg = document.getElementById("visorImg");
  var visorPie = document.getElementById("visorPie");

  var categoriaActiva = TODAS;
  var indices = {};          // foto actual por producto
  var visorProd = null;      // producto abierto en el visor
  var visorIdx = 0;
  var ultimoFoco = null;

  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function sinTildes(t) {
    return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function fotos(p) {
    return p.imagenes && p.imagenes.length ? p.imagenes : [SIN_FOTO];
  }
  function linkWA(p) {
    var msg = "Hola, me interesa: " + p.nombre + ". ¿Me pueden dar más información y cotización?";
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);
  }

  /* ---------- Filtros ---------- */
  function crearFiltros() {
    var cats = [TODAS];
    PRODUCTOS.forEach(function (p) {
      if (p.categoria && cats.indexOf(p.categoria) === -1) cats.push(p.categoria);
    });
    filtrosEl.innerHTML = "";
    cats.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "filtro";
      b.textContent = c;
      b.setAttribute("aria-pressed", c === categoriaActiva ? "true" : "false");
      b.addEventListener("click", function () {
        categoriaActiva = c;
        Array.prototype.forEach.call(filtrosEl.children, function (x) {
          x.setAttribute("aria-pressed", x === b ? "true" : "false");
        });
        pintar();
      });
      filtrosEl.appendChild(b);
    });
  }

  /* ---------- Tarjetas ---------- */
  function tarjeta(p) {
    var f = fotos(p);
    var multi = f.length > 1;
    var esConsulta = !p.precio || sinTildes(p.precio) === "consultar";
    var el = document.createElement("article");
    el.className = "tarjeta";
    el.setAttribute("data-cat", p.categoria || "");
    el.setAttribute("data-id", p.id);
    el.innerHTML =
      '<div class="foto">' +
        '<button type="button" class="abrir" aria-label="Ampliar fotos de ' + esc(p.nombre) + '">' +
          '<img src="' + esc(f[0]) + '" alt="' + esc(p.nombre) + '" loading="lazy">' +
        '</button>' +
        (multi
          ? '<button type="button" class="nav prev" aria-label="Foto anterior">&#10094;</button>' +
            '<button type="button" class="nav next" aria-label="Foto siguiente">&#10095;</button>' +
            '<span class="contador">1 / ' + f.length + '</span>'
          : '') +
      '</div>' +
      '<div class="cuerpo">' +
        '<span class="cat">' + esc(p.categoria) + '</span>' +
        '<h2>' + esc(p.nombre) + '</h2>' +
        '<p class="desc">' + esc(p.descripcion) + '</p>' +
        '<div class="pie-tarjeta">' +
          '<span class="precio' + (esConsulta ? ' consultar' : '') + '">' + esc(esConsulta ? "Consultar" : p.precio) + '</span>' +
          '<a class="cotizar" href="' + linkWA(p) + '" target="_blank" rel="noopener">Cotizar</a>' +
        '</div>' +
      '</div>';

    var img = el.querySelector("img");
    img.addEventListener("error", function () {
      if (img.getAttribute("src") !== SIN_FOTO) img.src = SIN_FOTO;
    });

    function mostrar(i) {
      indices[p.id] = (i + f.length) % f.length;
      img.src = f[indices[p.id]];
      var c = el.querySelector(".contador");
      if (c) c.textContent = (indices[p.id] + 1) + " / " + f.length;
    }
    indices[p.id] = 0;
    if (multi) {
      el.querySelector(".prev").addEventListener("click", function () { mostrar(indices[p.id] - 1); });
      el.querySelector(".next").addEventListener("click", function () { mostrar(indices[p.id] + 1); });
    }
    el.querySelector(".abrir").addEventListener("click", function () {
      abrirVisor(p, indices[p.id]);
    });
    return el;
  }

  function pintar() {
    var q = sinTildes(buscarEl.value.trim());
    var lista = PRODUCTOS.filter(function (p) {
      var okCat = categoriaActiva === TODAS || p.categoria === categoriaActiva;
      var texto = sinTildes([p.nombre, p.categoria, p.descripcion].join(" "));
      return okCat && (!q || texto.indexOf(q) !== -1);
    });
    grid.innerHTML = "";
    lista.forEach(function (p) { grid.appendChild(tarjeta(p)); });
    vacioEl.hidden = lista.length > 0;
    conteoEl.textContent = lista.length + (lista.length === 1 ? " producto" : " productos");
  }

  /* ---------- Visor ---------- */
  function actualizarVisor() {
    var f = fotos(visorProd);
    visorImg.src = f[visorIdx];
    visorImg.alt = visorProd.nombre;
    visorPie.textContent = visorProd.nombre + (f.length > 1 ? "  (" + (visorIdx + 1) + " / " + f.length + ")" : "");
    visor.classList.toggle("una-foto", f.length < 2);
  }
  function abrirVisor(p, i) {
    ultimoFoco = document.activeElement;
    visorProd = p;
    visorIdx = i || 0;
    actualizarVisor();
    visor.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("visorCerrar").focus();
  }
  function cerrarVisor() {
    visor.hidden = true;
    document.body.style.overflow = "";
    if (ultimoFoco) ultimoFoco.focus();
  }
  function moverVisor(d) {
    var n = fotos(visorProd).length;
    visorIdx = (visorIdx + d + n) % n;
    actualizarVisor();
  }
  visorImg.addEventListener("error", function () {
    if (visorImg.getAttribute("src") !== SIN_FOTO) visorImg.src = SIN_FOTO;
  });
  document.getElementById("visorCerrar").addEventListener("click", cerrarVisor);
  document.getElementById("visorPrev").addEventListener("click", function () { moverVisor(-1); });
  document.getElementById("visorNext").addEventListener("click", function () { moverVisor(1); });
  visor.addEventListener("click", function (e) { if (e.target === visor) cerrarVisor(); });
  document.addEventListener("keydown", function (e) {
    if (visor.hidden) return;
    if (e.key === "Escape") cerrarVisor();
    else if (e.key === "ArrowLeft") moverVisor(-1);
    else if (e.key === "ArrowRight") moverVisor(1);
  });

  /* ---------- Inicio ---------- */
  buscarEl.addEventListener("input", pintar);
  crearFiltros();
  pintar();
})();
