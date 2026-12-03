function mostrarMensagem() {
    let nome = prompt("Digite seu nome:");

    if (nome === null || nome.trim() === "") {
        document.getElementById("mensagem").textContent =
            "Você não informou seu nome!";
    } else {
        document.getElementById("mensagem").textContent =
            "Olá, " + nome + "! Seja bem-vindo ao JavaScript!";
    }

    console.log("Programa executado com sucesso!");
}