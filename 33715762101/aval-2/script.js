
let notaSelecionada = 0;

const estrelas = document.querySelectorAll("#seletor span");

estrelas.forEach(estrela => {
    estrela.addEventListener("click", () => {
            notaSelecionada = Number(estrela.dataset.nota);

                    estrelas.forEach(item => {
                                item.classList.toggle(
                                                "ativo",
                                                                Number(item.dataset.nota) <= notaSelecionada
                                                                            );
                                                                                    });
                                                                                        });
                                                                                        });

                                                                                        document.getElementById("formAvaliacao")
                                                                                        .addEventListener("submit", function(event) {
                                                                                            event.preventDefault();

                                                                                                const nome = document.getElementById("nome").value.trim();
                                                                                                    const comentario = document.getElementById("comentario").value.trim();

                                                                                                        if (!notaSelecionada) {
                                                                                                                alert("Selecione uma nota!");
                                                                                                                        return;
                                                                                                                            }

                                                                                                                                const avaliacao = document.createElement("div");
                                                                                                                                    avaliacao.className = "avaliacao";
                                                                                                                                        avaliacao.dataset.nota = notaSelecionada;

                                                                                                                                            const titulo = document.createElement("h4");
                                                                                                                                                titulo.textContent = nome;

                                                                                                                                                    const nota = document.createElement("span");
                                                                                                                                                        nota.className = "estrelas";
                                                                                                                                                            nota.textContent = "★".repeat(notaSelecionada) +
                                                                                                                                                                    "☆".repeat(5 - notaSelecionada);

                                                                                                                                                                        const texto = document.createElement("p");
                                                                                                                                                                            texto.textContent = comentario;

                                                                                                                                                                                avaliacao.append(titulo, nota, texto);

                                                                                                                                                                                    document.getElementById("listaAvaliacoes")
                                                                                                                                                                                            .prepend(avaliacao);

                                                                                                                                                                                                atualizarResumo();

                                                                                                                                                                                                    this.reset();
                                                                                                                                                                                                        notaSelecionada = 0;

                                                                                                                                                                                                            estrelas.forEach(item => item.classList.remove("ativo"));

                                                                                                                                                                                                                alert("Avaliação enviada com sucesso!");
                                                                                                                                                                                                                });

                                                                                                                                                                                                                function atualizarResumo() {
                                                                                                                                                                                                                    const avaliacoes = document.querySelectorAll(
                                                                                                                                                                                                                            "#listaAvaliacoes .avaliacao"
                                                                                                                                                                                                                                );

                                                                                                                                                                                                                                    let soma = 0;

                                                                                                                                                                                                                                        avaliacoes.forEach(item => {
                                                                                                                                                                                                                                                soma += Number(item.dataset.nota);
                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                        document.getElementById("media").textContent =
                                                                                                                                                                                                                                                                (soma / avaliacoes.length).toFixed(1);

                                                                                                                                                                                                                                                                    document.getElementById("total").textContent =
                                                                                                                                                                                                                                                                            avaliacoes.length;
                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                            