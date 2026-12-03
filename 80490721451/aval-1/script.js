
// Aguarda o carregamento completo do HTML
document.addEventListener("DOMContentLoaded", function () {

    // Seleciona os elementos do blog
    const posts = document.querySelectorAll(".post");
    const pesquisa = document.getElementById("pesquisa");
    const botaoTopo = document.getElementById("voltarTopo");

    // Função para pesquisar publicações
    if (pesquisa) {
        pesquisa.addEventListener("input", function () {

            const texto = pesquisa.value.toLowerCase();

            posts.forEach(function (post) {

                const conteudo = post.textContent.toLowerCase();

                if (conteudo.includes(texto)) {
                    post.style.display = "block";
                } else {
                    post.style.display = "none";
                }

            });

        });
    }

    // Função para voltar ao início da página
    if (botaoTopo) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 300) {
                botaoTopo.style.display = "block";
            } else {
                botaoTopo.style.display = "none";
            }

        });

        botaoTopo.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });
    }

    // Mensagem no console
    console.log("Meu Blog foi carregado com sucesso!");

});