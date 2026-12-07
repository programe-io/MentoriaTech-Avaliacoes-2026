// 1. Declaração de variáveis
const nomeAluno = "Estudante";
const notas = [8.5, 7.0, 9.5];

// 2. Função para calcular a média usando laço de repetição
function calcularMedia(listaNotas) {
    let soma = 0;

        for (let i = 0; i < listaNotas.length; i++) {
                soma += listaNotas[i];
                    }

                        return soma / listaNotas.length;
                        }

                        // 3. Estrutura condicional para verificar aprovação
                        const mediaFinal = calcularMedia(notas);
                        let status = "";

                        if (mediaFinal >= 7) {
                            status = "Aprovado";
                            } else {
                                status = "Em recuperação";
                                }

                                // 4. Exibição do resultado no console
                                console.log(`Aluno: ${nomeAluno}`);
                                console.log(`Média final: ${mediaFinal.toFixed(1)}`);
                                console.log(`Situação: ${status}`);
                                