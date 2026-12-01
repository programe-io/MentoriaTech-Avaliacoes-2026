
const formulario = document.getElementById("formAnamnese");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Coletando os dados
    const nome = document.getElementById("nome").value;
    const nascimento = document.getElementById("nascimento").value;
    const telefone = document.getElementById("telefone").value;
    const sexo = document.getElementById("sexo").value;
    const doenca = document.getElementById("doenca").value;
    const alergia = document.getElementById("alergia").value;
    const medicamentos = document.getElementById("medicamentos").value;
    const cirurgia = document.getElementById("cirurgia").value;
    const atividade = document.getElementById("atividade").value;
    const observacoes = document.getElementById("observacoes").value;

    // Exibindo os resultados
    document.getElementById("resultado").innerHTML = `
        <h2>Ficha cadastrada!</h2>

        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Nascimento:</strong> ${nascimento}</p>
        <p><strong>Telefone:</strong> ${telefone}</p>
        <p><strong>Sexo:</strong> ${sexo}</p>
        <p><strong>Doenças:</strong> ${doenca}</p>
        <p><strong>Alergias:</strong> ${alergia}</p>
        <p><strong>Medicamentos:</strong> ${medicamentos}</p>
        <p><strong>Cirurgias:</strong> ${cirurgia}</p>
        <p><strong>Atividades físicas:</strong> ${atividade}</p>
        <p><strong>Observações:</strong> ${observacoes}</p>
    `;
});
