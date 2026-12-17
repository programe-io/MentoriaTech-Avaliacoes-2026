
// SISTEMA DE CURTIDAS
const botoesCurtir = document.querySelectorAll(".curtir");

botoesCurtir.forEach(botao => {
    botao.addEventListener("click", () => {
        const contador = botao.querySelector("span");
        let quantidade = Number(contador.textContent);

        if (botao.classList.contains("liked")) {
            quantidade--;
            botao.classList.remove("liked");
            botao.firstChild.textContent = "♡ ";
        } else {
            quantidade++;
            botao.classList.add("liked");
            botao.firstChild.textContent = "♥ ";
        }

        contador.textContent = quantidade;
    });
});

// SISTEMA DE COMENTÁRIOS
const botoesComentar = document.querySelectorAll(".comentar");

botoesComentar.forEach(botao => {
    botao.addEventListener("click", () => {
        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {
            alert("Comentário registrado: " + comentario);
        }
    });
});

// MENSAGEM DE BOAS-VINDAS
console.log("Bem-vindo ao Instagram do Pedro Henrique!");
