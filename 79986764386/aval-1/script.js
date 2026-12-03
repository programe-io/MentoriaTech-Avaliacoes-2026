
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    alert("Bem-vindo ao Meu Blog!");
    });

    // Botão para mudar a cor do fundo
    function mudarCor() {
        document.body.style.backgroundColor = "#dbeafe";
        }

        // Mostrar data atual
        function mostrarData() {
            const data = new Date();

                document.getElementById("dataAtual").innerHTML =
                        "Data atual: " + data.toLocaleDateString("pt-BR");
                        }

                        // Mensagem ao clicar nos artigos
                        const artigos = document.querySelectorAll("article");

                        artigos.forEach(function(artigo) {
                            artigo.addEventListener("click", function() {
                                    alert("Você clicou em um artigo do Meu Blog!");
                                        });
                                        });
                                        