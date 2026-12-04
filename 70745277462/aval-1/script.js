
const campoTarefa = document.getElementById("tarefa");
const botaoAdicionar = document.getElementById("adicionar");
const lista = document.getElementById("lista");
const mensagem = document.getElementById("mensagem");

botaoAdicionar.addEventListener("click", function() {

    const texto = campoTarefa.value.trim();

    if (texto === "") {
        mensagem.textContent = "Digite uma tarefa!";
        return;
    }

    const item = document.createElement("li");

    const nome = document.createElement("span");
    nome.textContent = texto;

    const botaoConcluir = document.createElement("button");
    botaoConcluir.textContent = "Concluir";

    botaoConcluir.addEventListener("click", function() {
        nome.classList.toggle("concluida");
    });

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";

    botaoExcluir.addEventListener("click", function() {
        item.remove();
    });

    item.appendChild(nome);
    item.appendChild(botaoConcluir);
    item.appendChild(botaoExcluir);

    lista.appendChild(item);

    campoTarefa.value = "";
    mensagem.textContent = "Tarefa adicionada com sucesso!";
});
