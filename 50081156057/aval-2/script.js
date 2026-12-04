function atualizarData() {
    const data = new Date();

    const dataFormatada = data.toLocaleString("pt-BR");

    const elemento = document.getElementById("data-atual");

    if (elemento) {
        elemento.textContent = "Última atualização: " + dataFormatada;
    }
}

document.addEventListener("DOMContentLoaded", atualizarData);