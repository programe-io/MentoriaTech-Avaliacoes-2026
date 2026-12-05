// ALGORITMO COMPLETO
console.log("===== SISTEMA DE CADASTRO DE ALUNOS =====");

// Variáveis
let nome;
let idade;
let nota;
let totalAlunos = 0;
let somaNotas = 0;

// Entrada de dados (repetição)
for (let i = 1; i <= 3; i++) {
    
        nome = prompt(`Digite o nome do aluno ${i}:`);
            idade = Number(prompt(`Digite a idade do aluno ${i}:`));
                nota = Number(prompt(`Digite a nota do aluno ${i}:`));

                    // Processamento
                        totalAlunos++;
                            somaNotas = somaNotas + nota;

                                // Condicional
                                    if (nota >= 7) {
                                            console.log(`${nome} está APROVADO! Nota: ${nota}`);
                                                } else {
                                                        console.log(`${nome} está REPROVADO! Nota: ${nota}`);
                                                            }
                                                            }

                                                            // Saída final
                                                            let mediaGeral = somaNotas / totalAlunos;
                                                            console.log(`\nMédia geral da turma: ${mediaGeral.toFixed(2)}`);
                                                            