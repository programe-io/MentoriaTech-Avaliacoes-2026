
/* JAVASCRIPT - SITE CETI */

document.addEventListener("DOMContentLoaded", function () {

  // MENU PARA CELULAR
  const botaoMenu = document.getElementById("menuToggle");
  const menu = document.getElementById("navMenu");

  if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", function () {
      menu.classList.toggle("open");
    });
  }

  // ANIMAÇÕES
  const elementos = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    });

    elementos.forEach(function (elemento) {
      observador.observe(elemento);
    });
  } else {
    elementos.forEach(function (elemento) {
      elemento.classList.add("visible");
    });
  }

  // BARRA DE PROGRESSO
  const barra = document.getElementById("progressBar");

  window.addEventListener("scroll", function () {
    if (!barra) return;

    const altura =
      document.documentElement.scrollHeight - window.innerHeight;

    const progresso = altura > 0
      ? (window.scrollY / altura) * 100
      : 0;

    barra.style.width = progresso + "%";
  });

  // GALERIA DE FOTOS
  const galeria = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const imagem = document.getElementById("lightboxImage");
  const legenda = document.getElementById("lightboxCaption");
  const fechar = document.getElementById("lightboxClose");
  const anterior = document.getElementById("lightboxPrev");
  const proxima = document.getElementById("lightboxNext");

  let indice = 0;

  function mostrarFoto(numero) {
    if (!galeria.length || !imagem) return;

    indice = (numero + galeria.length) % galeria.length;

    const item = galeria[indice];
    const foto = item.querySelector("img");

    if (foto) {
      imagem.src = foto.src;
      imagem.alt = foto.alt;
    }

    if (legenda) {
      legenda.textContent = item.dataset.caption || "";
    }
  }

  galeria.forEach(function (item, numero) {
    item.addEventListener("click", function () {
      if (!lightbox) return;

      mostrarFoto(numero);
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  if (fechar) {
    fechar.addEventListener("click", function () {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    });
  }

  if (anterior) {
    anterior.addEventListener("click", function () {
      mostrarFoto(indice - 1);
    });
  }

  if (proxima) {
    proxima.addEventListener("click", function () {
      mostrarFoto(indice + 1);
    });
  }

  // FECHAR COM ESC
  document.addEventListener("keydown", function (evento) {
    if (!lightbox || !lightbox.classList.contains("open")) return;

    if (evento.key === "Escape" && fechar) {
      fechar.click();
    }

    if (evento.key === "ArrowRight") {
      mostrarFoto(indice + 1);
    }

    if (evento.key === "ArrowLeft") {
      mostrarFoto(indice - 1);
    }
  });

});
