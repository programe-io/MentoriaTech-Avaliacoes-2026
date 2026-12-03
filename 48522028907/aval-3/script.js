
// Mostrar mensagem
function mostrarMensagem() {
    alert("Bem-vindo ao Mundo Invertido! 🔴");
}

// Mudar a cor de fundo
function mudarTema() {
    document.body.style.backgroundColor = "#400000";
}

// Voltar à cor original
function voltarTema() {
    document.body.style.backgroundColor = "#080808";
}

// Mostrar personagens
function mostrarPersonagens() {
    document.getElementById("personagens").innerHTML =
    "Eleven, Mike, Dustin, Lucas, Will e Max!";
}

// Efeito nos desenhos
function destacarDesenhos() {
    let desenhos = document.querySelectorAll(".item");

    desenhos.forEach(function(item) {
        item.style.transform = "scale(1.08)";
        item.style.boxShadow = "0 0 25px red";
    });
}

// Restaurar desenhos
function restaurarDesenhos() {
    let desenhos = document.querySelectorAll(".item");

    desenhos.forEach(function(item) {
        item.style.transform = "scale(1)";
        item.style.boxShadow = "none";
    });
}
