
// MEU CANTINHO LITERÁRIO ♡

// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {
    console.log("Bem-vindo ao Meu Cantinho Literário!");

        alert("Seja bem-vindo ao meu cantinho literário! ♡");
        });


        // FAVORITAR LIVROS
        const livros = document.querySelectorAll(".livro");

        livros.forEach(function(livro) {

            const botao = document.createElement("button");

                botao.textContent = "♡ Favoritar";

                    botao.classList.add("botao-favorito");

                        livro.appendChild(botao);

                            botao.addEventListener("click", function() {

                                    if (botao.textContent === "♡ Favoritar") {
                                                botao.textContent = "♥ Favoritado!";
                                                            botao.style.backgroundColor = "#d98da4";
                                                                        botao.style.color = "white";
                                                                                } else {
                                                                                            botao.textContent = "♡ Favoritar";
                                                                                                        botao.style.backgroundColor = "#f5dfe4";
                                                                                                                    botao.style.color = "#995b70";
                                                                                                                            }

                                                                                                                                });

                                                                                                                                });


                                                                                                                                // PESQUISA DE LIVROS
                                                                                                                                const campoPesquisa = document.createElement("input");

                                                                                                                                campoPesquisa.type = "text";
                                                                                                                                campoPesquisa.placeholder = "Pesquisar um livro... ♡";
                                                                                                                                campoPesquisa.classList.add("pesquisa");

                                                                                                                                const secaoLivros = document.querySelector("#livros");

                                                                                                                                secaoLivros.insertBefore(
                                                                                                                                    campoPesquisa,
                                                                                                                                        secaoLivros.querySelector(".livros")
                                                                                                                                        );

                                                                                                                                        campoPesquisa.addEventListener("input", function() {

                                                                                                                                            const pesquisa = campoPesquisa.value.toLowerCase();

                                                                                                                                                livros.forEach(function(livro) {

                                                                                                                                                        const nome = livro.querySelector("h3")
                                                                                                                                                                    .textContent.toLowerCase();

                                                                                                                                                                            livro.style.display = nome.includes(pesquisa)
                                                                                                                                                                                        ? "block"
                                                                                                                                                                                                    : "none";

                                                                                                                                                                                                        });

                                                                                                                                                                                                        });


                                                                                                                                                                                                        // MODO NOTURNO
                                                                                                                                                                                                        const botaoTema = document.createElement("button");

                                                                                                                                                                                                        botaoTema.textContent = "🌙 Modo noturno";

                                                                                                                                                                                                        document.querySelector("header").appendChild(botaoTema);

                                                                                                                                                                                                        botaoTema.addEventListener("click", function() {

                                                                                                                                                                                                            document.body.classList.toggle("modo-noturno");

                                                                                                                                                                                                                if (document.body.classList.contains("modo-noturno")) {
                                                                                                                                                                                                                        botaoTema.textContent = "☀️ Modo claro";
                                                                                                                                                                                                                            } else {
                                                                                                                                                                                                                                    botaoTema.textContent = "🌙 Modo noturno";
                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                        });


                                                                                                                                                                                                                                        // MENSAGEM FINAL
                                                                                                                                                                                                                                        console.log("Continue lendo e se apaixonando por novas histórias! ♡");
                                                                                                                                                                                                                                        