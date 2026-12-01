
const formulario = document.getElementById("formAnamnese");

const botaoImprimir = document.getElementById("imprimir");

// Salvar ficha
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!formulario.reportValidity()) {
        return;
    }

    const dados = new FormData(formulario);

    let resultado = "FICHA DE ANAMNESE\n\n";

    for (const [campo, valor] of dados.entries()) {
        resultado += `${campo}: ${valor}\n`;
    }

    // Baixar os dados em arquivo TXT
    const arquivo = new Blob(
        [resultado],
        { type: "text/plain;charset=utf-8" }
    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(arquivo);
    link.download = "ficha-anamnese.txt";

    document.body.appendChild(link);
    link.click();

    URL.revokeObjectURL(link.href);
    link.remove();

    alert("Ficha salva com sucesso!");
});

// Imprimir ficha
botaoImprimir.addEventListener("click", function() {
    window.print();
});

// Confirmar antes de limpar
formulario.addEventListener("reset", function(event) {
    const confirmar = confirm(
        "Tem certeza que deseja apagar todos os dados?"
    );

    if (!confirmar) {
        event.preventDefault();
    }
});
