
document.addEventListener("DOMContentLoaded", () => {
    const botoes = document.querySelectorAll(".btn-leitura");

        botoes.forEach((botao) => {
                botao.addEventListener("click", () => {
                            const artigo = botao.closest("article");
                                        const titulo = artigo.querySelector("h3").textContent;

                                                    alert("Você selecionou: " + titulo);
                                                            });
                                                                });

                                                                    console.log("Meu Blog foi carregado com sucesso!");
                                                                    });
                                                                    