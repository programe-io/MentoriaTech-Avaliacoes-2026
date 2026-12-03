// 1. Adicionar um novo Story dinamicamente
const btnAddStory = document.getElementById('btn-add-story');
const storiesContainer = document.getElementById('stories-container');

btnAddStory.addEventListener('click', () => {
    const nome = prompt('Digite o nome para o novo Story:');
    if (nome && nome.trim() !== '') {
        const novoStory = document.createElement('div');
        novoStory.className = 'story-item flex flex-col items-center flex-shrink-0 cursor-pointer';
        novoStory.innerHTML = `
            <div class="w-16 h-16 rounded-full p-0.5 bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500">
                <div class="w-full h-full rounded-full bg-white p-0.5">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" alt="${nome}" class="w-full h-full object-cover rounded-full">
                </div>
            </div>
            <span class="text-xs mt-1 w-16 text-center truncate">${nome}</span>
        `;
        // Insere logo após o botão de adicionar story
        btnAddStory.insertAdjacentElement('afterend', novoStory);
    }
});

// 2. Simular visualização do Story (remove o gradiente colorido ao clicar)
storiesContainer.addEventListener('click', (e) => {
    const storyCard = e.target.closest('.story-item');
    if (storyCard) {
        const anelGradiente = storyCard.firstElementChild;
        anelGradiente.classList.remove('bg-gradient-to-br', 'from-pink-500', 'via-red-500', 'to-yellow-500');
        anelGradiente.classList.add('bg-gray-300');
    }
});

// 3. Interação do botão Curtir (Coração)
document.querySelectorAll('.btn-like').forEach(btn => {
    btn.addEventListener('click', () => {
        const icone = btn.querySelector('i');
        const artigo = btn.closest('article');
        const contador = artigo.querySelector('.like-count');
        let likes = parseInt(contador.textContent);

        if (icone.classList.contains('bx-heart')) {
            icone.classList.replace('bx-heart', 'bxs-heart');
            icone.classList.add('text-red-500');
            contador.textContent = likes + 1;
        } else {
            icone.classList.replace('bxs-heart', 'bx-heart');
            icone.classList.remove('text-red-500');
            contador.textContent = likes - 1;
        }
    });
});