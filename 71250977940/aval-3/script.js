
// FUNÇÃO DO BOTÃO
function mensagem() {
    document.getElementById("texto").innerText =
        "🚀 Você desbloqueou uma nova experiência!";

    alert("Seja bem-vindo ao meu site!");
}

// EFEITO AO CARREGAR A PÁGINA
window.addEventListener("load", function() {
    console.log("Site carregado com sucesso!");
});

// EFEITO NOS LINKS DO MENU
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function() {
        console.log("Você clicou em: " + link.innerText);
    });
});

// EFEITO DE DIGITAÇÃO
const titulo = document.querySelector("h1 span");

const mensagemTitulo = "Futuro!";
let contador = 0;

function digitar() {
    if (contador < mensagemTitulo.length) {
        titulo.textContent += mensagemTitulo.charAt(contador);
        contador++;
        setTimeout(digitar, 150);
    }
}

// INICIA A ANIMAÇÃO
window.addEventListener("load", function() {
    titulo.textContent = "";
    digitar();
});
