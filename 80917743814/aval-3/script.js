const tela = document.getElementById('tela');
const botoes = document.querySelectorAll('button');

botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        const valor = botao.textContent;

        if (valor === 'C') {
            tela.value = '';
        \} else if (valor === '=') {
            try {
                tela.value = eval(tela.value);
            \} catch {
                tela.value = 'Erro';
            \}
        \} else {
            tela.value += valor;
        \}
    \});
\});$0