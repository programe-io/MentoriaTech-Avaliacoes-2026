const formulario = document.getElementById("formAnamnese");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Recebendo os dados
    const nome = document.getElementById("nome").value;
    const idade = Number(document.getElementById("idade").value);
    const sexo = document.getElementById("sexo").value;
    const altura = Number(document.getElementById("altura").value);
    const peso = Number(document.getElementById("peso").value);
    const objetivo = document.getElementById("objetivo").value;
    const observacoes = document.getElementById("observacoes").value;

    // Validando os dados
    if (
        !nome.trim() ||
        !Number.isFinite(idade) ||
        !Number.isFinite(altura) ||
        !Number.isFinite(peso) ||
        idade <= 0 ||
        altura <= 0 ||
        peso <= 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    \}

    // Calculando o IMC
    const imc = peso / (altura * altura);

    // Classificação para adultos
    let classificacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    \} else if (imc < 25) {
        classificacao = "Peso adequado";
    \} else if (imc < 30) {
        classificacao = "Sobrepeso";
    \} else if (imc < 35) {
        classificacao = "Obesidade grau I";
    \} else if (imc < 40) {
        classificacao = "Obesidade grau II";
    \} else {
        classificacao = "Obesidade grau III";
    \}

    // Exibindo o resultado
    resultado.style.display = "block";

    resultado.innerHTML = `
        <h2>Anamnese cadastrada!</h2>

        <p><strong>Nome:</strong> \${nome.replace(/[&<>"']/g, c => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;",
            '"': "&quot;", "'": "&#39;"
        \})[c])\}</p>

        <p><strong>Idade:</strong> \${idade\} anos</p>

        <p><strong>Sexo:</strong> \${sexo\}</p>

        <p><strong>Altura:</strong> \${altura.toFixed(2)\} m</p>

        <p><strong>Peso:</strong> \${peso.toFixed(1)\} kg</p>

        <p><strong>IMC:</strong> \${imc.toFixed(2)\}</p>

        <p><strong>Classificação:</strong> \${classificacao\}</p>

        <p><strong>Objetivo:</strong> \${objetivo\}</p>

        <p><strong>Observações:</strong>
        \${observacoes.replace(/[&<>"']/g, c => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;",
            '"': "&quot;", "'": "&#39;"
        \})[c]) || "Nenhuma"\}</p>

        <p><em>O IMC é um indicador de triagem, não um diagnóstico.
        A classificação apresentada é destinada a adultos.
        Para crianças e adolescentes, são necessárias referências
        específicas por idade e sexo.</em></p>
    `;

\});$0