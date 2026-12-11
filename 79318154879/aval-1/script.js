
// 1. Mensagem de boas-vindas
document.addEventListener("DOMContentLoaded", function () {
  console.log("Bem-vinda ao Blog de Letícia!");

  // 2. Atualizar automaticamente o ano do rodapé
  const rodape = document.querySelector("footer .container span");

  if (rodape) {
    rodape.textContent = rodape.textContent.replace(
      /© \d{4}/,
      "© " + new Date().getFullYear()
    );
  }

  // 3. Verificar se as imagens foram carregadas
  const imagens = document.querySelectorAll("img");

  imagens.forEach(function (imagem) {
    imagem.addEventListener("error", function () {
      console.warn("Não foi possível carregar:", imagem.src);
      imagem.style.backgroundColor = "#e3eadd";
      imagem.alt = "Imagem indisponível";
    });
  });

  // 4. Navegação suave pelos links do blog
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(function (link) {
    link.addEventListener("click", function (evento) {
      const destino = document.querySelector(
        link.getAttribute("href")
      );

      if (destino) {
        evento.preventDefault();

        destino.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // 5. Efeito de destaque nas postagens
  const postagens = document.querySelectorAll("article");

  postagens.forEach(function (postagem) {
    postagem.addEventListener("mouseenter", function () {
      postagem.style.transition = "background 0.3s";
    });
  });
});
