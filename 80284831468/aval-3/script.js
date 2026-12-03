// Função para alternar curtida
function toggleLike(card, forceLike = false) {
    const btn = card.querySelector('.like-btn');
    const icon = btn.querySelector('i');
    const likesText = card.querySelector('.likes-text');
    let isLiked = btn.dataset.liked === 'true';
    let count = parseInt(btn.dataset.count, 10);

    if (forceLike && isLiked) return;

    isLiked = !isLiked;
    btn.dataset.liked = isLiked;
    count = isLiked ? count + 1 : count - 1;
    btn.dataset.count = count;

    if (isLiked) {
        icon.className = 'bx bxs-heart text-2xl text-red-500';
    } else {
        icon.className = 'bx bx-heart text-2xl';
    }

    likesText.textContent = `${count.toLocaleString('pt-BR')} curtidas`;
}

// Clique no botão de coração
document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        toggleLike(btn.closest('.post-card'));
    });
});

// Duplo clique na imagem do post
document.querySelectorAll('.double-click-area').forEach(area => {
    area.addEventListener('dblclick', () => {
        const card = area.closest('.post-card');
        toggleLike(card, true);

        const overlay = area.querySelector('.heart-overlay');
        overlay.classList.remove('hidden');
        overlay.classList.add('flex');
        setTimeout(() => {
            overlay.classList.add('hidden');
            overlay.classList.remove('flex');
        }, 800);
    });
});

// Salvar post (Bookmark)
document.querySelectorAll('.save-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const icon = btn.querySelector('i');
        const isSaved = btn.dataset.saved === 'true';
        btn.dataset.saved = !isSaved;
        icon.className = !isSaved ? 'bx bxs-bookmark text-2xl text-gray-900' : 'bx bx-bookmark text-2xl';
    });
});

// Botão Seguir / Seguindo na Sidebar
document.querySelectorAll('.follow-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.textContent.trim() === 'Seguir') {
            btn.textContent = 'Seguindo';
            btn.classList.replace('text-blue-500', 'text-gray-700');
        } else {
            btn.textContent = 'Seguir';
            btn.classList.replace('text-gray-700', 'text-blue-500');
        }
    });
});