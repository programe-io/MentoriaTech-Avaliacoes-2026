
function adicionarTarefa() {
    const campoTarefa = document.getElementById("tarefa");
    const campoAssunto = document.getElementById("assunto");

    const nome = campoTarefa.value.trim();
    const assunto = campoAssunto.value;

    if (nome === "" || assunto === "") {
        alert("Digite uma tarefa e escolha um assunto!");
        return;
    }

    const lista = document.getElementById("listaTarefas");

    const item = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = nome + " - " + assunto;

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const botaoConcluir = document.createElement("button");
    botaoConcluir.textContent = "Concluir";
    botaoConcluir.className = "concluir";

    botaoConcluir.onclick = function() {
        texto.classList.toggle("concluida");

        if (texto.classList.contains("concluida")) {
            botaoConcluir.textContent = "Desfazer";
        } else {
            botaoConcluir.textContent = "Concluir";
        }
    };

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.className = "excluir";

    botaoExcluir.onclick = function() {
        item.remove();
    };

    acoes.appendChild(botaoConcluir);
    acoes.appendChild(botaoExcluir);

    item.appendChild(texto);
    item.appendChild(acoes);

    lista.appendChild(item);

    campoTarefa.value = "";
    campoAssunto.value = "";

    campoTarefa.focus();
}
