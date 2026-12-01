let posts = JSON.parse(localStorage.getItem("meuBlog")) || [
    {
        titulo: "Bem-vindo ao meu blog!",
        conteudo: "Esse é meu primeiro post. Aqui vou compartilhar ideias, histórias e novidades!",
        data: new Date().toLocaleDateString("pt-BR")
    }
];

function salvar() {
    localStorage.setItem("meuBlog", JSON.stringify(posts));
}

function publicar() {
    const titulo = document.getElementById("titulo").value.trim();
    const conteudo = document.getElementById("conteudo").value.trim();

    if (titulo === "" || conteudo === "") {
        alert("Preencha o título e o conteúdo!");
        return;
    }

    posts.unshift({
        titulo: titulo,
        conteudo: conteudo,
        data: new Date().toLocaleDateString("pt-BR")
    });

    salvar();

    document.getElementById("titulo").value = "";
    document.getElementById("conteudo").value = "";

    mostrarPosts();
}

function mostrarPosts(lista = posts) {
    const container = document.getElementById("posts");
    container.innerHTML = "";

    lista.forEach(post => {
        const card = document.createElement("article");
        card.className = "post";

        const titulo = document.createElement("h2");
        titulo.textContent = post.titulo;

        const data = document.createElement("div");
        data.className = "data";
        data.textContent = post.data;

        const conteudo = document.createElement("p");
        conteudo.textContent = post.conteudo;

        card.appendChild(titulo);
        card.appendChild(data);
        card.appendChild(conteudo);

        container.appendChild(card);
    });
}

function buscar() {
    const texto = document.getElementById("pesquisa")
        .value.toLowerCase();

    const filtrados = posts.filter(post =>
        post.titulo.toLowerCase().includes(texto) ||
        post.conteudo.toLowerCase().includes(texto)
    );

    mostrarPosts(filtrados);
}

mostrarPosts();