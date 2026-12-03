function mostrarMensagem() {
    alert("Bem-vindo ao meu site escolar!");
}

function mudarCor() {
    document.body.style.backgroundColor = "#dbeafe";
}

function mostrarData() {
    let hoje = new Date();
    alert("Data de hoje: " + hoje.toLocaleDateString("pt-BR"));
}