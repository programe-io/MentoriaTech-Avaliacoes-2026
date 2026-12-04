
let fichas = JSON.parse(
    localStorage.getItem("fichasAnamnese")
) || [];

const form = document.getElementById("formAnamnese");

const campos = [
    "nome", "nascimento", "telefone", "email", "profissao",
    "doencas", "alergias", "medicamentos", "cirurgias",
    "historico", "atividade", "alimentacao", "sono",
    "habitos", "queixa", "observacoes"
];

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const ficha = {
        id: Date.now(),
        dataCadastro: new Date().toLocaleDateString("pt-BR")
    };

    campos.forEach(id => {
        ficha[id] = document.getElementById(id).value.trim();
    });

    if (!document.getElementById("consentimento").checked) {
        alert("É necessário confirmar a declaração.");
        return;
    }

    fichas.push(ficha);

    salvarDados();
    form.reset();

    alert("Ficha cadastrada com sucesso!");
});

function salvarDados() {
    localStorage.setItem(
        "fichasAnamnese",
        JSON.stringify(fichas)
    );

    mostrarFichas();
}

function mostrarFichas() {
    const lista = document.getElementById("listaFichas");

    lista.replaceChildren();

    if (fichas.length === 0) {
        const mensagem = document.createElement("p");
        mensagem.className = "vazio";
        mensagem.textContent = "Nenhuma ficha cadastrada.";
        lista.appendChild(mensagem);
        return;
    }

    fichas.forEach(ficha => {
        const card = document.createElement("div");
        card.className = "ficha";

        const nome = document.createElement("h3");
        nome.textContent = ficha.nome;

        const data = document.createElement("p");
        data.textContent = "Cadastro: " + ficha.dataCadastro;

        const botaoExcluir = document.createElement("button");
        botaoExcluir.className = "excluir";
        botaoExcluir.textContent = "Excluir";

        botaoExcluir.addEventListener("click", () => {
            excluirFicha(ficha.id);
        });

        card.append(nome, data, botaoExcluir);
        lista.appendChild(card);
    });
}

function excluirFicha(id) {
    const confirmar = confirm(
        "Deseja realmente excluir esta ficha?"
    );

    if (!confirmar) return;

    fichas = fichas.filter(ficha => ficha.id !== id);

    salvarDados();
}

mostrarFichas();
