

// Mensagem de boas-vindas

window.onload = function() {

    console.log("Bem-vindo ao Meu Blog de Games!");

};

// Mensagem ao clicar nos links

const links = document.querySelectorAll("nav a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("Você acessou: " + link.textContent);

    });

});