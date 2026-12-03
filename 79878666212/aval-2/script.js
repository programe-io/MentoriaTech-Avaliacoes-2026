// Selecionar os elementos principais do DOM
const publishBtn = document.getElementById('publish-btn');
const postInput = document.getElementById('post-input');
const mainContainer = document.querySelector('main');

// Função para criar e adicionar uma nova publicação ao feed
function createNewPost() {
    const postContent = postInput.value.trim();

    // Validar se o campo não está vazio
    if (postContent === "") {
        alert("Escreve alguma coisa antes de publicar!");
        return;
    }

    // Criar o elemento <article> para a nova postagem
    const newArticle = document.createElement('article');
    newArticle.classList.add('post');

    // Estrutura interna da postagem gerada dinamicamente
    newArticle.innerHTML = `
        <div class="post-header">
            <div class="avatar">U</div>
            <div class="user-info">
                <strong>Utilizador</strong>
                <span>agora mesmo</span>
            </div>
        </div>
        <div class="post-text">
            <p>${escapeHtml(postContent)}</p>
        </div>
        <div class="post-actions">
            <button class="like-btn">Curtir</button>
            <button class="comment-btn">Comentar</button>
        </div>
    `;

    // Inserir a nova postagem logo após a área de "nova publicação"
    const newPostSection = document.querySelector('.new-post');
    newPostSection.after(newArticle);

    // Limpar o campo de texto após publicar
    postInput.value = "";

    // Adicionar eventos interativos aos novos botões criados
    attachPostListeners(newArticle);
}

// Função auxiliar para evitar injeção de HTML malicioso (segurança básica)
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Função para gerir interações (como o botão de Curtir) nas postagens
function attachPostListeners(postElement) {
    const likeBtn = postElement.querySelector('.like-btn');
    
    if (likeBtn) {
        likeBtn.addEventListener('click', () => {
            // Alterna o estado visual do botão de curtir
            if (likeBtn.style.color === 'rgb(24, 119, 242)') {
                likeBtn.style.color = '#ffffff';
                likeBtn.style.backgroundColor = '#1877f2';
                likeBtn.textContent = 'Curtir';
            } else {
                likeBtn.style.color = '#1877f2';
                likeBtn.style.backgroundColor = '#e4e6eb';
                likeBtn.textContent = 'Curtido ✓';
            }
        });
    }
}

// Evento de clique no botão de publicar
publishBtn.addEventListener('click', createNewPost);

// Aplicar interações às postagens que já vinham no HTML inicial (se houver)
document.querySelectorAll('.post').forEach(post => {
    attachPostListeners(post);
});