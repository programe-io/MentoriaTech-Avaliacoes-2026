
const postForm = document.getElementById("postForm");
const postText = document.getElementById("postText");
const posts = document.getElementById("posts");

// Criar uma nova publicação
postForm.addEventListener("submit", function(event) {
    event.preventDefault();

        const texto = postText.value.trim();

            if (texto === "") {
                    alert("Digite alguma coisa antes de publicar!");
                            return;
                                }

                                    const post = document.createElement("article");
                                        post.classList.add("post");

                                            const titulo = document.createElement("h3");
                                                titulo.textContent = "Você";

                                                    const mensagem = document.createElement("p");
                                                        mensagem.textContent = texto;

                                                            const botaoCurtir = document.createElement("button");
                                                                botaoCurtir.classList.add("like-button");
                                                                    botaoCurtir.textContent = "♡ Curtir (0)";

                                                                        let curtidas = 0;

                                                                            // Função para curtir a publicação
                                                                                botaoCurtir.addEventListener("click", function() {
                                                                                        curtidas++;
                                                                                                botaoCurtir.textContent = "♥ Curtir (" + curtidas + ")";
                                                                                                    });

                                                                                                        post.appendChild(titulo);
                                                                                                            post.appendChild(mensagem);
                                                                                                                post.appendChild(botaoCurtir);

                                                                                                                    posts.prepend(post);

                                                                                                                        postText.value = "";
                                                                                                                        });

                                                                                                                        // Curtir a publicação inicial
                                                                                                                        document.querySelectorAll(".like-button").forEach(function(botao) {
                                                                                                                            let curtidas = 0;

                                                                                                                                botao.addEventListener("click", function() {
                                                                                                                                        curtidas++;
                                                                                                                                                botao.textContent = "♥ Curtir (" + curtidas + ")";
                                                                                                                                                    });
                                                                                                                                                    });
                                                                                                                                                    