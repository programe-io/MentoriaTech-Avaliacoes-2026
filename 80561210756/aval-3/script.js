
function adicionar() {
    let tarefa = document.getElementById("tarefa").value;

    if (tarefa === "") {
        alert("Digite uma tarefa!");
    } else {
        let item = document.createElement("li");

        item.textContent = tarefa;

        document.getElementById("lista").appendChild(item);

        document.getElementById("tarefa").value = "";
    }
}
