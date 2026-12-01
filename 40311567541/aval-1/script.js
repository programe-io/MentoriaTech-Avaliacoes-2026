
function adicionar() {

    let produto = document.getElementById("produto").value;

    let quantidade = document.getElementById("quantidade").value;

    if (produto === "" || quantidade === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let lista = document.getElementById("lista");

    let item = document.createElement("li");

    item.innerHTML = produto + " - Quantidade: " + quantidade;

    lista.appendChild(item);

    document.getElementById("produto").value = "";
    document.getElementById("quantidade").value = "";

}
