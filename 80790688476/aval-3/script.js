
const formulario = document.getElementById("formAnamnese");

// Salvar a ficha em arquivo JSON
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!formulario.reportValidity()) {
        return;
    }

    const dados = new FormData(formulario);
    const ficha = {};

    for (const [chave, valor] of dados.entries()) {

        if (ficha[chave]) {
            ficha[chave] += ", " + valor;
        } else {
            ficha[chave] = valor;
        }

    }

    const arquivo = new Blob(
        [JSON.stringify(ficha, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(arquivo);

    const link = document.createElement("a");
    link.href = url;
    link.download = "ficha-anamnese.json";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    alert("Ficha salva com sucesso!");
});

// Confirmar antes de limpar os dados
formulario.addEventListener("reset", function(event) {

    const confirmar = confirm(
        "Tem certeza que deseja limpar todos os campos?"
    );

    if (!confirmar) {
        event.preventDefault();
    }

});
