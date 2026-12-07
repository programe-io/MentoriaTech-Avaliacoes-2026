let contador = 0;

function mostrarmensagem() {
    contador++;
    document.getelementbyid("mensagem).innerhtml =
    "parabens! sua pagina foi criada com sucesso! você clicou " + contador + " vezes.";
}
function mudarcor() {
    document.body.style.backgroundcolor = "linghtgreen";
}

function limparmensagem() {
    document.getelementbyid("mensagem").innerhtml = "";
}