
// MENSAGEM AO CLICAR EM ASSISTIR
function assistir(nome) {
    alert("🎬 Você escolheu assistir: " + nome);

        alert("Este desenho estará disponível em breve! 💜");
        }

        // PESQUISAR DESENHOS
        function pesquisarDesenho() {
            let pesquisa = document
                    .getElementById("pesquisa")
                            .value.toLowerCase();

                                let desenhos = document.querySelectorAll(".card");

                                    desenhos.forEach(function(card) {
                                            let nome = card.querySelector("h3")
                                                        .textContent.toLowerCase();

                                                                if (nome.includes(pesquisa)) {
                                                                            card.style.display = "block";
                                                                                    } else {
                                                                                                card.style.display = "none";
                                                                                                        }
                                                                                                            });
                                                                                                            }

                                                                                                            // FILTRAR CATEGORIAS
                                                                                                            function filtrarCategoria(categoria) {
                                                                                                                let desenhos = document.querySelectorAll(".card");

                                                                                                                    desenhos.forEach(function(card) {
                                                                                                                            let tipo = card.dataset.categoria;

                                                                                                                                    if (categoria === "todos" || tipo === categoria) {
                                                                                                                                                card.style.display = "block";
                                                                                                                                                        } else {
                                                                                                                                                                    card.style.display = "none";
                                                                                                                                                                            }
                                                                                                                                                                                });
                                                                                                                                                                                }

                                                                                                                                                                                // MENSAGEM DE BOAS-VINDAS
                                                                                                                                                                                window.onload = function() {
                                                                                                                                                                                    console.log("Bem-vindo ao Mundo Animado! 🌈");
                                                                                                                                                                                    };
                                                                                                                                                                                    