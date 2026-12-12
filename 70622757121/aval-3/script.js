
const CHAVE_PESSOAS = "pessoas";

const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const tabelaPessoas = document.getElementById("tabela-pessoas");
const mensagemErro = document.getElementById("erro");

let pessoas = carregarPessoas();

let proximoId = pessoas.reduce(
    (maior, pessoa) => Math.max(maior, Number(pessoa.id) || 0),
    0
) + 1;


// Ler formulário
function lerFormulario() {
    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };
}


// Validar dados
function validar(dados) {
    if (dados.nome.length < 2) {
        return "Informe um nome com pelo menos 2 caracteres.";
    }

    if (!Number.isInteger(dados.idade) ||
        dados.idade < 1 || dados.idade > 120) {
        return "Informe uma idade entre 1 e 120.";
    }

    if (!Number.isFinite(dados.altura) ||
        dados.altura < 0.5 || dados.altura > 2.5) {
        return "Altura deve estar entre 0,50 e 2,50 metros.";
    }

    if (!Number.isFinite(dados.peso) ||
        dados.peso < 2 || dados.peso > 500) {
        return "Peso deve estar entre 2 e 500 kg.";
    }

    return "";
}


// Calcular IMC
function calcularImc(peso, altura) {
    return peso / (altura * altura);
}


// Classificar IMC (referência para adultos)
function classificarImc(imc) {
    if (imc < 18.5) {
        return { texto: "Abaixo do peso", classe: "abaixo" };
    }

    if (imc < 25) {
        return { texto: "Peso normal", classe: "normal" };
    }

    if (imc < 30) {
        return { texto: "Sobrepeso", classe: "sobrepeso" };
    }

    if (imc < 35) {
        return { texto: "Obesidade grau I", classe: "obesidade" };
    }

    if (imc < 40) {
        return { texto: "Obesidade grau II", classe: "obesidade" };
    }

    return { texto: "Obesidade grau III", classe: "obesidade" };
}


// Formatar números
function formatar(valor, casas) {
    return Number(valor).toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}


// Criar célula
function criarCelula(texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    return td;
}


// Criar linha da tabela
function criarLinha(pessoa) {
    const tr = document.createElement("tr");

    const imc = calcularImc(pessoa.peso, pessoa.altura);
    const classificacao = classificarImc(imc);

    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade));
    tr.appendChild(criarCelula(formatar(pessoa.altura, 2) + " m"));
    tr.appendChild(criarCelula(formatar(pessoa.peso, 1) + " kg"));
    tr.appendChild(criarCelula(formatar(imc, 1)));

    const tdClassificacao = document.createElement("td");

    const selo = document.createElement("span");
    selo.className = "selo " + classificacao.classe;
    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);
    tr.appendChild(tdClassificacao);


    // Botão remover
    const tdAcoes = document.createElement("td");

    const botaoRemover = document.createElement("button");
    botaoRemover.type = "button";
    botaoRemover.className = "remover";
    botaoRemover.textContent = "Remover";

    botaoRemover.addEventListener("click", function() {
        removerPessoa(pessoa.id);
    });

    tdAcoes.appendChild(botaoRemover);
    tr.appendChild(tdAcoes);

    return tr;
}


// Mostrar tabela
function render() {
    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0) {
        const tr = document.createElement("tr");
        const td = criarCelula("Nenhuma pessoa cadastrada ainda.");

        td.colSpan = 7;
        td.className = "vazio";

        tr.appendChild(td);
        tabelaPessoas.appendChild(tr);
        return;
    }

    pessoas.forEach(function(pessoa) {
        tabelaPessoas.appendChild(criarLinha(pessoa));
    });
}


// Salvar no LocalStorage
function salvarPessoas() {
    try {
        localStorage.setItem(
            CHAVE_PESSOAS,
            JSON.stringify(pessoas)
        );
    } catch (erro) {
        mostrarErro("Não foi possível salvar os dados.");
    }
}


// Carregar dados salvos
function carregarPessoas() {
    try {
        const texto = localStorage.getItem(CHAVE_PESSOAS);

        if (!texto) {
            return [];
        }

        const dados = JSON.parse(texto);

        if (Array.isArray(dados)) {
            return dados;
        }

    } catch (erro) {
        console.log("Erro ao carregar dados:", erro);
    }

    return [];
}


// Remover pessoa
function removerPessoa(id) {
    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.id !== id;
    });

    salvarPessoas();
    render();
}


// Mostrar erro
function mostrarErro(texto) {
    mensagemErro.textContent = texto;
    mensagemErro.hidden = false;
}


// Limpar erro
function limparErro() {
    mensagemErro.textContent = "";
    mensagemErro.hidden = true;
}


// Cadastro
formPessoa.addEventListener("submit", function(e) {
    e.preventDefault();

    const dados = lerFormulario();
    const erro = validar(dados);

    if (erro !== "") {
        mostrarErro(erro);
        return;
    }

    limparErro();

    pessoas.push({
        id: proximoId++,
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso
    });

    salvarPessoas();
    render();

    formPessoa.reset();
    inputNome.focus();
});


// Inicializar
render();
