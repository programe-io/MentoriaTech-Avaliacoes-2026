
function calcular() {
    let nome = document.getElementById("nome").value;
        let peso = Number(document.getElementById("peso").value);
            let altura = Number(document.getElementById("altura").value);

                if (!nome || peso <= 0 || altura <= 0) {
                        alert("Preencha os dados corretamente!");
                                return;
                                    }

                                        let imc = peso / (altura * altura);

                                            document.getElementById("resultado").innerHTML = `
                                                    <h3>Resultado</h3>
                                                            Paciente: ${nome}<br>
                                                                    IMC: ${imc.toFixed(2)}
                                                                        `;
                                                                        }
                                                                        