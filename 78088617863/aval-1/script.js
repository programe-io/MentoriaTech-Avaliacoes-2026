
// Seleciona o botão pelo ID
const botao = document.getElementById("botao");

// Adiciona um evento de clique
botao.addEventListener("click", function() {

    // Volta para o início da página
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
