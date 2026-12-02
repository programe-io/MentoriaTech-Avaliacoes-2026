function salvarDados() {
  let nome = document.getElementById("nome").value;
  let idade = document.getElementById("idade").value;
  let sexo = document.getElementById("sexo").value;
  let telefone = document.getElementById("telefone").value;
  let queixa = document.getElementById("queixa").value;
  let alergias = document.getElementById("alergias").value;
  let medicamentos = document.getElementById("medicamentos").value;

  document.getElementById("resultado").innerHTML = `
    <h3>Dados do Paciente</h3>
    <p><strong>Nome:</strong> ${nome}</p>
    <p><strong>Idade:</strong> ${idade}</p>
    <p><strong>Sexo:</strong> ${sexo}</p>
    <p><strong>Telefone:</strong> ${telefone}</p>
    <p><strong>Queixa Principal:</strong> ${queixa}</p>
    <p><strong>Alergias:</strong> ${alergias}</p>
    <p><strong>Medicamentos:</strong> ${medicamentos}</p>
  `;
}
