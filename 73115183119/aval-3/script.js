// app.js - Controle de IMC
const form = document.getElementById('form-pessoa');
const tituloForm = document.getElementById('titulo-form');
const inputNome = document.getElementById('input-nome');
const inputIdade = document.getElementById('input-idade');
const inputAltura = document.getElementById('input-altura');
const inputPeso = document.getElementById('input-peso');
const btnCancelar = document.getElementById('btn-cancelar');
const erroEl = document.getElementById('erro');
const tabela = document.getElementById('tabela-pessoas');

let pessoas = [];
let indiceEdicao = null;

function calcularIMC(peso, altura) {
  return peso / (altura * altura);
\}

function classificarIMC(imc) {
  if (imc < 18.5) return { texto: 'Abaixo do peso', classe: 'abaixo' \};
  if (imc < 25) return { texto: 'Peso normal', classe: 'normal' \};
  if (imc < 30) return { texto: 'Sobrepeso', classe: 'sobrepeso' \};
  return { texto: 'Obesidade', classe: 'obesidade' \};
\}

function renderizarTabela() {
  if (pessoas.length === 0) {
    tabela.innerHTML = '<tr><td colspan="7" class="vazio">Nenhuma pessoa cadastrada.</td></tr>';
    return;
  \}

  tabela.innerHTML = pessoas.map((p, index) => {
    const imc = calcularIMC(p.peso, p.altura);
    const classificacao = classificarIMC(imc);
    const emEdicao = index === indiceEdicao ? 'class="em-edicao"' : '';

    return `
      <tr \${emEdicao\}>
        <td>\${p.nome\}</td>
        <td>\${p.idade\}</td>
        <td>\${p.altura.toFixed(2)\} m</td>
        <td>\${p.peso.toFixed(1)\} kg</td>
        <td>\${imc.toFixed(2)\}</td>
        <td><span class="selo \${classificacao.classe\}">\${classificacao.texto\}</span></td>
        <td class="acoes">
          <button type="button" onclick="editarPessoa(\${index\})">Editar</button>
          <button type="button" class="remover" onclick="removerPessoa(\${index\})">Remover</button>
        </td>
      </tr>
    `;
  \}).join('');
\}

function limparFormulario() {
  form.reset();
  indiceEdicao = null;
  tituloForm.textContent = 'Nova pessoa';
  btnCancelar.hidden = true;
  erroEl.hidden = true;
  renderizarTabela();
\}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = inputNome.value.trim();
  const idade = parseInt(inputIdade.value, 10);
  const altura = parseFloat(inputAltura.value);
  const peso = parseFloat(inputPeso.value);

  if (!nome || isNaN(idade) || isNaN(altura) || isNaN(peso) || altura <= 0 || peso <= 0) {
    erroEl.textContent = 'Preencha todos os campos corretamente.';
    erroEl.hidden = false;
    return;
  \}

  const dados = { nome, idade, altura, peso \};

  if (indiceEdicao !== null) {
    pessoas[indiceEdicao] = dados;
  \} else {
    pessoas.push(dados);
  \}

  limparFormulario();
\});

function editarPessoa(index) {
  const p = pessoas[index];
  indiceEdicao = index;
  inputNome.value = p.nome;
  inputIdade.value = p.idade;
  inputAltura.value = p.altura;
  inputPeso.value = p.peso;
  tituloForm.textContent = 'Editando pessoa';
  btnCancelar.hidden = false;
  renderizarTabela();
\}

function removerPessoa(index) {
  pessoas.splice(index, 1);
  if (indiceEdicao === index) {
    limparFormulario();
  \} else {
    renderizarTabela();
  \}
\}

btnCancelar.addEventListener('click', limparFormulario);
renderizarTabela();$0