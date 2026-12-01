
// 🎀 INSTAGRAM BARBIE - JAVASCRIPT 🎀

// 1. CURTIR PUBLICAÇÕES
function curtir(botao) {
    const post = botao.closest(".post");
    const curtidas = post.querySelector(".curtidas");

    if (botao.innerHTML === "🤍") {
        botao.innerHTML = "❤️";
        curtidas.innerHTML = "1.251 curtidas";
        botao.style.transform = "scale(1.4)";
    } else {
        botao.innerHTML = "🤍";
        curtidas.innerHTML = "1.250 curtidas";
        botao.style.transform = "scale(1)";
    }
}

// 2. INTERAÇÃO COM STORIES
document.querySelectorAll(".story").forEach(story => {
    story.addEventListener("click", () => {
        const nome = story.querySelector("p").textContent;

        alert("💗 Você está vendo o story de " + nome + " 🎀");
    });
});

// 3. BOTÃO SEGUIR
document.querySelectorAll(".sugestao a").forEach(botao => {
    botao.addEventListener("click", () => {

        if (botao.textContent === "Seguir") {
            botao.textContent = "Seguindo";
            botao.style.color = "#999";
        } else {
            botao.textContent = "Seguir";
            botao.style.color = "#ff1493";
        }

    });
});

// 4. COMENTÁRIOS
document.querySelectorAll(".post input").forEach(input => {

    input.addEventListener("keydown", event => {

        if (event.key === "Enter" && input.value.trim() !== "") {

            const comentario = document.createElement("p");

            comentario.innerHTML =
                "<strong>Você:</strong> " +
                input.value.replace(/[&<>"']/g, letra => ({
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#39;"
                })[letra]);

            comentario.style.padding = "10px 15px";
            comentario.style.fontSize = "13px";

            input.parentElement.insertBefore(
                comentario,
                input
            );

            input.value = "";
        }

    });

});

// 5. ANIMAÇÃO DE CORAÇÕES
function criarCoracao() {

    const coracao = document.createElement("div");

    coracao.innerHTML = "💗";
    coracao.style.position = "fixed";
    coracao.style.left = Math.random() * 100 + "vw";
    coracao.style.bottom = "-30px";
    coracao.style.fontSize = "20px";
    coracao.style.pointerEvents = "none";
    coracao.style.zIndex = "9999";

    document.body.appendChild(coracao);

    let posicao = 0;

    const animacao = setInterval(() => {

        posicao += 2;

        coracao.style.bottom = posicao + "px";
        coracao.style.opacity =
            1 - posicao / window.innerHeight;

        if (posicao > window.innerHeight) {
            clearInterval(animacao);
            coracao.remove();
        }

    }, 30);
}

setInterval(criarCoracao, 2500);

// 6. MENSAGEM DE BOAS-VINDAS
console.log("🎀 Instagram Barbie iniciado!");
console.log("💖 Espalhe amor e brilho!");
