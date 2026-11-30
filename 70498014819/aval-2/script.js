function agendar() {
    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const servico = document.getElementById("servico").value;
    const mensagem = document.getElementById("mensagem");

    if (nome === "" || telefone === "" || servico === "") {
        mensagem.textContent = "Preencha todos os campos!";
        mensagem.style.color = "red";
        return;
    \}

    mensagem.textContent = "Agendamento solicitado com sucesso, " + nome + "!";
    mensagem.style.color = "green";

    document.getElementById("nome").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("servico").value = "";
\}$0