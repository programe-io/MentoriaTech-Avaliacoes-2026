
function somar() {
    let numero1 = Number(document.getElementById("n1").value);
    let numero2 = Number(document.getElementById("n2").value);

    let resultado = numero1 + numero2;

    document.getElementById("resultado").innerText =
        "Resultado: " + resultado;
}
