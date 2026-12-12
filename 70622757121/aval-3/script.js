let contador = 0;
const CHAVE_PESSOAS = "pessoas";


function gerarCodigo() {
    return ++contadorCodigo
}

let pessoas = [];

const tabelaPessoas = document.getElementById("tabela-pessoas");
const formPessoa = document.getElementById("input-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-Idade");
const inputAltura = document.getElementById("input-Altura");
const inputPeso = document.getElementById("input-peso");



function LerFormulario() {
    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };
}

function adicionarPessoa(dados) {
    pessoas. push({
        id: gerarCodigo(), 
        nome: dados.nome,
        altura: dados.altura,
        peso: dados.peso
    })

};

formPessoa.addEventListener("submit", (e) => {
    e.preventDefault();

    const dados = LerFormulario();
    const erro = validarDados(dados);

    if (erro !== ""){
        mostrarErro(erro);
        return;
    }


    LimparErro();
    adicionarPessoa(dados);
    salvarPessoas();

    formPessoa.reset();
    inputNome.focus();
    render();
});


function criarcelula(texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    return td;
}

function criarLinha(pessoa) {
    const imc = calculaImc(pessoa.peso, pessoa.altura);
    const classificacao = classificarImc(Imc);

    const tr = document.createElement("tr");
    tr.detaset.id = pessoa.id;


tr.appendChild(criarCelula(pessoa.nome));
tr.appendChild(criarCelula(pessoa.idade));
tr.appendChild(criarCelula(formatar(pessoa.altura, 2) + " n"));
tr.appendChild(criarCelula(formatar(pessoa.peso, 1) + " kg"));

const tdClassificacao = document.createElement("td");
const selo = document.createElement("span");
selo.classList.add("selo", classificacao.classe);
selo.textContent.Content = classificacao.texto;
tdClassificacao.appendChild(selo);
tr.appendChild(tdClassificacao);

// Coluna de ações
    const tdAcoes = document.createElement("td");
    tdAcoes.classList.add("acoes");

    const btnApagar = document.createElement("button");
    btnApagar.type = "button";
    btnApagar.textContent = "Apagar";
    btnApagar.classList.add("remover");

    btnApagar.addEventListener("click", () => {
        removerPessoa(pessoa.id);
    });

    tdAcoes.appendChild(btnApagar);
    tr.appendChild(tdAcoes);

    return tr;
}

function validarDados(dados) {
    if (dados.nome.length < 2) {
        return "informe o nome (minimo 2 letra).";
    }

    if (!Number.isInteger(dados.idade) || dados.idade < 1 || dados.idade > 120) {
        return "A idade deve der um numero inteiro entre 1 e 120.";
    }

    if (dados.altura < 0.5 || dados.altura > 2.5) {
        return "A altura deve estar entre 0,50 e 2.50 metros.";
    }

    if (dados.peso < 2 || dados.peso > 500 ) {
        return "O peso deve estar entre 2 e 500 kg.";
    }

    return "";
}

function mostrarErro(mensagem) {
    mensagemErro.textContent = mensagem;
    mensagemErro.hidden = false;

}

function LimparErro() {
    mensagemErro.hidden = true;
}


/* Funções de Negócio */

 function calcularImc(peso, altura) {
    return peso / (altura * altura);
 }
 
 function classificarImc(imc) {
    if (imc < 18.5) return {texto: "Abaixo do peso", classe: "abaixo" };
    if (imc < 25) return {texto: "Peso normal", classe: "normal" };
    if (imc < 30) return {texto: "Sobrepeso", classe: "sobrepeso" };
    if (imc < 35) return {texto: "Obesidade grau I", classe: "obesidade" };
    if (imc < 40) return {texto: "Obesidade grau II", classe: "obesidade" };

 }

 function formatar(valor, casas) {
    return valor.tolocalString("pt-BR", { 
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
 }

 
 
/* Fim das Funções de Negócio */


 /* LocalStorage */

function salvarPessoa() {
    localStorage.setItem(CHAVE_PESSOAS, JSON.stringify(pessoas));
}

function removerPessoa(id) {
    pessoas = pessoas.filter(pessoa => pessoa.id !== id);

    salvarPessoa();
    render();
}

function carregarPessoas() {
    const texto = localStorage.getItem(CHAVE_PESSOAS);

    if (texto == null){
        return [];
    }


    try {
        const dados = JSON.parse(texto);
        
        if (Array.isArray(dados)) {
            return dados;

        }
    } catch (erro) {
        console.log("Dados salvos invalidos:", erro);
    }

    return [];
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


/*  Fim LocalStorage */

 

function render() {
    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 7;
        td.classList.add("vazio");
        td.textContent = "Nenhuma pessaoa cadrastada ainda.";
        tr.appendChild(tr);
        return;

    }

    pessoas.forEach((pessoa) => { 
        tabelaPessoas.appendChild(criarLinha(pessoa));
    });
}



pessoas = carregarPessoas();
ajustarContadorCodigo();
render();