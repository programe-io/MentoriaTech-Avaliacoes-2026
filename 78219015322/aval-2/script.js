
const formulario = document.querySelector("#form-publicacao");
const campoTexto = document.querySelector("#texto-publicacao");
const listaPostagens = document.querySelector("#lista-postagens");

// Criar uma nova publicação
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

        const texto = campoTexto.value.trim();

            if (texto === "") {
                    return;
                        }

                            const postagem = document.createElement("article");
                                postagem.classList.add("postagem");

                                    postagem.innerHTML = `
                                            <div class="postagem-cabecalho">
                                                        <div class="avatar">U</div>

                                                                    <div>
                                                                                    <h3>Você</h3>
                                                                                                    <span>Agora</span>
                                                                                                                </div>
                                                                                                                        </div>

                                                                                                                                <p class="texto-postagem"></p>

                                                                                                                                        <div class="acoes">
                                                                                                                                                    <button class="btn-curtir" type="button">
                                                                                                                                                                    Curtir (0)
                                                                                                                                                                                </button>

                                                                                                                                                                                            <button class="btn-comentar" type="button">
                                                                                                                                                                                                            Comentar
                                                                                                                                                                                                                        </button>

                                                                                                                                                                                                                                    <button class="btn-excluir" type="button">
                                                                                                                                                                                                                                                    Excluir
                                                                                                                                                                                                                                                                </button>
                                                                                                                                                                                                                                                                        </div>

                                                                                                                                                                                                                                                                                <div class="area-comentarios"></div>
                                                                                                                                                                                                                                                                                    `;

                                                                                                                                                                                                                                                                                        // Inserir o texto com segurança
                                                                                                                                                                                                                                                                                            postagem.querySelector(".texto-postagem").textContent = texto;

                                                                                                                                                                                                                                                                                                // Adicionar no início do feed
                                                                                                                                                                                                                                                                                                    listaPostagens.prepend(postagem);

                                                                                                                                                                                                                                                                                                        // Limpar o campo
                                                                                                                                                                                                                                                                                                            campoTexto.value = "";
                                                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                                            // Curtir e comentar usando delegação de eventos
                                                                                                                                                                                                                                                                                                            listaPostagens.addEventListener("click", function (evento) {
                                                                                                                                                                                                                                                                                                                const botao = evento.target;

                                                                                                                                                                                                                                                                                                                    // Curtir
                                                                                                                                                                                                                                                                                                                        if (botao.classList.contains("btn-curtir")) {
                                                                                                                                                                                                                                                                                                                                let curtidas = Number(botao.dataset.curtidas || 0);

                                                                                                                                                                                                                                                                                                                                        curtidas++;

                                                                                                                                                                                                                                                                                                                                                botao.dataset.curtidas = curtidas;
                                                                                                                                                                                                                                                                                                                                                        botao.textContent = `Curtido (${curtidas})`;
                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                // Comentar
                                                                                                                                                                                                                                                                                                                                                                    if (botao.classList.contains("btn-comentar")) {
                                                                                                                                                                                                                                                                                                                                                                            const postagem = botao.closest(".postagem");
                                                                                                                                                                                                                                                                                                                                                                                    const areaComentarios = postagem.querySelector(".area-comentarios");

                                                                                                                                                                                                                                                                                                                                                                                            const comentario = prompt("Digite seu comentário:");

                                                                                                                                                                                                                                                                                                                                                                                                    if (comentario && comentario.trim() !== "") {
                                                                                                                                                                                                                                                                                                                                                                                                                const novoComentario = document.createElement("p");

                                                                                                                                                                                                                                                                                                                                                                                                                            novoComentario.textContent = "💬 " + comentario.trim();

                                                                                                                                                                                                                                                                                                                                                                                                                                        areaComentarios.appendChild(novoComentario);
                                                                                                                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                                                                                                                        // Excluir postagem
                                                                                                                                                                                                                                                                                                                                                                                                                                                            if (botao.classList.contains("btn-excluir")) {
                                                                                                                                                                                                                                                                                                                                                                                                                                                                    const postagem = botao.closest(".postagem");

                                                                                                                                                                                                                                                                                                                                                                                                                                                                            postagem.remove();
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                console.log("Mini Feed carregado com sucesso!");
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                