// Seleciona os elementos do HTML
const botao = document.getElementById('btn-acao');
const texto = document.getElementById('mensagem');

// Adiciona um evento de clique ao botão
botao.addEventListener('click', () => {
    texto.textContent = 'O JavaScript está funcionando perfeitamente!';
    texto.style.color = '#28a745';
    texto.style.fontWeight = 'bold';
});