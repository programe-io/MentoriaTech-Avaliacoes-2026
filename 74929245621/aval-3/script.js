const tarefas = [
      { id: 1, titulo: "Estudar JavaScript", concluida: true },
        { id: 2, titulo: "Fazer um mini projeto", concluida: false },
          { id: 3, titulo: "Revisar arrays e objetos", concluida: false }
          ];

          // Filtrar apenas as tarefas pendentes
          const pendentes = tarefas.filter(tarefa => !tarefa.concluida);

          // Criar uma lista formatada com os títulos
          const mensagens = pendentes.map(tarefa => `• ${tarefa.titulo}`);

          console.log("Tarefas pendentes:");
          console.log(mensagens.join("\n"));
]