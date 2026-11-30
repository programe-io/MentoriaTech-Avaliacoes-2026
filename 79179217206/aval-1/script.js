// Função para ler mais sobre uma notícia
function lerMais(mensagem) {
    alert(mensagem);
}

// Lista de notícias
let noticias = [
    {
        titulo: "Futebol Brasileiro",
        descricao: "O futebol brasileiro é conhecido mundialmente por seus grandes jogadores, clubes e conquistas."
    },
    {
        titulo: "Champions League",
        descricao: "A Champions League reúne os maiores clubes da Europa em uma disputa emocionante."
    },
    {
        titulo: "Craques do Futebol",
        descricao: "Conheça os jogadores que se destacam nos gramados do mundo inteiro."
    }
];

// Exibir notícias na página
function mostrarNoticias() {
    const lista = document.getElementById("lista-noticias");

    if (!lista) return;

    lista.innerHTML = "";

    noticias.forEach((noticia, index) => {
        lista.innerHTML += `
            <article class="card">
                <h3>${noticia.titulo}</h3>
                <p>${noticia.descricao}</p>
                <button onclick="lerMais(noticias[${index}].descricao)">
                    Ler mais
                </button>
            </article>
        `;
    });
}

// Cadastrar uma nova notícia
function cadastrarNoticia() {
    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();

    if (titulo === "" || descricao === "") {
        alert("Preencha todos os campos!");
        return;
    }

    noticias.push({
        titulo: titulo,
        descricao: descricao
    });

    document.getElementById("titulo").value = "";
    document.getElementById("descricao").value = "";

    mostrarNoticias();

    alert("Notícia cadastrada com sucesso!");
}

// Inicializar o blog
document.addEventListener("DOMContentLoaded", function() {
    mostrarNoticias();
});