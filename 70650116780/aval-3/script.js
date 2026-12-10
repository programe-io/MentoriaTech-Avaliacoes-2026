
function calcularIMC() {

    let nome = document.getElementById("nome").value;
        let peso = Number(document.getElementById("peso").value);
            let altura = Number(document.getElementById("altura").value);

                if (nome.trim() === "" || peso <= 0 || altura <= 0) {
                        alert("Preencha todos os campos corretamente!");
                                return;
                                    }

                                        let imc = peso / (altura * altura);

                                            let resultado = "";

                                                if (imc < 18.5) {
                                                        resultado = "Abaixo do peso";
                                                            } 
                                                                else if (imc < 25) {
                                                                        resultado = "Peso adequado";
                                                                            } 
                                                                                else if (imc < 30) {
                                                                                        resultado = "Sobrepeso";
                                                                                            } 
                                                                                                else {
                                                                                                        resultado = "Obesidade";
                                                                                                            }

                                                                                                                document.getElementById("resultado").innerHTML =
                                                                                                                        "Nome do paciente: " + nome +
                                                                                                                                "<br> Peso: " + peso + " kg" +
                                                                                                                                        "<br> Altura: " + altura + " m" +
                                                                                                                                                "<br> IMC: " + imc.toFixed(2) +
                                                                                                                                                        "<br> Classificação: " + resultado;
                                                                                                                                                        }
                                                                                                                                                        