document.addEventListener("DOMContentLoaded", () => {
  const linksCategorias = document.querySelectorAll("aside a[data-categoria]");
  const artigos = document.querySelectorAll("#posts article");
  const botoesLerMais = document.querySelectorAll(".btn-ler-mais");
  const formNovoPost = document.getElementById("form-novo-post");
  const listaPosts = document.getElementById("lista-posts");

  // 1. Filtrar posts por categoria
  linksCategorias.forEach((link) => {
    link.addEventListener("click", (evento) => {
      evento.preventDefault();
      const categoriaSelecionada = link.dataset.categoria;

      linksCategorias.forEach((item) => item.classList.remove("ativo"));
      link.classList.add("ativo");

      artigos.forEach((artigo) => {
        const categoriaArtigo = artigo.dataset.categoria;
        const deveMostrar =
          categoriaSelecionada === "todas" || categoriaArtigo === categoriaSelecionada;

        artigo.style.display = deveMostrar ? "block" : "none";
      });
    });
  });

  // 2. Alternar exibição do texto completo ("Ler mais" / "Ler menos")
  botoesLerMais.forEach((botao) => {
    botao.addEventListener("click", (evento) => {
      evento.preventDefault();
      const artigo = botao.closest("article");
      const textoCompleto = artigo.querySelector(".texto-completo");

      const estaOculto = textoCompleto.hasAttribute("hidden");
      if (estaOculto) {
        textoCompleto.removeAttribute("hidden");
        botao.textContent = "Ler menos";
      } else {
        textoCompleto.setAttribute("hidden", "");
        botao.textContent = "Ler mais";
      }
    });
  });

  // 3. Adicionar novo post dinamicamente
  if (formNovoPost && listaPosts) {
    formNovoPost.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const titulo = document.getElementById("titulo-post").value.trim();
      const categoria = document.getElementById("categoria-post").value;
      const conteudo = document.getElementById("conteudo-post").value.trim();

      if (!titulo || !conteudo) return;

      const dataAtual = new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });

      const novoArtigo = document.createElement("article");
      novoArtigo.dataset.categoria = categoria;

      novoArtigo.innerHTML = `
        <h3>${escaparHTML(titulo)}</h3>
        <p class="meta">Publicado em ${dataAtual} • Categoria: ${escaparHTML(categoria)}</p>
        <p>${escaparHTML(conteudo)}</p>
      `;

      listaPosts.prepend(novoArtigo);
      formNovoPost.reset();
    });
  }
});

// Evita injeção de HTML ao inserir texto do usuário
function escaparHTML(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}