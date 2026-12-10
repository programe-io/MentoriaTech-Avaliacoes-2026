// Seleciona os botões de curtir e comentar já existentes na página
const botoesCurtir = document.querySelectorAll(".btn-curtir");
const botoesComentar = document.querySelectorAll(".btn-comentar");
const botaoPublicar = document.getElementById("btn-publicar");

// Função para ativar o clique de curtir em qualquer botão
function configurarCurtida(botao) {
  let curtidas = 0;

  botao.addEventListener("click", () => {
    curtidas++;
    botao.textContent = `Curtir (${curtidas})`;
  });
}

// Função para adicionar um comentário abaixo da postagem
function configurarComentario(botao) {
  botao.addEventListener("click", () => {
    const textoComentario = prompt("Digite seu comentário:");
    if (!textoComentario || textoComentario.trim() === "") return;

    const postAtual = botao.closest(".post");
    const novoComentario = document.createElement("p");
    novoComentario.className = "comentario-item";
    novoComentario.textContent = `Ana Beatriz: ${textoComentario.trim()}`;

    postAtual.appendChild(novoComentario);
  });
}

// Aplica os eventos nos posts iniciais
botoesCurtir.forEach(configurarCurtida);
botoesComentar.forEach(configurarComentario);

// Cria uma nova postagem no topo do feed ao clicar em Publicar
botaoPublicar.addEventListener("click", () => {
  const conteudo = prompt("O que você gostaria de publicar?");
  if (!conteudo || conteudo.trim() === "") return;

  const novaPostagem = document.createElement("article");
  novaPostagem.className = "post";

  novaPostagem.innerHTML = `
    <div class="post-header">
      <div class="avatar">A</div>
      <div class="user-info">
        <strong>Ana Beatriz</strong>
        <span>Agora mesmo</span>
      </div>
    </div>
    <p class="post-text"></p>
    <div class="post-actions">
      <button type="button" class="btn-curtir">Curtir</button>
      <button type="button" class="btn-comentar">Comentar</button>
    </div>
  `;

  novaPostagem.querySelector(".post-text").textContent = conteudo.trim();

  configurarCurtida(novaPostagem.querySelector(".btn-curtir"));
  configurarComentario(novaPostagem.querySelector(".btn-comentar"));

  document.querySelector(".new-post").insertAdjacentElement("afterend", novaPostagem);
});
