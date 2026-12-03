
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sistema Profissional de IMC</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    background: #f1f5f9;
    color: #243247;
}

header {
    background: #123c69;
    color: white;
    padding: 25px 8%;
}

header h1 {
    font-size: 26px;
}

header p {
    margin-top: 7px;
    color: #dbeafe;
}

.container {
    max-width: 1000px;
    margin: 35px auto;
    padding: 20px;
}

.card {
    background: white;
    padding: 28px;
    border-radius: 15px;
    box-shadow: 0 4px 15px #0000000c;
    margin-bottom: 25px;
}

h2 {
    color: #123c69;
    margin-bottom: 20px;
}

.form-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 18px;
}

.campo label {
    display: block;
    margin-bottom: 8px;
    font-weight: bold;
}

input, select {
    width: 100%;
    padding: 13px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 15px;
}

button {
    border: none;
    padding: 14px 20px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: bold;
    font-size: 15px;
}

.calcular {
    background: #123c69;
    color: white;
    margin-top: 22px;
    width: 100%;
}

.calcular:hover {
    background: #1e5a91;
}

#resultado {
    display: none;
}

.numero {
    font-size: 42px;
    color: #123c69;
    font-weight: bold;
    margin: 15px 0;
}

.status {
    padding: 12px;
    background: #e0f2fe;
    border-radius: 8px;
    margin: 15px 0;
}

.recomendacao {
    background: #f0f9ff;
    padding: 18px;
    border-left: 4px solid #0284c7;
    line-height: 1.7;
    margin-top: 20px;
}

.botoes {
    display: flex;
    gap: 10px;
    margin-top: 20px;
    flex-wrap: wrap;
}

.imprimir {
    background: #0f766e;
    color: white;
}

.limpar {
    background: #e2e8f0;
    color: #334155;
}

small {
    color: #64748b;
    display: block;
    margin-top: 8px;
}

@media(max-width: 600px) {
    .form-grid {
        grid-template-columns: 1fr;
    }

    header {
        padding: 22px;
    }

    .numero {
        font-size: 35px;
    }
}

@media print {
    body {
        background: white;
    }

    header {
        background: white;
        color: black;
        padding: 10px;
    }

    header p {
        color: black;
    }

    .formulario, .botoes {
        display: none !important;
    }

    .card {
        box-shadow: none;
    }
}
</style>
</head>

<body>

<header>
    <h1>⚕ Sistema de Avaliação do IMC</h1>
    <p>Plataforma de apoio à avaliação nutricional</p>
</header>

<div class="container">

    <section class="card formulario">
        <h2>Cadastro do paciente</h2>

        <div class="form-grid">

            <div class="campo">
                <label>Nome do paciente</label>
                <input type="text" id="nome" placeholder="Nome completo">
            </div>

            <div class="campo">
                <label>Idade (anos)</label>
                <input type="number" id="idade" min="2" max="120" placeholder="Ex: 30">
            </div>

            <div class="campo">
                <label>Sexo utilizado nas curvas de crescimento</label>
                <select id="sexo">
                    <option value="">Selecione</option>
                    <option value="f">Feminino</option>
                    <option value="m">Masculino</option>
                </select>
            </div>

            <div class="campo">
                <label>Peso (kg)</label>
                <input type="number" id="peso" step="0.1" min="0" placeholder="Ex: 70">
            </div>

            <div class="campo">
                <label>Altura (metros)</label>
                <input type="number" id="altura" step="0.01" min="0" placeholder="Ex: 1.70">
            </div>

        </div>

        <small>
            Para avaliações pediátricas, utilize idade precisa em meses
            e curvas oficiais apropriadas.
        </small>

        <button class="calcular" onclick="calcularIMC()">
            Calcular avaliação
        </button>
    </section>

    <section class="card" id="resultado">

        <h2>Relatório de avaliação</h2>

        <p><strong>Paciente:</strong> <span id="rNome"></span></p>
        <p><strong>Idade:</strong> <span id="rIdade"></span></p>

        <div class="numero" id="rIMC"></div>

        <div class="status" id="rStatus"></div>

        <h3>Interpretação</h3>
        <p id="interpretacao"></p>

        <div class="recomendacao">
            <strong>Orientação profissional</strong>
            <p id="orientacao"></p>
        </div>

        <small>
            Este relatório apresenta um indicador de triagem.
            Não constitui diagnóstico nutricional.
        </small>

        <div class="botoes">
            <button class="imprimir" onclick="window.print()">
                Imprimir relatório
            </button>

            <button class="limpar" onclick="limpar()">
                Nova avaliação
            </button>
        </div>

    </section>

</div>

<script>

function calcularIMC() {

    let nome = document.getElementById("nome").value.trim();
    let idade = Number(document.getElementById("idade").value);
    let sexo = document.getElementById("sexo").value;
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    if (!nome || !sexo || !idade || !peso || !altura ||
        !Number.isFinite(peso) || !Number.isFinite(altura) ||
        idade < 2 || idade > 120 || peso <= 0 || altura <= 0) {

        alert("Preencha todos os campos com dados válidos.");
        return;
    }

    if (idade < 20) {
        alert(
            "Para menores de 20 anos, é necessário interpretar " +
            "o IMC por idade e sexo usando curvas de crescimento " +
            "oficiais. Este sistema não calcula percentis ou escores Z."
        );
        return;
    }

    let imc = peso / (altura * altura);

    let classificacao = "";
    let orientacao = "";
    let interpretacao = "";

    if (imc < 18.5) {

        classificacao = "Abaixo da faixa de referência adulta";
        orientacao = "Investigar o contexto clínico e nutricional, " +
        "a evolução do peso e os hábitos alimentares.";

    } else if (imc < 25) {

        classificacao = "Faixa de referência adulta";
        orientacao = "Considerar o IMC em conjunto com outros " +
        "indicadores de saúde e histórico clínico.";

    } else if (imc < 30) {

        classificacao = "Sobrepeso";
        orientacao = "Avaliar outros fatores de risco, hábitos " +
        "de vida e indicadores clínicos.";

    } else if (imc < 35) {

        classificacao = "Obesidade grau I";
        orientacao = "Recomenda-se avaliação individualizada " +
        "por profissional de saúde.";

    } else if (imc < 40) {

        classificacao = "Obesidade grau II";
        orientacao = "Recomenda-se acompanhamento clínico " +
        "individualizado.";

    } else {

        classificacao = "Obesidade grau III";
        orientacao = "Recomenda-se avaliação clínica especializada " +
        "e acompanhamento individualizado.";
    }

    interpretacao = "IMC calculado: " + imc.toFixed(2) +
    " kg/m². Classificação de referência para adultos.";

    document.getElementById("rNome").textContent = nome;
    document.getElementById("rIdade").textContent = idade + " anos";
    document.getElementById("rIMC").textContent =
        imc.toFixed(2) + " kg/m²";

    document.getElementById("rStatus").textContent = classificacao;
    document.getElementById("interpretacao").textContent = interpretacao;
    document.getElementById("orientacao").textContent = orientacao;

    document.getElementById("resultado").style.display = "block";

    document.getElementById("resultado").scrollIntoView({
        behavior: "smooth"
    });
}

function limpar() {

    document.getElementById("nome").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("sexo").value = "";
    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";

    document.getElementById("resultado").style.display = "none";
}

</script>

</body>
</html>
