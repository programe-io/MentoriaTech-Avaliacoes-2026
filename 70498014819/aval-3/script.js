function fazerPedido() {
    const nome = document.getElementById("nome").value.trim();
    const fruta = document.getElementById("fruta").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const mensagem = document.getElementById("mensagem");

    if (nome === "" || fruta === "" || quantidade <= 0) {
        mensagem.textContent = "Preencha todos os campos corretamente!";
        mensagem.style.color = "red";
        return;
    \}

    mensagem.textContent = "Pedido realizado com sucesso, " + nome + "! Fruta: " + fruta + ". Quantidade: " + quantidade + " kg.";
    mensagem.style.color = "green";

    document.getElementById("nome").value = "";
    document.getElementById("fruta").value = "";
    document.getElementById("quantidade").value = "";
\}$0