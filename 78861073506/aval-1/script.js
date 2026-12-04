
let notaSelecionada = 0;

function avaliar(nota) {
    notaSelecionada = nota;

        const estrelas = document.querySelectorAll(".estrelas span");

            estrelas.forEach((estrela, index) => {
                    if (index < nota) {
                                estrela.classList.add("ativa");
                                        } else {
                                                    estrela.classList.remove("ativa");
                                                            }
                                                                });
                                                                }

                                                                function enviarFeedback() {
                                                                    const nome = document.getElementById("nome").value.trim();
                                                                        const comentario = document.getElementById("comentario").value.trim();

                                                                            if (nome === "" || comentario === "" || notaSelecionada === 0) {
                                                                                    alert("Preencha seu nome, comentário e avaliação!");
                                                                                            return;
                                                                                                }

                                                                                                    const novoComentario = document.createElement("div");
                                                                                                        novoComentario.classList.add("comentario");

                                                                                                            const usuario = document.createElement("strong");
                                                                                                                usuario.textContent = nome;

                                                                                                                    const texto = document.createElement("p");
                                                                                                                        texto.textContent = comentario;

                                                                                                                            const avaliacao = document.createElement("div");
                                                                                                                                avaliacao.classList.add("nota");
                                                                                                                                    avaliacao.textContent = "★".repeat(notaSelecionada);

                                                                                                                                        novoComentario.append(usuario, texto, avaliacao);

                                                                                                                                            document.getElementById("lista-feedback")
                                                                                                                                                    .prepend(novoComentario);

                                                                                                                                                        document.getElementById("nome").value = "";
                                                                                                                                                            document.getElementById("comentario").value = "";

                                                                                                                                                                notaSelecionada = 0;

                                                                                                                                                                    document.querySelectorAll(".estrelas span")
                                                                                                                                                                            .forEach(estrela => estrela.classList.remove("ativa"));
                                                                                                                                                                            }
                                                                                                                                                                            