
// Atualizar automaticamente o ano do rodapé
document.getElementById("ano").textContent =
    new Date().getFullYear();

// Pesquisa de publicações
const pesquisa = document.getElementById("pesquisa");
const posts = document.querySelectorAll(".post");
const mensagem = document.getElementById("mensagem");

pesquisa.addEventListener("input", function() {

    const termo = pesquisa.value.toLowerCase();
    let encontrados = 0;

    posts.forEach(function(post) {

        const conteudo = post.textContent.toLowerCase();

        if (conteudo.includes(termo)) {
            post.style.display = "block";
            encontrados++;
        } else {
            post.style.display = "none";
        }

    });

    if (encontrados === 0) {
        mensagem.textContent = "Nenhuma publicação encontrada.";
    } else {
        mensagem.textContent = "";
    }

});

// Botões Ler mais
const botoes = document.querySelectorAll(".ler-mais");

botoes.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const post = botao.closest(".post");
        const titulo = post.querySelector("h3").textContent;

        alert("Você selecionou a publicação: " + titulo);

    });

});
