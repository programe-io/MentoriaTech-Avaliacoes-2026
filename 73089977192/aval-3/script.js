// Selecionando os elementos
const formulario = document.getElementById("formAnamnese");
const mensagem = document.getElementById("mensagem");

// Evento de envio do formulário
formulario.addEventListener("submit", function(event) {

    // Impede o recarregamento da página
    event.preventDefault();

    // Capturando o nome do paciente
    const nome = document.getElementById("nome").value;

    // Capturando a data de nascimento
    const nascimento = document.getElementById("nascimento").value;

    // Capturando a queixa principal
    const queixa = document.getElementById("queixa").value;

    // Verificando se os campos estão preenchidos
    if (nome === "" || nascimento === "" || queixa === "") {

        mensagem.style.color = "red";

        mensagem.innerHTML = "Por favor, preencha os campos obrigatórios.";

        return;
    }

    // Exibindo mensagem de sucesso
    mensagem.style.color = "green";

    mensagem.innerHTML = `
        ✅ Cadastro realizado com sucesso!<br><br>
        Paciente: ${nome}<br>
        Data de nascimento: ${nascimento}<br>
        A ficha foi preenchida corretamente.
    `;

    // Exibindo informações no console
    console.log("Ficha de Anamnese");
    console.log("Paciente:", nome);
    console.log("Nascimento:", nascimento);
    console.log("Queixa principal:", queixa);

});

// Evento para limpar a mensagem ao resetar
formulario.addEventListener("reset", function() {

    mensagem.innerHTML = "";

});
