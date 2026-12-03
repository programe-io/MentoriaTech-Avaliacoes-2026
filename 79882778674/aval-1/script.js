
// Seleciona todos os botões Ler mais
const botoes = document.querySelectorAll(".ler-mais");

// Adiciona interação aos artigos
botoes.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const artigo = botao.parentElement;
        const textoExtra = artigo.querySelector(".extra");

        if (textoExtra.hidden) {
            textoExtra.hidden = false;
            botao.textContent = "Ler menos";
        } else {
            textoExtra.hidden = true;
            botao.textContent = "Ler mais";
        }

    });

});

// Mensagem ao clicar nos links do menu
const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Você acessou: " + link.textContent);
    });
});

console.log("Meu Blog iniciado com sucesso!");
