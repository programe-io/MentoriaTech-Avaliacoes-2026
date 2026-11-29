
const nome = document.getElementById("nome");
const peso = document.getElementById("peso");
const altura = document.getElementById("altura");
const btCalcular = document.getElementById("btCalcular");
const resultado = document.getElementById("resultado");

btCalcular.onclick = Calcular;

function Calcular() {
    if (nome.value == "" || peso.value == "" || altura.value == "") {
            alert("Preencha todos os campos!");
                    return;
                        }

                            if (Number(peso.value) <= 0 || Number(altura.value) <= 0) {
                                    alert("Digite valores válidos!");
                                            return;
                                                }

                                                    let imc = Number(peso.value) / (Number(altura.value) * Number(altura.value));

                                                        resultado.innerHTML = 
                                                                "Paciente: " + nome.value + "<br>" +
                                                                        "IMC calculado: " + imc.toFixed(2);
                                                                        }
                                                                        