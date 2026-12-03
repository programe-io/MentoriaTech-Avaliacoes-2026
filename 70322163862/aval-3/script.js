
// RELÓGIO DIGITAL

function atualizarRelogio() {

    const agora = new Date();

    const hora = agora.toLocaleTimeString("pt-BR");

    const data = agora.toLocaleDateString("pt-BR");

    document.getElementById("hora").innerHTML = hora;

    document.getElementById("data").innerHTML = data;
}

// ATUALIZAR A CADA SEGUNDO
setInterval(atualizarRelogio, 1000);

// EXECUTAR IMEDIATAMENTE
atualizarRelogio();
