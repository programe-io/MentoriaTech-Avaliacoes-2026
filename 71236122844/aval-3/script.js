function calcularIMC(){

        // Recebendo os dados do paciente
            let nome = document.getElementById("nome").value;
                let peso = Number(document.getElementById("peso").value);
                    let altura = Number(document.getElementById("altura").value);

                        // Validando os dados
                            if(nome.trim() === ""){
                                    alert("Digite o nome do paciente");
                                            return;
                                                }

                                                    if(peso <= 0 || altura <= 0 || !Number.isFinite(peso) || !Number.isFinite(altura)){
                                                            alert("Digite um peso e uma altura válidos");
                                                                    return;
                                                                        }

                                                                            // Calculando o IMC
                                                                                let imc = peso / (altura * altura);

                                                                                    // Identificando a classificação para adultos
                                                                                        let classificacao;

                                                                                            if(imc < 18.5){
                                                                                                    classificacao = "Abaixo do peso";
                                                                                                        }
                                                                                                            else if(imc < 25){
                                                                                                                    classificacao = "Peso adequado";
                                                                                                                        }
                                                                                                                            else if(imc < 30){
                                                                                                                                    classificacao = "Sobrepeso";
                                                                                                                                        }
                                                                                                                                            else if(imc < 35){
                                                                                                                                                    classificacao = "Obesidade grau I";
                                                                                                                                                        }
                                                                                                                                                            else if(imc < 40){
                                                                                                                                                                    classificacao = "Obesidade grau II";
                                                                                                                                                                        }
                                                                                                                                                                            else{
                                                                                                                                                                                    classificacao = "Obesidade grau III";
                                                                                                                                                                                        }

                                                                                                                                                                                            // Exibindo as informações do paciente
                                                                                                                                                                                                let resultado = document.getElementById("resultado");

                                                                                                                                                                                                    resultado.className = "resultado";

                                                                                                                                                                                                        resultado.innerHTML = `
                                                                                                                                                                                                                <h3>Resultado do Paciente</h3>

                                                                                                                                                                                                                        <p><strong>Nome:</strong> ${nome}</p>

                                                                                                                                                                                                                                <p><strong>Peso:</strong> ${peso} KG</p>

                                                                                                                                                                                                                                        <p><strong>Altura:</strong> ${altura} M</p>

                                                                                                                                                                                                                                                <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>

                                                                                                                                                                                                                                                        <p><strong>Classificação:</strong> ${classificacao}</p>

                                                                                                                                                                                                                                                                <small>
                                                                                                                                                                                                                                                                            Classificação de referência para adultos.
                                                                                                                                                                                                                                                                                        Para crianças e adolescentes, a interpretação
                                                                                                                                                                                                                                                                                                    depende da idade e do sexo.
                                                                                                                                                                                                                                                                                                            </small>
                                                                                                                                                                                                                                                                                                                `;
                                                                                                                                                                                                                                                                                                                }
