
function publicar() {
    let imagem = document.getElementById("imagem").value.trim();
        let legenda = document.getElementById("legenda").value.trim();

            if (!imagem || !legenda) {
                    alert("Preencha todos os campos!");
                            return;
                                }

                                    let post = document.createElement("article");
                                        post.className = "post";

                                            let usuario = document.createElement("h3");
                                                usuario.textContent = "🌸 Meu Perfil";

                                                    let foto = document.createElement("img");
                                                        foto.src = imagem;
                                                            foto.alt = "Publicação";

                                                                let texto = document.createElement("p");
                                                                    texto.textContent = legenda;

                                                                        let acoes = document.createElement("div");
                                                                            acoes.className = "acoes";

                                                                                let botaoCurtir = document.createElement("button");
                                                                                    botaoCurtir.textContent = "♡ Curtir (0)";
                                                                                        botaoCurtir.onclick = function() {
                                                                                                curtir(botaoCurtir);
                                                                                                    };

                                                                                                        let botaoComentar = document.createElement("button");
                                                                                                            botaoComentar.textContent = "💬 Comentar";
                                                                                                                botaoComentar.onclick = function() {
                                                                                                                        focarComentario(botaoComentar);
                                                                                                                            };

                                                                                                                                let campo = document.createElement("input");
                                                                                                                                    campo.placeholder = "Adicione um comentário...";
                                                                                                                                        campo.onkeydown = function(event) {
                                                                                                                                                comentar(event, campo);
                                                                                                                                                    };

                                                                                                                                                        let lista = document.createElement("div");
                                                                                                                                                            lista.className = "lista";

                                                                                                                                                                acoes.appendChild(botaoCurtir);
                                                                                                                                                                    acoes.appendChild(botaoComentar);

                                                                                                                                                                        post.appendChild(usuario);
                                                                                                                                                                            post.appendChild(foto);
                                                                                                                                                                                post.appendChild(acoes);
                                                                                                                                                                                    post.appendChild(texto);
                                                                                                                                                                                        post.appendChild(campo);
                                                                                                                                                                                            post.appendChild(lista);

                                                                                                                                                                                                document.getElementById("feed").prepend(post);

                                                                                                                                                                                                    document.getElementById("imagem").value = "";
                                                                                                                                                                                                        document.getElementById("legenda").value = "";
                                                                                                                                                                                                        }

                                                                                                                                                                                                        function curtir(botao) {
                                                                                                                                                                                                            let numero = Number(botao.textContent.match(/\d+/)[0]);

                                                                                                                                                                                                                if (botao.dataset.curtido === "sim") {
                                                                                                                                                                                                                        numero--;
                                                                                                                                                                                                                                botao.dataset.curtido = "nao";
                                                                                                                                                                                                                                    } else {
                                                                                                                                                                                                                                            numero++;
                                                                                                                                                                                                                                                    botao.dataset.curtido = "sim";
                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                            botao.textContent = "♡ Curtir (" + numero + ")";
                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                            function focarComentario(botao) {
                                                                                                                                                                                                                                                                botao.closest(".post").querySelector("input").focus();
                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                function comentar(event, campo) {
                                                                                                                                                                                                                                                                    if (event.key === "Enter" && campo.value.trim() !== "") {
                                                                                                                                                                                                                                                                            let comentario = document.createElement("p");
                                                                                                                                                                                                                                                                                    comentario.textContent = "💬 " + campo.value;

                                                                                                                                                                                                                                                                                            campo.nextElementSibling.appendChild(comentario);
                                                                                                                                                                                                                                                                                                    campo.value = "";
                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                        