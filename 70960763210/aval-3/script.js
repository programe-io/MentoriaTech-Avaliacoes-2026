<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ficha de Anamnese</title>
<style>
body{font-family:Arial;background:#eef2f7;margin:0;padding:20px}
main{max-width:850px;margin:auto;background:white;padding:25px;border-radius:12px}
h1{text-align:center;color:#1e3a8a}
section{margin:20px 0;padding:15px;border:1px solid #ddd;border-radius:8px}
label{display:block;margin-top:10px;font-weight:bold}
input,textarea,select{width:100%;padding:10px;margin-top:5px;border:1px solid #bbb;border-radius:5px}
textarea{min-height:80px;resize:vertical}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
button{padding:12px 18px;border:0;border-radius:6px;background:#2563eb;color:white;cursor:pointer;margin:5px}
button:hover{background:#1d4ed8}
@media(max-width:600px){.grid{grid-template-columns:1fr}}
@media print{button{display:none}body{background:white}main{box-shadow:none}}
</style>
</head>
<body>
<main>
<h1>Ficha de Anamnese</h1>

<form id="ficha">
<section>
<h2>Dados do paciente</h2>
<div class="grid">
<label>Nome<input name="nome" required></label>
<label>Data de nascimento<input name="nascimento" type="date"></label>
<label>Telefone<input name="telefone"></label>
<label>Profissão<input name="profissao"></label>
</div>
</section>

<section>
<h2>Informações clínicas</h2>
<label>Queixa principal<textarea name="queixa"></textarea></label>
<label>Histórico da doença<textarea name="historico"></textarea></label>
<label>Doenças anteriores<textarea name="doencas"></textarea></label>
<label>Medicamentos em uso<textarea name="medicamentos"></textarea></label>
<label>Alergias<textarea name="alergias"></textarea></label>
</section>

<section>
<h2>Hábitos e observações</h2>
<label>Pratica atividade física?
<select name="atividade">
<option>Não informado</option><option>Sim</option><option>Não</option>
</select></label>
<label>Observações<textarea name="observacoes"></textarea></label>
</section>

<button type="submit">Salvar ficha</button>
<button type="button" onclick="window.print()">Imprimir</button>
<button type="button" onclick="limparFicha()">Limpar</button>
</form>
<p id="mensagem"></p>
</main>

<script>
const form=document.querySelector("#ficha");
const msg=document.querySelector("#mensagem");

form.addEventListener("submit",e=>{
  e.preventDefault();
  const dados=Object.fromEntries(new FormData(form));
  localStorage.setItem("fichaAnamnese",JSON.stringify(dados));
  msg.textContent="Ficha salva com sucesso!";
  msg.style.color="green";
});

window.addEventListener("load",()=>{
  const dados=JSON.parse(localStorage.getItem("fichaAnamnese"));
  if(!dados)return;
  Object.entries(dados).forEach(([campo,valor])=>{
    if(form[campo])form[campo].value=valor;
  });
});

function limparFicha(){
  if(confirm("Deseja apagar todos os dados?")){
    form.reset();
    localStorage.removeItem("fichaAnamnese");
    msg.textContent="Ficha limpa.";
  }
}
</script>
</body>
</html>
