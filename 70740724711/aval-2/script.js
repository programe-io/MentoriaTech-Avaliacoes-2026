
function adicionarTarefa() {

    const campoTarefa = document.getElementById("tarefa");
    const prioridade = document.getElementById("prioridade");

    const nome = campoTarefa.value.trim();

    if (nome === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const lista = document.getElementById("listaTarefas");

    const item = document.createElement("li");

    const info = document.createElement("div");
    info.className = "info";

    const texto = document.createElement("span");
    texto.textContent = nome;

    const detalhe = document.createElement("small");
    detalhe.textContent = "Prioridade: " + prioridade.value;

    info.appendChild(texto);
    info.appendChild(detalhe);

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const concluir = document.createElement("button");
    concluir.textContent = "Concluir";

    concluir.onclick = function() {
        texto.classList.toggle("concluida");

        concluir.textContent = texto.classList.contains("concluida")
            ? "Desfazer"
            : "Concluir";
    };

    const excluir = document.createElement("button");
    excluir.textContent = "Excluir";
    excluir.className = "excluir";

    excluir.onclick = function() {
        item.remove();
    };

    acoes.appendChild(concluir);
    acoes.appendChild(excluir);

    item.appendChild(info);
    item.appendChild(acoes);

    lista.appendChild(item);

    campoTarefa.value = "";
    campoTarefa.focus();
}
