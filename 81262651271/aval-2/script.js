const inputAutor = document.getElementById('autor');
const inputTexto = document.getElementById('texto-post');
const btnPublicar = document.getElementById('btn-publicar');
const feed = document.getElementById('feed');

// Posts iniciais de exemplo
const postsIniciais = [
  { autor: 'Ana Silva', texto: 'Meu primeiro post nesse mini feed!', hora: '14:30', curtidas: 3 },
  { autor: 'Carlos Souza', texto: 'Aprendendo HTML, CSS e JavaScript na prática.', hora: '14:15', curtidas: 7 }
];

// Função para criar o card visual de cada post
function adicionarPostNaTela(autor, texto, hora, curtidas = 0) {
  const article = document.createElement('article');
  article.classList.add('post');

  article.innerHTML = `
    <div class="post-cabecalho">
      <span class="post-autor"></span>
      <span>${hora}</span>
    </div>
    <p class="post-conteudo"></p>
    <div class="post-acoes">
      <button class="btn-acao btn-curtir">❤️ Curtir (<span>${curtidas}</span>)</button>
      <button class="btn-acao btn-excluir">🗑️ Excluir</button>
    </div>
  `;

  // Usa textContent para evitar problemas com caracteres especiais/HTML
  article.querySelector('.post-autor').textContent = autor;
  article.querySelector('.post-conteudo').textContent = texto;

  // Evento de curtir
  const btnCurtir = article.querySelector('.btn-curtir');
  const spanCurtidas = btnCurtir.querySelector('span');
  let jaCurtiu = false;

  btnCurtir.addEventListener('click', () => {
    let total = Number(spanCurtidas.textContent);
    if (!jaCurtiu) {
      total++;
      btnCurtir.classList.add('curtido');
    } else {
      total--;
      btnCurtir.classList.remove('curtido');
    }
    jaCurtiu = !jaCurtiu;
    spanCurtidas.textContent = total;
  });

  // Evento de excluir
  const btnExcluir = article.querySelector('.btn-excluir');
  btnExcluir.addEventListener('click', () => {
    article.remove();
  });

  // Insere o novo post no topo do feed
  feed.prepend(article);
}

// Publicar ao clicar no botão
btnPublicar.addEventListener('click', () => {
  const autor = inputAutor.value.trim() || 'Anônimo';
  const texto = inputTexto.value.trim();

  if (texto === '') {
    alert('Escreva algo antes de publicar!');
    return;
  }

  const agora = new Date();
  const horaFormatada = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  adicionarPostNaTela(autor, texto, horaFormatada);
  inputTexto.value = '';
});

// Carrega os exemplos ao abrir a página
postsIniciais.reverse().forEach(post => {
  adicionarPostNaTela(post.autor, post.texto, post.hora, post.curtidas);
});
