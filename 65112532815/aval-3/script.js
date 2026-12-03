
const formulario = document.getElementById("formAnamnese");
const resultado = document.getElementById("resultado");
const conteudo = document.getElementById("conteudoResultado");
const botaoImprimir = document.getElementById("imprimir");

// Dados que serão apresentados na ficha
const campos = [
    ["Nome completo", "nome"],
    ["Data de nascimento", "nascimento"],
    ["Telefone", "telefone"],
    ["Queixa principal", "queixa"],
    ["Tempo da queixa", "duracao"],
    ["Doenças ou condições de saúde", "doencas"],
    ["Cirurgias ou internações", "cirurgias"],
    ["Medicamentos", "medicamentos"],
    ["Alergias", "alergias"],
    ["Histórico familiar", "familia"],
    ["Alimentação", "alimentacao"],
    ["Atividade física", "atividade"],
    ["Outras observações", "observacoes"]
];

// Gerar ficha
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nascimento = document.getElementById("nascimento").value;

    if (nascimento) {
        const dataNascimento = new Date(nascimento + "T00:00:00");
        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);

        if (dataNascimento > hoje) {
            alert("A data de nascimento não pode ser futura!");
            return;
        }
    }

    conteudo.replaceChildren();

    campos.forEach(function(campo) {
        const titulo = campo[0];
        const id = campo[1];

        let valor = document.getElementById(id).value.trim();

        if (id === "nascimento" && valor) {
            const partes = valor.split("-");
            valor = `${partes[2]}/${partes[1]}/${partes[0]}`;
        }

        if (!valor) {
            valor = "Não informado";
        }

        const paragrafo = document.createElement("p");
        const textoTitulo = document.createElement("strong");

        textoTitulo.textContent = titulo + ": ";
        paragrafo.appendChild(textoTitulo);
        paragrafo.appendChild(document.createTextNode(valor));

        conteudo.appendChild(paragrafo);
    });

    const dataGeracao = document.createElement("p");
    dataGeracao.textContent =
        "Ficha gerada em: " + new Date().toLocaleDateString("pt-BR");

    conteudo.appendChild(dataGeracao);

    resultado.hidden = false;

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Imprimir ficha
botaoImprimir.addEventListener("click", function() {
    window.print();
});

// Limpar formulário e resultado
formulario.addEventListener("reset", function() {
    resultado.hidden = true;
    conteudo.replaceChildren();
});
