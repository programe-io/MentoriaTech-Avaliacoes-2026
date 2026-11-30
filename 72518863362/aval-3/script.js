
const formulario = document.getElementById("formAnamnese");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const nascimento = document.getElementById("nascimento").value;
    const telefone = document.getElementById("telefone").value;
    const email = document.getElementById("email").value;
    const doenca = document.getElementById("doenca").value;
    const medicamentos = document.getElementById("medicamentos").value;
    const alergias = document.getElementById("alergias").value;
    const historico = document.getElementById("historico").value;
    const queixa = document.getElementById("queixa").value;

    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <h2>Ficha cadastrada!</h2>
        <p><strong>Nome:</strong> ${escapar(nome)}</p>
        <p><strong>Nascimento:</strong> ${escapar(nascimento)}</p>
        <p><strong>Telefone:</strong> ${escapar(telefone)}</p>
        <p><strong>E-mail:</strong> ${escapar(email)}</p>
        <p><strong>Doenças:</strong> ${escapar(doenca)}</p>
        <p><strong>Medicamentos:</strong> ${escapar(medicamentos)}</p>
        <p><strong>Alergias:</strong> ${escapar(alergias)}</p>
        <p><strong>Histórico familiar:</strong> ${escapar(historico)}</p>
        <p><strong>Queixa principal:</strong> ${escapar(queixa)}</p>
    `;

    formulario.reset();
});

function escapar(texto) {
    const elemento = document.createElement("span");
    elemento.textContent = texto || "Não informado";
    return elemento.innerHTML;
}
