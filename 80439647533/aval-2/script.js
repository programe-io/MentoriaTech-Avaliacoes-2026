
// SELECIONAR ELEMENTOS
const botaoPublicar = document.querySelector(".new-post button");
const areaNovaPostagem = document.querySelector(".new-post");
const feed = document.querySelector("main");

// CRIAR CAMPO DE TEXTO
const campoTexto = document.createElement("textarea");

campoTexto.placeholder = "Escreva sua publicação...";
campoTexto.style.width = "100%";
campoTexto.style.padding = "10px";
campoTexto.style.marginTop = "15px";

areaNovaPostagem.appendChild(campoTexto);

// FUNÇÃO PUBLICAR
botaoPublicar.addEventListener("click", function() {

    const texto = campoTexto.value.trim();

        if (texto === "") {
                alert("Digite algo antes de publicar!");
                        return;
                            }

                                const postagem = document.createElement("article");

                                    postagem.classList.add("post");

                                        postagem.innerHTML = `
                                                <div class="post-header">
                                                            <div class="avatar">P</div>
                                                                        <div>
                                                                                        <strong>Pablo</strong>
                                                                                                        <span>Agora mesmo</span>
                                                                                                                    </div>
                                                                                                                            </div>

                                                                                                                                    <div class="post-text">
                                                                                                                                                ${texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}
                                                                                                                                                        </div>

                                                                                                                                                                <div class="post-actions">
                                                                                                                                                                            <button class="curtir">Curtir ❤️</button>
                                                                                                                                                                                        <button class="comentar">Comentar 💬</button>
                                                                                                                                                                                                </div>

                                                                                                                                                                                                        <div class="comentarios"></div>
                                                                                                                                                                                                            `;

                                                                                                                                                                                                                feed.insertBefore(postagem, areaNovaPostagem.nextSibling);

                                                                                                                                                                                                                    campoTexto.value = "";

                                                                                                                                                                                                                    });

                                                                                                                                                                                                                    // FUNÇÃO CURTIR E COMENTAR
                                                                                                                                                                                                                    feed.addEventListener("click", function(event) {

                                                                                                                                                                                                                        // CURTIR
                                                                                                                                                                                                                            if (event.target.classList.contains("curtir")) {

                                                                                                                                                                                                                                    if (event.target.textContent.includes("Curtir")) {
                                                                                                                                                                                                                                                event.target.textContent = "Curtido ❤️";
                                                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                                                                    event.target.textContent = "Curtir ❤️";
                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                    // COMENTAR
                                                                                                                                                                                                                                                                                        if (event.target.classList.contains("comentar")) {

                                                                                                                                                                                                                                                                                                const comentario = prompt("Digite seu comentário:");

                                                                                                                                                                                                                                                                                                        if (comentario && comentario.trim() !== "") {

                                                                                                                                                                                                                                                                                                                    const novoComentario = document.createElement("p");

                                                                                                                                                                                                                                                                                                                                novoComentario.textContent = "Comentário: " + comentario;

                                                                                                                                                                                                                                                                                                                                            event.target.parentElement.nextElementSibling
                                                                                                                                                                                                                                                                                                                                                            .appendChild(novoComentario);
                                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                                                                                        