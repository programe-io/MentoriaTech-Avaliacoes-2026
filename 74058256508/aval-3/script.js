function calcularIMC(){

        let nome = document.getElementById("nome").value;
            let peso = parseFloat(document.getElementById("peso").value);
                let altura = parseFloat(document.getElementById("altura").value);

                    if(nome === "" || peso <= 0 || altura <= 0){
                            alert("Preencha todos os campos corretamente!");
                                    return;
                                        }

                                            let imc = peso / (altura * altura);
                                                let classificacao = "";

                                                    if(imc < 18.5){
                                                            classificacao = "Abaixo do peso";
                                                                }else if(imc < 25){
                                                                        classificacao = "Peso normal";
                                                                            }else if(imc < 30){
                                                                                    classificacao = "Sobrepeso";
                                                                                        }else if(imc < 35){
                                                                                                classificacao = "Obesidade Grau I";
                                                                                                    }else if(imc < 40){
                                                                                                            classificacao = "Obesidade Grau II";
                                                                                                                }else{
                                                                                                                        classificacao = "Obesidade Grau III";
                                                                                                                            }

                                                                                                                                document.getElementById("resultado").innerHTML =
                                                                                                                                    `<h2>Resultado</h2>
                                                                                                                                        <p><strong>Paciente:</strong> ${nome}</p>
                                                                                                                                            <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>
                                                                                                                                                <p><strong>Classificação:</strong> ${classificacao}</p>`;
                                                                                                                                                }
}