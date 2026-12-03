
// Mensagem ao carregar a página
window.addEventListener("load", function() {
    console.log("Bem-vindo ao Meu Blog!");
    });

    // Interação com os links do menu
    const links = document.querySelectorAll("nav a");

    links.forEach(function(link) {
        link.addEventListener("click", function() {
                console.log("Você clicou em: " + link.textContent);
                    });
                    });

                    // Mensagem ao clicar em um post
                    const posts = document.querySelectorAll(".post");

                    posts.forEach(function(post) {
                        post.addEventListener("click", function() {
                                const titulo = post.querySelector("h2").textContent;

                                        alert("Você selecionou: " + titulo);
                                            });
                                            });
                                            q