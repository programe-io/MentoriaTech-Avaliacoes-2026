
const form = document.getElementById('form-pessoa');

const campoNome = document.getElementById('input-nome');
const campoIdade = document.getElementById('input-idade');
const campoAltura = document.getElementById('input-altura');
const campoPeso = document.getElementById('input-peso');

const tabela = document.getElementById('tabela-pessoas');
const erro = document.getElementById('erro');

const tituloForm = document.getElementById('titulo-form');
const botaoSalvar = document.getElementById('btn-salvar');
const botaoCancelar = document.getElementById('btn-cancelar');
const contador = document.getElementById('contador');

let pessoas = [];
let indiceEdicao = null;

// Mostrar mensagem de erro
function mostrarErro(mensagem) {
    erro.textContent = mensagem;
    erro.hidden = false;
}

// Limpar formulário
function limparFormulario() {
    form.reset();

    indiceEdicao = null;

    tituloForm.textContent = 'Nova pessoa';
    botaoSalvar.textContent = 'Salvar';
    botaoCancelar.hidden = true;

    erro.hidden = true;
}

// Classificação de referência para adultos
function classificarIMC(imc, idade) {
    if (idade < 20) {
        return 'Avaliação por idade';
    }

    if (imc < 18.5) return 'Abaixo do peso';
    if (imc < 25) return 'Faixa de referência';
    if (imc < 30) return 'Acima da faixa';

    return 'Fora da faixa de referência';
}

// Mostrar pessoas na tabela
function renderizarTabela() {
    tabela.innerHTML = '';

    if (pessoas.length === 0) {
        tabela.innerHTML = `
            <tr>
                <td class="vazio" colspan="7">
                    Nenhuma pessoa cadastrada.
                </td>
            </tr>
        `;
    }

    pessoas.forEach((pessoa, indice) => {

        const imc = pessoa.peso /
            (pessoa.altura * pessoa.altura);

        const classificacao = classificarIMC(
            imc,
            pessoa.idade
        );

        const linha = document.createElement('tr');

        const valores = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2) + ' m',
            pessoa.peso.toFixed(1) + ' kg',
            imc.toFixed(2),
            classificacao
        ];

        valores.forEach((valor, posicao) => {

            const celula = document.createElement('td');

            if (posicao === 5) {
                const selo = document.createElement('span');

                selo.className = 'selo';
                selo.textContent = valor;

                celula.appendChild(selo);
            } else {
                celula.textContent = valor;
            }

            linha.appendChild(celula);
        });

        // Botões de ação
        const celulaAcoes = document.createElement('td');
        celulaAcoes.className = 'acoes';

        const btnEditar = document.createElement('button');
        btnEditar.textContent = 'Editar';

        btnEditar.addEventListener('click', () => {
            editarPessoa(indice);
        });

        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'Excluir';
        btnExcluir.className = 'remover';

        btnExcluir.addEventListener('click', () => {
            excluirPessoa(indice);
        });

        celulaAcoes.append(btnEditar, btnExcluir);

        linha.appendChild(celulaAcoes);
        tabela.appendChild(linha);
    });

    contador.textContent = pessoas.length === 1
        ? '1 pessoa'
        : `${pessoas.length} pessoas`;
}

// Salvar cadastro
form.addEventListener('submit', function(event) {

    event.preventDefault();

    erro.hidden = true;

    const nome = campoNome.value.trim();
    const idade = Number(campoIdade.value);
    const altura = Number(campoAltura.value);
    const peso = Number(campoPeso.value);

    if (
        !nome ||
        !Number.isInteger(idade) ||
        idade < 1 || idade > 120 ||
        !Number.isFinite(altura) ||
        altura < 0.5 || altura > 2.5 ||
        !Number.isFinite(peso) ||
        peso < 2 || peso > 500
    ) {
        mostrarErro('Preencha todos os campos corretamente.');
        return;
    }

    const pessoa = {
        nome,
        idade,
        altura,
        peso
    };

    if (indiceEdicao === null) {
        pessoas.push(pessoa);
    } else {
        pessoas[indiceEdicao] = pessoa;
    }

    limparFormulario();
    renderizarTabela();
});

// Editar pessoa
function editarPessoa(indice) {

    const pessoa = pessoas[indice];

    campoNome.value = pessoa.nome;
    campoIdade.value = pessoa.idade;
    campoAltura.value = pessoa.altura;
    campoPeso.value = pessoa.peso;

    indiceEdicao = indice;

    tituloForm.textContent = 'Editar pessoa';
    botaoSalvar.textContent = 'Atualizar';
    botaoCancelar.hidden = false;

    campoNome.focus();
}

// Excluir pessoa
function excluirPessoa(indice) {

    const confirmar = confirm(
        `Deseja excluir ${pessoas[indice].nome}?`
    );

    if (!confirmar) return;

    pessoas.splice(indice, 1);

    if (indiceEdicao === indice) {
        limparFormulario();
    } else if (
        indiceEdicao !== null &&
        indiceEdicao > indice
    ) {
        indiceEdicao--;
    }

    renderizarTabela();
}

// Cancelar edição
botaoCancelar.addEventListener('click', function() {
    limparFormulario();
    renderizarTabela();
});

// Iniciar tabela
renderizarTabela();
