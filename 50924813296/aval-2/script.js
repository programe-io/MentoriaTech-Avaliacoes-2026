
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    alert("Seja bem-vindo(a) ao meu Linktree! 💜");
    });

    // Mensagem ao clicar nos links
    const links = document.querySelectorAll(".link");

    links.forEach(function(link) {
        link.addEventListener("click", function() {
                console.log("Você clicou em: " + link.textContent);
                    });
                    });

                    // Botão para mudar o tema
                    function mudarTema() {
                        document.body.classList.toggle("tema-escuro");
                        }

                        // Mensagem personalizada
                        function mostrarMensagem() {
                            alert("Obrigada por visitar meu Linktree! 🌷");
                            }
                            