
// Mostrar o ano atual no rodapé
const ano = document.getElementById("ano");
ano.textContent = new Date().getFullYear();

// Elementos da pesquisa
const campoPesquisa = document.getElementById("pesquisa");
const botaoPesquisa = document.getElementById("botaoPesquisa");
const posts = document.querySelectorAll(".post");
const mensagemVazia = document.getElementById("mensagemVazia");

// Função para pesquisar publicações
function pesquisarPosts() {
    const texto = campoPesquisa.value.toLowerCase().trim();

    let encontrados = 0;

    posts.forEach(function(post) {
        const conteudo = post.textContent.toLowerCase();

        if (conteudo.includes(texto)) {
            post.style.display = "block";
            encontrados++;
        } else {
            post.style.display = "none";
        }
    });

    // Mostrar mensagem se não encontrar resultados
    if (encontrados === 0) {
        mensagemVazia.hidden = false;
    } else {
        mensagemVazia.hidden = true;
    }
}

// Pesquisar ao clicar no botão
botaoPesquisa.addEventListener("click", pesquisarPosts);

// Pesquisar ao pressionar Enter
campoPesquisa.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        pesquisarPosts();
    }
});

// Atualizar a pesquisa enquanto digita
campoPesquisa.addEventListener("input", pesquisarPosts);
