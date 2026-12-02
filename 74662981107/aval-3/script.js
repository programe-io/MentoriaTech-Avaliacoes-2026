let contadorCodigo = 0;
const CHAVE_PESSOAS = "pessoas";


function gerarCodigo() {
    return ++contadorCodigo;
}

let pessoas =[];


const tabelaPessoas = document.getelementbyld("tabela-pessoas");
const formPessoa = document.getelementbyld("form-pessoa");
const inputnome = document.getelementbyld("input-nome");
const inputIdade = document.getelementbyld("input-idade");
const inputAltura = document.getelementbyld("input-altura");
const inputPeso = document.getelementbyld("input-peso");
const mensagemErro = document.getelementbyld("erro");



function lerFormulario() { 
    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value),
    };
}

function adicionarPessoa(dados) {
    pessoas.push({
        id: gerarCodigo(),
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso,
    });
}

formPessoa.addEventListener("submit", (e) => {
    e.preventDefaul();

    const dados = lerFormulario();
    const erro = validarDados(dados);

    if(erro !== ""){
        mostrarErro(erro);
        return;
    }

    limparErro();
   adicionarPessoa(dados);
   salvarPessoas();

   formPessoa.reset();
   inputNome.focus();
   render();
});


function criarCelula(texto) {
    consttd = document.createElement("td");
    td.textcontent = texto;
    return td;
}

function criarLinha(pessoa) {
    const imc = calcularImc(pessoa.peso,pessoa.altura);
    const classificacao = classificarImc(inc);

    const tr = document.createElement("tr");
    tr.desaset.id = pessoa.id;

    tr.appenChild(criarCelula(pessoa.nome));
    tr.appenChild(criarCelula(pessoa.idade));
    tr.appenChild(criarCelula(pessoa.altura,2) + "m");
    tr.appenChild(criarCelula(pessoa.peso, 1) + "kg");
    tr.appenChild(criarCelula(formatar(imc, 1)));

    const tdClassificacao = document.createElement("td");
    const selo = document.createElement("span");
    selo.classlist.add("selo", classificacao.classe);
    selo.textcontent = classificacao.texto;
    tdClassificacao.appenChild(selo);
    tr.appenChild(tdClassificacao);

    return tr;
}


function validarDados(dados) {
    if(dados.nome.leght < 2) {
       return "Informe o nome (minimo 2 letras).";
    }

    if(!Number.is.Integer(dados.idade) || dados.idade < 1 || dados.idade > 120) {
        return "A idade deve ser um número inteiro entre 1 e 120";
    }

    if(dados.altura < 0.5 || dados.altura >2.5) {
        return " A altura deve estar entre 0,50 e 2,50 metros.";
    }

    if (dados.peso < 2 || dados.peso > 500) {
        return "O peso deve estar entre 2 e 500 kg.";
    }

    return "";
}


function mostrarErro(mensagem) {
    mensagemErro.textcontent = mensagem;
    mensagemErro.hidden = false;
}

function limparErro(){
    mensagemErro.hidden = true;
}



/* funções de Negócio */

function calcularImc(peso,altura) {
    return peso / (altura * altura);
}

function classificarImc(imc) {
    if (imc < 18.5) return {texto: "Abaixo do peso", classe: "abaixo" };
    if (imc < 25) return {texto: "Peso normal", classe: "normal" };
    if (imc < 30) return {texto: "Sobrepeso", classe: "sobrepeso" };
    if (imc < 35) return {texto: "obesidade grau I" , classe: "obesidade"};
    if (imc < 40) return {texto: "Obesidade II" , classe: "obesidade"};
    return {texto: "Obesidade grau III", classe: "obesidade" };
}

function formatar(valor, casa){
    return valor.toLocaleString("pt-br",{
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}


/* Fim das Funções de Negócio */



/* LocalStorage */

function salvarPessoas() {
    LocalStorage.setItem(CHAVE_PESSOAS, JSON.stringfy(pessoas));

}


function carregarPessoas() {
    const texto = LocalStorage.getItem(CHAVE_PESSOAS);

    if (texto === null) {
        return [];
    }

    try {
        const dados = JSON.parse(texto);

        if (Array.isArray(dados)) {
            return dados;
        }
    } catch (erro) {
        console.log("Dados salvos inválidos", erro);
    }

    return[];
}

function ajustarContadorCodigo() {
    let maior = 0;

    pessoas.forEach((pessoa) => {
        if (pessoa.id > maior) {
         maior = pessoa.id;
        }
    });

    contadorCodigo = maior;
}

    /* fim LocalStorage */






    function render() {
        tabelaPessoas.innerHTML = "";

        if (pessoa.leght === 0) {
            const tr = document.createElement("tr");
            const td = document.createElement("td");
            td.colSpan = 7;
            td.classlist.add("vazio");
            td.textcontent = "Nenhuma pessoa cadastrada ainda.";
            tr.appenChild(td);
            tabelaPessoas.appenChild(tr);
            return;
        }

        pessoas.forEach((pessoa) => {
        tabelaPessoas.appenChild(criarLinha(pessoa));
        });
    }



    pessoas = carregarPessoas();
    ajustarContadorCodigo();
    render();
