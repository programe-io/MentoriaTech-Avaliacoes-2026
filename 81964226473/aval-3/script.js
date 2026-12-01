
// Mensagem de boas-vindas
console.log("Bem-vindo ao MiniFeed!");

// Seleciona os links do menu
const links = document.querySelectorAll("nav a");

// Adiciona interação aos links
links.forEach(function(link) {
    link.addEventListener("click", function() {
            console.log("Você clicou em: " + link.textContent);
                });
                });
                