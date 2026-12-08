// ==========================================================
// Calculadora de IMC - script.js
// ==========================================================

const form = document.getElementById('form-pessoa');
const tituloForm = document.getElementById('titulo-form');
const inputNome = document.getElementById('input-nome');
const inputIdade = document.getElementById('input-idade');
const inputAltura = document.getElementById('input-altura');
const inputPeso = document.getElementById('input-peso');
const btnSalvar = document.getElementById('btn-salvar');
const btnCancelar = document.getElementById('btn-cancelar');
const msgErro = document.getElementById('erro');
const tabelaPessoas = document.getElementById('tabela-pessoas');

function carregarPessoas() {
    try {
        const dadosSalvos = localStorage.getItem('controle_imc_pessoas');
        return dadosSalvos ? JSON.parse(dadosSalvos) : [];
    } catch (erro) {
        return [];
    }
}

function salvarNoLocalStorage() {
    try {
        localStorage.setItem('controle_imc_pessoas', JSON.stringify(pessoas));
    } catch (erro) {}
}

let pessoas = carregarPessoas();
let idEmEdicao = null;

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) return { texto: 'Abaixo do peso', classe: 'abaixo' };
    if (imc < 25) return { texto: 'Peso normal', classe: 'normal' };
    if (imc < 30) return { texto: 'Sobrepeso', classe: 'sobrepeso' };
    return { texto: 'Obesidade', classe: 'obesidade' };
}

function formatarNumero(valor, casas) {
    return valor.toFixed(casas).replace('.', ',');
}

function limparErros() {
    msgErro.hidden = true;
    msgErro.textContent = '';
    [inputNome, inputIdade, inputAltura, inputPeso].forEach((input) => {
        input.classList.remove('invalido');
    });
}

function exibirErro(mensagem, campoInvalido) {
    msgErro.textContent = mensagem;
    msgErro.hidden = false;
    if (campoInvalido) {
        campoInvalido.classList.add('invalido');
        campoInvalido.focus();
    }
}

function validarFormulario() {
    limparErros();

    const nome = inputNome.value.trim();
    const idade = Number(inputIdade.value);
    const altura = Number(String(inputAltura.value).replace(',', '.'));
    const peso = Number(String(inputPeso.value).replace(',', '.'));

    if (!nome) {
        exibirErro('Por favor, informe o nome.', inputNome);
        return null;
    }

    if (!inputIdade.value || !Number.isInteger(idade) || idade < 1 || idade > 120) {
        exibirErro('Informe uma idade válida entre 1 e 120 anos.', inputIdade);
        return null;
    }

    if (!inputAltura.value || isNaN(altura) || altura < 0.5 || altura > 2.5) {
        exibirErro('Informe uma altura válida entre 0,50 m e 2,50 m.', inputAltura);
        return null;
    }

    if (!inputPeso.value || isNaN(peso) || peso < 2 || peso > 500) {
        exibirErro('Informe um peso válido entre 2 kg e 500 kg.', inputPeso);
        return null;
    }

    return { nome, idade, altura, peso };
}

function iniciarEdicao(id) {
    const pessoa = pessoas.find((p) => p.id === id);
    if (!pessoa) return;

    limparErros();
    idEmEdicao = id;

    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    tituloForm.textContent = 'Editar pessoa';
    btnSalvar.textContent = 'Atualizar';
    btnCancelar.hidden = false;

    renderizarTabela();
    inputNome.focus();
}

function cancelarEdicao() {
    idEmEdicao = null;
    form.reset();
    limparErros();

    tituloForm.textContent = 'Nova pessoa';
    btnSalvar.textContent = 'Salvar';
    btnCancelar.hidden = true;

    renderizarTabela();
}

function removerPessoa(id) {
    if (idEmEdicao === id) {
        cancelarEdicao();
    }

    pessoas = pessoas.filter((pessoa) => pessoa.id !== id);
    salvarNoLocalStorage();
    renderizarTabela();
}

function renderizarTabela() {
    tabelaPessoas.innerHTML = '';

    if (pessoas.length === 0) {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td colspan="7" class="vazio">Nenhuma pessoa cadastrada ainda.</td>`;
        tabelaPessoas.appendChild(tr);
        return;
    }

    pessoas.forEach((pessoa) => {
        const imc = calcularIMC(pessoa.peso, pessoa.altura);
        const classificacao = classificarIMC(imc);

        const tr = document.createElement('tr');
        if (pessoa.id === idEmEdicao) {
            tr.classList.add('em-edicao');
        }

        const tdNome = document.createElement('td');
        tdNome.textContent = pessoa.nome;

        const tdIdade = document.createElement('td');
        tdIdade.textContent = `${pessoa.idade} anos`;

        const tdAltura = document.createElement('td');
        tdAltura.textContent = `${formatarNumero(pessoa.altura, 2)} m`;

        const tdPeso = document.createElement('td');
        tdPeso.textContent = `${formatarNumero(pessoa.peso, 1)} kg`;

        const tdImc = document.createElement('td');
        tdImc.textContent = formatarNumero(imc, 1);

        const tdClassificacao = document.createElement('td');
        const spanSelo = document.createElement('span');
        spanSelo.className = `selo ${classificacao.classe}`;
        spanSelo.textContent = classificacao.texto;
        tdClassificacao.appendChild(spanSelo);

        const tdAcoes = document.createElement('td');
        tdAcoes.className = 'acoes';

        const btnEditar = document.createElement('button');
        btnEditar.type = 'button';
        btnEditar.textContent = 'Editar';
        btnEditar.addEventListener('click', () => iniciarEdicao(pessoa.id));

        const btnRemover = document.createElement('button');
        btnRemover.type = 'button';
        btnRemover.className = 'remover';
        btnRemover.textContent = 'Remover';
        btnRemover.addEventListener('click', () => removerPessoa(pessoa.id));

        tdAcoes.append(btnEditar, btnRemover);

        tr.append(
            tdNome,
            tdIdade,
            tdAltura,
            tdPeso,
            tdImc,
            tdClassificacao,
            tdAcoes
        );

        tabelaPessoas.appendChild(tr);
    });
}

function salvarPessoa() {
    const dados = validarFormulario();
    if (!dados) return;

    if (idEmEdicao !== null) {
        pessoas = pessoas.map((pessoa) =>
            pessoa.id === idEmEdicao ? { id: idEmEdicao, ...dados } : pessoa
        );
        salvarNoLocalStorage();
        cancelarEdicao();
    } else {
        pessoas.push({
            id: Date.now(),
            ...dados
        });
        salvarNoLocalStorage();
        form.reset();
        renderizarTabela();
    }
}

btnSalvar.addEventListener('click', salvarPessoa);
btnCancelar.addEventListener('click', cancelarEdicao);

[inputNome, inputIdade, inputAltura, inputPeso].forEach((input) => {
    input.addEventListener('input', () => {
        if (input.classList.contains('invalido')) {
            input.classList.remove('invalido');
            msgErro.hidden = true;
        }
    });
});

// Inicialização
renderizarTabela();