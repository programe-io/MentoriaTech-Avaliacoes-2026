// SISTEMA DE CURTIDAS

function curtir(botao) {
    let numero = botao.querySelector("span");
        let quantidade = Number(numero.textContent);

            if (botao.classList.contains("curtido")) {
                    quantidade--;
                            botao.classList.remove("curtido");
                                    botao.innerHTML = "♡ <span>" + quantidade + "</span>";
                                        } else {
                                                quantidade++;
                                                        botao.classList.add("curtido");
                                                                botao.innerHTML = "♥ <span>" + quantidade + "</span>";
                                                                    }
                                                                    }

                                                                    // CRIAR NOVA PUBLICAÇÃO

                                                                    function adicionarPost() {
                                                                        const nome = document.getElementById("nome").value.trim();
                                                                            const mensagem = document.getElementById("mensagem").value.trim();

                                                                                if (nome === "" || mensagem === "") {
                                                                                        alert("Preencha seu nome e sua publicação!");
                                                                                                return;
                                                                                                    }

                                                                                                        const posts = document.getElementById("posts");

                                                                                                            const novoPost = document.createElement("article");
                                                                                                                novoPost.className = "post";

                                                                                                                    const usuario = document.createElement("div");
                                                                                                                        usuario.className = "user";

                                                                                                                            const avatar = document.createElement("div");
                                                                                                                                avatar.className = "avatar";
                                                                                                                                    avatar.textContent = nome.charAt(0).toUpperCase();

                                                                                                                                        const info = document.createElement("div");

                                                                                                                                            const titulo = document.createElement("h3");
                                                                                                                                                titulo.textContent = nome;

                                                                                                                                                    const horario = document.createElement("small");
                                                                                                                                                        horario.textContent = "@usuario • agora";

                                                                                                                                                            info.appendChild(titulo);
                                                                                                                                                                info.appendChild(horario);

                                                                                                                                                                    usuario.appendChild(avatar);
                                                                                                                                                                        usuario.appendChild(info);

                                                                                                                                                                            const texto = document.createElement("p");
                                                                                                                                                                                texto.textContent = mensagem;

                                                                                                                                                                                    const acoes = document.createElement("div");
                                                                                                                                                                                        acoes.className = "actions";

                                                                                                                                                                                            const botao = document.createElement("button");
                                                                                                                                                                                                botao.innerHTML = "♡ <span>0</span>";
                                                                                                                                                                                                    botao.onclick = function() {
                                                                                                                                                                                                            curtir(botao);
                                                                                                                                                                                                                };

                                                                                                                                                                                                                    acoes.appendChild(botao);

                                                                                                                                                                                                                        const comentarios = document.createElement("span");
                                                                                                                                                                                                                            comentarios.textContent = "💬 0 comentários";
                                                                                                                                                                                                                                acoes.appendChild(comentarios);

                                                                                                                                                                                                                                    novoPost.appendChild(usuario);
                                                                                                                                                                                                                                        novoPost.appendChild(texto);
                                                                                                                                                                                                                                            novoPost.appendChild(acoes);

                                                                                                                                                                                                                                                posts.prepend(novoPost);

                                                                                                                                                                                                                                                    document.getElementById("nome").value = "";
                                                                                                                                                                                                                                                        document.getElementById("mensagem").value = "";
                                                                                                                                                                                                                                                        }