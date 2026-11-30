function agendar() {
    const nome = document.getElementById("nome").value;
    const servico = document.getElementById("servico").value;
    const mensagem = document.getElementById("mensagem");

    if (nome.trim() === "" || servico.trim() === "") {
        mensagem.textContent = "Preencha todos os campos!";
        mensagem.style.color = "red";
    \} else {
        mensagem.textContent = "Agendamento solicitado com sucesso, " + nome + "!";
        mensagem.style.color = "green";
    \}
\}$0