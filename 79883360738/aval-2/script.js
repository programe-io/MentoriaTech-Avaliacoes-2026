
let publicacoes = [];

function publicar() {
    const nome = document.getElementById("nome").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

            if (nome === "" || mensagem === "") {
                    alert("Preencha seu nome e sua publicação!");
                            return;
                                }

                                    const novaPublicacao = {
                                            nome: nome,
                                                    mensagem: mensagem,
                                                            curtidas: 0,
                                                                    data: new Date().toLocaleString("pt-BR")
                                                                        };

                                                                            publicacoes.unshift(novaPublicacao);

                                                                                document.getElementById("nome").value = "";
                                                                                    document.getElementById("mensagem").value = "";

                                                                                        mostrarPublicacoes();
                                                                                        }

                                                                                        function curtir(index) {
                                                                                            publicacoes[index].curtidas++;
                                                                                                mostrarPublicacoes();
                                                                                                }

                                                                                                function mostrarPublicacoes() {
                                                                                                    const feed = document.getElementById("publicacoes");

                                                                                                        feed.innerHTML = "";

                                                                                                            publicacoes.forEach((post, index) => {
                                                                                                                    const elemento = document.createElement("article");
                                                                                                                            elemento.className = "post";

                                                                                                                                    const titulo = document.createElement("h3");
                                                                                                                                            titulo.textContent = post.nome;

                                                                                                                                                    const texto = document.createElement("p");
                                                                                                                                                            texto.textContent = post.mensagem;

                                                                                                                                                                    const data = document.createElement("div");
                                                                                                                                                                            data.className = "data";
                                                                                                                                                                                    data.textContent = post.data;

                                                                                                                                                                                            const botao = document.createElement("button");
                                                                                                                                                                                                    botao.className = "curtir";
                                                                                                                                                                                                            botao.textContent = `👍 Curtir (${post.curtidas})`;
                                                                                                                                                                                                                    botao.addEventListener("click", () => curtir(index));

                                                                                                                                                                                                                            elemento.append(titulo, texto, data, botao);
                                                                                                                                                                                                                                    feed.appendChild(elemento);
                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                        