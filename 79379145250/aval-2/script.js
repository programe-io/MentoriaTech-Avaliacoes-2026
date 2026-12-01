// Selecionar os links do menu
const links = document.querySelectorAll("nav a");

// Navegação entre as seções
links.forEach(link => {
    link.addEventListener("click", function(event) {
        const destino = this.getAttribute("href");

        if (destino && destino.startsWith("#")) {
            const secao = document.querySelector(destino);

            if (secao) {
                event.preventDefault();

                secao.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
    });
});

// Destacar o link selecionado
links.forEach(link => {
    link.addEventListener("click", function() {
        links.forEach(item => {
            item.classList.remove("ativo");
        });

        this.classList.add("ativo");
    });
});

// Mensagem de boas-vindas
console.log("Bem-vindo ao Blog de Games!");