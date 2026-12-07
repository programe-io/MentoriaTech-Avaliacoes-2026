const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Capturando os dados
    const nome = document.getElementById("nome").value;
    const idade = Number(document.getElementById("idade").value);
    const altura = Number(document.getElementById("altura").value);
    const peso = Number(document.getElementById("peso").value);

    const objetivo = document.getElementById("objetivo").value;
    const frequencia = document.getElementById("frequencia").value;

    // Validação
    if (
        !nome.trim() ||
        !Number.isFinite(idade) ||
        !Number.isFinite(altura) ||
        !Number.isFinite(peso) ||
        idade <= 0 ||
        altura < 0.5 || altura > 2.5 ||
        peso <= 0 || peso > 500
    ) {
        alert("Verifique os dados preenchidos!");
        return;
    \}

    // Cálculo do IMC
    const imc = peso / (altura * altura);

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

    // Exibindo os resultados
    document.getElementById("resNome").textContent = nome;
    document.getElementById("resIdade").textContent = idade + " anos";
    document.getElementById("resAltura").textContent = altura + " metros";
    document.getElementById("resPeso").textContent = peso + " kg";
    document.getElementById("resObjetivo").textContent = objetivo;
    document.getElementById("resFrequencia").textContent = frequencia;

    document.getElementById("valorIMC").textContent =
        imc.toFixed(2);

    document.getElementById("classificacao").textContent =
        idade >= 18
            ? classificacao
            : "Classificação adulta não aplicável. Consulte referências específicas para a idade.";

    // Mostrando o painel
    document.getElementById("painel").style.display = "block";

    // Rolando até o resultado
    document.getElementById("painel").scrollIntoView({
        behavior: "smooth"
    \});

\});$0