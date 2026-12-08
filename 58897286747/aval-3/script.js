[08:15, 08/12/2026] Alice: const $ = (id) => document.getElementById(id);

const form = $("form-pessoa");
const nome = $("input-nome");
const idade = $("input-idade");
const altura = $("input-altura");
const peso = $("input-peso");
const tabela = $("tabela-pessoas");
const erro = $("erro");

const CHAVE = "pessoas";
let pessoas = carregar();
let proximoId = Math.max(0, ...pessoas.map(p => p.id)) + 1;
let editando = null;

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) return ["Abaixo do peso", "abaixo"];
    if (imc < 25) return ["Peso normal", "normal"];
    if (imc < 30) return ["Sobrepeso", "sobrepeso"];
    return ["Obesidade", "obesidade"];
}

function formatar(valor, casas) {
    return Number(valor).toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}

function carregar() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE)) || [];
    } catch {
        return [];
    }
}

function salvar() {
    localStorage.setItem(CHAVE, JSON.stringify(pessoas));
}

function validar(d) {
    if (d.nome.length < 2) return "Informe um nome com pelo menos duas letras.";
    if (!Number.isInteger(d.idade) || d.idade < 1 || d.idade > 120)
        return "A idade deve ser um número inteiro entre 1 e 120.";
    if (d.altura < 0.5 || d.altura > 2.5 || !Number.isFinite(d.altura))
        return "A altura deve estar entre 0,50 m e 2,50 m.";
    if (d.peso < 2 || d.peso > 500 || !Number.isFinite(d.peso))
        return "O peso deve estar entre 2 e 500 kg.";
    return "";
}

function celula(linha, texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    linha.appendChild(td);
    return td;
}

function render() {
    tabela.replaceChildren();

    if (!pessoas.length) {
        const tr = document.createElement("tr");
        const td = celula(tr, "Nenhuma pessoa cadastrada.");
        td.colSpan = 7;
        td.className = "vazio";
        tabela.appendChild(tr);
        return;
    }

    pessoas.forEach(p => {
        const tr = document.createElement("tr");
        const imc = calcularIMC(p.peso, p.altura);
        const [texto, classe] = classificarIMC(imc);

        [p.nome, p.idade, ${formatar(p.altura, 2)} m,
         ${formatar(p.peso, 1)} kg, formatar(imc, 1)].forEach(v => celula(tr, v));

        const td = celula(tr, "");
        const selo = document.createElement("span");
        selo.className = selo ${classe};
        selo.textContent = texto;
        td.appendChild(selo);

        const acoes = celula(tr, "");
        acoes.className = "acoes";
        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.onclick = () => preencher(p);
        const apagar = document.createElement("button");
        apagar.textContent = "Apagar";
        apagar.className = "remover";
        apagar.onclick = () => {
            if (confirm(Apagar o cadastro de ${p.nome}?)) {
                pessoas = pessoas.filter(item => item.id !== p.id);
                if (editando === p.id) cancelar();
                salvar();
                render();
            }
        };
        acoes.append(editar, apagar);
        tabela.appendChild(tr);
    });
}

function preencher(p) {
    editando = p.id;
    nome.value = p.nome;
    idade.value = p.idade;
    altura.value = p.altura;
    peso.value = p.peso;
    $("titulo-form").textContent = "Editar pessoa";
    $("btn-salvar").textContent = "Atualizar";
    $("btn-cancelar").hidden = false;
    render();
}

function cancelar() {
    editando = null;
    form.reset();
    $("titulo-form").textContent = "Nova pessoa";
    $("btn-salvar").textContent = "Salvar";
    $("btn-cancelar").hidden = true;
    erro.hidden = true;
    erro.textContent = "";
    render();
}

form.addEventListener("submit", e => {
    e.preventDefault();

    const dados = {
        nome: nome.value.trim(),
        idade: Number(idade.value),
        altura: Number(altura.value),
        peso: Number(peso.value)
    };

    const mensagem = validar(dados);
    if (mensagem) {
        erro.textContent = mensagem;
        erro.hidden = false;
        return;
    }

    if (editando === null) pessoas.push({ id: proximoId++, ...dados });
    else pessoas = pessoas.map(p => p.id === editando ? { ...p, ...dados } : p);

    salvar();
    cancelar();
    nome.focus();
});

$("btn-cancelar").addEventListener("click", cancelar);

render();
