
// Mensagem no console
console.log("Bem-vindo ao Meu Blog!");

// Selecionando todos os links do menu
const links = document.querySelectorAll("nav a");

// Adicionando interação aos links
links.forEach(function(link) {
    link.addEventListener("click", function() {
            console.log("Você clicou em: " + link.textContent);
                });
                });

                // Mensagem de boas-vindas
                window.addEventListener("load", function() {
                    console.log("O blog foi carregado com sucesso!");
                    });
                    