
const formPaciente = document.getElementById("formPaciente");
const resultado = document.getElementById("resultado");

// Cadastro e cálculo do IMC
formPaciente.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    if (peso <= 0 || altura <= 0) {
        resultado.textContent = "Informe valores válidos.";
        return;
    }

    const imc = peso / (altura * altura);

    let classificacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Faixa de peso considerada adequada";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III";
    }

    resultado.innerHTML = `
        <h2>Resultado do paciente</h2>
        <p>Nome: ${nome}</p>
        <p>IMC: ${imc.toFixed(2)}</p>
        <p>Classificação: ${classificacao}</p>
    `;

    formPaciente.reset();
});

// Gerenciador de tarefas
const formTarefa = document.getElementById("formTarefa");
const listaTarefas = document.getElementById("listaTarefas");

formTarefa.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.getElementById("tituloTarefa").value;

    criarTarefa(titulo);

    formTarefa.reset();
});

function criarTarefa(titulo) {
    const li = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = titulo;

    // Editar título
    const editar = document.createElement("button");
    editar.textContent = "Editar";

    editar.addEventListener("click", function() {
        const novoTitulo = prompt("Digite o novo título:", texto.textContent);

        if (novoTitulo && novoTitulo.trim() !== "") {
            texto.textContent = novoTitulo.trim();
        }
    });

    // Alterar status
    const status = document.createElement("button");
    status.textContent = "Em andamento";

    status.addEventListener("click", function() {
        if (status.textContent === "Em andamento") {
            status.textContent = "Concluída";
            li.className = "concluida";
        } else {
            status.textContent = "Em andamento";
            li.className = "andamento";
        }
    });

    li.appendChild(texto);
    li.appendChild(editar);
    li.appendChild(status);

    listaTarefas.appendChild(li);
}
