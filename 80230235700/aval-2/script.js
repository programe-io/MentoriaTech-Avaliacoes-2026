
// Mensagem de boas-vindas
console.log("Bem-vindo ao Meu Blog!");

// Seleciona todos os posts
const posts = document.querySelectorAll(".post");

// Destaca os posts ao passar o mouse
posts.forEach(function(post) {
    post.addEventListener("mouseenter", function() {
            post.style.backgroundColor = "#eaf7fa";
                });

                    post.addEventListener("mouseleave", function() {
                            post.style.backgroundColor = "white";
                                });
                                });

                                // Exibe uma mensagem ao clicar no título do blog
                                const titulo = document.querySelector("header h1");

                                if (titulo) {
                                    titulo.addEventListener("click", function() {
                                            alert("Bem-vindo ao Meu Blog!");
                                                });
                                                }
                                                