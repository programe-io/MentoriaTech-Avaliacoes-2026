
let publicacoes = JSON.parse(
    localStorage.getItem("publicacoes")
) || [
    {
        titulo: "A importância da tecnologia",
        conteudo: "A tecnologia facilita a comunicação, os estudos e o acesso à informação."
    },
    {
        titulo: "Aprendendo coisas novas",
        conteudo: "Aprender diariamente é uma forma de desenvolver habilidades e adquirir conhecimentos."
    },
    {
        titulo: "Bem-estar e criatividade",
        conteudo: "A criatividade nos ajuda a encontrar novas ideias e soluções para o dia a dia."
    }
];

function salvarPublicacoes() {
    localStorage.setItem(
        "publicacoes",
        JSON.stringify(publicacoes)
    );
}

function mostrarPosts(lista = publicacoes) {
    const area = document.getElementById("lista-posts");

    area.innerHTML = "";

    if (lista.length === 0) {
        area.innerHTML = "<p>Nenhuma publicação encontrada.</p>";
        return;
    }

    lista.forEach((post) => {
        const artigo = document.createElement("article");
        artigo.className = "post";

        const titulo = document.createElement("h3");
        titulo.textContent = post.titulo;

        const conteudo = document.createElement("p");
        conteudo.textContent = post.conteudo;

        artigo.appendChild(titulo);
        artigo.appendChild(conteudo);

        area.appendChild(artigo);
    });
}

function adicionarPost() {
    const titulo = document.getElementById("titulo").value.trim();
    const conteudo = document.getElementById("conteudo").value.trim();

    if (titulo === "" || conteudo === "") {
        alert("Preencha o título e o conteúdo!");
        return;
    }

    publicacoes.unshift({
        titulo: titulo,
        conteudo: conteudo
    });

    salvarPublicacoes();
    mostrarPosts();

    document.getElementById("titulo").value = "";
    document.getElementById("conteudo").value = "";

    alert("Publicação adicionada com sucesso!");
}

document.getElementById("pesquisa").addEventListener("input", function() {
    const termo = this.value.toLowerCase();

    const resultado = publicacoes.filter(post =>
        post.titulo.toLowerCase().includes(termo) ||
        post.conteudo.toLowerCase().includes(termo)
    );

    mostrarPosts(resultado);
});

mostrarPosts();
