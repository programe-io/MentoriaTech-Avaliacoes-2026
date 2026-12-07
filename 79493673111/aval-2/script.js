
function atualizarRelogio() {
    const agora = new Date();

    const hora = agora.toLocaleTimeString("pt-BR");

    document.getElementById("hora").textContent = hora;
}

setInterval(atualizarRelogio, 1000);

atualizarRelogio();

function saudar() {
    document.getElementById("resultado").textContent =
        "🚀 Você está explorando o Tech World!";
}

document.getElementById("tema").addEventListener("click", function() {
    document.body.classList.toggle("escuro");

    if (document.body.classList.contains("escuro")) {
        this.textContent = "☀️ Mudar tema";
    } else {
        this.textContent = "🌙 Mudar tema";
    }
});
