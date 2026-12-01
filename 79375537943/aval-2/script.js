// Seleciona os elementos principais da página
const main = document.querySelector('main');
const btnPublicar = document.querySelector('.new-post button');

// 1. Função para criar uma nova postagem
btnPublicar.addEventListener('click', () => {
  const textoPost = prompt('O que você está pensando?');

  // Só publica se o usuário digitou algo e não cancelou
  if (textoPost && textoPost.trim() !== '') {
    const novoArticle = document.createElement('article');
    novoArticle.classList.add('post');

    novoArticle.innerHTML = `
      <div class="post-header">
        <div class="avatar">V</div>
        <div>
          <strong>Você</strong>
          <span>agora mesmo</span>
        </div>
      </div>
      <p class="post-text">${textoPost}</p>
      <div class="post-actions">
        <button>Curtir</button>
        <button>Comentar</button>
      </div>
    `;

    // Insere a nova postagem logo abaixo da área de "nova publicação"
    const areaNovaPublicacao = document.querySelector('.new-post');
    areaNovaPublicacao.insertAdjacentElement('afterend', novoArticle);
  }
});

// 2. Funcionalidade para Curtir e Comentar (funciona inclusive nos posts novos)
main.addEventListener('click', (evento) => {
  const elementoClicado = evento.target;

  // Verifica se clicou em um botão dentro de .post-actions
  if (elementoClicado.tagName === 'BUTTON' && elementoClicado.parentElement.classList.contains('post-actions')) {
    
    // Botão Curtir
    if (elementoClicado.textContent.includes('Curtir') || elementoClicado.textContent.includes('Curtido')) {
      if (elementoClicado.textContent === 'Curtir') {
        elementoClicado.textContent = 'Curtido ❤️';
        elementoClicado.style.backgroundColor = '#e0245e';
      } else {
        elementoClicado.textContent = 'Curtir';
        elementoClicado.style.backgroundColor = '#1877f2';
      }
    }

    // Botão Comentar
    if (elementoClicado.textContent === 'Comentar') {
      const comentario = prompt('Digite seu comentário:');
      if (comentario && comentario.trim() !== '') {
        const postAtual = elementoClicado.closest('.post');
        const pComentario = document.createElement('p');
        pComentario.style.marginTop = '12px';
        pComentario.style.fontSize = '14px';
        pComentario.style.color = '#555';
        pComentario.innerHTML = `<strong>Você comentou:</strong> ${comentario}`;
        
        postAtual.appendChild(pComentario);
      }
    }
  }
});