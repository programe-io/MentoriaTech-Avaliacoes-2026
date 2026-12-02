
// SELECIONANDO O BOTÃO
const botao = document.getElementById("botaoMensagem");

// SELECIONANDO O PARÁGRAFO
const mensagem = document.getElementById("mensagem");

// EVENTO DE CLIQUE
botao.addEventListener("click", function() {

    // ALTERANDO O TEXTO
    mensagem.textContent =
        "Parabéns! Você está aprendendo CSS e JavaScript!";

    // ALTERANDO O TEXTO DO BOTÃO
    botao.textContent = "Mensagem exibida!";

});
