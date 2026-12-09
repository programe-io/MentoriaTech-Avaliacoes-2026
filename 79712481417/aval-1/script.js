
// Criando estrelas de glitter
const glitter = document.getElementById("glitter");

for (let i = 0; i < 70; i++) {

    const estrela = document.createElement("span");

    estrela.classList.add("star");
    estrela.innerHTML = "✦";

    estrela.style.left = Math.random() * 100 + "%";
    estrela.style.top = Math.random() * 100 + "%";

    estrela.style.fontSize =
        (Math.random() * 15 + 5) + "px";

    estrela.style.animationDelay =
        Math.random() * 3 + "s";

    glitter.appendChild(estrela);
}

// Botão interativo
function mostrarMensagem() {

    document.getElementById("mensagem").innerHTML =
        "💜 Believe in yourself! Never Say Never! ✨";

}
