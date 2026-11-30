
// Pesquisa de artigos
const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("input", function() {
    const termo = pesquisa.value.toLowerCase();

    const artigos = document.querySelectorAll(".card");

    artigos.forEach(function(artigo) {
        const conteudo = artigo.textContent.toLowerCase();

        if (conteudo.includes(termo)) {
            artigo.style.display = "block";
        } else {
            artigo.style.display = "none";
        }
    });
});

// Mensagem de boas-vindas
console.log("Bem-vindo ao Meu Blog!");
