// --- 1. Interatividade do Botão de Curtir (Like) ---
const likeIcon = document.querySelector('.post-actions .fa-heart');

if (likeIcon) {
    likeIcon.addEventListener('click', () => {
        // Alterna entre o coração vazio (regular) e o preenchido (solid)
        if (likeIcon.classList.contains('fa-regular')) {
            likeIcon.classList.remove('fa-regular');
            likeIcon.classList.add('fa-solid');
            likeIcon.style.color = '#ed4956'; // Vermelho Instagram
        } else {
            likeIcon.classList.remove('fa-solid');
            likeIcon.classList.add('fa-regular');
            likeIcon.style.color = '#262626'; // Cor original
        }
    });
}

// --- 2. Adicionar Comentários Dinamicamente ---
const commentInput = document.querySelector('.comment-input input');
const commentButton = document.querySelector('.comment-input button');
const commentsSection = document.querySelector('.comments-section');

if (commentButton && commentInput) {
    commentButton.addEventListener('click', () => {
        const textoComentario = commentInput.value.trim();

        if (textoComentario !== '') {
            // Cria um novo elemento para o comentário
            const novoComentario = document.createElement('div');
            novoComentario.style.fontSize = '14px';
            novoComentario.style.marginTop = '4px';
            novoComentario.innerHTML = `<span class="username">o_seu_perfil</span> ${textoComentario}`;

            // Insere o comentário logo acima da caixa de input
            const inputContainer = document.querySelector('.comment-input');
            commentsSection.insertBefore(novoComentario, inputContainer);

            // Limpa o campo de texto
            commentInput.value = '';
        }
    });
}