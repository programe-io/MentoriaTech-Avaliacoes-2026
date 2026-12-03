
// Mensagem no console
console.log("Meu Blog carregado com sucesso!");

// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("Bem-vindo ao Meu Blog!");
    });

    // Efeito nos links do menu
    const links = document.querySelectorAll("nav a");

    links.forEach(function(link) {
        link.addEventListener("click", function() {
                console.log("Você clicou em: " + link.textContent);
                    });
                    });
                    