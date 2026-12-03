
function adicionarTarefa() {
    let campo = document.getElementById("tarefa");
    let lista = document.getElementById("lista");

    let texto = campo.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    let item = document.createElement("li");

    item.textContent = texto;

    item.onclick = function() {
        item.remove();
    };

    lista.appendChild(item);

    campo.value = "";
}
