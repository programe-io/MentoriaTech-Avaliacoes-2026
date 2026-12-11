let filmes = [];
let editando = -1;

function salvar() {
  let nome = document.getElementById("filme").value;
  let nota = document.getElementById("nota").value;

  if (nome == "" || nota == "") {
    alert("Preencha o filme e a nota!");
    return;
  }

  if (editando == -1) {
    filmes.push({ nome: nome, nota: nota });
  } else {
    filmes[editando] = { nome: nome, nota: nota };
    editando = -1;
  }

  document.getElementById("filme").value = "";
  document.getElementById("nota").value = "";
  mostrar();
}

function mostrar() {
  let div = document.getElementById("cards");
  div.innerHTML = "";

  filmes.forEach((f, i) => {
    div.innerHTML += `
      <div class="card">
        <h3>${f.nome}</h3>
        <p>⭐ Nota: ${f.nota} / 10</p>
        <button onclick="editar(${i})">Editar</button>
        <button onclick="excluir(${i})">Excluir</button>
      </div>
    `;
  });
}

function editar(i) {
  document.getElementById("filme").value = filmes[i].nome;
  document.getElementById("nota").value = filmes[i].nota;
  editando = i;
}

function excluir(i) {
  filmes.splice(i, 1);
  mostrar();
}