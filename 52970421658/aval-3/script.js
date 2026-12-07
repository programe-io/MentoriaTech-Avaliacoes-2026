function calcularIMC() {

        // Receber os dados do paciente
            let nome = document.getElementById("nome").value;
                let peso = Number(document.getElementById("peso").value);
                    let altura = Number(document.getElementById("altura").value);

                        // Verificar se os campos foram preenchidos
                            if (nome === "" || peso <= 0 || altura <= 0) {
                                    alert("Preencha todos os campos corretamente!");
                                            return;
                                                }

                                                    // Calcular o IMC
                                                        let imc = peso / (altura * altura);

                                                            // Exibir as informações
                                                                document.getElementById("resultado").innerHTML =
                                                                        "Nome do paciente: " + nome + "<br>" +
                                                                                "Peso: " + peso + " kg<br>" +
                                                                                        "Altura: " + altura + " m<br>" +
                                                                                                "IMC: " + imc.toFixed(2);
                                                                                                }
}