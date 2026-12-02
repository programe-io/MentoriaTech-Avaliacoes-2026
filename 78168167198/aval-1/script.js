
// Mensagem de boas-vindas no console
console.log("Bem-vindo ao site Internet e Web!");

// Destaca o link da seção que está sendo acessada
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function() {
            console.log("Você acessou: " + this.textContent);
                });
                });

                // Mensagem ao carregar a página
                window.addEventListener("load", function() {
                    console.log("Site carregado com sucesso!");
                    });
                    