const STORAGE_KEY = "imc_pessoas_v1";

const form = document.getElementById("form-pessoa");
const tituloForm = document.getElementById("titulo-form");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const erroEl = document.getElementById("erro");
const tabelaBody = document.getElementById("tabela-pessoas");

let pessoas = carregarPessoas();
let editandoId = null;

function carregarPessoas() {
    try {
        const dados = localStorage.getItem(STORAGE_KEY);
        return dados ? JSON.parse(dados) : [];
    } catch {
        return [];
    }
}

function salvarPessoas() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pessoas));
}

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) return "Abaixo do peso";
    if (imc < 25) return "Peso normal";
    if (imc < 30) return "Sobrepeso";
    if (imc < 35) return "Obesidade grau I";
    if (imc < 40) return "Obesidade grau II";
    return "Obesidade grau III";
}

function mostrarErro(mensagem) {
    erroEl.textContent = mensagem;
    erroEl.hidden = false;
}

function limparErro() {
    erroEl.textContent = "";
    erroEl.hidden = true;
}

function validarCampos() {
    const nome = inputNome.value.trim();
    const idade = Number(inputIdade.value);
    const altura = Number(inputAltura.value);
    const peso = Number(inputPeso.value);

    if (!nome) {
        return { erro: "Informe o nome da pessoa." };
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        return { erro: "Informe uma idade válida entre 1 e 120 anos." };
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        return { erro: "Informe uma altura válida entre 0,50 m e 2,50 m." };
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        return { erro: "Informe um peso válido entre 2 kg e 500 kg." };
    }

    return {
        dados: { nome, idade, altura, peso }
    };
}

function resetarFormulario() {
    editandoId = null;
    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;
    form.reset();
    limparErro();
    inputNome.focus();
}

function iniciarEdicao(id) {
    const pessoa = pessoas.find((item) => item.id === id);
    if (!pessoa) return;

    editandoId = pessoa.id;
    tituloForm.textContent = "Editar pessoa";
    btnSalvar.textContent = "Atualizar";
    btnCancelar.hidden = false;

    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    limparErro();
    inputNome.focus();
}

function excluirPessoa(id) {
    pessoas = pessoas.filter((item) => item.id !== id);
    salvarPessoas();

    if (editandoId === id) {
        resetarFormulario();
    }

    renderizarTabela();
}

function renderizarTabela() {
    tabelaBody.innerHTML = "";

    if (pessoas.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 7;
        td.className = "vazio";
        td.textContent = "Nenhuma pessoa cadastrada ainda.";
        tr.appendChild(td);
        tabelaBody.appendChild(tr);
        return;
    }

    pessoas.forEach((pessoa) => {
        const imc = calcularIMC(pessoa.peso, pessoa.altura);
        const classificacao = classificarIMC(imc);

        const tr = document.createElement("tr");

        const tdNome = document.createElement("td");
        tdNome.textContent = pessoa.nome;

        const tdIdade = document.createElement("td");
        tdIdade.textContent = `${pessoa.idade} anos`;

        const tdAltura = document.createElement("td");
        tdAltura.textContent = `${pessoa.altura.toFixed(2)} m`;

        const tdPeso = document.createElement("td");
        tdPeso.textContent = `${pessoa.peso.toFixed(1)} kg`;

        const tdImc = document.createElement("td");
        tdImc.textContent = imc.toFixed(1);

        const tdClass = document.createElement("td");
        tdClass.textContent = classificacao;

        const tdAcoes = document.createElement("td");
        tdAcoes.className = "acoes";

        const btnEditar = document.createElement("button");
        btnEditar.type = "button";
        btnEditar.className = "btn-acao editar";
        btnEditar.textContent = "Editar";
        btnEditar.addEventListener("click", () => iniciarEdicao(pessoa.id));

        const btnExcluir = document.createElement("button");
        btnExcluir.type = "button";
        btnExcluir.className = "btn-acao excluir";
        btnExcluir.textContent = "Excluir";
        btnExcluir.addEventListener("click", () => excluirPessoa(pessoa.id));

        tdAcoes.append(btnEditar, btnExcluir);
        tr.append(tdNome, tdIdade, tdAltura, tdPeso, tdImc, tdClass, tdAcoes);
        tabelaBody.appendChild(tr);
    });
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    limparErro();

    const { erro, dados } = validarCampos();
    if (erro) {
        mostrarErro(erro);
        return;
    }

    if (editandoId !== null) {
        pessoas = pessoas.map((item) =>
            item.id === editandoId ? { ...item, ...dados } : item
        );
    } else {
        const novaPessoa = {
            id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
            ...dados
        };
        pessoas.push(novaPessoa);
    }

    salvarPessoas();
    renderizarTabela();
    resetarFormulario();
});

btnCancelar.addEventListener("click", resetarFormulario);

renderizarTabela();