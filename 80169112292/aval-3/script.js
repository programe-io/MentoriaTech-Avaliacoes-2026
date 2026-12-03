
function curtir(botao) {
    const icone = botao.querySelector("i");

    if (icone.classList.contains("bx-heart")) {
        icone.classList.remove("bx-heart");
        icone.classList.add("bxs-heart");
        icone.style.color = "red";
    } else {
        icone.classList.remove("bxs-heart");
        icone.classList.add("bx-heart");
        icone.style.color = "black";
    }
}

function comentar() {
    const comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {
        alert("Comentário enviado: " + comentario);
    }
}

function adicionarStory() {
    alert("Área para adicionar um novo story!");
}

function mostrarMenu() {
    alert("Menu do Instagram aberto!");
}

console.log("Clone Instagram iniciado!");
