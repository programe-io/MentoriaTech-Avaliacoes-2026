// 1. Adicionar um novo Story ao clicar no botão "+"
const btnAdicionarStory = document.querySelector('.flex-col.items-center');
const containerStories = document.querySelector('.overflow-x-auto');

btnAdicionarStory.style.cursor = 'pointer';

btnAdicionarStory.addEventListener('click', () => {
  const nome = prompt('Digite o seu nome para o Story:');
  
  if (nome && nome.trim() !== '') {
    const novoStory = document.createElement('div');
    novoStory.className = 'flex flex-col items-center flex-shrink-0 cursor-pointer';
    
    novoStory.innerHTML = `
      <div class="w-16 h-16 rounded-full p-0.5 bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500">
        <div class="w-full h-full rounded-full bg-white p-0.5">
          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" alt="Perfil ${nome}" class="w-full h-full object-cover rounded-full">
        </div>
      </div>
      <span class="text-xs mt-1 w-16 text-center truncate">${nome}</span>
    `;

    // Insere o novo story logo após o botão de adicionar
    btnAdicionarStory.insertAdjacentElement('afterend', novoStory);
  }
});

// 2. Visualizar Story ao clicar em qualquer contato (muda a borda para cinza, como "visto")
containerStories.addEventListener('click', (evento) => {
  const storyClicado = evento.target.closest('.flex-col');
  
  // Ignora o primeiro item (botão de adicionar "+")
  if (storyClicado && storyClicado !== btnAdicionarStory) {
    const nomeUsuario = storyClicado.querySelector('span').textContent;
    const bordaGradiente = storyClicado.querySelector('.bg-gradient-to-br');

    alert(`Visualizando o story de ${nomeUsuario}...`);

    // Remove o gradiente colorido e deixa cinza (indicando que já foi visto)
    if (bordaGradiente) {
      bordaGradiente.classList.remove('bg-gradient-to-br', 'from-pink-500', 'via-red-500', 'to-yellow-500');
      bordaGradiente.classList.add('bg-gray-300');
    }
  }
});

// 3. Interação no botão de menu do cabeçalho
const btnMenu = document.querySelector('header button');
btnMenu.addEventListener('click', () => {
  alert('Menu do Instagram: Configurações, Itens Salvos, Mudar de Conta.');
});