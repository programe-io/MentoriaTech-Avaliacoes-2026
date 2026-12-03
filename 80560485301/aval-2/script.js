
function cadastrar() {
    let nome = document.getElementById("nome").value;

    if (nome === "") {
        alert("Digite o nome!");
        return;
    }

    let lista = document.getElementById("lista");

    let item = document.createElement("li");

    item.textContent = nome;

    lista.appendChild(item);

    document.getElementById("nome").value = "";
}

function adicionarMeta() {
    let meta = document.getElementById("meta").value;

    if (meta === "") {
        alert("Digite uma meta!");
        return;
    }

    let lista = document.getElementById("metas");

    let item = document.createElement("li");

    item.textContent = meta;

    lista.appendChild(item);

    document.getElementById("meta").value = "";
}
