document.addEventListener("DOMContentLoaded", () => {
  const feedContainer = document.getElementById("feed-container");
  const btnPublicar = document.getElementById("btn-publicar");

  // 1. Adicionar nova publicação ao topo do feed
  btnPublicar.addEventListener("click", () => {
    const texto = prompt("O que você está pensando?");
    if (!texto || !texto.trim()) return;

    const imagemUrl = prompt("Insira o endereço (URL) de uma imagem (opcional):");

    const novoArtigo = criarPostHTML({
      autor: "Usuário Logado",
      inicial: "U",
      tempo: "agora mesmo",
      texto: texto.trim(),
      imagem: imagemUrl ? imagemUrl.trim() : ""
    });

    feedContainer.prepend(novoArtigo);
  });

  // 2. Gerir cliques nos botões "Curtir" e "Comentar" via delegação de eventos
  feedContainer.addEventListener("click", (event) => {
    const target = event.target;

    // Ação de Curtir
    if (target.classList.contains("btn-like")) {
      let totalLikes = parseInt(target.dataset.likes, 10) || 0;
      const curtido = target.classList.toggle("liked");

      totalLikes = curtido ? totalLikes + 1 : totalLikes - 1;
      target.dataset.likes = totalLikes;
      target.textContent = `${curtido ? "Curtido" : "Curtir"} (${totalLikes})`;
    }

    // Ação de Comentar (exibir/ocultar caixa de comentários)
    if (target.classList.contains("btn-comment")) {
      const post = target.closest(".post");
      const commentsBox = post.querySelector(".comments-box");
      commentsBox.classList.toggle("hidden");

      if (!commentsBox.classList.contains("hidden")) {
        commentsBox.querySelector("input").focus();
      }
    }
  });

  // 3. Submeter novos comentários
  feedContainer.addEventListener("submit", (event) => {
    if (!event.target.classList.contains("comment-form")) return;
    event.preventDefault();

    const form = event.target;
    const input = form.querySelector("input");
    const mensagem = input.value.trim();

    if (!mensagem) return;

    const listaComentarios = form.previousElementSibling;
    const item = document.createElement("li");
    item.innerHTML = `<strong>Usuário Logado:</strong> ${escaparHTML(mensagem)}`;
    listaComentarios.appendChild(item);

    input.value = "";
  });

  // Constrói o elemento <article class="post"> seguindo a estrutura do HTML
  function criarPostHTML({ autor, inicial, tempo, texto, imagem }) {
    const article = document.createElement("article");
    article.className = "post";

    const blocoImagem = imagem
      ? `<img src="${escaparHTML(imagem)}" alt="Imagem publicada por ${escaparHTML(autor)}" class="post-image" onerror="this.style.display='none'">`
      : "";

    article.innerHTML = `
      <div class="post-header">
        <div class="avatar">${escaparHTML(inicial)}</div>
        <div class="user-info">
          <strong>${escaparHTML(autor)}</strong>
          <span>${escaparHTML(tempo)}</span>
        </div>
      </div>

      <p class="post-text">${escaparHTML(texto)}</p>

      ${blocoImagem}

      <div class="post-actions">
        <button type="button" class="btn-like" data-likes="0">Curtir (0)</button>
        <button type="button" class="btn-comment">Comentar</button>
      </div>

      <div class="comments-box hidden">
        <ul class="comments-list"></ul>
        <form class="comment-form">
          <input type="text" placeholder="Escreva um comentário..." required>
          <button type="submit">Enviar</button>
        </form>
      </div>
    `;

    return article;
  }

  // Sanitiza texto para evitar injeção de código HTML
  function escaparHTML(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
  }
});