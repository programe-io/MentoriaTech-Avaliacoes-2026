
// Função para imprimir ou salvar em PDF
function imprimir() {

    const form = document.getElementById("formAnamnese");

    // Verifica os campos obrigatórios
    if (!form.reportValidity()) {
        return;
    }

    // Abre a janela de impressão
    window.print();

}

// Preenche automaticamente a data do atendimento
document.addEventListener("DOMContentLoaded", function() {

    const campoData = document.querySelector(
        '[name="dataAtendimento"]'
    );

    const hoje = new Date();

    const ano = hoje.getFullYear();

    const mes = String(
        hoje.getMonth() + 1
    ).padStart(2, "0");

    const dia = String(
        hoje.getDate()
    ).padStart(2, "0");

    campoData.value = `${ano}-${mes}-${dia}`;

});
