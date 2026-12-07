
// Saudação ao visitante
window.onload = function() {
    alert("Bem-vindo à Viaje Mais! ✈️");
    };

    // Escolher pacote de viagem
    function escolherPacote(nome, preco) {
        alert(
                "Você escolheu: " + nome +
                        "\nPreço: " + preco
                            );
                            }

                            // Enviar formulário
                            function enviarMensagem(event) {
                                event.preventDefault();

                                    let nome = document.getElementById("nome").value;
                                        let email = document.getElementById("email").value;

                                            if (nome === "" || email === "") {
                                                    alert("Preencha todos os campos!");
                                                        } else {
                                                                alert("Obrigado, " + nome +
                                                                        "! Recebemos sua mensagem.");
                                                                                
                                                                                        document.getElementById("formulario").reset();
                                                                                            }
                                                                                            }

                                                                                            // Pesquisar destinos
                                                                                            function pesquisarDestino() {
                                                                                                let pesquisa = document
                                                                                                        .getElementById("pesquisa")
                                                                                                                .value.toLowerCase();

                                                                                                                    let destinos = document.querySelectorAll(".card");

                                                                                                                        destinos.forEach(function(destino) {
                                                                                                                                let nome = destino.querySelector("h3")
                                                                                                                                            .textContent.toLowerCase();

                                                                                                                                                    if (nome.includes(pesquisa)) {
                                                                                                                                                                destino.style.display = "block";
                                                                                                                                                                        } else {
                                                                                                                                                                                    destino.style.display = "none";
                                                                                                                                                                                            }
                                                                                                                                                                                                });
                                                                                                                                                                                                }
                                                                                                                                                                                                0