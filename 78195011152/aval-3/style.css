
document.addEventListener("DOMContentLoaded", () => {

    // MENSAGEM DE BOAS-VINDAS
        alert("Bem-vindo(a) ao Entre Páginas! 📚");

            // PESQUISA DE LIVROS
                const campoPesquisa = document.createElement("input");

                    campoPesquisa.type = "text";
                        campoPesquisa.placeholder = "Pesquisar um livro...";
                            campoPesquisa.className = "pesquisa-livros";

                                const secaoFavoritos = document.querySelector("#favoritos");

                                    if (secaoFavoritos) {
                                            secaoFavoritos.insertBefore(
                                                        campoPesquisa,
                                                                    secaoFavoritos.querySelector(".books")
                                                                            );
                                                                                }

                                                                                    campoPesquisa.addEventListener("input", () => {
                                                                                            const pesquisa = campoPesquisa.value.toLowerCase();

                                                                                                    document.querySelectorAll(".book").forEach(livro => {
                                                                                                                const nome = livro.querySelector("h3")
                                                                                                                                .textContent.toLowerCase();

                                                                                                                                            livro.style.display = nome.includes(pesquisa)
                                                                                                                                                            ? "block"
                                                                                                                                                                            : "none";
                                                                                                                                                                                    });
                                                                                                                                                                                        });

                                                                                                                                                                                            // FAVORITAR LIVROS
                                                                                                                                                                                                document.querySelectorAll(".book").forEach(livro => {

                                                                                                                                                                                                        const botao = document.createElement("button");

                                                                                                                                                                                                                botao.textContent = "♡ Favoritar";
                                                                                                                                                                                                                        botao.className = "botao-favorito";

                                                                                                                                                                                                                                livro.appendChild(botao);

                                                                                                                                                                                                                                        botao.addEventListener("click", () => {

                                                                                                                                                                                                                                                    const favorito = botao.classList.toggle("ativo");

                                                                                                                                                                                                                                                                botao.textContent = favorito
                                                                                                                                                                                                                                                                                ? "♥ Favoritado"
                                                                                                                                                                                                                                                                                                : "♡ Favoritar";

                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                                                // CONTADOR DE LIVROS
                                                                                                                                                                                                                                                                                                                    const contador = document.createElement("p");

                                                                                                                                                                                                                                                                                                                        contador.textContent =
                                                                                                                                                                                                                                                                                                                                "Livros na minha estante: " +
                                                                                                                                                                                                                                                                                                                                        document.querySelectorAll(".book").length;

                                                                                                                                                                                                                                                                                                                                            const container = document.querySelector("#favoritos");

                                                                                                                                                                                                                                                                                                                                                if (container) {
                                                                                                                                                                                                                                                                                                                                                        container.appendChild(contador);
                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                // ANO AUTOMÁTICO NO RODAPÉ
                                                                                                                                                                                                                                                                                                                                                                    const ano = document.querySelector("footer p:last-child");

                                                                                                                                                                                                                                                                                                                                                                        if (ano) {
                                                                                                                                                                                                                                                                                                                                                                                ano.textContent =
                                                                                                                                                                                                                                                                                                                                                                                            "© " + new Date().getFullYear() +
                                                                                                                                                                                                                                                                                                                                                                                                        " — Meu diário literário.";
                                                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                                            });
                                                                                                                                                                                                                                                                                                                                                                                                            