
window.onload = function() {
    alert("Bem-vindo ao Mundo dos Livros! 📚");
    };

    // Efeito nos livros ao passar o mouse
    const livros = document.querySelectorAll(".livro");

    livros.forEach(function(livro) {
        livro.addEventListener("mouseover", function() {
                livro.style.transform = "scale(1.05)";
                        livro.style.transition = "0.3s";
                            });

                                livro.addEventListener("mouseout", function() {
                                        livro.style.transform = "scale(1)";
                                            });
                                            });

                                            // Botão para voltar ao topo
                                            const botao = document.createElement("button");

                                            botao.innerHTML = "Voltar ao topo ↑";
                                            botao.style.backgroundColor = "#5b3924";
                                            botao.style.color = "white";
                                            botao.style.padding = "12px";
                                            botao.style.border = "none";
                                            botao.style.borderRadius = "8px";
                                            botao.style.cursor = "pointer";
                                            botao.style.margin = "20px";

                                            document.body.appendChild(botao);

                                            botao.addEventListener("click", function() {
                                                window.scrollTo({
                                                        top: 0,
                                                                behavior: "smooth"
                                                                    });
                                                                    });

                                                                    // Mensagem ao clicar nos livros
                                                                    livros.forEach(function(livro) {
                                                                        livro.addEventListener("click", function() {
                                                                                alert("Você escolheu um livro! Boa leitura! 📖");
                                                                                    });
                                                                                    });