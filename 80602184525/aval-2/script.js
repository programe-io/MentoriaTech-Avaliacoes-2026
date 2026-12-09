
function publicar() {
    const usuario = document.getElementById("usuario").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

            if (usuario === "" || mensagem === "") {
                    alert("Preencha seu nome e sua publicação!");
                            return;
                                }

                                    const publicacoes = document.getElementById("publicacoes");

                                        const post = document.createElement("div");
                                            post.className = "publicacao";

                                                const nome = document.createElement("h3");
                                                    nome.textContent = usuario;

                                                        const texto = document.createElement("p");
                                                            texto.textContent = mensagem;

                                                                const acoes = document.createElement("div");
                                                                    acoes.className = "acoes";

                                                                        const curtir = document.createElement("button");
                                                                            curtir.textContent = "♡ Curtir (0)";

                                                                                let curtidas = 0;

                                                                                    curtir.onclick = function() {
                                                                                            curtidas++;
                                                                                                    curtir.textContent = "♥ Curtir (" + curtidas + ")";
                                                                                                            curtir.classList.add("curtido");
                                                                                                                };

                                                                                                                    const comentar = document.createElement("button");
                                                                                                                        comentar.textContent = "Comentar";

                                                                                                                            comentar.onclick = function() {
                                                                                                                                    const comentario = prompt("Escreva seu comentário:");

                                                                                                                                            if (comentario && comentario.trim() !== "") {
                                                                                                                                                        const novoComentario = document.createElement("p");
                                                                                                                                                                    novoComentario.textContent = "💬 " + comentario;
                                                                                                                                                                                novoComentario.style.marginTop = "10px";
                                                                                                                                                                                            post.appendChild(novoComentario);
                                                                                                                                                                                                    }
                                                                                                                                                                                                        };

                                                                                                                                                                                                            acoes.appendChild(curtir);
                                                                                                                                                                                                                acoes.appendChild(comentar);

                                                                                                                                                                                                                    post.appendChild(nome);
                                                                                                                                                                                                                        post.appendChild(texto);
                                                                                                                                                                                                                            post.appendChild(acoes);

                                                                                                                                                                                                                                publicacoes.prepend(post);

                                                                                                                                                                                                                                    document.getElementById("usuario").value = "";
                                                                                                                                                                                                                                        document.getElementById("mensagem").value = "";
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                        