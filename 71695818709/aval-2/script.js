const menuToggle = document.getElementById("menuToggle");
const navegacao = document.getElementById("navegacao");

// Menu para celular
menuToggle.addEventListener("click", () => {
  const aberto = navegacao.classList.toggle("aberto");

  menuToggle.setAttribute("aria-expanded", aberto);
  menuToggle.setAttribute(
    "aria-label",
    aberto ? "Fechar menu" : "Abrir menu"
  );
});

// Fecha o menu depois de clicar em uma seção
document.querySelectorAll(".navegacao a").forEach((link) => {
  link.addEventListener("click", () => {
    navegacao.classList.remove("aberto");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Animação suave quando os elementos aparecem na tela
const elementos = document.querySelectorAll(
  ".indicador, .formacao-card, .metodologia-grid article, .estrutura-grid article, .professor-card, .diploma"
);

elementos.forEach((elemento) => {
  elemento.classList.add("revelar");
});

const observador = new IntersectionObserver(
  (entradas, observer) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observer.unobserve(entrada.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

elementos.forEach((elemento) => observador.observe(elemento));

// Marca no menu a seção que está sendo visitada
const secoes = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".navegacao a");

const observadorMenu = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;

      links.forEach((link) => {
        link.classList.toggle(
          "ativo",
          link.getAttribute("href") === `#${entrada.target.id}`
        );
      });
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px"
  }
);

secoes.forEach((secao) => observadorMenu.observe(secao));