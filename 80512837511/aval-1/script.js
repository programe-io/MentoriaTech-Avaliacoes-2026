
// Sistema de cadastro de alunos

let nome = "caeli";
let idade = 15;
let turma = "1º Ano B";
let nota = 9.0;

// Exibir informações
console.log("=== CADASTRO ESCOLAR ===");
console.log("Nome: " + nome);
console.log("Idade: " + idade);
console.log("Turma: " + turma);
console.log("Nota: " + nota);

// Verificar aprovação
function verificarNota(nota) {
    if (nota >= 7) {
            return "Aprovado!";
                } else {
                        return "Em recuperação!";
                            }
                            }

                            // Mostrar resultado
                            let resultado = verificarNota(nota);

                            console.log("Resultado: " + resultado);

                            // Mensagem na tela
                            alert("Olá, " + nome + "! Seu resultado é: " + resultado);
