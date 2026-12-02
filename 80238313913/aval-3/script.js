
// Curtir publicação
document.querySelectorAll('.post').forEach(post => {
    const actions = post.querySelector('.post-actions');

    if (!actions) return;

    const likeButton = actions.querySelector('.like');
    const saveButton = actions.querySelector('.save');

    if (likeButton) {
        likeButton.addEventListener('click', () => {
            const liked = likeButton.classList.toggle('liked');

            likeButton.textContent = liked ? '❤️' : '♡';
        });
    }

    // Salvar publicação
    if (saveButton) {
        saveButton.addEventListener('click', () => {
            const saved = saveButton.classList.toggle('saved');

            saveButton.textContent = saved ? '🔖' : '♧';
        });
    }
});

// Interação com Stories
document.querySelectorAll('.story').forEach(story => {
    story.addEventListener('click', () => {
        const username = story.querySelector('span')?.textContent;

        alert(`Você abriu o story de ${username}!`);
    });
});

// Navegação do menu
document.querySelectorAll('.sidebar nav a').forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();

        const section = link.textContent.trim();

        alert(`Você clicou em: ${section}`);
    });
});
