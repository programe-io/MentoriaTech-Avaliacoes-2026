
let nome = "Aluno";
const curso = "Lógica de Programação";

function mostrarMensagem() {
    let mensagem = `Olá, ${nome}! Seja bem-vindo ao curso de ${curso}!`;

    console.log(mensagem);

    document.getElementById("mensagem").textContent = mensagem;
}
