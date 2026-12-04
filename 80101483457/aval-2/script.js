
// Selecionando os elementos
const campoPesquisa = document.getElementById("pesquisa");
const botaoPesquisa = document.getElementById("btnPesquisar");
const posts = document.querySelectorAll(".card-post");
const botoesFiltro = document.querySelectorAll(".filtro");
const semResultados = document.getElementById("semResultados");

// Categoria selecionada
let categoriaSelecionada = "Todas";

// Função para filtrar e pesquisar
function atualizarPosts() {

    const pesquisa = campoPesquisa.value.toLowerCase().trim();

    let encontrados = 0;

    posts.forEach(post => {

        const categoria = post.dataset.categoria;

        const texto = post.textContent.toLowerCase();

        const correspondeCategoria =
            categoriaSelecionada === "Todas" ||
            categoria === categoriaSelecionada;

        const correspondePesquisa =
            texto.includes(pesquisa);

        if (correspondeCategoria && correspondePesquisa) {

            post.style.display = "flex";

            encontrados++;

        } else {

            post.style.display = "none";

        }

    });

    if (encontrados === 0) {

        semResultados.textContent =
            "Nenhum artigo encontrado.";

    } else {

        semResultados.textContent = "";

    }
}

// Pesquisa pelo botão
botaoPesquisa.addEventListener("click", atualizarPosts);

// Pesquisa enquanto digita
campoPesquisa.addEventListener("input", atualizarPosts);

// Filtrar categorias
botoesFiltro.forEach(botao => {

    botao.addEventListener("click", function() {

        categoriaSelecionada = this.dataset.categoria;

        // Atualiza botão ativo
        botoesFiltro.forEach(item => {
            item.classList.remove("ativo");
        });

        this.classList.add("ativo");

        atualizarPosts();

    });

});

// Abrir conteúdo do artigo
document.querySelectorAll(".ler-mais").forEach(botao => {

    botao.addEventListener("click", function() {

        const artigo = this.closest(".card-post");

        const titulo = artigo.querySelector("h3").textContent;

        const conteudo = artigo.querySelector(".post-info > p").textContent;

        alert(titulo + "\n\n" + conteudo);

    });

});

// Inicializar
atualizarPosts();
