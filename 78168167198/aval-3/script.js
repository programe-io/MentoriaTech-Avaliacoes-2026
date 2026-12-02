
// Mensagem ao abrir o site
window.addEventListener("load", function() {
    console.log("Bem-vindo ao site Internet e Web!");
    });

    // Mensagem ao clicar nos links do menu
    const links = document.querySelectorAll("nav a");

    links.forEach(function(link) {
        link.addEventListener("click", function() {
                console.log("Você acessou: " + link.textContent);
                    });
                    });

                    // Mostrar o ano atual no rodapé
                    const rodape = document.querySelector("footer p");

                    rodape.textContent =
                        "Projeto de Desenvolvimento Web - " +
                            new Date().getFullYear();
                            