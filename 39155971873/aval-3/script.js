
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Ficha de Anamnese</title>

<style>
* {
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    margin: 0;
    padding: 20px;
    background: #eef2f7;
}

.container {
    max-width: 900px;
    margin: auto;
    background: white;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 4px 15px #0001;
}

h1 {
    text-align: center;
    color: #176b87;
}

h2 {
    color: #176b87;
    border-bottom: 2px solid #dce8ed;
    padding-bottom: 8px;
    margin-top: 30px;
}

.grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
}

.campo {
    display: flex;
    flex-direction: column;
}

label {
    font-weight: bold;
    margin-bottom: 6px;
}

input, select, textarea {
    padding: 11px;
    border: 1px solid #ccd5df;
    border-radius: 6px;
    width: 100%;
}

textarea {
    min-height: 90px;
    resize: vertical;
}

.botoes {
    display: flex;
    gap: 10px;
    margin-top: 25px;
    flex-wrap: wrap;
}

button {
    padding: 13px 20px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    color: white;
    background: #176b87;
    font-weight: bold;
}

button:hover {
    opacity: .85;
}

.limpar {
    background: #dc3545;
}

@media(max-width: 600px) {
    .grid {
        grid-template-columns: 1fr;
    }

    .container {
        padding: 18px;
    }
}

@media print {
    body {
        background: white;
    }

    .container {
        box-shadow: none;
    }

    .botoes {
        display: none;
    }
}
</style>
</head>

<body>

<div class="container">

<h1>FICHA DE ANAMNESE</h1>
<p style="text-align:center">
    Formulário de avaliação e histórico do paciente
</p>

<form id="anamnese">

<h2>1. Dados pessoais</h2>

<div class="grid">
    <div class="campo">
        <label>Nome completo</label>
        <input type="text" name="nome" required>
    </div>

    <div class="campo">
        <label>Data de nascimento</label>
        <input type="date" name="nascimento">
    </div>

    <div class="campo">
        <label>Sexo</label>
        <select name="sexo">
            <option value="">Selecione</option>
            <option>Feminino</option>
            <option>Masculino</option>
            <option>Outro</option>
            <option>Prefere não informar</option>
        </select>
    </div>

    <div class="campo">
        <label>Telefone</label>
        <input type="tel" name="telefone">
    </div>

    <div class="campo">
        <label>Profissão</label>
        <input type="text" name="profissao">
    </div>

    <div class="campo">
        <label>Endereço</label>
        <input type="text" name="endereco">
    </div>
</div>

<h2>2. Queixa principal</h2>

<div class="campo">
    <label>Qual o principal motivo da consulta?</label>
    <textarea name="queixa"></textarea>
</div>

<h2>3. Histórico de saúde</h2>

<div class="campo">
    <label>Possui alguma doença preexistente?</label>
    <textarea name="doencas"></textarea>
</div>

<div class="campo">
    <label>Já realizou alguma cirurgia?</label>
    <textarea name="cirurgias"></textarea>
</div>

<div class="campo">
    <label>Possui alergias?</label>
    <textarea name="alergias"></textarea>
</div>

<div class="campo">
    <label>Faz uso de medicamentos?</label>
    <textarea name="medicamentos"></textarea>
</div>

<h2>4. Histórico familiar</h2>

<div class="campo">
    <label>Existem doenças na família?</label>
    <textarea name="familia"></textarea>
</div>

<h2>5. Hábitos de vida</h2>

<div class="grid">
    <div class="campo">
        <label>Pratica atividade física?</label>
        <select name="atividade">
            <option>Não</option>
            <option>Sim</option>
            <option>Às vezes</option>
        </select>
    </div>

    <div class="campo">
        <label>Tabagismo</label>
        <select name="tabagismo">
            <option>Não</option>
            <option>Sim</option>
            <option>Ex-fumante</option>
        </select>
    </div>

    <div class="campo">
        <label>Consumo de álcool</label>
        <select name="alcool">
            <option>Não</option>
            <option>Socialmente</option>
            <option>Frequentemente</option>
        </select>
    </div>

    <div class="campo">
        <label>Qualidade do sono</label>
        <select name="sono">
            <option>Boa</option>
            <option>Regular</option>
            <option>Ruim</option>
        </select>
    </div>
</div>

<h2>6. Avaliação física</h2>

<div class="grid">
    <div class="campo">
        <label>Peso (kg)</label>
        <input type="number" step="0.1" name="peso">
    </div>

    <div class="campo">
        <label>Altura (cm)</label>
        <input type="number" step="0.1" name="altura">
    </div>

    <div class="campo">
        <label>Pressão arterial</label>
        <input type="text" name="pressao" placeholder="Ex: 120/80">
    </div>

    <div class="campo">
        <label>Temperatura (°C)</label>
        <input type="number" step="0.1" name="temperatura">
    </div>
</div>

<h2>7. Observações profissionais</h2>

<div class="campo">
    <label>Observações</label>
    <textarea name="observacoes"></textarea>
</div>

<h2>8. Responsável pelo atendimento</h2>

<div class="grid">
    <div class="campo">
        <label>Nome do profissional</label>
        <input type="text" name="profissional">
    </div>

    <div class="campo">
        <label>Registro profissional</label>
        <input type="text" name="registro">
    </div>
</div>

<div class="campo" style="margin-top:20px">
    <label>Data do atendimento</label>
    <input type="date" name="data">
</div>

<div class="botoes">
    <button type="submit">Salvar ficha</button>
    <button type="button" onclick="window.print()">Imprimir ficha</button>
    <button type="reset" class="limpar">Limpar</button>
</div>

</form>
</div>

<script>
const formulario = document.getElementById("anamnese");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const dados = Object.fromEntries(
        new FormData(formulario).entries()
    );

    let fichas = JSON.parse(
        localStorage.getItem("fichasAnamnese") || "[]"
    );

    dados.id = Date.now();

    fichas.push(dados);

    localStorage.setItem(
        "fichasAnamnese",
        JSON.stringify(fichas)
    );

    alert("Ficha salva com sucesso!");

    formulario.reset();
});
</script>

</body>
</html>
