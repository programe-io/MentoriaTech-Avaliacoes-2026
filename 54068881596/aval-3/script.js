
// Alternar tema claro e escuro

const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        botaoTema.textContent = "☀️";
    } else {
        botaoTema.textContent = "🌙";
    }
});

// Pesquisa de artigos

const pesquisa = document.getElementById("pesquisa");
const artigos = document.querySelectorAll(".card");

pesquisa.addEventListener("input", function() {
    const texto = pesquisa.value.toLowerCase();

    artigos.forEach(function(artigo) {
        const conteudo = artigo.textContent.toLowerCase();

        if (conteudo.includes(texto)) {
            artigo.style.display = "block";
        } else {
            artigo.style.display = "none";
        }
    });
});
