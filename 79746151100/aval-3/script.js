
// FUNÇÃO DE CURTIR

function curtir(botao) {
    const post = botao.closest(".post");
        const contador = post.querySelector(".likes");

            let curtidas = Number(contador.dataset.curtidas || 0);

                if (botao.classList.contains("curtido")) {
                        curtidas--;
                                botao.classList.remove("curtido");
                                        botao.textContent = "♡";
                                            } else {
                                                    curtidas++;
                                                            botao.classList.add("curtido");
                                                                    botao.textContent = "❤️";
                                                                        }

                                                                            contador.dataset.curtidas = curtidas;
                                                                                contador.textContent = curtidas + " curtidas";
                                                                                }


                                                                                // FUNÇÃO DE COMENTAR

                                                                                function comentar(botao) {
                                                                                    const post = botao.closest(".post");
                                                                                        const area = post.querySelector(".comentarios");

                                                                                            let comentario = prompt("Digite seu comentário:");

                                                                                                if (comentario && comentario.trim() !== "") {
                                                                                                        const novoComentario = document.createElement("p");

                                                                                                                novoComentario.textContent = "💬 " + comentario;

                                                                                                                        area.appendChild(novoComentario);
                                                                                                                            }
                                                                                                                            }


                                                                                                                            // FUNÇÃO DE CRIAR PUBLICAÇÃO

                                                                                                                            function publicar() {
                                                                                                                                const nome = document.getElementById("nome").value.trim();
                                                                                                                                    const imagem = document.getElementById("imagem").value.trim();
                                                                                                                                        const legenda = document.getElementById("legenda").value.trim();

                                                                                                                                            if (!nome || !imagem || !legenda) {
                                                                                                                                                    alert("Preencha todos os campos!");
                                                                                                                                                            return;
                                                                                                                                                                }

                                                                                                                                                                    const feed = document.getElementById("feed");

                                                                                                                                                                        const post = document.createElement("article");
                                                                                                                                                                            post.className = "post";

                                                                                                                                                                                const cabecalho = document.createElement("div");
                                                                                                                                                                                    cabecalho.className = "post-header";

                                                                                                                                                                                        const nomeUsuario = document.createElement("strong");
                                                                                                                                                                                            nomeUsuario.textContent = nome;

                                                                                                                                                                                                cabecalho.appendChild(nomeUsuario);

                                                                                                                                                                                                    const foto = document.createElement("img");
                                                                                                                                                                                                        foto.className = "post-img";
                                                                                                                                                                                                            foto.src = imagem;
                                                                                                                                                                                                                foto.alt = "Imagem da publicação";

                                                                                                                                                                                                                    const acoes = document.createElement("div");
                                                                                                                                                                                                                        acoes.className = "post-actions";

                                                                                                                                                                                                                            const botaoCurtir = document.createElement("button");
                                                                                                                                                                                                                                botaoCurtir.textContent = "♡";
                                                                                                                                                                                                                                    botaoCurtir.onclick = function() {
                                                                                                                                                                                                                                            curtir(botaoCurtir);
                                                                                                                                                                                                                                                };

                                                                                                                                                                                                                                                    const botaoComentar = document.createElement("button");
                                                                                                                                                                                                                                                        botaoComentar.textContent = "💬";
                                                                                                                                                                                                                                                            botaoComentar.onclick = function() {
                                                                                                                                                                                                                                                                    comentar(botaoComentar);
                                                                                                                                                                                                                                                                        };

                                                                                                                                                                                                                                                                            acoes.appendChild(botaoCurtir);
                                                                                                                                                                                                                                                                                acoes.appendChild(botaoComentar);

                                                                                                                                                                                                                                                                                    const curtidas = document.createElement("p");
                                                                                                                                                                                                                                                                                        curtidas.className = "likes";
                                                                                                                                                                                                                                                                                            curtidas.textContent = "0 curtidas";

                                                                                                                                                                                                                                                                                                const descricao = document.createElement("p");

                                                                                                                                                                                                                                                                                                    const nomeNegrito = document.createElement("strong");
                                                                                                                                                                                                                                                                                                        nomeNegrito.textContent = nome + " ";

                                                                                                                                                                                                                                                                                                            descricao.appendChild(nomeNegrito);
                                                                                                                                                                                                                                                                                                                descricao.appendChild(document.createTextNode(legenda));

                                                                                                                                                                                                                                                                                                                    const comentarios = document.createElement("div");
                                                                                                                                                                                                                                                                                                                        comentarios.className = "comentarios";

                                                                                                                                                                                                                                                                                                                            post.appendChild(cabecalho);
                                                                                                                                                                                                                                                                                                                                post.appendChild(foto);
                                                                                                                                                                                                                                                                                                                                    post.appendChild(acoes);
                                                                                                                                                                                                                                                                                                                                        post.appendChild(curtidas);
                                                                                                                                                                                                                                                                                                                                            post.appendChild(descricao);
                                                                                                                                                                                                                                                                                                                                                post.appendChild(comentarios);

                                                                                                                                                                                                                                                                                                                                                    feed.prepend(post);

                                                                                                                                                                                                                                                                                                                                                        document.getElementById("nome").value = "";
                                                                                                                                                                                                                                                                                                                                                            document.getElementById("imagem").value = "";
                                                                                                                                                                                                                                                                                                                                                                document.getElementById("legenda").value = "";
                                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                                