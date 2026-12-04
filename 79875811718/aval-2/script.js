// 1. Selecionar elementos do HTML (DOM)
const titulo = document.querySelector('h1');
const botaoTema = document.createElement('button');

// 2. Configurar um botão via JavaScript e adicioná-lo ao cabeçalho
botaoTema.textContent = 'Alternar Tema Escuro';
botaoTema.style.marginTop = '10px';
botaoTema.style.padding = '8px 16px';
botaoTema.style.cursor = 'pointer';

const header = document.querySelector('header');
header.appendChild(botaoTema);

// 3. Variável para controlar o estado do tema
let temaEscuro = false;

// 4. Evento de clique para alterar estilos dinamicamente
botaoTema.addEventListener('click', function () {
    const body = document.body;
    const secoes = document.querySelectorAll('section');

    if (!temaEscuro) {
        // Ativa o modo escuro
        body.style.backgroundColor = '#121212';
        body.style.color = '#e0e0e0';
        secoes.forEach(sec => {
            sec.style.backgroundColor = '#1e1e1e';
            sec.style.borderColor = '#333333';
        });
        botaoTema.textContent = 'Alternar Tema Claro';
        temaEscuro = true;
    } else {
        // Volta ao modo claro original
        body.style.backgroundColor = '#f4f4f9';
        body.style.color = '#333333';
        secoes.forEach(sec => {
            sec.style.backgroundColor = '#ffffff';
            sec.style.borderColor = '#cccccc';
        });
        botaoTema.textContent = 'Alternar Tema Escuro';
        temaEscuro = false;
    }
});

// 5. Mensagem na consola do navegador para confirmar que o ficheiro carregou
console.log('JavaScript ligado com sucesso ao projeto!');