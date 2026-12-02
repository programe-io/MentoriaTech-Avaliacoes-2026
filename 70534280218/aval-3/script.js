let pacientes = [];

function cadastrarPaciente() {
    const nome = document.getElementById("nome").value.trim();
    const idade = document.getElementById("idade").value;
    const telefone = document.getElementById("telefone").value.trim();
    const servico = document.getElementById("servico").value;

    if (nome === "" || idade === "" || telefone === "" || servico === "") {
        alert("Preencha todos os campos!");
        return;
    \}

    if (Number(idade) < 0 || Number(idade) > 120) {
        alert("Digite uma idade válida!");
        return;
    \}

    const paciente = {
        id: Date.now(),
        nome: nome,
        idade: idade,
        telefone: telefone,
        servico: servico
    \};

    pacientes.push(paciente);

    document.getElementById("nome").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("servico").value = "";

    listarPacientes();
\}

function listarPacientes() {
    const lista = document.getElementById("listaPacientes");
    const pesquisa = document.getElementById("pesquisa").value.toLowerCase();

    lista.innerHTML = "";

    const filtrados = pacientes.filter(paciente =>
        paciente.nome.toLowerCase().includes(pesquisa)
    );

    if (filtrados.length === 0) {
        lista.innerHTML = "<p>Nenhum paciente encontrado.</p>";
        return;
    \}

    filtrados.forEach(paciente => {
        lista.innerHTML += `
            <div class="paciente">
                <h3>\${paciente.nome\}</h3>
                <p>Idade: \${paciente.idade\} anos</p>
                <p>Telefone: \${paciente.telefone\}</p>
                <p>Atendimento: \${paciente.servico\}</p>

                <button class="excluir" onclick="excluirPaciente(\${paciente.id\})">
                    Excluir
                </button>
            </div>
        `;
    \});
\}

function excluirPaciente(id) {
    pacientes = pacientes.filter(paciente => paciente.id !== id);
    listarPacientes();
\}$0