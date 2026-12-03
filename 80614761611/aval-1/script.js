
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    alert("Bem-vindo ao Meu Blog!");
});

// Selecionar todos os links Leia mais
const botoes = document.querySelectorAll(".post a");

// Adicionar interação aos posts
botoes.forEach(function(botao) {

    botao.addEventListener("click", function(event) {
        event.preventDefault();

        const post = this.closest(".post");
        const titulo = post.querySelector("h2").textContent;

        alert("Você selecionou o post: " + titulo);
    });

});

// Mensagem no menu de contato
const contato = document.querySelector('nav a[href="#contato"]');

contato.addEventListener("click", function() {
    console.log("O usuário acessou a seção de contato.");
});
