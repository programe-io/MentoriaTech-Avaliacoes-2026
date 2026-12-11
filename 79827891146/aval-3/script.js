
function curtir(botao) {
    const post = botao.closest(".post");
        const contador = post.querySelector("span");

            let curtidas = Number(contador.textContent);

                if (botao.dataset.curtido === "sim") {
                        curtidas--;
                                botao.dataset.curtido = "nao";
                                        botao.textContent = "❤️ Curtir";
                                            } else {
                                                    curtidas++;
                                                            botao.dataset.curtido = "sim";
                                                                    botao.textContent = "💖 Curtido";
                                                                        }

                                                                            contador.textContent = curtidas;
                                                                            }

                                                                            function comentar() {
                                                                                const comentario = prompt("Digite seu comentário:");

                                                                                    if (comentario) {
                                                                                            alert("Comentário publicado: " + comentario);
                                                                                                }
                                                                                                }

                                                                                                function mostrarPerfil() {
                                                                                                    document.getElementById("feed").classList.add("escondido");
                                                                                                        document.getElementById("perfil").classList.remove("escondido");
                                                                                                        }

                                                                                                        function mostrarInicio() {
                                                                                                            document.getElementById("perfil").classList.add("escondido");
                                                                                                                document.getElementById("feed").classList.remove("escondido");
                                                                                                                }

                                                                                                                function novaPublicacao() {
                                                                                                                    const texto = prompt("O que você deseja publicar?");

                                                                                                                        if (texto) {
                                                                                                                                const post = document.createElement("div");
                                                                                                                                        post.className = "post";

                                                                                                                                                post.innerHTML = `
                                                                                                                                                            <h3>👤 Ruan</h3>
                                                                                                                                                                        <p>${texto.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
                                                                                                                                                                                    <div class="acoes">
                                                                                                                                                                                                    <button onclick="curtir(this)">❤️ Curtir</button>
                                                                                                                                                                                                                    <button onclick="comentar()">💬 Comentar</button>
                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                            <p>Curtidas: <span>0</span></p>
                                                                                                                                                                                                                                                    `;

                                                                                                                                                                                                                                                            document.getElementById("feed").appendChild(post);

                                                                                                                                                                                                                                                                    document.getElementById("total").textContent =
                                                                                                                                                                                                                                                                                document.querySelectorAll(".post").length;
                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                    