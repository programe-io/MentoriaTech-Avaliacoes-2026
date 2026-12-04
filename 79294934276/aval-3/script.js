
const feed = document.getElementById("feed");

function publicar() {
    const campo = document.getElementById("textoPost");
        const texto = campo.value.trim();

            if (texto === "") {
                    alert("Escreva algo antes de publicar!");
                            return;
                                }

                                    const post = document.createElement("div");
                                        post.className = "post";

                                            const conteudo = document.createElement("p");
                                                conteudo.textContent = texto;

                                                    const acoes = document.createElement("div");
                                                        acoes.className = "acoes";

                                                            let curtidas = 0;

                                                                const botaoCurtir = document.createElement("button");
                                                                    botaoCurtir.textContent = "❤️ Curtir (0)";

                                                                        botaoCurtir.onclick = function() {
                                                                                curtidas++;
                                                                                        botaoCurtir.textContent = `❤️ Curtir (${curtidas})`;
                                                                                            };

                                                                                                const botaoComentar = document.createElement("button");
                                                                                                    botaoComentar.textContent = "💬 Comentar";

                                                                                                        const comentarios = document.createElement("div");

                                                                                                            botaoComentar.onclick = function() {
                                                                                                                    const comentario = prompt("Digite seu comentário:");

                                                                                                                            if (comentario && comentario.trim() !== "") {
                                                                                                                                        const novoComentario = document.createElement("div");
                                                                                                                                                    novoComentario.className = "comentario";
                                                                                                                                                                novoComentario.textContent = comentario.trim();

                                                                                                                                                                            comentarios.appendChild(novoComentario);
                                                                                                                                                                                    }
                                                                                                                                                                                        };

                                                                                                                                                                                            acoes.appendChild(botaoCurtir);
                                                                                                                                                                                                acoes.appendChild(botaoComentar);

                                                                                                                                                                                                    post.appendChild(conteudo);
                                                                                                                                                                                                        post.appendChild(acoes);
                                                                                                                                                                                                            post.appendChild(comentarios);

                                                                                                                                                                                                                feed.prepend(post);

                                                                                                                                                                                                                    campo.value = "";
                                                                                                                                                                                                                    }
                                                                                                                                                                                                                    