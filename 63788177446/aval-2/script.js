
function mensagem() {
    alert("Olá, seja bem-vindo ao blog pessoal da Ariane! 💗");
}

console.log("Blog pessoal da Ariane carregado com sucesso!");

const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Você acessou: " + link.textContent);
    });
});
