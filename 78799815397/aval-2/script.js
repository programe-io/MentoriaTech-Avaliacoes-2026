
// Selecionando os elementos do HTML
const nome = document.getElementById("nome");

const mensagem = document.getElementById("mensagem");

const publicar = document.getElementById("publicar");

const publicacoes = document.getElementById("publicacoes");


// Função para criar uma publicação
publicar.addEventListener("click", function() {

    const usuario = nome.value.trim();

        const texto = mensagem.value.trim();

            // Verificando se os campos estão preenchidos
                if (usuario === "" || texto === "") {

                        alert("Preencha seu nome e sua publicação!");

                                return;
                                    }

                                        // Criando um novo artigo
                                            const artigo = document.createElement("article");

                                                artigo.classList.add("post");

                                                    artigo.innerHTML = `
                                                            <h3>${usuario}</h3>

                                                                    <p>${texto}</p>

                                                                            <button class="curtir">♡ Curtir</button>

                                                                                    <button class="comentar">💬 Comentar</button>

                                                                                            <p class="comentarios"></p>
                                                                                                `;

                                                                                                    // Adicionando ao feed
                                                                                                        publicacoes.prepend(artigo);

                                                                                                            // Limpando os campos
                                                                                                                nome.value = "";

                                                                                                                    mensagem.value = "";

                                                                                                                    });


                                                                                                                    // Evento para curtir e comentar
                                                                                                                    publicacoes.addEventListener("click", function(event) {

                                                                                                                        // Botão de curtir
                                                                                                                            if (event.target.classList.contains("curtir")) {

                                                                                                                                    const botao = event.target;

                                                                                                                                            if (botao.innerText.includes("Curtir")) {

                                                                                                                                                        botao.innerText = "♥ Curtido";

                                                                                                                                                                } else {

                                                                                                                                                                            botao.innerText = "♡ Curtir";

                                                                                                                                                                                    }

                                                                                                                                                                                        }

                                                                                                                                                                                            // Botão de comentar
                                                                                                                                                                                                if (event.target.classList.contains("comentar")) {

                                                                                                                                                                                                        const comentario = prompt("Digite seu comentário:");

                                                                                                                                                                                                                if (comentario !== null && comentario.trim() !== "") {

                                                                                                                                                                                                                            const artigo = event.target.closest(".post");

                                                                                                                                                                                                                                        const areaComentarios =
                                                                                                                                                                                                                                                        artigo.querySelector(".comentarios");

                                                                                                                                                                                                                                                                    const novoComentario =
                                                                                                                                                                                                                                                                                    document.createElement("p");

                                                                                                                                                                                                                                                                                                novoComentario.innerText =
                                                                                                                                                                                                                                                                                                                "💬 " + comentario;

                                                                                                                                                                                                                                                                                                                            areaComentarios.appendChild(novoComentario);

                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                                                        