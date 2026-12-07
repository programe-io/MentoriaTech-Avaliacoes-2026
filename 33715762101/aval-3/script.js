
const formulario = document.getElementById("formAvaliacao");
const lista = document.getElementById("listaAvaliacoes");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

        const nome = document.getElementById("nome").value;
            const nota = document.getElementById("nota").value;
                const comentario = document.getElementById("comentario").value;

                    const avaliacao = document.createElement("div");
                        avaliacao.classList.add("avaliacao");

                            const estrelas = "⭐".repeat(Number(nota));

                                const titulo = document.createElement("h3");
                                    titulo.textContent = nome;

                                        const pontuacao = document.createElement("p");
                                            pontuacao.textContent = estrelas;

                                                const texto = document.createElement("p");
                                                    texto.textContent = comentario;

                                                        avaliacao.append(titulo, pontuacao, texto);
                                                            lista.appendChild(avaliacao);

                                                                formulario.reset();

                                                                    alert("Avaliação enviada com sucesso!");
                                                                    });
                                                                    