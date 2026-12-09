const form = document.getElementById('form-aluno');
const listaAlunos = document.getElementById('lista-alunos');

form.addEventListener('submit', function(evento) {
  evento.preventDefault(); // Evita que a página recarregue

  // Captura os valores digitados
  const nome = document.getElementById('nome').value.trim();
  const matricula = document.getElementById('matricula').value.trim();
  const curso = document.getElementById('curso').value;

  // Cria uma nova linha na tabela
  const linha = document.createElement('tr');

  linha.innerHTML = `
    <td>${matricula}</td>
    <td>${nome}</td>
    <td>${curso}</td>
    <td><button class="btn-excluir" onclick="removerAluno(this)">Excluir</button></td>
  `;

  // Adiciona a linha na tabela e limpa o formulário
  listaAlunos.appendChild(linha);
  form.reset();
});

// Função para remover o aluno da lista
function removerAluno(botao) {
  const linha = botao.parentElement.parentElement;
  linha.remove();
}
