
document.addEventListener("DOMContentLoaded", function () {

    const campo = document.getElementById("tarefa");
    const botao = document.getElementById("adicionar");
    const lista = document.getElementById("lista");
    const contador = document.getElementById("contador");

    let tarefas = [];

    function mostrarTarefas() {
        lista.innerHTML = "";

        tarefas.forEach(function (tarefa, indice) {

            const item = document.createElement("li");

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = tarefa.concluida;

            checkbox.addEventListener("change", function () {
                tarefas[indice].concluida = checkbox.checked;
                mostrarTarefas();
            });

            const texto = document.createElement("span");
            texto.textContent = tarefa.nome;

            if (tarefa.concluida) {
                texto.style.textDecoration = "line-through";
            }

            const excluir = document.createElement("button");
            excluir.textContent = "Excluir";

            excluir.addEventListener("click", function () {
                tarefas.splice(indice, 1);
                mostrarTarefas();
            });

            item.appendChild(checkbox);
            item.appendChild(texto);
            item.appendChild(excluir);

            lista.appendChild(item);
        });

        contador.textContent = tarefas.length + " tarefas";
    }

    botao.addEventListener("click", function () {

        const nome = campo.value.trim();

        if (nome === "") {
            alert("Digite uma tarefa!");
            return;
        }

        tarefas.push({
            nome: nome,
            concluida: false
        });

        campo.value = "";

        mostrarTarefas();
    });

    campo.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter") {
            botao.click();
        }
    });

    mostrarTarefas();

});
