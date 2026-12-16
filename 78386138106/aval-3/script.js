
/* CURTIR PUBLICAÇÃO */

function curtir(botao) {

    const post = botao.closest(".post");
        const likes = post.querySelector(".likes");

            let quantidade = parseInt(likes.textContent);

                if (botao.classList.contains("liked")) {

                        botao.classList.remove("liked");
                                botao.textContent = "♡";
                                        quantidade--;

                                            } else {

                                                    botao.classList.add("liked");
                                                            botao.textContent = "♥";
                                                                    quantidade++;

                                                                        }

                                                                            likes.textContent = quantidade + " curtidas";
                                                                            }

                                                                            /* COMENTAR */

                                                                            function comentar(botao) {

                                                                                const post = botao.closest(".post");
                                                                                    const input = post.querySelector(".comment-input");

                                                                                        input.focus();
                                                                                        }

                                                                                        /* PUBLICAR COMENTÁRIO */

                                                                                        function publicarComentario(botao) {

                                                                                            const post = botao.closest(".post");
                                                                                                const input = post.querySelector(".comment-input");

                                                                                                    const texto = input.value.trim();

                                                                                                        if (texto === "") {
                                                                                                                alert("Digite um comentário!");
                                                                                                                        return;
                                                                                                                            }

                                                                                                                                const novoComentario = document.createElement("p");

                                                                                                                                    const usuario = document.createElement("strong");
                                                                                                                                        usuario.textContent = " meu_perfil ";

                                                                                                                                            novoComentario.appendChild(usuario);
                                                                                                                                                novoComentario.appendChild(
                                                                                                                                                        document.createTextNode(texto)
                                                                                                                                                            );

                                                                                                                                                                const area = post.querySelector(".post-info");

                                                                                                                                                                    area.insertBefore(
                                                                                                                                                                            novoComentario,
                                                                                                                                                                                    area.querySelector(".comment-area")
                                                                                                                                                                                        );

                                                                                                                                                                                            input.value = "";
                                                                                                                                                                                            }

                                                                                                                                                                                            /* SEGUIR PERFIS */

                                                                                                                                                                                            document.querySelectorAll(".suggestion button")
                                                                                                                                                                                            .forEach(botao => {

                                                                                                                                                                                                botao.addEventListener("click", function() {

                                                                                                                                                                                                        if (this.textContent === "Seguir") {

                                                                                                                                                                                                                    this.textContent = "Seguindo";

                                                                                                                                                                                                                            } else {

                                                                                                                                                                                                                                        this.textContent = "Seguir";

                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                    /* SALVAR PUBLICAÇÃO */

                                                                                                                                                                                                                                                    document.querySelectorAll(".save")
                                                                                                                                                                                                                                                    .forEach(botao => {

                                                                                                                                                                                                                                                        botao.addEventListener("click", function() {

                                                                                                                                                                                                                                                                if (this.textContent === "♧") {

                                                                                                                                                                                                                                                                            this.textContent = "♣";
                                                                                                                                                                                                                                                                                        alert("Publicação salva!");

                                                                                                                                                                                                                                                                                                } else {

                                                                                                                                                                                                                                                                                                            this.textContent = "♧";
                                                                                                                                                                                                                                                                                                                        alert("Publicação removida dos salvos!");

                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                                                                                    /* MENU DE NAVEGAÇÃO */

                                                                                                                                                                                                                                                                                                                                    document.querySelectorAll(".sidebar nav a")
                                                                                                                                                                                                                                                                                                                                    .forEach(link => {

                                                                                                                                                                                                                                                                                                                                        link.addEventListener("click", function(event) {

                                                                                                                                                                                                                                                                                                                                                event.preventDefault();

                                                                                                                                                                                                                                                                                                                                                        const nome = this.querySelector("span");

                                                                                                                                                                                                                                                                                                                                                                if (nome) {
                                                                                                                                                                                                                                                                                                                                                                            alert("Você selecionou: " + nome.textContent);
                                                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                                                                                                        