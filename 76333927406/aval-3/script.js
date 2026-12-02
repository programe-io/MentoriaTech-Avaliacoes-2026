
// CURTIR PUBLICAÇÕES

document.querySelectorAll(".like-btn").forEach((botao) => {

    botao.addEventListener("click", function() {

            const post = this.closest(".post");
                    const curtidas = post.querySelector(".likes");

                            let numero = parseInt(
                                        curtidas.textContent.replace(/\D/g, "")
                                                );

                                                        if (this.classList.contains("liked")) {

                                                                    this.classList.remove("liked");
                                                                                this.classList.replace(
                                                                                                "fa-solid", "fa-regular"
                                                                                                            );

                                                                                                                        numero--;

                                                                                                                                } else {

                                                                                                                                            this.classList.add("liked");
                                                                                                                                                        this.classList.replace(
                                                                                                                                                                        "fa-regular", "fa-solid"
                                                                                                                                                                                    );

                                                                                                                                                                                                numero++;
                                                                                                                                                                                                        }

                                                                                                                                                                                                                curtidas.textContent =
                                                                                                                                                                                                                            numero.toLocaleString("pt-BR") + " curtidas";

                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                // SALVAR PUBLICAÇÕES

                                                                                                                                                                                                                                document.querySelectorAll(".save-btn").forEach((botao) => {

                                                                                                                                                                                                                                    botao.addEventListener("click", function() {

                                                                                                                                                                                                                                            this.classList.toggle("saved");

                                                                                                                                                                                                                                                    if (this.classList.contains("saved")) {
                                                                                                                                                                                                                                                                this.classList.replace(
                                                                                                                                                                                                                                                                                "fa-regular", "fa-solid"
                                                                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                                                                                    } else {
                                                                                                                                                                                                                                                                                                                this.classList.replace(
                                                                                                                                                                                                                                                                                                                                "fa-solid", "fa-regular"
                                                                                                                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                        // ADICIONAR COMENTÁRIOS

                                                                                                                                                                                                                                                                                                                                                        document.querySelectorAll(".comment-box button").forEach((botao) => {

                                                                                                                                                                                                                                                                                                                                                            botao.addEventListener("click", function() {

                                                                                                                                                                                                                                                                                                                                                                    const post = this.closest(".post");
                                                                                                                                                                                                                                                                                                                                                                            const input = post.querySelector("input");
                                                                                                                                                                                                                                                                                                                                                                                    const texto = input.value.trim();

                                                                                                                                                                                                                                                                                                                                                                                            if (texto === "") {
                                                                                                                                                                                                                                                                                                                                                                                                        alert("Digite um comentário!");
                                                                                                                                                                                                                                                                                                                                                                                                                    return;
                                                                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                                                                    const comentario = document.createElement("p");

                                                                                                                                                                                                                                                                                                                                                                                                                                            comentario.innerHTML =
                                                                                                                                                                                                                                                                                                                                                                                                                                                        "<strong>voce</strong> " +
                                                                                                                                                                                                                                                                                                                                                                                                                                                                    texto.replace(/</g, "&lt;").replace(/>/g, "&gt;");

                                                                                                                                                                                                                                                                                                                                                                                                                                                                            comentario.style.padding = "8px 12px";
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    comentario.style.fontSize = "14px";

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            post.querySelector(".post-info").appendChild(comentario);

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    input.value = "";

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        