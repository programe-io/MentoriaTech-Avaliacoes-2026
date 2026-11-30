
function detectar() {
    const status = document.getElementById("status");

    status.textContent = "Objeto detectado na simulação!";

    setTimeout(function() {
        status.textContent = "Radar em funcionamento...";
    }, 3000);
}
