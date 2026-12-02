// CURTIDAS
document.querySelectorAll(".like").forEach(button => {

    button.addEventListener("click", () => {

            const post = button.closest(".post");
                    const likes = post.querySelector(".likes");

                            let quantidade = Number(
                                        likes.textContent.replace(/\D/g, "")
                                                );

                                                        if (button.classList.contains("liked")) {
                                                                    button.classList.remove("liked");
                                                                                button.textContent = "♡";
                                                                                            quantidade--;
                                                                                                    } else {
                                                                                                                button.classList.add("liked");
                                                                                                                            button.textContent = "♥";
                                                                                                                                        quantidade++;
                                                                                                                                                }

                                                                                                                                                        likes.textContent =
                                                                                                                                                                    quantidade.toLocaleString("pt-BR") + " curtidas";

                                                                                                                                                                        });

                                                                                                                                                                        });

                                                                                                                                                                        // SALVAR PUBLICAÇÃO
                                                                                                                                                                        document.querySelectorAll(".save").forEach(button => {

                                                                                                                                                                            button.addEventListener("click", () => {

                                                                                                                                                                                    button.classList.toggle("saved");

                                                                                                                                                                                            button.textContent =
                                                                                                                                                                                                        button.classList.contains("saved") ? "🔖" : "♧";

                                                                                                                                                                                                            });

                                                                                                                                                                                                            });

                                                                                                                                                                                                            // COMENTÁRIOS
                                                                                                                                                                                                            document.querySelectorAll(".comment").forEach(button => {

                                                                                                                                                                                                                button.addEventListener("click", () => {

                                                                                                                                                                                                                        const comentario = prompt("Escreva seu comentário:");

                                                                                                                                                                                                                                if (comentario && comentario.trim() !== "") {

                                                                                                                                                                                                                                            const post = button.closest(".post");
                                                                                                                                                                                                                                                        const info = post.querySelector(".info");

                                                                                                                                                                                                                                                                    const novoComentario = document.createElement("p");

                                                                                                                                                                                                                                                                                novoComentario.innerHTML =
                                                                                                                                                                                                                                                                                                "<b>voce</b> " + comentario.replace(/</g, "&lt;").replace(/>/g, "&gt;");

                                                                                                                                                                                                                                                                                                            info.insertBefore(novoComentario, info.querySelector("small"));

                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                        });