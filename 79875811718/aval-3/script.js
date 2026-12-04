// 1. Selecionar o botão vermelho da aula e o corpo da página
const botao = document.querySelector('button');
const body = document.body;
const secao = document.querySelector('section');

// 2. Criar um parágrafo dinâmico para mostrar feedback ao utilizador
const mensagem = document.createElement('p');
mensagem.className = 'mt-4 text-sm font-medium text-green-600 hidden';
mensagem.textContent = 'Interação com JavaScript e classes Tailwind ativada!';
secao.appendChild(mensagem);

// 3. Adicionar evento de clique para alternar classes do Tailwind (classList.toggle)
botao.addEventListener('click', () => {
    // Alterna a visibilidade da mensagem usando a classe 'hidden' do Tailwind
    mensagem.classList.toggle('hidden');

    // Alterna a cor de fundo do botão entre vermelho (bg-red-500) e verde (bg-green-600)
    botao.classList.toggle('bg-red-500');
    botao.classList.toggle('hover:bg-red-600');
    botao.classList.toggle('bg-green-600');
    botao.classList.toggle('hover:bg-green-700');

    // Atualiza o texto do botão consoante o estado
    if (botao.classList.contains('bg-green-600')) {
        botao.textContent = 'Ativado via JS!';
    } else {
        botao.textContent = 'Botão com Tailwind CSS';
    }
});