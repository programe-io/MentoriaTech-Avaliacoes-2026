
const seguirBtn = document.getElementById("seguirBtn");
const mensagemBtn = document.getElementById("mensagemBtn");
const temaBtn = document.getElementById("temaBtn");

// Botão seguir
seguirBtn.addEventListener("click", () => {
    const seguindo = seguirBtn.classList.toggle("seguindo");

    seguirBtn.textContent = seguindo
        ? "Seguindo ✓"
        : "Seguir";

    seguirBtn.style.background = seguindo
        ? "#8aaf82"
        : "";
});

// Botão mensagem
mensagemBtn.addEventListener("click", () => {
    alert("Oi! Obrigada pela mensagem! 💗🐷");
});

// Alternar tema claro e escuro
temaBtn.addEventListener("click", () => {
    document.body.classList.toggle("escuro");

    const escuroAtivo =
        document.body.classList.contains("escuro");

    temaBtn.textContent = escuroAtivo ? "☀️" : "🌙";
});

// Curtir publicações
document.querySelectorAll(".curtir").forEach((botao) => {

    botao.addEventListener("click", () => {

        const contador = botao.querySelector("span");
        const curtiu = botao.classList.toggle("ativo");

        let numero = Number(contador.textContent);

        contador.textContent = curtiu
            ? numero + 1
            : numero - 1;

        botao.firstChild.textContent =
            curtiu ? "♥ " : "♡ ";
    });

});
