/* ==========================================================
   Calculadora de IMC - lógica da aplicação
   ========================================================== */

const CHAVE_STORAGE = "imc-pessoas";

// ---------- Elementos ----------
const form = document.getElementById("form-pessoa");
const tituloForm = document.getElementById("titulo-form");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const erro = document.getElementById("erro");
const tabela = document.getElementById("tabela-pessoas");

const campos = [inputNome, inputIdade, inputAltura, inputPeso];

// ---------- Estado ----------
let pessoas = carregar();
let idEmEdicao = null;

// ---------- Persistência ----------
function carregar() {
    try {
        const dados = JSON.parse(localStorage.getItem(CHAVE_STORAGE));
        return Array.isArray(dados) ? dados : [];
    } catch {
        return [];
    }
}

function salvar() {
    try {
        localStorage.setItem(CHAVE_STORAGE, JSON.stringify(pessoas));
    } catch {
        /* sem armazenamento disponível: a lista vive só na memória */
    }
}

// ---------- Cálculo e classificação ----------
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificar(imc) {
    if (imc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo" };
    if (imc < 25) return { texto: "Peso normal", classe: "normal" };
    if (imc < 30) return { texto: "Sobrepeso", classe: "sobrepeso" };
    if (imc < 35) return { texto: "Obesidade grau I", classe: "obesidade" };
    if (imc < 40) return { texto: "Obesidade grau II", classe: "obesidade" };
    return { texto: "Obesidade grau III", classe: "obesidade" };
}

function formatar(numero, casas) {
    return numero.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas,
    });
}

// ---------- Validação ----------
function mostrarErro(mensagem, campo) {
    erro.textContent = mensagem;
    erro.hidden = false;
    if (campo) {
        campo.classList.add("invalido");
        campo.focus();
    }
}

function limparErro() {
    erro.hidden = true;
    erro.textContent = "";
    campos.forEach((c) => c.classList.remove("invalido"));
}

function lerFormulario() {
    limparErro();

    const nome = inputNome.value.trim();
    const idade = Number(inputIdade.value);
    const altura = Number(inputAltura.value);
    const peso = Number(inputPeso.value);

    if (nome === "") {
        mostrarErro("Informe o nome da pessoa.", inputNome);
        return null;
    }
    if (!inputIdade.value || !Number.isInteger(idade) || idade < 1 || idade > 120) {
        mostrarErro("Informe uma idade válida (1 a 120 anos).", inputIdade);
        return null;
    }
    if (!inputAltura.value || altura < 0.5 || altura > 2.5) {
        mostrarErro("Informe uma altura válida em metros (0,50 a 2,50).", inputAltura);
        return null;
    }
    if (!inputPeso.value || peso < 2 || peso > 500) {
        mostrarErro("Informe um peso válido em kg (2 a 500).", inputPeso);
        return null;
    }

    return { nome, idade, altura, peso };
}

// ---------- Renderização ----------
function criarCelula(texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    return td;
}

function criarBotao(texto, classe, aoClicar) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = texto;
    if (classe) botao.className = classe;
    botao.addEventListener("click", aoClicar);
    return botao;
}

function renderizar() {
    tabela.replaceChildren();

    if (pessoas.length === 0) {
        const tr = document.createElement("tr");
        const td = criarCelula("Nenhuma pessoa cadastrada ainda.");
        td.colSpan = 7;
        td.className = "vazio";
        tr.appendChild(td);
        tabela.appendChild(tr);
        return;
    }

    pessoas.forEach((pessoa) => {
        const imc = calcularIMC(pessoa.peso, pessoa.altura);
        const { texto, classe } = classificar(imc);

        const tr = document.createElement("tr");
        if (pessoa.id === idEmEdicao) tr.classList.add("em-edicao");

        tr.appendChild(criarCelula(pessoa.nome));
        tr.appendChild(criarCelula(`${pessoa.idade} anos`));
        tr.appendChild(criarCelula(`${formatar(pessoa.altura, 2)} m`));
        tr.appendChild(criarCelula(`${formatar(pessoa.peso, 1)} kg`));
        tr.appendChild(criarCelula(formatar(imc, 1)));

        const tdClass = document.createElement("td");
        const selo = document.createElement("span");
        selo.className = `selo ${classe}`;
        selo.textContent = texto;
        tdClass.appendChild(selo);
        tr.appendChild(tdClass);

        const tdAcoes = document.createElement("td");
        tdAcoes.className = "acoes";
        tdAcoes.appendChild(criarBotao("Editar", "", () => iniciarEdicao(pessoa.id)));
        tdAcoes.appendChild(criarBotao("Remover", "remover", () => remover(pessoa.id)));
        tr.appendChild(tdAcoes);

        tabela.appendChild(tr);
    });
}

// ---------- Ações ----------
function iniciarEdicao(id) {
    const pessoa = pessoas.find((p) => p.id === id);
    if (!pessoa) return;

    idEmEdicao = id;
    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    tituloForm.textContent = "Editando pessoa";
    btnSalvar.textContent = "Atualizar";
    btnCancelar.hidden = false;

    limparErro();
    renderizar();
    inputNome.focus();
    form.scrollIntoView({ behavior: "smooth", block: "center" });
}

function sairDaEdicao() {
    idEmEdicao = null;
    form.reset();
    limparErro();
    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;
    renderizar();
}

function remover(id) {
    const pessoa = pessoas.find((p) => p.id === id);
    if (!pessoa) return;
    if (!confirm(`Remover "${pessoa.nome}" da lista?`)) return;

    pessoas = pessoas.filter((p) => p.id !== id);
    salvar();
    if (id === idEmEdicao) {
        sairDaEdicao();
    } else {
        renderizar();
    }
}

form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const dados = lerFormulario();
    if (!dados) return;

    if (idEmEdicao !== null) {
        pessoas = pessoas.map((p) => (p.id === idEmEdicao ? { ...p, ...dados } : p));
    } else {
        pessoas.push({ id: Date.now(), ...dados });
    }

    salvar();
    sairDaEdicao();
    inputNome.focus();
});

btnCancelar.addEventListener("click", sairDaEdicao);

// Tira o destaque de erro assim que a pessoa volta a digitar
campos.forEach((campo) => {
    campo.addEventListener("input", () => campo.classList.remove("invalido"));
});

renderizar();
