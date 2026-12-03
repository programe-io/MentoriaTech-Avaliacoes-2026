
let registros = [];

// Elemento da tabela
const tabelaRegistros = document.getElementById("tabelaRegistros");

// Elemento do formulário
const formulario = document.getElementById("formulario");


/* Início das Funções de Negócio */

// Validar os dados
function validarDados(peso, altura) {

    if (peso <= 0 || !Number.isFinite(peso)) {
        throw new Error("Peso inválido.");
    }

    if (altura <= 0 || !Number.isFinite(altura)) {
        throw new Error("Altura inválida.");
    }
}

// Calcular IMC
function calcularIMC(peso, altura) {

    validarDados(peso, altura);

    const alturaMetros = altura / 100;

    return peso / (alturaMetros * alturaMetros);
}

// Cadastrar registro
function cadastrarRegistro(peso, altura) {

    const imc = calcularIMC(peso, altura);

    const novoRegistro = {
        codigo: registros.length + 1,
        peso: peso,
        altura: altura,
        imc: imc
    };

    registros.push(novoRegistro);
}

// Excluir registro
function excluirRegistro(codigo) {

    registros = registros.filter(
        registro => registro.codigo !== codigo
    );
}

/* Fim das Funções de Negócio */


/* Início das Funções de Interface */

// Criar linha da tabela
function criarLinha(registro) {

    const tr = document.createElement("tr");

    const tdPeso = document.createElement("td");
    tdPeso.textContent = registro.peso + " kg";

    const tdAltura = document.createElement("td");
    tdAltura.textContent = registro.altura + " cm";

    const tdIMC = document.createElement("td");
    tdIMC.textContent = registro.imc.toFixed(2);

    const tdAcao = document.createElement("td");

    const botaoExcluir = document.createElement("button");

    botaoExcluir.textContent = "Excluir";
    botaoExcluir.classList.add("excluir");

    botaoExcluir.addEventListener("click", () => {
        excluirRegistro(registro.codigo);
        render();
    });

    tdAcao.appendChild(botaoExcluir);

    tr.appendChild(tdPeso);
    tr.appendChild(tdAltura);
    tr.appendChild(tdIMC);
    tr.appendChild(tdAcao);

    return tr;
}

// Atualizar tabela
function render() {

    tabelaRegistros.innerHTML = "";

    if (registros.length === 0) {

        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 4;
        td.classList.add("vazio");

        td.textContent = "Nenhum registro de IMC cadastrado ainda.";

        tr.appendChild(td);
        tabelaRegistros.appendChild(tr);

        return;
    }

    registros.forEach((registro) => {

        tabelaRegistros.appendChild(criarLinha(registro));

    });
}

/* Fim das Funções de Interface */


// Evento do formulário
formulario.addEventListener("submit", (event) => {

    event.preventDefault();

    const peso = Number(document.getElementById("peso").value);

    const altura = Number(document.getElementById("altura").value);

    try {

        cadastrarRegistro(peso, altura);

        formulario.reset();

        render();

    } catch (erro) {

        alert(erro.message);

    }

});


// Renderizar inicialmente
render();
