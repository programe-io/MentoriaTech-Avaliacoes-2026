// Função para calcular a média
function calcularMedia(nota1, nota2) {
    let media = (nota1 + nota2) / 2;

    if (media >= 7) {
        return `Aprovado! Média: ${media}`;
    } else {
        return `Reprovado! Média: ${media}`;
    }
}

// Chamando a função
let resultado = calcularMedia(8, 6);
console.log(resultado);

// Evento de clique
document.getElementById("botao").addEventListener("click", function() {
    let nome = document.getElementById("nome").value;
    alert(`Olá, ${nome}! Seja bem-vindo!`);
});
