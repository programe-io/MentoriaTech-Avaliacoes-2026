
const formulario = document.getElementById("formAnamnese");
const mensagem = document.getElementById("mensagem");

// Preencher a data atual automaticamente
document.querySelector('[name="dataAtendimento"]').value =
    new Date().toISOString().split("T")[0];

// Salvar e validar ficha
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    const dados = new FormData(formulario);
    const ficha = {};

    dados.forEach((valor, chave) => {
        ficha[chave] = valor;
    });

    // Armazenamento local do navegador
    try {
        localStorage.setItem(
            "fichaAnamnese",
            JSON.stringify(ficha)
        );

        mensagem.textContent =
            "Ficha salva com sucesso!";

    } catch (erro) {
        mensagem.textContent =
            "Não foi possível salvar a ficha.";
    }
});

// Recuperar ficha salva
window.addEventListener("DOMContentLoaded", function() {
    try {
        const fichaSalva = localStorage.getItem("fichaAnamnese");

        if (fichaSalva) {
            const ficha = JSON.parse(fichaSalva);

            Object.keys(ficha).forEach(chave => {
                const campo = formulario.elements.namedItem(chave);

                if (campo) {
                    campo.value = ficha[chave];
                }
            });
        }
    } catch (erro) {
        console.error("Erro ao recuperar ficha:", erro);
    }
});

// Imprimir ou salvar em PDF
function imprimirFicha() {
    window.print();
}

// Limpar mensagem ao resetar
formulario.addEventListener("reset", function() {
    mensagem.textContent = "";

    setTimeout(() => {
        document.querySelector('[name="dataAtendimento"]').value =
            new Date().toISOString().split("T")[0];
    }, 0);
});
