JavaScript
// 1. Criando o array inicial
let tarefas = ["Estudar JavaScript", "Praticar arrays", "Fazer exercícios"];

// 2. Usando métodos do questionário
tarefas.push("Revisar código");   // Adiciona ao final
tarefas.shift();                  // Remove o primeiro ("Estudar JavaScript")
tarefas.splice(1, 0, "Ler docs"); // Insere "Ler docs" no índice 1 sem apagar nada

// 3. Exibindo o resultado na área de Pré-visualização do Código
document.body.innerHTML = `
  <div style="font-family: sans-serif; padding: 20px;">
    <h2>Lista de Tarefas (${tarefas.length} itens)</h2>
    <ul>
      ${tarefas.map((item, indice) => `<li><strong>[${indice}]</strong> ${item}</li>`).join("")}
    </ul>
    <p>Posição de "Revisar código": índice <strong>${tarefas.indexOf("Revisar código")}</strong></p>
  </div>
`;