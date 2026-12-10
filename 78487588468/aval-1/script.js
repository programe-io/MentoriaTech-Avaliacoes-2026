
/* VLOG DO IUCK - JAVASCRIPT */

// Mensagem de boas-vindas
document.addEventListener("DOMContentLoaded", function () {

    console.log("Vlog do Iuck iniciado!");

    // Identificar os links do menu
    const links = document.querySelectorAll("nav a");

    links.forEach(function (link) {
        link.addEventListener("click", function () {

            links.forEach(function (item) {
                item.classList.remove("ativo");
            });

            this.classList.add("ativo");
        });
    });

    // Mensagem de boas-vindas
    console.log("Bem-vindos ao Vlog do Iuck!");
});


// Função para adicionar uma publicação
function adicionarPostagem(titulo, conteudo) {

    const main = document.querySelector("main");

    const artigo = document.createElement("article");

    const cabecalho = document.createElement("h2");
    cabecalho.textContent = titulo;

    const texto = document.createElement("p");
    texto.textContent = conteudo;

    const data = document.createElement("p");
    data.className = "data";
    data.textContent =
        "Publicado em " + new Date().toLocaleDateString("pt-BR");

    artigo.appendChild(cabecalho);
    artigo.appendChild(data);
    artigo.appendChild(texto);

    main.appendChild(artigo);
}


// Função de boas-vindas
function boasVindas() {
    alert("Bem-vindos ao Vlog do Iuck!");
}
