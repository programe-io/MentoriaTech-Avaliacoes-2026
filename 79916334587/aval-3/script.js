// Seleciona os elementos da página
const menuBtn = document.querySelector('header button');
const addStoryBtn = document.querySelector('.story-add-circle') || document.querySelector('section .flex-col:first-child');
const storiesContainer = document.querySelector('section > div');
const storyItems = document.querySelectorAll('section .flex-col');
const postOptionsBtn = document.querySelector('article header button');

// 1. Ação no botão de menu do cabeçalho
if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        alert('Menu do Instagram aberto!');
    });
}

// 2. Ação para adicionar um novo Story dinamicamente
if (addStoryBtn) {
    addStoryBtn.addEventListener('click', () => {
        const nomeUsuario = prompt('Digite o seu nome para publicar um story:');
        
        if (nomeUsuario && nomeUsuario.trim() !== '') {
            // Cria o elemento HTML do novo story seguindo a estrutura da aula
            const novoStory = document.createElement('div');
            novoStory.className = 'flex flex-col items-center flex-shrink-0 cursor-pointer';
            novoStory.innerHTML = `
                <div class="w-16 h-16 rounded-full p-0.5 bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500">
                    <div class="w-full h-full rounded-full bg-white p-0.5">
                        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop" 
                             alt="Perfil" 
                             class="w-full h-full object-cover rounded-full">
                    </div>
                </div>
                <span class="text-xs mt-1 w-16 text-center truncate">${nomeUsuario}</span>
            `;

            // Insere o novo story logo após o botão de "Adicionar story"
            storiesContainer.insertBefore(novoStory, storiesContainer.children[1]);
        }
    });
}

// 3. Simular visualização de Story e remover a borda colorida (story já visto)
storyItems.forEach((story, index) => {
    // Ignora o primeiro item (botão de adicionar story)
    if (index === 0) return;

    story.addEventListener('click', () => {
        const nome = story.querySelector('span').innerText;
        const bordaGradiente = story.querySelector('div');

        alert(`A visualizar o story de ${nome}...`);

        // Troca o gradiente colorido por cinza (indicando que já foi visto)
        bordaGradiente.classList.remove('bg-gradient-to-br', 'from-pink-500', 'via-red-500', 'to-yellow-500');
        bordaGradiente.classList.add('bg-gray-300');
    });
});

// 4. Ação no botão de opções da postagem (...)
if (postOptionsBtn) {
    postOptionsBtn.addEventListener('click', () => {
        alert('Opções da postagem: Denunciar | Deixar de seguir | Copiar link');
    });
}