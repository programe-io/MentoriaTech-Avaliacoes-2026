
const formulario = document.getElementById("formAnamnese");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const nascimento = document.getElementById("nascimento").value;
    const telefone = document.getElementById("telefone").value.trim();
    const email = document.getElementById("email").value.trim();

    const doenca = document.getElementById("doenca").value;
    const medicamento = document.getElementById("medicamento").value;
    const alergia = document.getElementById("alergia").value;
    const historico = document.getElementById("historico").value.trim();

    const motivo = document.getElementById("motivo").value;
    const observacoes = document.getElementById("observacoes").value.trim();

    if (!nome || !nascimento || !telefone || !email ||
        !doenca || !medicamento || !alergia || !motivo) {
        alert("Preencha todos os campos obrigatórios!");
        return;
    }

    const resultado = document.getElementById("resultado");
    const dados = document.getElementById("dadosPaciente");

    dados.replaceChildren();

    const informacoes = [
        ["Nome", nome],
        ["Data de nascimento", nascimento],
        ["Telefone", telefone],
        ["E-mail", email],
        ["Possui doença", doenca],
        ["Usa medicamentos", medicamento],
        ["Possui alergias", alergia],
        ["Histórico de saúde", historico || "Não informado"],
        ["Motivo da consulta", motivo],
        ["Observações", observacoes || "Não informado"]
    ];

    informacoes.forEach(function(informacao) {
        const paragrafo = document.createElement("p");
        const titulo = document.createElement("strong");

        titulo.textContent = informacao[0] + ": ";
        paragrafo.appendChild(titulo);
        paragrafo.appendChild(
            document.createTextNode(informacao[1])
        );

        dados.appendChild(paragrafo);
    });

    resultado.style.display = "block";

    alert("Ficha de anamnese cadastrada com sucesso!");
});

formulario.addEventListener("reset", function() {
    document.getElementById("resultado").style.display = "none";
});
