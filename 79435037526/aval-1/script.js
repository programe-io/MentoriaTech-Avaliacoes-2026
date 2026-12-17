
// LISTA DE PUBLICAÇÕES
let publicacoes = [
    {
        titulo: "A importância da tecnologia",
        conteudo: "A tecnologia facilita nossa comunicação, nossos estudos e nosso trabalho."
    },
    {
        titulo: "A importância dos estudos",
        conteudo: "Estudar é fundamental para adquirir conhecimentos e construir um futuro melhor."
    },
    {
        titulo: "O mundo da internet",
        conteudo: "A internet permite compartilhar informações e conectar pessoas."
    }
];

// FUNÇÃO PARA MOSTRAR AS PUBLICAÇÕES
function mostrarPublicacoes() {
    const blog = document.getElementById("publicacoes");

    blog.innerHTML = "";

    publicacoes.forEach(function(post, indice) {
        blog.innerHTML += `
            <div class="post">
                <h2>${post.titulo}</h2>
                <p>${post.conteudo}</p>
                <button onclick="excluirPublicacao(${indice})">
                    Excluir
                </button>
            </div>
        `;
    });
}

// FUNÇÃO PARA ADICIONAR PUBLICAÇÃO
function adicionarPublicacao() {
    const titulo = document.getElementById("titulo").value;
    const conteudo = document.getElementById("conteudo").value;

    if (titulo.trim() === "" || conteudo.trim() === "") {
        alert("Preencha todos os campos!");
        return;
    }

    publicacoes.push({
        titulo: titulo,
        conteudo: conteudo
    });

    document.getElementById("titulo").value = "";
    document.getElementById("conteudo").value = "";

    mostrarPublicacoes();

    alert("Publicação adicionada com sucesso!");
}

// FUNÇÃO PARA EXCLUIR PUBLICAÇÃO
function excluirPublicacao(indice) {
    publicacoes.splice(indice, 1);
    mostrarPublicacoes();
}

// INICIAR O BLOG
mostrarPublicacoes();
