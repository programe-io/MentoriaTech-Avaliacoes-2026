document.addEventListener('DOMContentLoaded', () => {
  const triggerPost = document.getElementById('trigger-post');
  const postInput = document.getElementById('post-input');
  const btnPublicar = document.getElementById('btn-publicar');
  const feedContainer = document.getElementById('feed-container');

  // Revela o campo de texto ao clicar na frase "O que você está pensando?"
  triggerPost.addEventListener('click', () => {
    triggerPost.style.display = 'none';
    postInput.style.display = 'block';
    postInput.focus();
  });

  // Cria uma nova postagem no feed
  btnPublicar.addEventListener('click', () => {
    const texto = postInput.value.trim();

    if (postInput.style.display === 'none') {
      triggerPost.click();
      return;
    }

    if (!texto) {
      alert('Digite algo antes de publicar!');
      return;
    }

    const novoPost = document.createElement('article');
    novoPost.classList.add('post');
    novoPost.innerHTML = `
      <div class="post-header">
        <div class="avatar">U</div>
        <div>
          <strong>Usuário Logado</strong>
          <span>agora mesmo</span>
        </div>
      </div>
      <div class="post-text">
        <p>${texto}</p>
      </div>
      <div class="post-actions">
        <button class="btn-like">Curtir (<span>0</span>)</button>
        <button class="btn-comment">Comentar</button>
      </div>
    `;

    // Insere no topo do feed
    feedContainer.prepend(novoPost);

    // Reseta o campo
    postInput.value = '';
    postInput.style.display = 'none';
    triggerPost.style.display = 'block';
  });

  // Delegação de eventos para os botões Curtir e Comentar (funciona também nos posts novos)
  feedContainer.addEventListener('click', (e) => {
    // Botão Curtir
    if (e.target.closest('.btn-like')) {
      const btn = e.target.closest('.btn-like');
      const span = btn.querySelector('span');
      let curtidas = parseInt(span.textContent, 10);

      if (btn.classList.contains('curtido')) {
        curtidas--;
        btn.classList.remove('curtido');
        btn.style.backgroundColor = '#1877f2';
      } else {
        curtidas++;
        btn.classList.add('curtido');
        btn.style.backgroundColor = '#145dbf';
      }
      span.textContent = curtidas;
    }

    // Botão Comentar
    if (e.target.closest('.btn-comment')) {
      const post = e.target.closest('.post');
      const comentario = prompt('Escreva seu comentário:');
      if (comentario && comentario.trim() !== '') {
        const p = document.createElement('p');
        p.style.marginTop = '10px';
        p.style.fontSize = '14px';
        p.style.backgroundColor = '#f0f2f5';
        p.style.padding = '8px 12px';
        p.style.borderRadius = '6px';
        p.innerHTML = `<strong>Usuário Logado:</strong> ${comentario}`;
        post.appendChild(p);
      }
    }
  });
});