
const campo = document.getElementById("tarefa");
const botao = document.getElementById("adicionar");
const lista = document.getElementById("lista");

function adicionarTarefa() {
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa primeiro!");
        return;
    }

    const item = document.createElement("li");

    const nome = document.createElement("span");
    nome.textContent = texto;

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const concluir = document.createElement("button");
    concluir.textContent = "Concluir";

    concluir.addEventListener("click", function() {
        item.classList.toggle("concluida");
    });

    const excluir = document.createElement("button");
    excluir.textContent = "Excluir";
    excluir.className = "excluir";

    excluir.addEventListener("click", function() {
        item.remove();
    });

    acoes.appendChild(concluir);
    acoes.appendChild(excluir);

    item.appendChild(nome);
    item.appendChild(acoes);

    lista.appendChild(item);

    campo.value = "";
    campo.focus();
}

botao.addEventListener("click", adicionarTarefa);

campo.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        adicionarTarefa();
    }
});
