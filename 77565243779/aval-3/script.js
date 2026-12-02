
// Sistema de curtidas
const curtida = document.querySelector(".acoes span");

curtida.addEventListener("click", () => {
    if (curtida.textContent === "♡") {
        curtida.textContent = "❤️";
        curtida.style.color = "red";
    } else {
        curtida.textContent = "♡";
        curtida.style.color = "black";
    }
});

// Curtidas na publicação
let totalCurtidas = 1256;

curtida.addEventListener("click", () => {
    const texto = document.querySelector("article p");
    
    if (curtida.textContent === "❤️") {
        totalCurtidas++;
    } else {
        totalCurtidas--;
    }

    texto.textContent = totalCurtidas.toLocaleString("pt-BR") + " curtidas";
});

// Comentários
const comentarios = document.querySelectorAll(".acoes span");
comentarios[1].addEventListener("click", () => {
    const comentario = prompt("Digite seu comentário:");

    if (comentario) {
        alert("Comentário publicado: " + comentario);
    }
});

// Compartilhar publicação
comentarios[2].addEventListener("click", () => {
    alert("Compartilhe esta publicação com seus amigos!");
});

// Stories
document.querySelectorAll(".stories div").forEach(story => {
    story.addEventListener("click", () => {
        alert("Você abriu este story!");
    });
});

// Pesquisar
const pesquisa = document.querySelector("header input");

pesquisa.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        alert("Pesquisando: " + pesquisa.value);
    }
});

// Mensagem inicial
console.log("Instagram Clone iniciado com sucesso!");
