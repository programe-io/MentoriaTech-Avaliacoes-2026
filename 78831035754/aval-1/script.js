
// MENSAGEM DE BOAS-VINDAS
function boasVindas() {
    alert("Bem-vindo ao meu site! 🚀");
}

// ALTERAR TEXTO
function mudarTexto() {
    const titulo = document.getElementById("titulo");

    titulo.innerHTML = "JavaScript funcionando! 🔥";
    titulo.style.color = "#00eaff";
}

// RELÓGIO EM TEMPO REAL
function atualizarRelogio() {
    const relogio = document.getElementById("relogio");

    if (relogio) {
        const agora = new Date();

        relogio.innerHTML = agora.toLocaleTimeString("pt-BR");
    }
}

setInterval(atualizarRelogio, 1000);

// CONTADOR DE CLIQUES
let contador = 0;

function contarCliques() {
    contador++;

    document.getElementById("contador").innerHTML =
        "Cliques: " + contador;
}

// MODO ESCURO
function modoEscuro() {
    document.body.classList.toggle("dark-mode");
}

// MOSTRAR DATA
function mostrarData() {
    const data = new Date();

    alert("Data atual: " + data.toLocaleDateString("pt-BR"));
}

console.log("Sistema JavaScript iniciado com sucesso! 🚀");
