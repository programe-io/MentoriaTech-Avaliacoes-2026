
function calcular(operacao) {

    const numero1 = parseFloat(
        document.getElementById("numero1").value
    );

    const numero2 = parseFloat(
        document.getElementById("numero2").value
    );

    const resultado = document.getElementById("resultado");

    if (isNaN(numero1) || isNaN(numero2)) {
        resultado.textContent = "Digite os dois números!";
        return;
    }

    let total;

    switch (operacao) {

        case "+":
            total = numero1 + numero2;
            break;

        case "-":
            total = numero1 - numero2;
            break;

        case "*":
            total = numero1 * numero2;
            break;

        case "/":
            if (numero2 === 0) {
                resultado.textContent = "Não é possível dividir por zero!";
                return;
            }

            total = numero1 / numero2;
            break;
    }

    resultado.textContent = "Resultado: " + total;
}

function limpar() {

    document.getElementById("numero1").value = "";

    document.getElementById("numero2").value = "";

    document.getElementById("resultado").textContent = "Resultado: 0";

}
