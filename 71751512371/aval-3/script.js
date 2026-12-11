document.getElementById('form-imc').addEventListener('submit', function(event) {
        event.preventDefault();

            // 1. Receber os dados do paciente
                const nome = document.getElementById('nome').value.trim();
                    const peso = parseFloat(document.getElementById('peso').value);
                        const altura = parseFloat(document.getElementById('altura').value);
                            const divResultado = document.getElementById('resultado');

                                // Validação simples
                                    if (!nome || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
                                            alert('Por favor, preencha todos os campos corretamente.');
                                                    return;
                                                        }

                                                            // 2. Calcular o IMC
                                                                const imc = peso / (altura * altura);

                                                                    // 3. Classificar o IMC
                                                                        let classificacao = '';
                                                                            if (imc < 18.5) {
                                                                                    classificacao = 'Abaixo do peso';
                                                                                        } else if (imc < 25) {
                                                                                                classificacao = 'Peso normal';
                                                                                                    } else if (imc < 30) {
                                                                                                            classificacao = 'Sobrepeso';
                                                                                                                } else if (imc < 35) {
                                                                                                                        classificacao = 'Obesidade Grau I';
                                                                                                                            } else if (imc < 40) {
                                                                                                                                    classificacao = 'Obesidade Grau II';
                                                                                                                                        } else {
                                                                                                                                                classificacao = 'Obesidade Grau III';
                                                                                                                                                    }

                                                                                                                                                        // 4. Exibir informações acerca do IMC do paciente
                                                                                                                                                            divResultado.innerHTML = `
                                                                                                                                                                    <strong>Paciente:</strong> ${nome}<br>
                                                                                                                                                                            <strong>IMC:</strong> ${imc.toFixed(2)} kg/m²<br>
                                                                                                                                                                                    <strong>Classificação:</strong> ${classificacao}
                                                                                                                                                                                        `;
                                                                                                                                                                                            divResultado.classList.remove('oculto');
                                                                                                                                                                                            });
                                                                                                                                                                                            
})