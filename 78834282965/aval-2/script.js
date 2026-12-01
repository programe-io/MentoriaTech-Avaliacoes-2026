// Seleciona o menu de navegação
const menu = document.querySelector("nav");

// Seleciona os links do menu
const links = document.querySelectorAll("nav a");

// Adiciona um efeito ao clicar nos links
links.forEach(link => {
    link.addEventListener("click", function() {
        links.forEach(item => {
            item.classList.remove("ativo");
        });

        this.classList.add("ativo");
    });
});

// Mostra uma mensagem ao clicar no menu
console.log("MiniFeed iniciado com sucesso!");