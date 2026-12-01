
const formulario = document.getElementById("formulario");
const listaFichas = document.getElementById("listaFichas");

let fichas = [];

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const ficha = {
        nome: document.getElementById("nome").value,
        idade: document.getElementById("idade").value,
        sexo: document.getElementById("sexo").value,
        telefone: document.getElementById("telefone").value,
        email: document.getElementById("email").value,
        queixa: document.getElementById("queixa").value,
        historico: document.getElementById("historico").value,
        medicamentos: document.getElementById("medicamentos").value,
        alergias: document.getElementById("alergias").value,
        observacoes: document.getElementById("observacoes").value
    };

    fichas.push(ficha);

    mostrarFichas();

    formulario.reset();

    alert("Ficha cadastrada com sucesso!");
});

function mostrarFichas() {
    listaFichas.innerHTML = "";

    fichas.forEach((ficha, index) => {
        const div = document.createElement("div");
        div.className = "ficha";

        const titulo = document.createElement("h3");
        titulo.textContent = ficha.nome;

        const dados = document.createElement("p");
        dados.textContent = `Idade: ${ficha.idade} | Sexo: ${ficha.sexo}`;

        const contato = document.createElement("p");
        contato.textContent = `Telefone: ${ficha.telefone} | E-mail: ${ficha.email}`;

        const queixa = document.createElement("p");
        queixa.textContent = `Queixa: ${ficha.queixa}`;

        const historico = document.createElement("p");
        historico.textContent = `Histórico: ${ficha.historico}`;

        const medicamentos = document.createElement("p");
        medicamentos.textContent = `Medicamentos: ${ficha.medicamentos}`;

        const alergias = document.createElement("p");
        alergias.textContent = `Alergias: ${ficha.alergias}`;

        const observacoes = document.createElement("p");
        observacoes.textContent = `Observações: ${ficha.observacoes}`;

        const botao = document.createElement("button");
        botao.textContent = "Excluir ficha";
        botao.className = "excluir";

        botao.onclick = function() {
            fichas.splice(index, 1);
            mostrarFichas();
        };

        div.append(
            titulo,
            dados,
            contato,
            queixa,
            historico,
            medicamentos,
            alergias,
            observacoes,
            botao
        );

        listaFichas.appendChild(div);
    });
}
