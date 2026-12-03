document.addEventListener("DOMContentLoaded", () => {
  const promptSpan = document.getElementById("post-prompt");
  const btnPublicar = document.getElementById("btn-publicar");
  const feedContainer = document.getElementById("feed-container");

  // Limpa o texto auxiliar ao clicar para digitar
  promptSpan.addEventListener("focus", () => {
    if (promptSpan.textContent.trim() === "O que você está pensando?") {
      promptSpan.textContent = "";
    }
  });

  // Restaura o texto auxiliar se sair sem digitar nada
  promptSpan.addEventListener("blur", () => {
    if (promptSpan.textContent.trim() === "") {
      promptSpan.textContent = "O que você está pensando?";
    }
  });

  // Cria uma nova postagem ao clicar em "Publicar"
  btnPublicar.addEventListener("click", () => {
    const texto = promptSpan.textContent.trim();

    if (!texto || texto === "O que você está pensando?") {
      alert("Digite algo antes de publicar!");
      return;
    }

    const novoPost = document.createElement("article");
    novoPost.className = "post card";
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
        <button type="button" class="btn-curtir">Curtir (0)</button>
        <button type="button" class="btn-comentar">Comentar</button>
      </div>
    `;

    // Insere no topo do feed e reseta o campo
    feedContainer.prepend(novoPost);
    promptSpan.textContent = "O que você está pensando?";
  });

  // Delegação de eventos para Curtir e Comentar (funciona também para posts novos)
  feedContainer.addEventListener("click", (event) => {
    // Botão Curtir
    if (event.target.classList.contains("btn-curtir")) {
      const btn = event.target;
      const match = btn.textContent.match(/\d+/);
      const curtidasAtuais = match ? parseInt(match[0], 10) : 0;
      btn.textContent = `Curtir (${curtidasAtuais + 1})`;
    }

    // Botão Comentar
    if (event.target.classList.contains("btn-comentar")) {
      const comentario = prompt("Escreva seu comentário:");
      if (comentario && comentario.trim() !== "") {
        const post = event.target.closest(".post");
        const pComentario = document.createElement("p");
        pComentario.style.marginTop = "12px";
        pComentario.style.fontSize = "14px";
        pComentario.style.color = "#555";
        pComentario.innerHTML = `<strong>Você:</strong> ${comentario.trim()}`;
        post.appendChild(pComentario);
      }
    }
  });
});