
function pedir(nome, preco) {
    document.getElementById("resultado").innerHTML =
        "Você pediu: " + nome +
        " | Total: R$ " + preco.toFixed(2);
        
    alert("Pedido realizado com sucesso!");
}
