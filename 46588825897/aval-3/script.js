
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

                                                                            function comentar(botao) {
                                                                                const post = botao.closest(".post");
                                                                                    const comentarios = post.querySelector(".comments");

                                                                                        const texto = prompt("Digite seu comentário:");

                                                                                            if (texto && texto.trim() !== "") {
                                                                                                    const novo = document.createElement("p");
                                                                                                            novo.textContent = "Você: " + texto;
                                                                                                                    comentarios.appendChild(novo);
                                                                                                                        }
                                                                                                                        }

                                                                                                                        function compartilhar() {
                                                                                                                            alert("Publicação pronta para compartilhar!");
                                                                                                                            }

                                                                                                                            function criarPost() {
                                                                                                                                const legenda = prompt("Escreva a legenda da publicação:");

                                                                                                                                    if (!legenda || !legenda.trim()) return;

                                                                                                                                        const url = prompt("Cole o endereço de uma imagem:");

                                                                                                                                            if (!url || !url.trim()) return;

                                                                                                                                                const post = document.createElement("article");
                                                                                                                                                    post.className = "post";

                                                                                                                                                        const usuario = document.createElement("div");
                                                                                                                                                            usuario.className = "post-user";

                                                                                                                                                                const nome = document.createElement("strong");
                                                                                                                                                                    nome.textContent = "seu_perfil";

                                                                                                                                                                        usuario.appendChild(nome);

                                                                                                                                                                            const imagem = document.createElement("img");
                                                                                                                                                                                imagem.className = "post-image";
                                                                                                                                                                                    imagem.src = url;

                                                                                                                                                                                        imagem.onerror = function() {
                                                                                                                                                                                                alert("Não foi possível carregar essa imagem.");
                                                                                                                                                                                                        post.remove();
                                                                                                                                                                                                            };

                                                                                                                                                                                                                const acoes = document.createElement("div");
                                                                                                                                                                                                                    acoes.className = "post-actions";

                                                                                                                                                                                                                        acoes.innerHTML = `
                                                                                                                                                                                                                                <button onclick="curtir(this)">♡</button>
                                                                                                                                                                                                                                        <button onclick="comentar(this)">♧</button>
                                                                                                                                                                                                                                                <button onclick="compartilhar()">➤</button>
                                                                                                                                                                                                                                                    `;

                                                                                                                                                                                                                                                        const info = document.createElement("div");
                                                                                                                                                                                                                                                            info.className = "post-info";

                                                                                                                                                                                                                                                                info.innerHTML = `
                                                                                                                                                                                                                                                                        <strong class="likes">0 curtidas</strong>
                                                                                                                                                                                                                                                                            `;

                                                                                                                                                                                                                                                                                const descricao = document.createElement("p");
                                                                                                                                                                                                                                                                                    const usuarioNome = document.createElement("strong");
                                                                                                                                                                                                                                                                                        usuarioNome.textContent = "seu_perfil";

                                                                                                                                                                                                                                                                                            descricao.appendChild(usuarioNome);
                                                                                                                                                                                                                                                                                                descricao.append(" " + legenda);

                                                                                                                                                                                                                                                                                                    const comentarios = document.createElement("div");
                                                                                                                                                                                                                                                                                                        comentarios.className = "comments";

                                                                                                                                                                                                                                                                                                            info.appendChild(descricao);
                                                                                                                                                                                                                                                                                                                info.appendChild(comentarios);

                                                                                                                                                                                                                                                                                                                    post.append(usuario, imagem, acoes, info);

                                                                                                                                                                                                                                                                                                                        document.getElementById("feed").prepend(post);
                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                        function mostrarNotificacao() {
                                                                                                                                                                                                                                                                                                                            alert("Você não tem novas notificações.");
                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                            function mostrarMensagens() {
                                                                                                                                                                                                                                                                                                                                alert("Caixa de mensagens do InstaClone.");
                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                function mostrarPesquisa() {
                                                                                                                                                                                                                                                                                                                                    const pesquisa = prompt("O que deseja pesquisar?");
                                                                                                                                                                                                                                                                                                                                        if (pesquisa) {
                                                                                                                                                                                                                                                                                                                                                alert("Você pesquisou: " + pesquisa);
                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                    function mostrarReels() {
                                                                                                                                                                                                                                                                                                                                                        alert("Área de vídeos em breve!");
                                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                                        function mostrarPerfil() {
                                                                                                                                                                                                                                                                                                                                                            alert("Perfil: seu_perfil");
                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                            function irInicio() {
                                                                                                                                                                                                                                                                                                                                                                window.scrollTo({
                                                                                                                                                                                                                                                                                                                                                                        top: 0,
                                                                                                                                                                                                                                                                                                                                                                                behavior: "smooth"
                                                                                                                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                                                    