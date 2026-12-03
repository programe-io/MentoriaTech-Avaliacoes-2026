
function pesquisarPosts() {

    const campo = document.getElementById("campoPesquisa");

    const pesquisa = campo.value.toLowerCase().trim();

    const posts = document.querySelectorAll(".post");

    const mensagem = document.getElementById("mensagemVazia");

    let encontrados = 0;

    posts.forEach(function(post) {

        const conteudo = post.textContent.toLowerCase();

        if (conteudo.includes(pesquisa)) {
            post.style.display = "block";
            encontrados++;
        } else {
            post.style.display = "none";
        }

    });

    mensagem.hidden = encontrados !== 0;
}

// Pesquisar ao pressionar Enter
document.getElementById("campoPesquisa").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        pesquisarPosts();
    }

});

// Botão para expandir os artigos
function lerPost(botao) {

    const texto = botao.nextElementSibling;

    if (texto.hidden) {

        texto.hidden = false;
        botao.textContent = "Ler menos";

    } else {

        texto.hidden = true;
        botao.textContent = "Ler mais";

    }

}
