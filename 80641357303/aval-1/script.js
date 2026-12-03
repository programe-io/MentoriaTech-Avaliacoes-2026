
// 1. MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {
    console.log("Bem-vindo ao Meu Blog!");
});

// 2. BOTÃO DE MODO ESCURO
const botaoTema = document.getElementById("botao-tema");

botaoTema.addEventListener("click", function() {
    document.body.classList.toggle("modo-escuro");

    if (document.body.classList.contains("modo-escuro")) {
        botaoTema.textContent = "Modo claro";
    } else {
        botaoTema.textContent = "Modo escuro";
    }
});

// 3. PESQUISA DE ARTIGOS
const campoPesquisa = document.getElementById("pesquisa");
const artigos = document.querySelectorAll("article");

campoPesquisa.addEventListener("input", function() {
    const pesquisa = campoPesquisa.value.toLowerCase();

    artigos.forEach(function(artigo) {
        const texto = artigo.textContent.toLowerCase();

        if (texto.includes(pesquisa)) {
            artigo.style.display = "block";
        } else {
            artigo.style.display = "none";
        }
    });
});

// 4. BOTÃO VOLTAR AO TOPO
const botaoTopo = document.getElementById("botao-topo");

botaoTopo.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// 5. ANO AUTOMÁTICO NO RODAPÉ
const ano = document.getElementById("ano");

ano.textContent = new Date().getFullYear();
