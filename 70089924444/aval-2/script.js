
function maximizar() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
        console.log("Tela maximizada!");
    } else {
        document.exitFullscreen();
        console.log("Tela minimizada!");
    }
}

maximizar();
