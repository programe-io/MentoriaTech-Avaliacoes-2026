
// MAXIMIZAR E RESTAURAR EDITORES
function maximizar(botao) {

    const editor = botao.closest(".editor");

    const estaMaximizado =
        editor.classList.toggle("maximizado");

    botao.setAttribute(
        "aria-pressed",
        String(estaMaximizado)
    );

    botao.textContent = estaMaximizado
        ? "Restaurar"
        : "Maximizar";

    botao.setAttribute(
        "aria-label",
        estaMaximizado
            ? "Restaurar tamanho do editor"
            : "Maximizar editor"
    );

    if (estaMaximizado) {
        editor.querySelector("textarea").focus();
    }
}


// ATUALIZAR PRÉ-VISUALIZAÇÃO
function atualizarPreview() {

    const html = document.getElementById("html").value;
    const css = document.getElementById("css").value;
    const js = document.getElementById("javascript").value;

    const preview = document.getElementById("preview");

    const documento = `
        <!DOCTYPE html>
        <html lang="pt-BR">

        <head>
            <meta charset="UTF-8">

            <meta name="viewport"
                content="width=device-width, initial-scale=1.0">

            <style>
                ${css}
            </style>
        </head>

        <body>

            ${html}

            <script>
                ${js}
            <\/script>

        </body>
        </html>
    `;

    preview.srcdoc = documento;

    document.getElementById("mensagem").textContent =
        "Pré-visualização atualizada com sucesso!";
}


// PERMITIR TAB DENTRO DOS EDITORES
document.querySelectorAll(".codigo").forEach(editor => {

    editor.addEventListener("keydown", function(event) {

        if (event.key === "Tab") {

            event.preventDefault();

            const inicio = this.selectionStart;
            const fim = this.selectionEnd;

            this.value =
                this.value.substring(0, inicio) +
                "    " +
                this.value.substring(fim);

            this.selectionStart =
            this.selectionEnd = inicio + 4;

        }

    });

});


// PRÉ-VISUALIZAÇÃO INICIAL
atualizarPreview();
