// Curtir ou descurtir publicação
function curtir(botao) {
    const post = botao.closest('.post');
    const contador = post.querySelector('.numero-curtidas');
    let curtidas = parseInt(contador.textContent);

    if (botao.textContent.trim() === '♡') {
        botao.textContent = '❤️';
        contador.textContent = curtidas + 1;
    } else {
        botao.textContent = '♡';
        contador.textContent = curtidas - 1;
    }
}

// Focar no campo de comentário ao clicar no balão
function focarComentario(botao) {
    const post = botao.closest('.post');
    const input = post.querySelector('.input-comentario');
    input.focus();
}

// Adicionar novo comentário
function adicionarComentario(botao) {
    const post = botao.closest('.post');
    const input = post.querySelector('.input-comentario');
    const texto = input.value.trim();

    if (texto !== '') {
        const listaComentarios = post.querySelector('.comentarios');
        const novoComentario = document.createElement('div');
        novoComentario.classList.add('comentario');
        novoComentario.innerHTML = `<strong>filipe</strong> ${texto}`;
        
        listaComentarios.appendChild(novoComentario);
        input.value = '';
    }
}

// Salvar publicação
function salvar(botao) {
    if (botao.style.color === 'rgb(24, 119, 242)') {
        botao.style.color = '';
        alert('Publicação removida dos salvos.');
    } else {
        botao.style.color = '#1877f2';
        alert('Publicação salva!');
    }
}

// Compartilhar
function compartilhar() {
    alert('Link da publicação copiado!');
}

// Abrir foto em nova aba
function abrirFoto(imagem) {
    window.open(imagem.src, '_blank');
}
