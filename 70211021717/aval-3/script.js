
function agendar() {
    let nome = prompt("Qual é o nome do seu pet?");

    if (nome === null || nome.trim() === "") {
        alert("Por favor, informe o nome do seu pet.");
    } else {
        alert("Obrigado! " + nome +
        " foi cadastrado para solicitar um atendimento. Entre em contato para confirmar o agendamento.");
    }
}
