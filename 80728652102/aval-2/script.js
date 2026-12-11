function publicar() {
        let legenda = document.getElementById("legenda").value;
            let foto = document.getElementById("foto").value;

                if (legenda.trim() === "") {
                        alert("Escreva uma legenda!");
                                return;
                                    }

                                        let post = document.createElement("div");
                                            post.className = "post";

                                                post.innerHTML = `
                                                        <h3>🌸 Meu Perfil</h3>
                                                                <p></p>
                                                                        ${foto ? '<img src="' + foto + '" alt="Foto da publicação">' : ''}
                                                                                <button class="curtir"
                                                                                        onclick="curtir(this)">❤️ Curtir (0)</button>

                                                                                                <div class="comentarios">
                                                                                                            <input type="text"
                                                                                                                        placeholder="Escreva um comentário..."
                                                                                                                                    onkeydown="comentar(event, this)">
                                                                                                                                                <div class="lista-comentarios"></div>
                                                                                                                                                        </div>
                                                                                                                                                            `;

                                                                                                                                                                post.querySelector("p").textContent = legenda;

                                                                                                                                                                    document.getElementById("feed").prepend(post);

                                                                                                                                                                        document.getElementById("legenda").value = "";
                                                                                                                                                                            document.getElementById("foto").value = "";
                                                                                                                                                                            }

                                                                                                                                                                            function curtir(botao) {
                                                                                                                                                                                let quantidade = Number(
                                                                                                                                                                                        botao.textContent.match(/\d+/)[0]
                                                                                                                                                                                            );

                                                                                                                                                                                                quantidade++;

                                                                                                                                                                                                    botao.textContent = "❤️ Curtir (" + quantidade + ")";
                                                                                                                                                                                                    }

                                                                                                                                                                                                    function comentar(event, campo) {
                                                                                                                                                                                                        if (event.key === "Enter" && campo.value.trim() !== "") {
                                                                                                                                                                                                                let comentario = document.createElement("p");

                                                                                                                                                                                                                        comentario.textContent = "💬 " + campo.value;

                                                                                                                                                                                                                                campo.nextElementSibling.appendChild(comentario);

                                                                                                                                                                                                                                        campo.value = "";
                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                            }
}