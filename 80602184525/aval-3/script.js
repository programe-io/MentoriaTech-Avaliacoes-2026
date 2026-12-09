
function curtir(botao) {
    let curtidas = Number(botao.dataset.curtidas || 0);

        if (botao.dataset.curtido === "true") {
                curtidas--;
                        botao.dataset.curtido = "false";
                                botao.textContent = "♡ Curtir";
                                    } else {
                                            curtidas++;
                                                    botao.dataset.curtido = "true";
                                                            botao.textContent = "♥ Curtido";
                                                                }

                                                                    botao.dataset.curtidas = curtidas;
                                                                    }

                                                                    function comentar(botao) {
                                                                        const comentario = prompt("Escreva seu comentário:");

                                                                            if (comentario && comentario.trim() !== "") {
                                                                                    const novo = document.createElement("p");
                                                                                            novo.className = "comentario";
                                                                                                    novo.textContent = "💬 " + comentario;

                                                                                                            botao.closest(".post").appendChild(novo);
                                                                                                                }
                                                                                                                }

                                                                                                                function publicar() {
                                                                                                                    const nome = document.getElementById("nome").value.trim();
                                                                                                                        const imagem = document.getElementById("imagem").value.trim();
                                                                                                                            const legenda = document.getElementById("legenda").value.trim();

                                                                                                                                if (!nome || !legenda) {
                                                                                                                                        alert("Preencha seu nome e sua legenda!");
                                                                                                                                                return;
                                                                                                                                                    }

                                                                                                                                                        const post = document.createElement("article");
                                                                                                                                                            post.className = "post";

                                                                                                                                                                const titulo = document.createElement("h3");
                                                                                                                                                                    titulo.textContent = "👤 " + nome;

                                                                                                                                                                        const foto = document.createElement("div");
                                                                                                                                                                            foto.className = "foto";

                                                                                                                                                                                if (imagem) {
                                                                                                                                                                                        const img = document.createElement("img");
                                                                                                                                                                                                img.src = imagem;
                                                                                                                                                                                                        img.alt = "Imagem da publicação";

                                                                                                                                                                                                                img.onerror = function() {
                                                                                                                                                                                                                            foto.textContent = "Imagem não disponível";
                                                                                                                                                                                                                                    };

                                                                                                                                                                                                                                            foto.appendChild(img);
                                                                                                                                                                                                                                                } else {
                                                                                                                                                                                                                                                        foto.textContent = "📷";
                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                const botoes = document.createElement("div");
                                                                                                                                                                                                                                                                    botoes.className = "botoes";

                                                                                                                                                                                                                                                                        const curtirBtn = document.createElement("button");
                                                                                                                                                                                                                                                                            curtirBtn.textContent = "♡ Curtir";
                                                                                                                                                                                                                                                                                curtirBtn.onclick = function() {
                                                                                                                                                                                                                                                                                        curtir(curtirBtn);
                                                                                                                                                                                                                                                                                            };

                                                                                                                                                                                                                                                                                                const comentarBtn = document.createElement("button");
                                                                                                                                                                                                                                                                                                    comentarBtn.textContent = "💬 Comentar";
                                                                                                                                                                                                                                                                                                        comentarBtn.onclick = function() {
                                                                                                                                                                                                                                                                                                                comentar(comentarBtn);
                                                                                                                                                                                                                                                                                                                    };

                                                                                                                                                                                                                                                                                                                        botoes.appendChild(curtirBtn);
                                                                                                                                                                                                                                                                                                                            botoes.appendChild(comentarBtn);

                                                                                                                                                                                                                                                                                                                                const texto = document.createElement("p");
                                                                                                                                                                                                                                                                                                                                    texto.textContent = legenda;

                                                                                                                                                                                                                                                                                                                                        post.appendChild(titulo);
                                                                                                                                                                                                                                                                                                                                            post.appendChild(foto);
                                                                                                                                                                                                                                                                                                                                                post.appendChild(botoes);
                                                                                                                                                                                                                                                                                                                                                    post.appendChild(texto);

                                                                                                                                                                                                                                                                                                                                                        document.getElementById("publicacoes").prepend(post);

                                                                                                                                                                                                                                                                                                                                                            document.getElementById("nome").value = "";
                                                                                                                                                                                                                                                                                                                                                                document.getElementById("imagem").value = "";
                                                                                                                                                                                                                                                                                                                                                                    document.getElementById("legenda").value = "";

                                                                                                                                                                                                                                                                                                                                                                        alert("Publicação compartilhada!");
                                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                                        