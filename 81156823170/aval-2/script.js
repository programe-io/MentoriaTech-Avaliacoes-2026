
// Selecionando os elementos do HTML
const formPost = document.getElementById("formPost");
const textoPost = document.getElementById("textoPost");
const feed = document.querySelector(".feed");

// Função para curtir uma publicação
function ativarCurtidas() {
    const botoesCurtir = document.querySelectorAll(".curtir");

        botoesCurtir.forEach(function(botao) {
                botao.onclick = function() {

                            if (botao.textContent === "Curtir") {
                                            botao.textContent = "Curtido ❤️";
                                                        } else {
                                                                        botao.textContent = "Curtir";
                                                                                    }

                                                                                            };
                                                                                                });
                                                                                                }

                                                                                                // Ativar curtidas das publicações existentes
                                                                                                ativarCurtidas();

                                                                                                // Criar uma nova publicação
                                                                                                formPost.addEventListener("submit", function(event) {

                                                                                                    event.preventDefault();

                                                                                                        const texto = textoPost.value.trim();

                                                                                                            if (texto === "") {
                                                                                                                    alert("Digite alguma coisa antes de publicar!");
                                                                                                                            return;
                                                                                                                                }

                                                                                                                                    // Criando o artigo
                                                                                                                                        const novaPublicacao = document.createElement("article");
                                                                                                                                            novaPublicacao.classList.add("post");

                                                                                                                                                // Criando o nome do usuário
                                                                                                                                                    const nome = document.createElement("h3");
                                                                                                                                                        nome.textContent = "Você";

                                                                                                                                                            // Criando o texto da publicação
                                                                                                                                                                const paragrafo = document.createElement("p");
                                                                                                                                                                    paragrafo.textContent = texto;

                                                                                                                                                                        // Criando o botão Curtir
                                                                                                                                                                            const botaoCurtir = document.createElement("button");
                                                                                                                                                                                botaoCurtir.classList.add("curtir");
                                                                                                                                                                                    botaoCurtir.textContent = "Curtir";

                                                                                                                                                                                        // Adicionando os elementos à publicação
                                                                                                                                                                                            novaPublicacao.appendChild(nome);
                                                                                                                                                                                                novaPublicacao.appendChild(paragrafo);
                                                                                                                                                                                                    novaPublicacao.appendChild(botaoCurtir);

                                                                                                                                                                                                        // Colocando a publicação no início do feed
                                                                                                                                                                                                            feed.insertBefore(novaPublicacao, feed.children[1]);

                                                                                                                                                                                                                // Limpando o campo de texto
                                                                                                                                                                                                                    textoPost.value = "";

                                                                                                                                                                                                                        // Ativando o botão Curtir da nova publicação
                                                                                                                                                                                                                            ativarCurtidas();

                                                                                                                                                                                                                                alert("Publicação criada com sucesso!");

                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                