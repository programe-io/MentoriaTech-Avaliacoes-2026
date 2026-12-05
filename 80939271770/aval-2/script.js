// Algoritmo: Cálculo da Média Escolar

// Entrada de dados
let nota1 = Number(prompt("Digite a primeira nota:"));
let nota2 = Number(prompt("Digite a segunda nota:"));

// Processamento
let media = (nota1 + nota2) / 2;

// Saída
if (media >= 7) {
    alert(`Média = ${media.toFixed(1)}\n✅ APROVADO`);
    } else {
        alert(`Média = ${media.toFixed(1)}\n❌ REPROVADO`);
        }
        