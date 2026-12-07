// Pegar elementos da página
const formulario = document.getElementById('formulario');
const resultado = document.getElementById('resultado');

// Quando o formulário for enviado
formulario.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita recarregar a página

        // Pegar os valores digitados
            const nome = document.getElementById('nome').value;
                const peso = parseFloat(document.getElementById('peso').value);
                    const altura = parseFloat(document.getElementById('altura').value);

                        // Calcular o IMC
                            const imc = (peso / (altura * altura)).toFixed(2);

                                // Determinar a classificação
                                    let classificacao = '';
                                        let cor = '';

                                            if (imc < 18.5) {
                                                    classificacao = '⚠️ Você está abaixo do peso. Cuide da sua alimentação!';
                                                            cor = '#f39c12';
                                                                } else if (imc < 25) {
                                                                        classificacao = '✅ Parabéns! Você está com o peso ideal!';
                                                                                cor = '#27ae60';
                                                                                    } else if (imc < 30) {
                                                                                            classificacao = '⚠️ Você está com sobrepeso. Fique atento!';
                                                                                                    cor = '#f39c12';
                                                                                                        } else if (imc < 35) {
                                                                                                                classificacao = '⚠️ Obesidade Grau I. Procure se cuidar melhor!';
                                                                                                                        cor = '#e67e22';
                                                                                                                            } else if (imc < 40) {
                                                                                                                                    classificacao = '⚠️ Obesidade Grau II. Consulte um médico!';
                                                                                                                                            cor = '#e74c3c';
                                                                                                                                                } else {
                                                                                                                                                        classificacao = '⚠️ Obesidade Grau III. Procure ajuda médica urgente!';
                                                                                                                                                                cor = '#c0392b';
                                                                                                                                                                    }

                                                                                                                                                                        // Exibir os resultados na tela
                                                                                                                                                                            document.getElementById('exibeNome').textContent = nome;
                                                                                                                                                                                document.getElementById('exibeIMC').textContent = imc;
                                                                                                                                                                                    
                                                                                                                                                                                        const pClassificacao = document.getElementById('classificacao');
                                                                                                                                                                                            pClassificacao.textContent = classificacao;
                                                                                                                                                                                                pClassificacao.style.color = cor;
                                                                                                                                                                                                    pClassificacao.style.fontWeight = 'bold';

                                                                                                                                                                                                        // Mostrar a caixa de resultado
                                                                                                                                                                                                            resultado.classList.remove('oculto');
                                                                                                                                                                                                            });
                                                                                                                                                                                                            