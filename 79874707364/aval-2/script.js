const btnPublicar = document.getElementById("btn-publicar");
const postInput = document.getElementById("post-input");
const feed = document.getElementById("feed");

function criarPostagem(texto) {
  const article = document.createElement("article");
  article.classList.add("post");

  article.innerHTML = `
    <div class="post-header">
      <div class="avatar" aria-hidden="true">M</div>
      <div class="user-info">
        <strong>Marina Silva</strong>
        <span>agora mesmo</span>
      </div>
    </div>

    <div class="post-text">
      <p></p>
    </div>

    <div class="post-actions">
      <button type="button" class="btn-curtir" data-curtidas="0">
        Curtir (<span>0</span>)
      </button>
      <button type="button" class="btn-comentar">
        Comentar (<span class="qtd-comentarios">0</span>)
      </button>
    </div>

    <div class="post-comments">
      <ul class="lista-comentarios"></ul>
      <form class="form-comentario">
        <input type="text" placeholder="Escreva um comentário..." required />
        <button type="submit">Enviar</button>
      </form>
    </div>
  `;

  // Insere o texto com textContent para evitar injeção de HTML
  article.querySelector(".post-text p").textContent = texto;

  // Adiciona no topo do feed
  feed.prepend(article);
}

btnPublicar.addEventListener("click", () => {
  const texto = postInput.value.trim();

  if (!texto) {
    alert("Digite algo antes de publicar!");
    postInput.focus();
    return;
  }

  criarPostagem(texto);
  postInput.value = "";
});

// Delegação de eventos para curtir e comentar em qualquer postagem (inclusive novas)
feed.addEventListener("click", (evento) => {
  const botaoCurtir = evento.target.closest(".btn-curtir");
  if (botaoCurtir) {
    const curtido = botaoCurtir.classList.toggle("curtido");
    let total = Number(botaoCurtir.dataset.curtidas) || 0;
    total = curtido ? total + 1 : Math.max(0, total - 1);

    botaoCurtir.dataset.curtidas = String(total);
    botaoCurtir.querySelector("span").textContent = total;
  }

  const botaoComentar = evento.target.closest(".btn-comentar");
  if (botaoComentar) {
    const post = botaoComentar.closest(".post");
    const inputComentario = post.querySelector(".form-comentario input");
    if (inputComentario) {
      inputComentario.focus();
    }
  }
});

feed.addEventListener("submit", (evento) => {
  const form = evento.target.closest(".form-comentario");
  if (!form) return;

  evento.preventDefault();
  const input = form.querySelector("input");
  const textoComentario = input.value.trim();
  if (!textoComentario) return;

  const post = form.closest(".post");
  const lista = post.querySelector(".lista-comentarios");
  const contador = post.querySelector(".qtd-comentarios");

  const item = document.createElement("li");
  const autor = document.createElement("strong");
  autor.textContent = "Marina Silva: ";
  item.appendChild(autor);
  item.append(textoComentario);

  lista.appendChild(item);
  contador.textContent = String(Number(contador.textContent) + 1);
  input.value = "";
});