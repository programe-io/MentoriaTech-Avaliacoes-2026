
function listarNaTela() {
    const lista = document.getElementById("listaTarefas");
    lista.innerHTML = "";

    tarefas.forEach((tarefa) => {
        const item = document.createElement("li");

        item.textContent =
            `Código: ${tarefa.codigo} | ${tarefa.descricao} | ` +
            `Prioridade: ${tarefa.prioridade} | Status: ${tarefa.status}`;

        lista.appendChild(item);
    });
}

document.getElementById("formTarefa").addEventListener("submit", function(event) {
    event.preventDefault();

    const descricao = document.getElementById("descricao").value;
    const prioridade = document.getElementById("prioridade").value;
    const status = document.getElementById("status").value;

    try {
        cadastrarTarefa(descricao, prioridade, status);
        listarNaTela();
        this.reset();

        alert("Tarefa cadastrada com sucesso!");
    } catch (erro) {
        alert(erro.message);
    }
});
