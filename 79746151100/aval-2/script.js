
function publicar() {
    const nome = document.getElementById("nome").value.trim();
        const texto = document.getElementById("texto").value.trim();

            if (nome === "" || texto === "") {
                    alert("Preencha seu nome e sua publicação!");
                            return;
                                }

                                    const feed = document.getElementById("publicacoes");

                                        const post = document.createElement("div");
                                            post.className = "publicacao";

                                                const data = new Date().toLocaleString("pt-BR");

                                                    const titulo = document.createElement("h3");
                                                        titulo.textContent = nome;

                                                            const horario = document.createElement("div");
                                                                horario.className = "data";
                                                                    horario.textContent = data;

                                                                        const conteudo = document.createElement("p");
                                                                            conteudo.textContent = texto;

                                                                                const acoes = document.createElement("div");
                                                                                    acoes.className = "acoes";

                                                                                        const curtir = document.createElement("button");
                                                                                            curtir.textContent = "❤️ Curtir (0)";

                                                                                                let curtidas = 0;

                                                                                                    curtir.onclick = function() {
                                                                                                            curtidas++;
                                                                                                                    curtir.textContent = `❤️ Curtir (${curtidas})`;
                                                                                                                        };

                                                                                                                            const comentarioArea = document.createElement("div");
                                                                                                                                comentarioArea.className = "comentarios";

                                                                                                                                    const campo = document.createElement("input");
                                                                                                                                        campo.placeholder = "Escreva um comentário...";

                                                                                                                                            const enviar = document.createElement("button");
                                                                                                                                                enviar.textContent = "Comentar";

                                                                                                                                                    const lista = document.createElement("div");

                                                                                                                                                        enviar.onclick = function() {
                                                                                                                                                                const mensagem = campo.value.trim();

                                                                                                                                                                        if (mensagem === "") {
                                                                                                                                                                                    alert("Digite um comentário!");
                                                                                                                                                                                                return;
                                                                                                                                                                                                        }

                                                                                                                                                                                                                const comentario = document.createElement("p");
                                                                                                                                                                                                                        comentario.textContent = "💬 " + mensagem;

                                                                                                                                                                                                                                lista.appendChild(comentario);
                                                                                                                                                                                                                                        campo.value = "";
                                                                                                                                                                                                                                            };

                                                                                                                                                                                                                                                acoes.appendChild(curtir);

                                                                                                                                                                                                                                                    comentarioArea.appendChild(campo);
                                                                                                                                                                                                                                                        comentarioArea.appendChild(enviar);
                                                                                                                                                                                                                                                            comentarioArea.appendChild(lista);

                                                                                                                                                                                                                                                                post.appendChild(titulo);
                                                                                                                                                                                                                                                                    post.appendChild(horario);
                                                                                                                                                                                                                                                                        post.appendChild(conteudo);
                                                                                                                                                                                                                                                                            post.appendChild(acoes);
                                                                                                                                                                                                                                                                                post.appendChild(comentarioArea);

                                                                                                                                                                                                                                                                                    feed.prepend(post);

                                                                                                                                                                                                                                                                                        document.getElementById("nome").value = "";
                                                                                                                                                                                                                                                                                            document.getElementById("texto").value = "";
                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                            