
document.addEventListener("DOMContentLoaded", function() {
    console.log("Meu Blog foi carregado com sucesso!");

    const links = document.querySelectorAll("nav a");

    links.forEach(function(link) {
        link.addEventListener("click", function() {
            console.log("Navegando pelo blog...");
        });
    });
});
