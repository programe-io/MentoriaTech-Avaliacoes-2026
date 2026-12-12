
let pacientes = [];

const formulario = document.getElementById("formPaciente");
const lista = document.getElementById("listaPacientes");
const pesquisa = document.getElementById("pesquisa");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    if (!nome || idade <= 0 || peso <= 0 || altura <= 0) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const imc = peso / (altura * altura);

    let classificacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III";
    }

    const paciente = {
        id: Date.now(),
        nome,
        idade,
        peso,
        altura,
        imc: imc.toFixed(2),
        classificacao
    };

    pacientes.push(paciente);

    formulario.reset();
    mostrarPacientes();
});

function mostrarPacientes() {
    lista.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const filtrados = pacientes.filter(p =>
        p.nome.toLowerCase().includes(termo)
    );

    if (filtrados.length === 0) {
        lista.innerHTML = "<p>Nenhum paciente encontrado.</p>";
        return;
    }

    filtrados.forEach(paciente => {
        const card = document.createElement("div");
        card.className = "paciente";

        const titulo = document.createElement("h3");
        titulo.textContent = paciente.nome;

        const dados = document.createElement("div");
        dados.className = "resultado";
        dados.textContent =
            `Idade: ${paciente.idade} anos | Peso: ${paciente.peso} kg | Altura: ${paciente.altura} m | IMC: ${paciente.imc} | Classificação: ${paciente.classificacao}`;

        const apagar = document.createElement("button");
        apagar.textContent = "Apagar paciente";
        apagar.addEventListener("click", () => removerPaciente(paciente.id));

        card.append(titulo, dados, apagar);
        lista.appendChild(card);
    });
}

function removerPaciente(id) {
    if (confirm("Deseja realmente apagar este paciente?")) {
        pacientes = pacientes.filter(p => p.id !== id);
        mostrarPacientes();
    }
}

pesquisa.addEventListener("input", mostrarPacientes);
