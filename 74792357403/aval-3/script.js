
function calcularIMC() {

    let nome = document.getElementById("nome").value.trim();
        let idade = Number(document.getElementById("idade").value);
            let altura = Number(document.getElementById("altura").value);
                let peso = Number(document.getElementById("peso").value);
                    let sexo = document.getElementById("sexo").value;

                        if (!nome || !idade || !altura || !peso || !sexo ||
                                idade <= 0 || altura <= 0 || peso <= 0) {

                                        alert("Preencha todos os campos corretamente!");
                                                return;
                                                    }

                                                        let imc = peso / (altura * altura);

                                                            document.getElementById("rNome").textContent = nome;
                                                                document.getElementById("rIdade").textContent = idade + " anos";
                                                                    document.getElementById("rAltura").textContent = altura + " m";
                                                                        document.getElementById("rPeso").textContent = peso + " kg";
                                                                            document.getElementById("rIMC").textContent = imc.toFixed(2);

                                                                                let classificacao;

                                                                                    if (idade < 18) {

                                                                                            classificacao =
                                                                                                    "Avaliação por idade e sexo necessária. Consulte as curvas de crescimento.";

                                                                                                        } else {

                                                                                                                if (imc < 18.5) {
                                                                                                                            classificacao = "Abaixo do peso";

                                                                                                                                    } else if (imc < 25) {
                                                                                                                                                classificacao = "Peso adequado";

                                                                                                                                                        } else if (imc < 30) {
                                                                                                                                                                    classificacao = "Sobrepeso";

                                                                                                                                                                            } else if (imc < 35) {
                                                                                                                                                                                        classificacao = "Obesidade grau I";

                                                                                                                                                                                                } else if (imc < 40) {
                                                                                                                                                                                                            classificacao = "Obesidade grau II";

                                                                                                                                                                                                                    } else {
                                                                                                                                                                                                                                classificacao = "Obesidade grau III";
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                document.getElementById("classificacao").textContent =
                                                                                                                                                                                                                                                    classificacao;

                                                                                                                                                                                                                                                        document.getElementById("resultado").style.display = "block";
                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                        function limpar() {

                                                                                                                                                                                                                                                            document.getElementById("nome").value = "";
                                                                                                                                                                                                                                                                document.getElementById("idade").value = "";
                                                                                                                                                                                                                                                                    document.getElementById("altura").value = "";
                                                                                                                                                                                                                                                                        document.getElementById("peso").value = "";
                                                                                                                                                                                                                                                                            document.getElementById("sexo").value = "";

                                                                                                                                                                                                                                                                                document.getElementById("resultado").style.display = "none";
                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                