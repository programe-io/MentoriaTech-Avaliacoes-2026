botao.disabled = true;

resultado.innerHTML = "⏳ Executando tarefa...";

console.log("Início da tarefa");

// Simulando uma operação assíncrona
await new Promise(resolve => setTimeout(resolve, 3000));

resultado.innerHTML = "✅ Tarefa concluída com sucesso!";

console.log("Tarefa finalizada");

botao.disabled = false;
