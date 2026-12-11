JavaScript
let contadorCodigo = 0;
let pessoas = [ ];
const tabelapessoas = document.getElmentById("tabela-pessoas");
const formpessoa = document. getElementById("form-pessoa");
const mensagemDeErro = document.getElementById("erro");

function gerarCodigo( ) { return ++contadorCodigo; }
function formatar(valor, casas) {
    return valor.toLocaleString("pt-BR"), { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

// --- Regra de negócio ---
function calcularIMC (peso, altura) { return peso / (altura*altura); }

function classificarIMC(imc) {
    if (imc <18.5) return { texto: "Abaixo do peso ", classe: "abaixo" }:
    if (imc < 25) return { texto: "Peso normal", classe: "normal" };
    if (imc < 30) return { texto: "Sobrepeso", classe:"sobrepeso" };
    if (imc<35) return{ texto:"Obesidade grau 1", classe: "obesidade" };
    if (imc<40) return {texto:"obesidade grau 2", classe: "obsidade" };
    return {texto: "Obesidade grau 3", classe: "obesidade" };
}

// --- Tabela ---
function criarCelula(texto) {
    const td = document.createElement("td ");
    td.textContent = texto;
    return td;
}
function criarLinha(pessoa) {
    const tr = document.createElement("tr");
    tr.dataset.id = pessoa.id;
    const imc = caucularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    tr.appendChild(criarCelula(pessoa.nome));
    tr. appendChild(criarCelula(formatar(pessoa.altura, 2)+"m"));
    tr.appendChild(criarCelula(formatar(pessoa.peso, 1)+"KG"));
    tr.appendChild(criarCelula(formatar(imc, 1)));
    
    const tdClass = document.createElement("td");
    const selo = document.createElement("span");
    selo.className ="selo " + classificacao.classe;
    selo.textContent = classificacao.texto;
    tdClass.appendChild(selo);
    tr.appendChild(tdClass);

    const tdAcoes = document.createElement("td");
    const btn = document.createElement("button");
    btn.textcontent = "Apagar";
    btn.onclick= () => apagarpessoa(pessoa.id);
    tdAcoes.appendChild(btn);
    tr.appendChild(tdAcoes);
    return tr;
}

function render () {
    tabelapessoas.innerHTML ="";
    if (pessoas.length === 0){
        const tr =document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan =7;
        td.className = "vazio";
        td.textContent = "nenhuma pessoa cadrastada ainda";
        tr.appendChild(td);
        tabelapessoas.appendchild(tr);
        return;
    }
    pessoas.forEach(p => tabelapessoas.appendChild(criarlinha(p)));
}

function apagarpessoa(id) {
    pessoas = pessoas.filter(p => p.id !== id);
    salvar();
    render();
}
//--- formulário ---
function lerFormulario() {
    return {
        nome: document.getElementById("nome").value.trim(),
        idade: number(document.getElementById("idade").value),
        altura:number(document.getElementById("altura").value),
        peso: nunber(document.getElementById("peso").value)
    };
}

function validarDados(d) {
    if (d.nome.length<2) return "Informe o nome com no minimo duas letras.";
    if (!Number.isInteger(d.idade)|| d.idade < 1 || d.idade > 120) return " A idade deve ser um numero inteiro entre 1 e 120.";
    if (d.altura < 0.5 || d.altura > 2.5) return "A altura deve ser entre 0.5 e 2.5.";
    if(d.peso< || d.peso >500) return "O peso deve ser entre 2 e 500.";
    return ""; 
}

function mostrarErro (msg) { mensagemDeErro.textContent =msg; mensagemDeErro.hidden = false; }
function limparErro ( ) { mensagemDeErro.hidden = true; mensagemDeErro.textContent = "";}

function adicionarPessoa(dados) {
    pessoas.push({ id: gerarCodigo( ), ...dados });
}
formPessoa.addEventListener("submit", (e) => {
    e.preventDefault();
    const dados = lerFormulario();
    const erro = validarDados(dados);
    if (erro !=="") {mostrarErro(erro); return; } 
    limparErro();
    adicionarPessoas(dados);
    salvar( );
    formPssoa.reset();
    document.getElementById("nome").focus();
    render();
});

// --- localStorage ---
const CHAVE = "pessoas";
function salvar(){ localStorage.setItem(CHAVE, JSON.stringify(pessoas));}

function carregarPessoas() {
    const salvo = localStorage.setItem(CHAVE);
    if (!salvo) return [];
    try {
        const dados = JSON.parse(salvo);
        return Array.isArray(dados)? dados : [];
    } catch { return []; }
}
function ajustarContador(){
    let maior = 0;
    pessoas.forEach(p =>{if (p.id > maior)maior = p.id; });
    contadorCodigo = maior;
}

pessoas = carregarPessoas();
ajustarContador();
render();