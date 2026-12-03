const btnPublicar = document.getElementById("btn-publicar");
const inputTexto = document.getElementById("input-texto");
const inputImagem = document.getElementById("input-imagem");
const feed = document.getElementById("feed");

// 1. Publicar novo post no topo do feed
btnPublicar.addEventListener("click", () => {
  const texto = inputTexto.value.trim();
  const imagem = inputImagem.value.trim();

  if (!texto) {
    inputTexto.focus();
    return;
  }

  const novoPost = document.createElement("article");
  novoPost.className = "post";

  novoPost.innerHTML = `
    <div class="post-header">
      <div class="avatar">M</div>
      <div>
        <strong>Mariana Costa</strong>
        <span>agora mesmo</span>
      </div>
    </div>
    <div class="post-text">
      <p></p>
    </div>
    <div class="post-actions">
      <button type="button" class="btn-curtir">Curtir (0)</button>
      <button type="button" class="btn-comentar">Comentar</button>
    </div>
    <div class="comentarios-area hidden">
      <ul class="lista-comentarios"></ul>
      <form class="form-comentario">
        <input type="text" placeholder="Escreva um comentário..." required>
        <button type="submit">Enviar</button>
      </form>
    </div>
  `;

  // textContent evita problemas com caracteres especiais no texto digitado
  novoPost.querySelector(".post-text p").textContent = texto;

  if (imagem) {
    const img = document.createElement("img");
    img.src = imagem;
    img.alt = "Imagem adicionada na publicação";
    novoPost.insertBefore(img, novoPost.querySelector(".post-actions"));
  }

  feed.prepend(novoPost);

  inputTexto.value = "";
  inputImagem.value = "";
});

// 2. Curtir e abrir/fechar comentários
feed.addEventListener("click", (event) => {
  const botao = event.target;

  if (botao.classList.contains("btn-curtir")) {
    const jaCurtiu = botao.classList.toggle("curtido");
    const atual = Number(botao.dataset.likes || 0);
    const total = jaCurtiu ? atual + 1 : atual - 1;

    botao.dataset.likes = total;
    botao.textContent = `${jaCurtiu ? "Curtido" : "Curtir"} (${total})`;
  }

  if (botao.classList.contains("btn-comentar")) {
    const post = botao.closest(".post");
    const areaComentarios = post.querySelector(".comentarios-area");
    areaComentarios.classList.toggle("hidden");
  }
});

// 3. Enviar novo comentário
feed.addEventListener("submit", (event) => {
  if (!event.target.classList.contains("form-comentario")) return;
  event.preventDefault();

  const form = event.target;
  const input = form.querySelector("input");
  const comentario = input.value.trim();

  if (!comentario) return;

  const lista = form.previousElementSibling;
  const item = document.createElement("li");
  item.innerHTML = "<strong>Mariana Costa:</strong> ";
  item.appendChild(document.createTextNode(comentario));

  lista.appendChild(item);
  input.value = "";
});