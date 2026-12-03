
// Mensagem de boas-vindas
window.onload = function() {
    alert("Bem-vindo ao Meu Blog!");
    };

    // Mostrar mensagem ao clicar nos links
    const links = document.querySelectorAll("nav a");

    links.forEach(function(link) {
        link.addEventListener("click", function() {
                alert("Você clicou em: " + link.textContent);
                    });
                    });

                    // Alterar a cor do título
                    const titulo = document.querySelector("header h1");

                    titulo.addEventListener("click", function() {
                        titulo.style.color = "yellow";
                        });

                        // Mostrar quantidade de posts
                        const posts = document.querySelectorAll(".post");

                        console.log("Quantidade de posts: " + posts.length);
                        