document.addEventListener("DOMContentLoaded", () => {
  const linksCategorias = document.querySelectorAll(".widget .lista-links a");
  const posts = document.querySelectorAll(".area-posts .post");
  const secaoPosts = document.querySelector(".area-posts");

  // Cria botão discreto para repor todos os posts quando um filtro estiver ativo
  const botaoLimparFiltro = document.createElement("button");
  botaoLimparFiltro.type = "button";
  botaoLimparFiltro.textContent = "Mostrar todos os artigos";
  botaoLimparFiltro.className = "btn-limpar-filtro";
  botaoLimparFiltro.hidden = true;

  const tituloSecao = document.querySelector(".titulo-secao");
  if (tituloSecao) {
    tituloSecao.insertAdjacentElement("afterend", botaoLimparFiltro);
  }

  function mostrarTodosOsPosts() {
    posts.forEach((post) => {
      post.style.display = "block";
    });
    linksCategorias.forEach((link) => link.classList.remove("ativo"));
    botaoLimparFiltro.hidden = true;
  }

  // Filtrar artigos ao clicar numa categoria da barra lateral
  linksCategorias.forEach((link) => {
    const textoLink = link.textContent.trim().toLowerCase();

    // Só aplica filtro às categorias conhecidas; outros links seguem o comportamento normal
    const categoriasConhecidas = [
      "estrutura html",
      "estilização css",
      "layout com flexbox",
      "responsividade",
    ];

    if (!categoriasConhecidas.includes(textoLink)) {
      return;
    }

    link.addEventListener("click", (evento) => {
      evento.preventDefault();

      const jaAtivo = link.classList.contains("ativo");
      if (jaAtivo) {
        mostrarTodosOsPosts();
        return;
      }

      linksCategorias.forEach((item) => item.classList.remove("ativo"));
      link.classList.add("ativo");

      posts.forEach((post) => {
        const conteudoPost = post.textContent.toLowerCase();
        const corresponde =
          (textoLink === "estrutura html" && conteudoPost.includes("secções")) ||
          (textoLink === "estilização css" && conteudoPost.includes("css")) ||
          (textoLink === "layout com flexbox" && conteudoPost.includes("flexbox")) ||
          (textoLink === "responsividade" &&
            (conteudoPost.includes("flexbox") || conteudoPost.includes("visual")));

        post.style.display = corresponde ? "block" : "none";
      });

      botaoLimparFiltro.hidden = false;
    });
  });

  botaoLimparFiltro.addEventListener("click", mostrarTodosOsPosts);

  // Destaca visualmente o post clicado para facilitar testes de layout/espaçamento
  if (secaoPosts) {
    posts.forEach((post) => {
      post.addEventListener("click", () => {
        posts.forEach((p) => p.classList.remove("post-selecionado"));
        post.classList.add("post-selecionado");
      });
    });
  }
});