
// Selecionando os elementos
const pesquisa = document.getElementById("pesquisa");
const posts = document.querySelectorAll(".post");
const botoesCategoria = document.querySelectorAll(".categoria");
const mensagem = document.getElementById("mensagem");
const ano = document.getElementById("ano");

// Categoria selecionada
let categoriaSelecionada = "todas";

// Atualizando o ano automaticamente
ano.textContent = new Date().getFullYear();

// Função para filtrar os posts
function filtrarPosts() {

    const textoPesquisa = pesquisa.value.toLowerCase();

        let encontrados = 0;

            posts.forEach(function(post) {

                    const titulo = post.querySelector("h3").textContent.toLowerCase();
                            const conteudo = post.textContent.toLowerCase();

                                    const categoria = post.dataset.categoria;

                                            const correspondeTexto =
                                                        titulo.includes(textoPesquisa) ||
                                                                    conteudo.includes(textoPesquisa);

                                                                            const correspondeCategoria =
                                                                                        categoriaSelecionada === "todas" ||
                                                                                                    categoria === categoriaSelecionada;

                                                                                                            if (correspondeTexto && correspondeCategoria) {

                                                                                                                        post.style.display = "block";
                                                                                                                                    encontrados++;

                                                                                                                                            } else {

                                                                                                                                                        post.style.display = "none";

                                                                                                                                                                }

                                                                                                                                                                    });

                                                                                                                                                                        // Exibe mensagem quando não existem resultados
                                                                                                                                                                            mensagem.hidden = encontrados !== 0;
                                                                                                                                                                            }

                                                                                                                                                                            // Pesquisa enquanto o usuário digita
                                                                                                                                                                            pesquisa.addEventListener("input", filtrarPosts);

                                                                                                                                                                            // Filtro por categoria
                                                                                                                                                                            botoesCategoria.forEach(function(botao) {

                                                                                                                                                                                botao.addEventListener("click", function() {

                                                                                                                                                                                        categoriaSelecionada = botao.dataset.filtro;

                                                                                                                                                                                                filtrarPosts();

                                                                                                                                                                                                    });

                                                                                                                                                                                                    });
                                                                                                                                                                                                    