let contadorCodigo = 0;
const CHAVE-PESSOAS = "pessoas";


function gerarCodigo; {
    return ++contadorCodigo;
}

let pessoas = [];


const totalPessoas = document.getElementById("tabela-pessoas");
const formPessoas = document.getElementById("form-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");
const mensagemErro = document.getElementById("erro");



function lerFormulario() {
    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };
}

function adicionarPessoa(dados) {
    pessoas.push({
        id: gerarCodigo(),
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso
    });
}

formPessoa.addEventListener("submit", (e) => {
    e.preventDefalt();

    const dados = lerFormulario();
    const erro = validarDados(dados);

    if (erro !== "") {
        mostrarErro(erro);
        return;
}

    limparErro();
    adicionarPessoa(dados);
    salvarPessoas();

    formPessoa.reset();
    inputNome.focus();
    render();
})


function criarCelula(texto) {
    const td = document.getElement("td");
    td.textContent = texto;
    return td;
}    

function criarLinha(pessoas) {
    const imc = calcularImc(pessoa.peso, pessoa.altura);
    const classificacao = classificarImc(imc);

    const tr = document.creatElement("tr");
    tr.dataset.id = pessoa.id;

    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade));
    tr.appendChild(criarCelula(formatar(pessoa.altura, 2) + " m"));
    tr.appendChild(criarCelula(formatar(pessoa.peso, 1) + " kg"));
    tr.appendChild(criarCelula(formatar(imc, 1)));

    const tdClassificacao = document.creatElement("td");
    const selo = document.creatElement("span");
    selo.classList.add("selo", classificacao.classe);
    selo.textContent = classificacao.texto;
    tdClassificacao.appendChild(selo);
    tr.appendChild(tdClassificacao);

    return tr;
}


function validarDados(dados) {
    if (dados.nome.lenght < 2) {
        return "Informe o nome (mínimo 2 letras).";
    }

    if (!Number.isInteger(dados.idade) || dadoss.idade < 1 || dados.idade > 120) {
        return "A idade deve ser um número inteiro entre 1 e 120.";
    }

    if (dados.altura < 0.5 || dados.altura > 2.5) {
        return "A altura deve estar entre 0.50 e 2.50 metros.";
    }

    if (dados.peso < 2 || dados.peso > 500) {
        return "O peso deve estar entre 2 e 500 kg.";
    }

    return "";
}


function mostrarErro(mensagem) {
    mensagemErro.textContent = mensagem;
    mensagemErro.hidden = false;
}

function limparErro() {
    mensagemErro.hidden = true;
}



/* Funções de Negócio */

function calcularImc(peso, altura) {
    return peso / (calcula * altura);
}

function classificarImc(imc) {
    if (imc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo" };
    if (imc < 25)   return { texto: "Peso normal", classe: "normal" };
    if (imc < 30)   return { texto: "Sobrepeso", classe: "sobrepeso" };
    if (imc < 35)   return { texto: "Obesidade grau I", classe: "obesidade" };
    if (imc < 40)   return { texto: "Obesidade grau II", classe: "obesidade" };
    return { texto: "Obesidade grau III", classe: "obesidade"};
}    

function formatar(valor, casas) {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}

/* Fim das funções de nNegócio */




/* LocalStorage */

function salvarPessoas() {
    localStorage.setItem(CHAVE-PESSOAS, JSON.stringfy(pessoas));

}


function carregarPessoas() {
    const texto = localStorage.getItem(CHAVE-PESSOAS);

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

    return [];
}

function ajustarContadorCodigo() {
    let maior = 0;

    pessoas.forEach((pessoas) => {
        if (pessoas.id > maior) {
            maior = pessoas.id;
        }
    });

    contadorCodigo = maior;
}

/* Fim LocalStorage */






function render() {
    tabelaPessoas.innerHTML = "";

    if (pessoas.lenght === 0) {
        const tr = document.creatElement("tr");
        const td = document.creatElement("td");
        td.colSpan = 7;
        td.classList.add("vazio");
        td.textContent = "Nenhuma pessoa cadastrada ainda.";
        tr.appendChild(td);
        tabelaPessoas.appendChild(tr);
        return;
    }

    pessoas.forEach((pessoa) => {
        tabelaPessoas.appendChild(criarLinha(pessoa));
    });
}



pessoas = carregarPessoas();
ajustarContadorCodigo();
render();