
const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("input", function() {
    const texto = pesquisa.value.toLowerCase();

        const publicacoes = document.querySelectorAll(".post");

            publicacoes.forEach(function(post) {
                    const conteudo = post.textContent.toLowerCase();

                            if (conteudo.includes(texto)) {
                                        post.style.display = "block";
                                                } else {
                                                            post.style.display = "none";
                                                                    }
                                                                        });
                                                                        });

                                                                        console.log("Conecta Blog iniciado com sucesso!");
                                                                        