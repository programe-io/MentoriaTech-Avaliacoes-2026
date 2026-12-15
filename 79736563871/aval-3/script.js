const dicas = [
      "Estude um pouco todos os dias!",
        "Organize suas tarefas!",
          "Não tenha medo de fazer perguntas!",
            "Acredite no seu aprendizado!"
            ];

            function mostrarDica() {
              const numero = Math.floor(Math.random() * dicas.length);
                alert(dicas[numero]);
                }

                console.log("Projeto de estudos iniciado!");
]