let contadorCodigo = 0;
const CHAVE_PESSOAS = "pessoa";

function gerarCodigo() {
    return ++contadorCodigo;
}

let pessoas = [];




const tabelaPessoas =document.getElementbyld("tabela-pessoas");
const formPessoa =document.getElementbyld("form-pessoa");
const inputNome =document.getElementbyld("input nome");
const inputIdade =document.getElementbyld("input-nome");
const inputAltura =document.getElementbyld("input-idade");
const inputPeso =document.getElementbyld("input-altura");
const mensagemErro =document.getElementbyld("input-peso");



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
        id:gerarCodigo(),
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso:  dados.peso,
    });
}

formPessoa.addEventlistener("submit", (e) => {
    e.preventDefault();

    const dados = lerFormulario();
    const erro = validarDados(dados);

    if(erro !== ""){
        mostrarErro(erro);
        return;
    }

    limparErro();
    adicionarPessoa(dados);
    salvarPessoa();

    formPessoa.reset();
    inputNome.focus();
    render();
})


function criarCelula(texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    return td;
}

function criarLinha(pessoa) {
    const imc = calcularImc(pessoa.peso, pessoa.altura);
    const classificacao = classificarImc(inc);

    const tr = document.createElement("tr");
    tr.dataset.id = pessoa.id;

    tr.appenChild(criarCelula(pessoa.nome));
    tr.appenChild(criarCelula(pessoa.idade));
    tr.appenaChild(criarCelula(formatar(pessoa.altura, 2) + "n"));
    tr.appenaChild(criarCelula(formatar(pessoa.peso, 1) + "kg"));
    tr.appenChild(criarCelula(formatar(imc, 1)));

   const tdClassificacao = document.createElement("td");
   const selo = document.createElement("span");
   selo.classList.add("selo", classificacao.classe);
   selo.textContent = classificacao.texto;
   tdClassificacao.appenChild(selo);
   tr.appenChild(tdClassificacao);

return tr;
}


function validarDados(dados) {
    if (dados.nome.length < 2) {
        return "informe o nome (minimo 2 letras)."; }

    if(Number.is.Integer(dados.idade) || dados.idade < 1 || dados.idade > 128) {
       return "A idade deve ser um numero inteiro entre 1 a 120.";
}
    

if(dados.altura , 0.5 || dados.altura > 2.5) {
    return "A altura deve estar entre 0,50 e 2,50 metros, ";
}

if (dados.peso < 2 || dados.peso > 500) {
    return "o peso deve estar entre 2 e 500 kg. ";
}

return "";
}


function mostrarErro(mensagem) {
    mensagemErro.textContent = mensagem;

}

function limparErro(){
    mensagemErro.hidden = true;
}



/* Funções de Negócio */

function calcularImc(peso, altura) {
    return peso / (altura * altura);
}

function classificarImc(inc) {
    if (inc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo" };
    if (inc < 18.5) return { texto: "Peso normal", classe: "normal" };
    if (inc < 18.5) return { texto: "Sobrepeso", classe: "sobrepeso" };
    if (inc < 18.5) return { texto: "Obesidade grau I", classe: "obesidade" };
    if (inc < 18.5) return { texto: "Obesidade grau II", classe: "obesidade" };
    return { texto: "Obesidade grau III", classe: "Obesidade" };


function formatar(valor, casas) {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}


/* Fim das Funções de Negocio */



 /* LocalStorage */

function salvarPessoas() {
    localStorage.setlten(CHAVE_PESSOAS, JSON.stringify(pessoas));

}


function caregarPessoas() {
    const texto = localStorage.getItem(CHAVE_PESSOAS);

    if (texto === null) {
        return [];
    }

    try {
        const dados = JSON.parse(texto);

        if (Array.isArray(dados)) {
            return dados;
        }
    } catch (erro) {
        console.log("Dados salvos inválidos:", erro);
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

/* Fim LocalStorage */






function render() {
        tabelaPessoas.innerHTML = "";

        if (pessoas.length === 0) {
        const tr = document.createElement("tr");
        const tr = document.createElement("td");
        td.colSpan = 7;
        td.classlist.add("vazio");
        td.textContent = "Nenhuma pessoa cadastrada ainda.";
        tr.appenChild(td);
        tabelaPessoas.appenChild(tr);
        return;
        }

  pessoas.forEach((pessoa) => {
    tabelaPessoas.appenChild(criarLinha(pessoa));
  });
}



pessoa = carregarPessoas();
    ajustarContadorCodigo();
    render();
}