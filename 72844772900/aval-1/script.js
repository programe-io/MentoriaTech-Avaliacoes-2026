
function calcular(operador) {

    let n1 = Number(document.getElementById("numero1").value);
        let n2 = Number(document.getElementById("numero2").value);

            let resultado;

                if (
                        document.getElementById("numero1").value === "" ||
                                document.getElementById("numero2").value === ""
                                    ) {
                                            alert("Digite os dois números!");
                                                    return;
                                                        }

                                                            switch (operador) {

                                                                    case "+":
                                                                                resultado = n1 + n2;
                                                                                            break;

                                                                                                    case "-":
                                                                                                                resultado = n1 - n2;
                                                                                                                            break;

                                                                                                                                    case "*":
                                                                                                                                                resultado = n1 * n2;
                                                                                                                                                            break;

                                                                                                                                                                    case "/":
                                                                                                                                                                                resultado = n1 / n2;
                                                                                                                                                                                            break;

                                                                                                                                                                                                    case "%":
                                                                                                                                                                                                                resultado = n1 % n2;
                                                                                                                                                                                                                            break;

                                                                                                                                                                                                                                    case "**":
                                                                                                                                                                                                                                                resultado = n1 ** n2;
                                                                                                                                                                                                                                                            break;
                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                    document.getElementById("resultado").innerHTML =
                                                                                                                                                                                                                                                                            resultado;
                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                            function limpar() {
                                                                                                                                                                                                                                                                                document.getElementById("numero1").value = "";
                                                                                                                                                                                                                                                                                    document.getElementById("numero2").value = "";
                                                                                                                                                                                                                                                                                        document.getElementById("resultado").innerHTML = "0";
                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                        