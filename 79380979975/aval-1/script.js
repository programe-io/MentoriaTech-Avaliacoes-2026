// Selecionando os elementos do HTML
const formulario = document.querySelector("#form-post");
const listaPosts = document.querySelector("#lista-posts");

// Criando as publicações iniciais
const posts = [
    {
        titulo: "A importância da tecnologia",
        conteudo: "A tecnologia facilita a comunicação e ajuda nas atividades do dia a dia."
    },
    {
        titulo: "O mundo da programação",
        conteudo: "A programação permite criar sites, aplicativos e sistemas."
    },
    {
        titulo: "Desenvolvimento Web",
        conteudo: "HTML, CSS e JavaScript são utilizados para criar páginas web."
    }
];

// Função para exibir as publicações
function mostrarPosts() {

    listaPosts.innerHTML = "";

    posts.forEach(function(post) {

        const artigo = document.createElement("article");

        artigo.classList.add("post");

        const titulo = document.createElement("h3");
        titulo.textContent = post.titulo;

        const conteudo = document.createElement("p");
        conteudo.textContent = post.conteudo;

        artigo.appendChild(titulo);
        artigo.appendChild(conteudo);

        listaPosts.appendChild(artigo);

    });
}

// Adicionando uma nova publicação
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const titulo = document.querySelector("#titulo").value;
    const conteudo = document.querySelector("#conteudo").value;

    const novoPost = {
        titulo: titulo,
        conteudo: conteudo
    };

    posts.push(novoPost);

    mostrarPosts();

    formulario.reset();

    alert("Publicação adicionada com sucesso!");

});

// Exibindo as publicações na página
mostrarPosts();