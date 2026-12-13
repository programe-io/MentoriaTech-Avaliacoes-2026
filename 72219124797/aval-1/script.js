
'use strict';


// ELEMENTOS DO HTML

const menuToggle = document.querySelector('#menuToggle');

const mainNav = document.querySelector('#mainNav');

const runButton = document.querySelector('#runCode');

const clearButton = document.querySelector('#clearOutput');

const copyButton = document.querySelector('#copyCode');

const output = document.querySelector('#output');

const sampleCode = document.querySelector('#sampleCode');


// ABRIR E FECHAR O MENU

menuToggle.addEventListener('click', () => {

    const isOpen = mainNav.classList.toggle('open');

    menuToggle.setAttribute(
        'aria-expanded',
        String(isOpen)
    );

    menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Fechar menu' : 'Abrir menu'
    );

});


// FECHAR O MENU AO CLICAR EM UM LINK

mainNav.querySelectorAll('a').forEach((link) => {

    link.addEventListener('click', () => {

        mainNav.classList.remove('open');

        menuToggle.setAttribute(
            'aria-expanded',
            'false'
        );

        menuToggle.setAttribute(
            'aria-label',
            'Abrir menu'
        );

    });

});


// EXECUTAR O EXEMPLO JAVASCRIPT

runButton.addEventListener('click', () => {

    const mensagens = [
        'Olá, mundo!',
        'Estou estudando JS'
    ];

    output.replaceChildren();

    mensagens.forEach((mensagem) => {

        const linha = document.createElement('div');

        linha.textContent = mensagem;

        output.appendChild(linha);

    });

});


// LIMPAR A SAÍDA

clearButton.addEventListener('click', () => {

    const aviso = document.createElement('span');

    aviso.className = 'output-placeholder';

    aviso.textContent =
        'A saída foi limpa. Clique em “Executar exemplo” para rodar novamente.';

    output.replaceChildren(aviso);

});


// COPIAR O CÓDIGO

copyButton.addEventListener('click', async () => {

    const texto = sampleCode.textContent;

    try {

        await navigator.clipboard.writeText(texto);

        copyButton.textContent = 'Copiado!';

    } catch (error) {

        copyButton.textContent = 'Selecione e copie';

        const selecao = window.getSelection();

        const intervalo = document.createRange();

        intervalo.selectNodeContents(sampleCode);

        selecao.removeAllRanges();

        selecao.addRange(intervalo);

    }

    window.setTimeout(() => {

        copyButton.textContent = 'Copiar código';

    }, 1800);

});
