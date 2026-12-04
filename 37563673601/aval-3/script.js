
const formulario = document.getElementById("formAnamnese");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function(event) {

    // Impede o recarregamento da página
    event.preventDefault();

    // Verifica se o formulário é válido
    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    // Captura os dados preenchidos
    const dados = new FormData(formulario);

    const paciente = Object.fromEntries(dados.entries());

    // Exibe os dados no console
    console.log("Ficha do paciente:", paciente);

    // Mensagem de confirmação
    mensagem.textContent =
        "Ficha preenchida com sucesso!";

    alert("Ficha de anamnese preenchida com sucesso!");

});
