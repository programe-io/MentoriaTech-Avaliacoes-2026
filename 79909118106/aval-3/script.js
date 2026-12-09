
// JavaScript - Meu Cantinho de Tecnologia

// Mensagem de boas-vindas
window.onload = function() {
    alert("Bem-vindo ao Meu Cantinho de Tecnologia!");
    };

    // Botão para voltar ao topo
    function voltarAoTopo() {
        window.scrollTo({
                top: 0,
                        behavior: "smooth"
                            });
                            }

                            // Mostrar data atual
                            function mostrarData() {
                                const data = new Date();
                                    document.getElementById("data").innerHTML =
                                            data.toLocaleDateString("pt-BR");
                                            }

                                            // Executar função ao carregar a página
                                            mostrarData();
                                            