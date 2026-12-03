
// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function () {
    console.log("Bem-vindo ao Meu Blog!");
});

// PESQUISA DE ARTIGOS
function pesquisarArtigos() {
    const campo = document.getElementById("pesquisa");
    const termo = campo.value.toLowerCase();

    const artigos = document.querySelectorAll(".post");

    artigos.forEach(function (artigo) {
        const titulo = artigo.querySelector("h2").textContent.toLowerCase();
        const texto = artigo.querySelector("p").textContent.toLowerCase();

        if (titulo.includes(termo) || texto.includes(termo)) {
            artigo.style.display = "block";
        } else {
            artigo.style.display = "none";
        }
    });
}

// MODO ESCURO
function alternarModo() {
    document.body.classList.toggle("modo-escuro");

    const ativado = document.body.classList.contains("modo-escuro");

    localStorage.setItem("modoEscuro", ativado);
}

// CARREGAR MODO ESCURO SALVO
window.addEventListener("DOMContentLoaded", function () {
    if (localStorage.getItem("modoEscuro") === "true") {
        document.body.classList.add("modo-escuro");
    }
});

// SISTEMA DE CURTIDAS
function curtirArtigo(botao) {
    let curtidas = Number(botao.dataset.curtidas || 0);

    curtidas++;

    botao.dataset.curtidas = curtidas;
    botao.textContent = "❤️ " + curtidas + " Curtidas";
}

// BOTÃO VOLTAR AO TOPO
function voltarAoTopo() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// DATA ATUAL NO RODAPÉ
document.addEventListener("DOMContentLoaded", function () {
    const ano = document.getElementById("ano");

    if (ano) {
        ano.textContent = new Date().getFullYear();
    }
});
