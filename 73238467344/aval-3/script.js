
function adicionarTarefa() {
    const campo = document.getElementById("tarefa");
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const lista = document.getElementById("lista");
    const item = document.createElement("li");

    item.textContent = texto;

    item.onclick = function() {
        item.classList.toggle("concluida");
    };

    lista.appendChild(item);

    campo.value = "";
    campo.focus();
}
