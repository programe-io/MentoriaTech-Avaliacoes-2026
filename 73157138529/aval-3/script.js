// Captura o formulário e os elementos da página.
const formIMC = document.getElementById("formIMC");
const resultado = document.getElementById("resultado");
const mensagem = document.getElementById("mensagem");

// Função para calcular o IMC.
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Evento para realizar o cálculo.
formIMC.addEventListener("submit", function(event) {

    event.preventDefault();

    // Recebe os dados do paciente.
    const nome = document.getElementById("nome").value.trim();

    const peso = Number(
        document.getElementById("peso").value
    );

    const altura = Number(
        document.getElementById("altura").value
    );

    // Validação dos dados.
    if (nome === "") {
        mostrarErro("Informe o nome do paciente.");
        return;
    }

    if (!Number.isFinite(peso) || peso <= 0) {
        mostrarErro("Informe um peso válido.");
        return;
    }

    if (!Number.isFinite(altura) || altura <= 0) {
        mostrarErro("Informe uma altura válida.");
        return;
    }

    // Calcula o IMC.
    const imc = calcularIMC(peso, altura);

    // Exibe as informações do paciente.
    document.getElementById("nomeResultado").textContent =
        "Paciente: " + nome;

    document.getElementById("pesoResultado").textContent =
        "Peso informado: " + peso + " kg";

    document.getElementById("alturaResultado").textContent =
        "Altura informada: " + altura + " metros";

    document.getElementById("valorIMC").textContent =
        "IMC: " + imc.toFixed(2);

    document.getElementById("informacao").textContent =
        "Cálculo realizado com sucesso. " +
        "A interpretação do resultado deve considerar " +
        "a idade e o desenvolvimento do paciente.";

    // Mostra a área de resultado.
    resultado.style.display = "block";

    // Esconde mensagens de erro anteriores.
    mensagem.style.display = "none";

});

// Função para exibir erros.
function mostrarErro(texto) {

    mensagem.textContent = texto;
    mensagem.className = "erro";
    mensagem.style.display = "block";

    resultado.style.display = "none";
}