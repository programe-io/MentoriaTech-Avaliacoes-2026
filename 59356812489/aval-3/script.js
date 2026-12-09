
const formulario = document.getElementById("formulario");
const lista = document.getElementById("listaPacientes");
const busca = document.getElementById("busca");

let pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];

function salvar() {
    localStorage.setItem("pacientes", JSON.stringify(pacientes));
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const paciente = {
        nome: document.getElementById("nome").value,
        nascimento: document.getElementById("nascimento").value,
        telefone: document.getElementById("telefone").value,
        email: document.getElementById("email").value,
        endereco: document.getElementById("endereco").value,
        doenca: document.getElementById("doenca").value,
        qualDoenca: document.getElementById("qualDoenca").value,
        alergia: document.getElementById("alergia").value,
        qualAlergia: document.getElementById("qualAlergia").value,
        medicamentos: document.getElementById("medicamentos").value,
        quaisMedicamentos: document.getElementById("quaisMedicamentos").value,
        observacoes: document.getElementById("observacoes").value
    };

    pacientes.push(paciente);

    salvar();
    mostrarPacientes();

    formulario.reset();

    alert("Paciente cadastrado com sucesso!");
});

function mostrarPacientes(filtro = "") {
    lista.innerHTML = "";

    pacientes.forEach((paciente, index) => {
        if (paciente.nome.toLowerCase().includes(filtro.toLowerCase())) {

            const div = document.createElement("div");
            div.className = "paciente";

            const titulo = document.createElement("h3");
            titulo.textContent = paciente.nome;

            const informacoes = document.createElement("p");
            informacoes.textContent =
                `Nascimento: ${paciente.nascimento} | Telefone: ${paciente.telefone}`;

            const botao = document.createElement("button");
            botao.textContent = "Excluir";
            botao.className = "excluir";

            botao.onclick = () => {
                if (confirm("Deseja excluir este paciente?")) {
                    pacientes.splice(index, 1);
                    salvar();
                    mostrarPacientes(busca.value);
                }
            };

            div.appendChild(titulo);
            div.appendChild(informacoes);
            div.appendChild(botao);

            lista.appendChild(div);
        }
    });
}

busca.addEventListener("input", function() {
    mostrarPacientes(busca.value);
});

mostrarPacientes();
