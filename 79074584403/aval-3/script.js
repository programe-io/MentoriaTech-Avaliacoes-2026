
function curtir(botao) {
    const post = botao.closest(".post");
        const likes = post.querySelector(".likes");

            let quantidade = Number(likes.dataset.total || 0);

                if (botao.dataset.curtido === "sim") {
                        quantidade--;
                                botao.dataset.curtido = "nao";
                                        botao.innerHTML = "🤍 Curtir";
                                            } else {
                                                    quantidade++;
                                                            botao.dataset.curtido = "sim";
                                                                    botao.innerHTML = "❤️ Curtido";
                                                                        }

                                                                            likes.dataset.total = quantidade;
                                                                                likes.textContent = quantidade + " curtidas";
                                                                                }

                                                                                function comentar(botao) {
                                                                                    const post = botao.closest(".post");
                                                                                        const texto = prompt("Digite seu comentário:");

                                                                                            if (texto && texto.trim()) {
                                                                                                    const comentario = document.createElement("p");
                                                                                                            comentario.textContent = "💬 " + texto;

                                                                                                                    post.querySelector(".comentarios").appendChild(comentario);
                                                                                                                        }
                                                                                                                        }

                                                                                                                        function compartilhar() {
                                                                                                                            alert("Publicação compartilhada!");
                                                                                                                            }

                                                                                                                            function seguir(botao) {
                                                                                                                                if (botao.dataset.seguindo === "sim") {
                                                                                                                                        botao.dataset.seguindo = "nao";
                                                                                                                                                botao.textContent = "➕ Seguir";
                                                                                                                                                    } else {
                                                                                                                                                            botao.dataset.seguindo = "sim";
                                                                                                                                                                    botao.textContent = "✔ Seguindo";
                                                                                                                                                                        }
                                                                                                                                                                        }

                                                                                                                                                                        function publicar() {
                                                                                                                                                                            const usuario = document.getElementById("usuario").value.trim();
                                                                                                                                                                                const foto = document.getElementById("foto").value.trim();
                                                                                                                                                                                    const legenda = document.getElementById("legenda").value.trim();

                                                                                                                                                                                        if (!usuario || !foto) {
                                                                                                                                                                                                alert("Digite seu nome e o link da imagem!");
                                                                                                                                                                                                        return;
                                                                                                                                                                                                            }

                                                                                                                                                                                                                const post = document.createElement("article");
                                                                                                                                                                                                                    post.className = "post";

                                                                                                                                                                                                                        const nome = document.createElement("h3");
                                                                                                                                                                                                                            nome.textContent = usuario;

                                                                                                                                                                                                                                const imagem = document.createElement("img");
                                                                                                                                                                                                                                    imagem.src = foto;
                                                                                                                                                                                                                                        imagem.alt = "Foto publicada";

                                                                                                                                                                                                                                            const acoes = document.createElement("div");
                                                                                                                                                                                                                                                acoes.className = "acoes";

                                                                                                                                                                                                                                                    acoes.innerHTML = `
                                                                                                                                                                                                                                                            <button onclick="curtir(this)">🤍 Curtir</button>
                                                                                                                                                                                                                                                                    <button onclick="comentar(this)">💬 Comentar</button>
                                                                                                                                                                                                                                                                            <button onclick="compartilhar()">📤 Compartilhar</button>
                                                                                                                                                                                                                                                                                    <button onclick="seguir(this)">➕ Seguir</button>
                                                                                                                                                                                                                                                                                        `;

                                                                                                                                                                                                                                                                                            const likes = document.createElement("p");
                                                                                                                                                                                                                                                                                                likes.className = "likes";
                                                                                                                                                                                                                                                                                                    likes.textContent = "0 curtidas";

                                                                                                                                                                                                                                                                                                        const descricao = document.createElement("p");
                                                                                                                                                                                                                                                                                                            descricao.textContent = legenda;

                                                                                                                                                                                                                                                                                                                const comentarios = document.createElement("div");
                                                                                                                                                                                                                                                                                                                    comentarios.className = "comentarios";

                                                                                                                                                                                                                                                                                                                        post.append(nome, imagem, acoes, likes, descricao, comentarios);

                                                                                                                                                                                                                                                                                                                            document.getElementById("feed").prepend(post);

                                                                                                                                                                                                                                                                                                                                document.getElementById("usuario").value = "";
                                                                                                                                                                                                                                                                                                                                    document.getElementById("foto").value = "";
                                                                                                                                                                                                                                                                                                                                        document.getElementById("legenda").value = "";
                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                        