function publicar() {
        let campo = document.getElementById("texto");

            if (campo.value.trim() == "") {
                    alert("Escreva uma publicação!");
                            return;
                                }

                                    let post = document.createElement("article");
                                        post.className = "card";

                                            post.innerHTML = `
                                                    <strong>Raquel</strong>
                                                            <p></p>
                                                                    <button onclick="curtir(this)">Curtir</button>
                                                                        `;

                                                                            post.querySelector("p").textContent = campo.value;

                                                                                document.getElementById("publicacoes").prepend(post);

                                                                                    campo.value = "";
                                                                                    }

                                                                                    function curtir(botao) {
                                                                                        if (botao.textContent == "Curtir") {
                                                                                                botao.textContent = "❤️ Curtido";
                                                                                                    } else {
                                                                                                            botao.textContent = "Curtir";
                                                                                                                }
                                                                                                                }

                                                                                                                function seguir(botao) {
                                                                                                                    if (botao.textContent == "Seguir") {
                                                                                                                            botao.textContent = "Seguindo";
                                                                                                                                } else {
                                                                                                                                        botao.textContent = "Seguir";
                                                                                                                                            }
                                                                                                                                            }
}