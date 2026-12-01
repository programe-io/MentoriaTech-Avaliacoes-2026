
// FUNÇÃO PARA AGENDAR HORÁRIO
function agendar() {

    let nome = prompt("Digite seu nome:");

    if (nome === null || nome.trim() === "") {
        alert("Por favor, informe seu nome!");
        return;
    }

    let servico = prompt(
        "Qual serviço deseja agendar?\n" +
        "1 - Corte Masculino\n" +
        "2 - Barba\n" +
        "3 - Corte + Barba\n" +
        "4 - Sobrancelha"
    );

    if (servico === null || servico.trim() === "") {
        alert("Agendamento cancelado.");
        return;
    }

    alert(
        "Olá, " + nome + "!\n\n" +
        "Seu pedido de agendamento foi recebido!\n" +
        "A BARBER KING agradece sua preferência."
    );

    console.log("Nome: " + nome);
    console.log("Serviço escolhido: " + servico);
}

// MENSAGEM DE BOAS-VINDAS
window.onload = function() {
    console.log("Bem-vindo à BARBER KING!");
};
