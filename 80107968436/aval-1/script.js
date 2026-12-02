
// Mensagem de boas-vindas
alert("Bem-vindo ao Meu Blog!");

// Selecionar o título do blog
const titulo = document.querySelector("header h1");

// Alterar a cor do título ao clicar
titulo.addEventListener("click", function() {
    titulo.style.color = "#ffd700";
    });

    // Mensagem ao clicar no menu
    const links = document.querySelectorAll("nav a");

    links.forEach(function(link) {
        link.addEventListener("click", function() {
                alert("Você clicou em: " + link.textContent);
                    });
                    });

                    // Mostrar o ano atual no rodapé
                    const rodape = document.querySelector("footer");

                    rodape.innerHTML += "<p>© " + new Date().getFullYear() + "</p>";
                    