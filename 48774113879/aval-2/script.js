// Seleciona os elementos
const postInput = document.querySelector("#post-input");
const publishButton = document.querySelector("#publish-button");
const feed = document.querySelector("#feed");

// Função para publicar
publishButton.addEventListener("click", function() {

    const texto = postInput.value.trim();

        // Verifica se o campo está vazio
            if (texto === "") {
                    alert("Digite algo antes de publicar!");
                            return;
                                }

                                    // Cria uma nova postagem
                                        const post = document.createElement("article");
                                            post.classList.add("post");

                                                // Cria o cabeçalho
                                                    const postHeader = document.createElement("div");
                                                        postHeader.classList.add("post-header");

                                                            const avatar = document.createElement("div");
                                                                avatar.classList.add("avatar");
                                                                    avatar.textContent = "B";

                                                                        const userInfo = document.createElement("div");

                                                                            const nome = document.createElement("strong");
                                                                                nome.textContent = "Bianca";

                                                                                    const tempo = document.createElement("span");
                                                                                        tempo.textContent = "Agora";

                                                                                            userInfo.appendChild(nome);
                                                                                                userInfo.appendChild(tempo);

                                                                                                    postHeader.appendChild(avatar);
                                                                                                        postHeader.appendChild(userInfo);

                                                                                                            // Cria o texto da postagem
                                                                                                                const postText = document.createElement("div");
                                                                                                                    postText.classList.add("post-text");
                                                                                                                        postText.textContent = texto;

                                                                                                                            // Cria os botões
                                                                                                                                const postActions = document.createElement("div");
                                                                                                                                    postActions.classList.add("post-actions");

                                                                                                                                        const likeButton = document.createElement("button");
                                                                                                                                            likeButton.classList.add("like-button");
                                                                                                                                                likeButton.textContent = "Curtir";

                                                                                                                                                    const commentButton = document.createElement("button");
                                                                                                                                                        commentButton.classList.add("comment-button");
                                                                                                                                                            commentButton.textContent = "Comentar";

                                                                                                                                                                postActions.appendChild(likeButton);
                                                                                                                                                                    postActions.appendChild(commentButton);

                                                                                                                                                                        // Adiciona os elementos à postagem
                                                                                                                                                                            post.appendChild(postHeader);
                                                                                                                                                                                post.appendChild(postText);
                                                                                                                                                                                    post.appendChild(postActions);

                                                                                                                                                                                        // Coloca a postagem no início do feed
                                                                                                                                                                                            feed.prepend(post);

                                                                                                                                                                                                // Limpa o campo de texto
                                                                                                                                                                                                    postInput.value = "";

                                                                                                                                                                                                    });

                                                                                                                                                                                                    // Função para curtir e comentar
                                                                                                                                                                                                    feed.addEventListener("click", function(event) {

                                                                                                                                                                                                        // Curtir publicação
                                                                                                                                                                                                            if (event.target.classList.contains("like-button")) {

                                                                                                                                                                                                                    const botao = event.target;

                                                                                                                                                                                                                            botao.classList.toggle("liked");

                                                                                                                                                                                                                                    if (botao.classList.contains("liked")) {
                                                                                                                                                                                                                                                botao.textContent = "Curtido";
                                                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                                                                    botao.textContent = "Curtir";
                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                    // Comentar publicação
                                                                                                                                                                                                                                                                                        if (event.target.classList.contains("comment-button")) {

                                                                                                                                                                                                                                                                                                const comentario = prompt("Digite seu comentário:");

                                                                                                                                                                                                                                                                                                        if (comentario && comentario.trim() !== "") {

                                                                                                                                                                                                                                                                                                                    const post = event.target.closest(".post");

                                                                                                                                                                                                                                                                                                                                const novoComentario = document.createElement("p");

                                                                                                                                                                                                                                                                                                                                            novoComentario.textContent = "Comentário: " + comentario;

                                                                                                                                                                                                                                                                                                                                                        novoComentario.classList.add("post-text");

                                                                                                                                                                                                                                                                                                                                                                    post.appendChild(novoComentario);

                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                                                                });