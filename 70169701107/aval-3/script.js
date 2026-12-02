const formLivro = document.getElementById("formLivro");
const listaLivros = document.getElementById("listaLivros");

const pesquisa = document.getElementById("pesquisa");
const filtroGenero = document.getElementById("filtroGenero");
const filtroStatus = document.getElementById("filtroStatus");

const tituloFormulario = document.getElementById("tituloFormulario");
const botaoSalvar = document.getElementById("botaoSalvar");
const botaoCancelar = document.getElementById("botaoCancelar");

const totalLivros = document.getElementById("totalLivros");
const disponiveis = document.getElementById("disponiveis");
const emprestados = document.getElementById("emprestados");
const relatorio = document.getElementById("relatorio");

let livros = carregarLivros();

function carregarLivros() {
  try {
    const dados = JSON.parse(
      localStorage.getItem("bibliotecaFacilLivros")
    );

    if (!Array.isArray(dados)) {
      return [];
    }

    return dados.filter(function(livro) {
      return livro &&
        Number.isFinite(livro.id) &&
        typeof livro.titulo === "string" &&
        typeof livro.autor === "string" &&
        typeof livro.genero === "string" &&
        typeof livro.emprestado === "boolean" &&
        typeof livro.leitor === "string";
    });
  } catch (erro) {
    return [];
  }
}

function salvarDados() {
  localStorage.setItem(
    "bibliotecaFacilLivros",
    JSON.stringify(livros)
  );
}

formLivro.addEventListener("submit", function(event) {
  event.preventDefault();

  const id = document.getElementById("idLivro").value;
  const titulo = document.getElementById("titulo").value.trim();
  const autor = document.getElementById("autor").value.trim();
  const genero = document.getElementById("genero").value;

  if (!titulo || !autor || !genero) {
    alert("Preencha todos os campos.");
    return;
  }

  if (id) {
    const livro = livros.find(function(item) {
      return item.id === Number(id);
    });

    if (livro) {
      livro.titulo = titulo;
      livro.autor = autor;
      livro.genero = genero;
    }

    alert("Livro atualizado com sucesso!");
  } else {
    const novoLivro = {
      id: Date.now() + Math.random(),
      titulo: titulo,
      autor: autor,
      genero: genero,
      emprestado: false,
      leitor: ""
    };

    livros.push(novoLivro);
    alert("Livro cadastrado com sucesso!");
  }

  salvarDados();
  limparFormulario();
  atualizarTela();
});

function mostrarLivros() {
  listaLivros.innerHTML = "";

  const termo = pesquisa.value.toLowerCase().trim();
  const generoSelecionado = filtroGenero.value;
  const statusSelecionado = filtroStatus.value;

  const filtrados = livros.filter(function(livro) {
    const correspondeTexto =
      livro.titulo.toLowerCase().includes(termo) ||
      livro.autor.toLowerCase().includes(termo);

    const correspondeGenero =
      !generoSelecionado ||
      livro.genero === generoSelecionado;

    const correspondeStatus =
      !statusSelecionado ||
      (statusSelecionado === "disponivel" && !livro.emprestado) ||
      (statusSelecionado === "emprestado" && livro.emprestado);

    return correspondeTexto &&
      correspondeGenero &&
      correspondeStatus;
  });

  if (filtrados.length === 0) {
    listaLivros.innerHTML =
      '<p class="vazio">Nenhum livro encontrado.</p>';
    return;
  }

  filtrados.forEach(function(livro) {
    const card = document.createElement("article");
    card.className = "livro";

    const titulo = document.createElement("h3");
    titulo.textContent = livro.titulo;

    const autor = document.createElement("p");
    autor.textContent = "Autor: " + livro.autor;

    const genero = document.createElement("p");
    genero.textContent = "Gênero: " + livro.genero;

    const status = document.createElement("span");
    status.className = livro.emprestado
      ? "status emprestado"
      : "status";

    status.textContent = livro.emprestado
      ? "Emprestado"
      : "Disponível";

    card.append(titulo, autor, genero, status);

    if (livro.emprestado) {
      const leitor = document.createElement("p");
      leitor.textContent = "Leitor: " + livro.leitor;
      card.appendChild(leitor);
    }

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const botaoEditar = document.createElement("button");
    botaoEditar.textContent = "Editar";
    botaoEditar.className = "editar";
    botaoEditar.addEventListener("click", function() {
      editarLivro(livro.id);
    });

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.className = "excluir";
    botaoExcluir.addEventListener("click", function() {
      excluirLivro(livro.id);
    });

    const botaoEmprestimo = document.createElement("button");

    if (livro.emprestado) {
      botaoEmprestimo.textContent = "Devolver";
      botaoEmprestimo.className = "devolver";
      botaoEmprestimo.addEventListener("click", function() {
        devolverLivro(livro.id);
      });
    } else {
      botaoEmprestimo.textContent = "Emprestar";
      botaoEmprestimo.addEventListener("click", function() {
        emprestarLivro(livro.id);
      });
    }

    acoes.append(
      botaoEditar,
      botaoEmprestimo,
      botaoExcluir
    );

    card.appendChild(acoes);
    listaLivros.appendChild(card);
  });
}

