const btnPublicar = document.getElementById('btn-publicar');
const textoPost = document.getElementById('texto-post');
const feed = document.getElementById('feed');

btnPublicar.addEventListener('click', () => {
  const texto = textoPost.value.trim();
  if (texto === '') return;

  const novoPost = document.createElement('article');
  novoPost.className = 'post';
  novoPost.innerHTML = `
    <div class="user-info">
      <div class="avatar">U</div>
      <strong>Usuário Logado</strong>
    </div>
    <p>${texto}</p>
    <div class="acoes">
      <button class="btn-acao" onclick="curtir(this)">Curtir (<span>0</span>)</button>
      <button class="btn-acao" onclick="comentar()">Comentar</button>
    </div>
  `;

  feed.prepend(novoPost);
  textoPost.value = '';
});

function curtir(botao) {
  const span = botao.querySelector('span');
  span.textContent = parseInt(span.textContent) + 1;
}

function comentar() {
  const resposta = prompt('Digite seu comentário:');
  if (resposta) {
    alert('Comentário adicionado: ' + resposta);
  }
}