
// Mensagem de boas-vindas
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

                    // Mostrar a data atual no console
                    const dataAtual = new Date();

                    console.log("Data atual: " + dataAtual.toLocaleDateString("pt-BR"));
                    