
const botaoPublicar = document.querySelector(".new-post button");

botaoPublicar.addEventListener("click", function() {

    const texto = prompt("O que você está pensando?");

        if (texto && texto.trim() !== "") {

                const postagem = document.createElement("article");

                        postagem.classList.add("post");

                                postagem.innerHTML = `
                                            <div class="post-header">
                                                            <div class="avatar">A</div>

                                                                            <div>
                                                                                                <strong>Ana</strong>
                                                                                                                    <span>Agora mesmo</span>
                                                                                                                                    </div>
                                                                                                                                                </div>

                                                                                                                                                            <p class="post-text">${texto}</p>

                                                                                                                                                                        <div class="post-actions">
                                                                                                                                                                                        <button class="curtir">Curtir</button>
                                                                                                                                                                                                        <button>Comentar</button>
                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                            `;

                                                                                                                                                                                                                                    document.querySelector("main").appendChild(postagem);

                                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                                                alert("Digite alguma coisa antes de publicar!");
                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                    // Função de curtir
                                                                                                                                                                                                                                                    document.addEventListener("click", function(event) {

                                                                                                                                                                                                                                                        if (event.target.classList.contains("curtir")) {

                                                                                                                                                                                                                                                                if (event.target.textContent === "Curtir") {
                                                                                                                                                                                                                                                                            event.target.textContent = "Curtido!";
                                                                                                                                                                                                                                                                                    } else {
                                                                                                                                                                                                                                                                                                event.target.textContent = "Curtir";
                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                            });
                                                                                                                                                                                                                                                                                                            