// Função para curtir ou descurtir clicando no botão de coração
function curtirBotao(botao) {
  // Encontra o cartão (.post) onde o botão foi clicado
  const post = botao.closest('.post');
  const contador = post.querySelector('.contador');
  let total = parseInt(contador.textContent);

  // Alterna entre coração branco e vermelho e atualiza o número
  if (botao.textContent === '🤍') {
    botao.textContent = '❤️';
    contador.textContent = total + 1;
  } else {
    botao.textContent = '🤍';
    contador.textContent = total - 1;
  }
}

// Função para curtir ao dar duplo clique na foto do post
function curtirPost(imagem) {
  const post = imagem.closest('.post');
  const botaoLike = post.querySelector('.btn-like');

  // Só curte se ainda não estiver curtido
  if (botaoLike.textContent === '🤍') {
    curtirBotao(botaoLike);
  }
}

// Função para marcar ou desmarcar a publicação como salva
function salvarPost(botao) {
  if (botao.textContent === '🔖') {
    botao.textContent = '✅';
  } else {
    botao.textContent = '🔖';
  }
}

// Função para adicionar um novo comentário na lista
function adicionarComentario(evento, formulario) {
  // Impede que a página recarregue ao enviar o formulário
  evento.preventDefault();

  const input = formulario.querySelector('input');
  const texto = input.value.trim();

  if (texto !== '') {
    const post = formulario.closest('.post');
    const lista = post.querySelector('.lista-comentarios');

    // Cria um novo parágrafo <p> com o nome e o comentário
    const novoComentario = document.createElement('p');
    const autor = document.createElement('strong');
    autor.textContent = 'voce ';

    novoComentario.appendChild(autor);
    novoComentario.appendChild(document.createTextNode(texto));

    // Adiciona o comentário na tela e limpa o campo de texto
    lista.appendChild(novoComentario);
    input.value = '';
  }
}