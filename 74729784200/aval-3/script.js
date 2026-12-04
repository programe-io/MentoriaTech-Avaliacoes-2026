
const formulario = document.getElementById("formAnamnese");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const campos = formulario.querySelectorAll(
        "input, select, textarea"
    );

    const dados = {};

    campos.forEach(campo => {
        dados[campo.id] = campo.value;
    });

    // Salvar os dados no navegador
    let fichas = JSON.parse(
        localStorage.getItem("fichasAnamnese")
    ) || [];

    fichas.push(dados);

    localStorage.setItem(
        "fichasAnamnese",
        JSON.stringify(fichas)
    );

    mensagem.textContent = "Ficha salva com sucesso!";

    formulario.reset();

    setTimeout(() => {
        mensagem.textContent = "";
    }, 4000);

});

// Limpar mensagem ao reiniciar formulário
formulario.addEventListener("reset", function() {
    mensagem.textContent = "";
});
