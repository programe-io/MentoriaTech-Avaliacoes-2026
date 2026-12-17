
function curtir(elemento) {
    let curtidas = elemento.textContent;
    let numero = Number(curtidas.match(/\d+/)[0]);

    if (curtidas.includes("♡")) {
        elemento.textContent = "♥ " + (numero + 1);
        elemento.style.color = "#ff2d55";
    } else {
        elemento.textContent = "♡ " + (numero - 1);
        elemento.style.color = "white";
    }
}
