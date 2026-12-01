
function mensagem() {
    alert("Seja bem-vindo ao Blog do Raylson! ⚽🔥");
}

let votos = 0;

function votar() {
    votos++;

    const resultado = document.getElementById("resultado");

    resultado.innerHTML =
        "⚽ Obrigado por participar! " +
        votos + " voto(s) nesta sessão. ❤️";
}

console.log("Blog do Raylson carregado com sucesso!");
