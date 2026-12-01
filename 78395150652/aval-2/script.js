const nome = document.getElementById("nome");
const mensagem = document.getElementById("mensagem");
const publicar = document.getElementById("publicar");
const listaPostagens = document.getElementById("lista-postagens");

let postagens = JSON.parse(localStorage.getItem("postagens")) || [];

function salvarPostagens() {
    localStorage.setItem("postagens", JSON.stringify(postagens));
    }

    function mostrarPostagens() {
        listaPostagens.innerHTML = "";

            if (postagens.length === 0) {
                    listaPostagens.innerHTML =
                                "<p>Nenhuma publicação ainda. Seja a primeira pessoa a publicar!</p>";
                                        return;
                                            }

                                                postagens.forEach((post, index) => {
                                                        const div = document.createElement("div");
                                                                div.className = "postagem";

                                                                        const titulo = document.createElement("h3");
                                                                                titulo.textContent = post.nome;

                                                                                        const data = document.createElement("div");
                                                                                                data.className = "data";
                                                                                                        data.textContent = post.data;

                                                                                                                const texto = document.createElement("p");
                                                                                                                        texto.textContent = post.mensagem;

                                                                                                                                const acoes = document.createElement("div");
                                                                                                                                        acoes.className = "acoes";

                                                                                                                                                const curtir = document.createElement("button");
                                                                                                                                                        curtir.className = "botao-curtir";
                                                                                                                                                                curtir.textContent = "❤️ Curtir (" + post.curtidas + ")";

                                                                                                                                                                        curtir.addEventListener("click", function() {
                                                                                                                                                                                    postagens[index].curtidas++;
                                                                                                                                                                                                salvarPostagens();
                                                                                                                                                                                                            mostrarPostagens();
                                                                                                                                                                                                                    });

                                                                                                                                                                                                                            const excluir = document.createElement("button");
                                                                                                                                                                                                                                    excluir.className = "botao-excluir";
                                                                                                                                                                                                                                            excluir.textContent = "Excluir";

                                                                                                                                                                                                                                                    excluir.addEventListener("click", function() {
                                                                                                                                                                                                                                                                postagens.splice(index, 1);
                                                                                                                                                                                                                                                                            salvarPostagens();
                                                                                                                                                                                                                                                                                        mostrarPostagens();
                                                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                                                        acoes.appendChild(curtir);
                                                                                                                                                                                                                                                                                                                acoes.appendChild(excluir);

                                                                                                                                                                                                                                                                                                                        div.appendChild(titulo);
                                                                                                                                                                                                                                                                                                                                div.appendChild(data);
                                                                                                                                                                                                                                                                                                                                        div.appendChild(texto);
                                                                                                                                                                                                                                                                                                                                                div.appendChild(acoes);

                                                                                                                                                                                                                                                                                                                                                        listaPostagens.appendChild(div);
                                                                                                                                                                                                                                                                                                                                                            });
                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                            publicar.addEventListener("click", function() {
                                                                                                                                                                                                                                                                                                                                                                const nomeUsuario = nome.value.trim();
                                                                                                                                                                                                                                                                                                                                                                    const textoMensagem = mensagem.value.trim();

                                                                                                                                                                                                                                                                                                                                                                        if (nomeUsuario === "" || textoMensagem === "") {
                                                                                                                                                                                                                                                                                                                                                                                alert("Preencha seu nome e sua mensagem!");
                                                                                                                                                                                                                                                                                                                                                                                        return;
                                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                                const novaPostagem = {
                                                                                                                                                                                                                                                                                                                                                                                                        nome: nomeUsuario,
                                                                                                                                                                                                                                                                                                                                                                                                                mensagem: textoMensagem,
                                                                                                                                                                                                                                                                                                                                                                                                                        data: new Date().toLocaleString("pt-BR"),
                                                                                                                                                                                                                                                                                                                                                                                                                                curtidas: 0
                                                                                                                                                                                                                                                                                                                                                                                                                                    };

                                                                                                                                                                                                                                                                                                                                                                                                                                        postagens.unshift(novaPostagem);

                                                                                                                                                                                                                                                                                                                                                                                                                                            salvarPostagens();
                                                                                                                                                                                                                                                                                                                                                                                                                                                mostrarPostagens();

                                                                                                                                                                                                                                                                                                                                                                                                                                                    nome.value = "";
                                                                                                                                                                                                                                                                                                                                                                                                                                                        mensagem.value = "";

                                                                                                                                                                                                                                                                                                                                                                                                                                                            alert("Publicação realizada com sucesso!");
                                                                                                                                                                                                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                                                                                                                                                                                            mostrarPostagens();