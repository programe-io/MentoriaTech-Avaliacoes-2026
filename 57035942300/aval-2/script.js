
function curtir(botao) {
    let post = botao.parentElement;
    let contador = post.querySelector("span");

    let curtidas = Number(contador.dataset.curtidas || 0);

    if (botao.dataset.curtido === "sim") {
        curtidas--;
        botao.dataset.curtido = "nao";
        botao.innerHTML = "❤️ Curtir";
    } else {
        curtidas++;
        botao.dataset.curtido = "sim";
        botao.innerHTML = "💖 Curtido";
    }

    contador.dataset.curtidas = curtidas;
    contador.innerHTML = curtidas + " curtidas";
}

function comentar(botao) {
    let post = botao.parentElement;
    let campo = post.querySelector(".comentario");
    let comentarios = post.querySelector(".comentarios");

    if (campo.value.trim() === "") {
        alert("Digite um comentário!");
        return;
    }

    let novoComentario = document.createElement("p");
    novoComentario.textContent = "💬 " + campo.value;

    comentarios.appendChild(novoComentario);
    campo.value = "";
}
