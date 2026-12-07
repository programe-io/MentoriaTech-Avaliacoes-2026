// Selecionar os elementos do HTML
const formulario = document.querySelector("form");
const campoTexto = document.querySelector("#texto");
const feed = document.querySelector("#publicacoes");

// Criar uma nova publicação
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

        const texto = campoTexto.value.trim();

            if (texto === "") {
                    alert("Digite alguma coisa antes de publicar!");
                            return;
                                }

                                    // Criar o artigo
                                        const artigo = document.createElement("article");

                                            const nome = document.createElement("h3");
                                                nome.textContent = "Ana Vitória";

                                                    const mensagem = document.createElement("p");
                                                        mensagem.textContent = texto;

                                                            const data = document.createElement("small");
                                                                data.textContent = "Publicado agora";

                                                                    // Botão de curtir
                                                                        const botaoCurtir = document.createElement("button");
                                                                            botaoCurtir.textContent = "❤️ Curtir";

                                                                                let curtido = false;

                                                                                    botaoCurtir.addEventListener("click", function() {
                                                                                            if (!curtido) {
                                                                                                        botaoCurtir.textContent = "❤️ Curtido";
                                                                                                                    curtido = true;
                                                                                                                            } else {
                                                                                                                                        botaoCurtir.textContent = "🤍 Curtir";
                                                                                                                                                    curtido = false;
                                                                                                                                                            }
                                                                                                                                                                });

                                                                                                                                                                    // Botão de comentar
                                                                                                                                                                        const botaoComentar = document.createElement("button");
                                                                                                                                                                            botaoComentar.textContent = "💬 Comentar";

                                                                                                                                                                                botaoComentar.addEventListener("click", function() {
                                                                                                                                                                                        const comentario = prompt("Digite seu comentário:");

                                                                                                                                                                                                if (comentario && comentario.trim() !== "") {
                                                                                                                                                                                                            const novoComentario = document.createElement("p");
                                                                                                                                                                                                                        novoComentario.textContent = "💬 " + comentario;

                                                                                                                                                                                                                                    artigo.appendChild(novoComentario);
                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                    // Adicionar elementos ao artigo
                                                                                                                                                                                                                                                        artigo.appendChild(nome);
                                                                                                                                                                                                                                                            artigo.appendChild(mensagem);
                                                                                                                                                                                                                                                                artigo.appendChild(data);
                                                                                                                                                                                                                                                                    artigo.appendChild(document.createElement("br"));
                                                                                                                                                                                                                                                                        artigo.appendChild(botaoCurtir);
                                                                                                                                                                                                                                                                            artigo.appendChild(botaoComentar);

                                                                                                                                                                                                                                                                                // Adicionar publicação ao feed
                                                                                                                                                                                                                                                                                    feed.appendChild(artigo);

                                                                                                                                                                                                                                                                                        // Limpar o campo
                                                                                                                                                                                                                                                                                            campoTexto.value = "";

                                                                                                                                                                                                                                                                                                alert("Publicação criada com sucesso! 💜");
                                                                                                                                                                                                                                                                                                });