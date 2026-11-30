document.addEventListener("DOMContentLoaded", () => {
  const btnPublicar = document.getElementById("btn-publicar");
  const feedContainer = document.getElementById("feed-container");

  // 1. Criar nova publicação ao clicar em "Publicar"
  btnPublicar.addEventListener("click", () => {
    const texto = prompt("O que você está pensando?");
    if (!texto || texto.trim() === "") return;

    const imagemUrl = prompt("Cole o URL de uma imagem (ou deixe em branco para postar só texto):");

    const novoPost = document.createElement("article");
    novoPost.classList.add("post");

    const imagemHTML = imagemUrl && imagemUrl.trim() !== ""
      ? `<img class="post-image" src="${imagemUrl.trim()}" alt="Imagem da nova publicação">`
      : "";

    novoPost.innerHTML = `
      <div class="post-header">
        <div class="avatar">U</div>
        <div class="user-info">
          <strong>Utilizador Logado</strong>
          <span>agora mesmo</span>
        </div>
      </div>
      <div class="post-text">
        <p>${texto}</p>
      </div>
      ${imagemHTML}
      <div class="post-actions">
        <button type="button" class="btn-curtir">Curtir (<span>0</span>)</button>
        <button type="button" class="btn-comentar">Comentar</button>
      </div>
    `;

    feedContainer.prepend(novoPost);
  });

  // 2. Delegação de eventos para Curtir e Comentar em qualquer postagem (antiga ou nova)
  feedContainer.addEventListener("click", (event) => {
    const target = event.target;

    // Ação de Curtir
    const btnCurtir = target.closest(".btn-curtir");
    if (btnCurtir) {
      const contadorSpan = btnCurtir.querySelector("span");
      let curtidas = parseInt(contadorSpan.textContent, 10);

      if (btnCurtir.classList.contains("liked")) {
        curtidas--;
        btnCurtir.classList.remove("liked");
      } else {
        curtidas++;
        btnCurtir.classList.add("liked");
      }

      contadorSpan.textContent = curtidas;
    }

    // Ação de Comentar
    const btnComentar = target.closest(".btn-comentar");
    if (btnComentar) {
      const comentario = prompt("Escreva o seu comentário:");
      if (!comentario || comentario.trim() === "") return;

      const post = btnComentar.closest(".post");
      let listaComentarios = post.querySelector(".comments-list");

      if (!listaComentarios) {
        listaComentarios = document.createElement("div");
        listaComentarios.classList.add("comments-list");
        post.appendChild(listaComentarios);
      }

      const itemComentario = document.createElement("p");
      itemComentario.innerHTML = `<strong>Utilizador Logado:</strong> ${comentario}`;
      listaComentarios.appendChild(itemComentario);
    }
  });
});