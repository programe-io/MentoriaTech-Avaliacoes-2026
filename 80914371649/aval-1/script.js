const botao = document.getElementById('botaoCopiar');
const texto = document.getElementById('texto');
const mensagem = document.getElementById('mensagemCopiado');

botao.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(texto.value);
        mensagem.style.display = 'block';
        setTimeout(() => {
            mensagem.style.display = 'none';
        }, 2000);
    } catch (erro) {
        alert('Não foi possível copiar!');
    }
});
