<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gerenciador de Tarefas</title>

  <style>
    * {
      box-sizing: border-box;
      font-family: Arial, sans-serif;
    }

    body {
      margin: 0;
      background: #f1f5f9;
      display: flex;
      justify-content: center;
      padding: 40px 15px;
    }

    .app {
      background: white;
      width: 100%;
      max-width: 500px;
      padding: 25px;
      border-radius: 12px;
      box-shadow: 0 4px 15px #0002;
    }

    h1 {
      text-align: center;
      color: #1e293b;
    }

    form {
      display: flex;
      gap: 8px;
    }

    input {
      flex: 1;
      padding: 12px;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      font-size: 16px;
    }

    button {
      border: 0;
      padding: 10px 14px;
      border-radius: 6px;
      cursor: pointer;
      background: #2563eb;
      color: white;
    }

    ul {
      list-style: none;
      padding: 0;
    }

    li {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px;
      margin-top: 10px;
      background: #f8fafc;
      border-radius: 6px;
    }

    li span {
      flex: 1;
    }

    li.concluida span {
      text-decoration: line-through;
      color: #64748b;
    }

    .excluir {
      background: #dc2626;
    }

    .vazia {
      color: #64748b;
      text-align: center;
    }
  </style>
</head>
<body>
  <main class="app">
    <h1>Minhas tarefas</h1>

    <form id="formulario">
      <input id="entrada" type="text" placeholder="Digite uma tarefa..." required>
      <button type="submit">Adicionar</button>
    </form>

    <ul id="lista"></ul>
  </main>

  <script>
    const formulario = document.querySelector("#formulario");
    const entrada = document.querySelector("#entrada");
    const lista = document.querySelector("#lista");

    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

    function salvar() {
      localStorage.setItem("tarefas", JSON.stringify(tarefas));
    }

    function mostrarTarefas() {
      lista.innerHTML = "";

      if (tarefas.length === 0) {
        lista.innerHTML = '<p class="vazia">Nenhuma tarefa cadastrada.</p>';
        return;
      }

      tarefas.forEach((tarefa, indice) => {
        const item = document.createElement("li");

        if (tarefa.concluida) {
          item.classList.add("concluida");
        }

        item.innerHTML = `
          <input type="checkbox" ${tarefa.concluida ? "checked" : ""}>
          <span>${tarefa.nome}</span>
          <button class="excluir">Excluir</button>
        `;

        item.querySelector("input").addEventListener("change", () => {
          tarefas[indice].concluida = !tarefas[indice].concluida;
          salvar();
          mostrarTarefas();
        });

        item.querySelector(".excluir").addEventListener("click", () => {
          tarefas.splice(indice, 1);
          salvar();
          mostrarTarefas();
        });

        lista.appendChild(item);
      });
    }

    formulario.addEventListener("submit", evento => {
      evento.preventDefault();

      tarefas.push({
        nome: entrada.value.trim(),
        concluida: false
      });

      entrada.value = "";
      salvar();
      mostrarTarefas();
    });

    mostrarTarefas();
  </script>
</body>
</html>
