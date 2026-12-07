document.addEventListener("DOMContentLoaded", () => {
  const btnPublish = document.getElementById("btn-publish");
  const postInput = document.getElementById("post-input");
  const feedContainer = document.getElementById("feed-container");

  // Função para ativar os botões de Curtir e Comentar em qualquer postagem
  function configurarAcoesPostagem(article) {
    const btnLike = article.querySelector(".btn-like");
    const btnComment = article.querySelector(".btn-comment");
    const commentsList = article.querySelector(".comments-list");

    // Extrai o número inicial de curtidas do texto do botão
    let likes = parseInt(btnLike.textContent.replace(/\D/g, "")) || 0;
    let curtiu = false;

    btnLike.addEventListener("click", () => {
      curtiu = !curtiu;
      likes += curtiu ? 1 : -1;
      btnLike.textContent = `Curtir (${likes})`;
      btnLike.classList.toggle("liked", curtiu);
    });

    btnComment.addEventListener("click", () => {
      const textoComentario = prompt("Digite seu comentário:");
      if (textoComentario && textoComentario.trim() !== "") {
        const comentarioEl = document.createElement("div");
        comentarioEl.classList.add("comment-item");
        comentarioEl.innerHTML = `<strong>Você:</strong> ${textoComentario}`;
        commentsList.appendChild(comentarioEl);
      }
    });
  }

  // Configura as postagens que já existem no HTML
  document.querySelectorAll(".post-card").forEach(configurarAcoesPostagem);

  // Cria uma nova postagem ao clicar em "Publicar"
  btnPublish.addEventListener("click", () => {
    const texto = postInput.value.trim();

    if (texto === "") {
      alert("Escreva algo antes de publicar!");
      return;
    }

    const novoPost = document.createElement("article");
    novoPost.classList.add("post-card");

    novoPost.innerHTML = `
      <div class="post-header">
        <div class="avatar">U</div>
        <div class="user-info">
          <strong>Usuário Logado</strong>
          <span>agora mesmo</span>
        </div>
      </div>
      <p class="post-text">${texto}</p>
      <div class="post-actions">
        <button class="btn-like">Curtir (0)</button>
        <button class="btn-comment">Comentar</button>
      </div>
      <div class="comments-list"></div>
    `;

    // Adiciona o post no início do feed e ativa os botões dele
    feedContainer.prepend(novoPost);
    configurarAcoesPostagem(novoPost);

    // Limpa o campo de texto
    postInput.value = "";
  });
});