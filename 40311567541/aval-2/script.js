
function adicionar() {

    let tarefa = document.getElementById("tarefa").value;

    if (tarefa === "") {
        alert("Digite uma tarefa!");
        return;
    }

    let lista = document.getElementById("lista");

    let item = document.createElement("li");

    item.textContent = tarefa;

    // Marcar como concluída
    item.onclick = function() {
        item.classList.toggle("concluida");
    };

    // Botão excluir
    let excluir = document.createElement("button");

    excluir.textContent = "Excluir";

    excluir.onclick = function(event) {
        event.stopPropagation();
        item.remove();
    };

    item.appendChild(excluir);

    lista.appendChild(item);

    document.getElementById("tarefa").value = "";

}
