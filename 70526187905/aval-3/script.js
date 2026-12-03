
let fichas = [];

document.getElementById("formAnamnese")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let ficha = {
        nome: document.getElementById("nome").value,
        nascimento: document.getElementById("nascimento").value,
        telefone: document.getElementById("telefone").value,
        email: document.getElementById("email").value,
        profissao: document.getElementById("profissao").value,
        doenca: document.getElementById("doenca").value,
        detalhesDoenca: document.getElementById("detalhesDoenca").value,
        medicamentos: document.getElementById("medicamentos").value,
        detalhesMedicamentos: document.getElementById("detalhesMedicamentos").value,
        alergia: document.getElementById("alergia").value,
        detalhesAlergia: document.getElementById("detalhesAlergia").value,
        atividade: document.getElementById("atividade").value,
        alimentacao: document.getElementById("alimentacao").value,
        sono: document.getElementById("sono").value,
        queixa: document.getElementById("queixa").value,
        observacoes: document.getElementById("observacoes").value
    };

    fichas.push(ficha);

    atualizarFichas();

    alert("Ficha cadastrada com sucesso!");

    this.reset();
});

function atualizarFichas() {

    let lista = document.getElementById("listaFichas");

    lista.innerHTML = "";

    fichas.forEach((ficha, index) => {

        lista.innerHTML += `
            <div class="ficha">
                <h3>${escapar(ficha.nome)}</h3>

                <p><strong>Nascimento:</strong> ${escapar(ficha.nascimento)}</p>
                <p><strong>Telefone:</strong> ${escapar(ficha.telefone)}</p>
                <p><strong>E-mail:</strong> ${escapar(ficha.email)}</p>
                <p><strong>Profissão:</strong> ${escapar(ficha.profissao)}</p>
                <p><strong>Doenças:</strong> ${escapar(ficha.detalhesDoenca || ficha.doenca)}</p>
                <p><strong>Medicamentos:</strong> ${escapar(ficha.detalhesMedicamentos || ficha.medicamentos)}</p>
                <p><strong>Alergias:</strong> ${escapar(ficha.detalhesAlergia || ficha.alergia)}</p>
                <p><strong>Atividade física:</strong> ${escapar(ficha.atividade)}</p>
                <p><strong>Alimentação:</strong> ${escapar(ficha.alimentacao)}</p>
                <p><strong>Sono:</strong> ${escapar(ficha.sono)}</p>
                <p><strong>Queixa:</strong> ${escapar(ficha.queixa)}</p>
                <p><strong>Observações:</strong> ${escapar(ficha.observacoes)}</p>

                <button class="excluir"
                    onclick="excluirFicha(${index})">
                    Excluir Ficha
                </button>
            </div>
        `;
    });

    if (fichas.length === 0) {
        lista.innerHTML = "Nenhuma ficha cadastrada.";
    }
}

function escapar(valor) {
    let div = document.createElement("div");
    div.textContent = String(valor ?? "");
    return div.innerHTML;
}

function excluirFicha(index) {

    if (confirm("Deseja realmente excluir esta ficha?")) {
        fichas.splice(index, 1);
        atualizarFichas();
    }
}
