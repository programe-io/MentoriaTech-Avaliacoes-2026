const menuToggle = document.getElementById("menuToggle");
const navegacao = document.getElementById("navegacao");
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const posts = document.querySelectorAll(".post-card");
const botoesLeiaMais = document.querySelectorAll(".leia-mais");

// Alterna o menu de navegação em telas pequenas
if (menuToggle && navegacao) {
  menuToggle.addEventListener("click", () => {
    navegacao.classList.toggle("aberto");
  });

  navegacao.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navegacao.classList.remove("aberto");
    });
  });
}

// Filtra os cartões de postagem pela categoria selecionada
botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    const categoriaEscolhida = botao.dataset.categoria;

    botoesFiltro.forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");

    posts.forEach((post) => {
      const categoriaPost = post.dataset.categoria;
      const deveMostrar =
        categoriaEscolhida === "todos" || categoriaPost === categoriaEscolhida;

      post.classList.toggle("escondido", !deveMostrar);
    });
  });
});

// Expande ou recolhe uma nota extra dentro do cartão
botoesLeiaMais.forEach((botao) => {
  botao.addEventListener("click", () => {
    const card = botao.closest(".post-card");
    let extra = card.querySelector(".nota-extra");

    if (!extra) {
      extra = document.createElement("p");
      extra.className = "nota-extra meta";
      extra.textContent =
        "Dica da Parte 1: inspecione este elemento no navegador para ver como o Flexbox e o CSS atuam.";
      card.insertBefore(extra, botao);
      botao.textContent = "Mostrar menos";
    } else {
      extra.remove();
      botao.textContent = "Ler mais";
    }
  });
});