function editarLivro(id) {
  const livro = livros.find(function(item) {
    return item.id === id;
  });

  if (!livro) return;

  if (livro.emprestado) {
    alert("Devolva o livro antes de editar seus dados.");
    return;
  }

  document.getElementById("idLivro").value = livro.id;
  document.getElementById("titulo").value = livro.titulo;
  document.getElementById("autor").value = livro.autor;
  document.getElementById("genero").value = livro.genero;

  tituloFormulario.textContent = "Editar livro";
  botaoSalvar.textContent = "Salvar alterações";
  botaoCancelar.hidden = false;

  formLivro.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function limparFormulario() {
  formLivro.reset();
  document.getElementById("idLivro").value = "";

  tituloFormulario.textContent = "Cadastrar novo livro";
  botaoSalvar.textContent = "Cadastrar livro";
  botaoCancelar.hidden = true;
}

botaoCancelar.addEventListener("click", limparFormulario);

function excluirLivro(id) {
  const confirmar = confirm(
    "Tem certeza de que deseja excluir este livro?"
  );

  if (!confirmar) return;

  livros = livros.filter(function(livro) {
    return livro.id !== id;
  });

  salvarDados();
  atualizarTela();
  limparFormulario();
}

function emprestarLivro(id) {
  const livro = livros.find(function(item) {
    return item.id === id;
  });

  if (!livro || livro.emprestado) return;

  const leitor = prompt("Digite o nome de quem pegou o livro:");

  if (!leitor || !leitor.trim()) {
    return;
  }

  livro.emprestado = true;
  livro.leitor = leitor.trim();

  salvarDados();
  atualizarTela();

  alert("Empréstimo registrado com sucesso!");
}

function devolverLivro(id) {
  const livro = livros.find(function(item) {
    return item.id === id;
  });

  if (!livro || !livro.emprestado) return;

  const confirmar = confirm(
    "Confirmar a devolução deste livro?"
  );

  if (!confirmar) return;

  livro.emprestado = false;
  livro.leitor = "";

  salvarDados();
  atualizarTela();

  alert("Devolução registrada com sucesso!");
}

function atualizarIndicadores() {
  const total = livros.length;

  const quantidadeEmprestados = livros.filter(function(livro) {
    return livro.emprestado;
  }).length;

  const quantidadeDisponiveis = total - quantidadeEmprestados;

  totalLivros.textContent = total;
  disponiveis.textContent = quantidadeDisponiveis;
  emprestados.textContent = quantidadeEmprestados;
}

function gerarRelatorio() {
  const total = livros.length;

  const emprestadosAtuais = livros.filter(function(livro) {
    return livro.emprestado;
  }).length;

  const disponiveisAtuais = total - emprestadosAtuais;

  const generos = {};

  livros.forEach(function(livro) {
    generos[livro.genero] = (generos[livro.genero] || 0) + 1;
  });

  relatorio.innerHTML = "";

  const dados = [
    ["Total de livros", total],
    ["Livros disponíveis", disponiveisAtuais],
    ["Livros emprestados", emprestadosAtuais]
  ];

  dados.forEach(function(item) {
    const linha = document.createElement("p");
    const texto = document.createElement("strong");

    texto.textContent = item[0] + ": ";
    linha.append(texto, document.createTextNode(item[1]));

    relatorio.appendChild(linha);
  });

  const subtitulo = document.createElement("p");
  const destaque = document.createElement("strong");

  destaque.textContent = "Livros por gênero:";
  subtitulo.appendChild(destaque);
  relatorio.appendChild(subtitulo);

  const generosCadastrados = Object.keys(generos);

  if (generosCadastrados.length === 0) {
    const vazio = document.createElement("p");
    vazio.textContent = "Nenhum livro cadastrado ainda.";
    relatorio.appendChild(vazio);
  } else {
    generosCadastrados.forEach(function(genero) {
      const linha = document.createElement("p");
      linha.textContent = genero + ": " + generos[genero];
      relatorio.appendChild(linha);
    });
  }
}

function atualizarTela() {
  mostrarLivros();
  atualizarIndicadores();
  gerarRelatorio();
}

pesquisa.addEventListener("input", mostrarLivros);
filtroGenero.addEventListener("change", mostrarLivros);
filtroStatus.addEventListener("change", mostrarLivros);

atualizarTela();