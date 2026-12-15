function mostrarMensagem() {
      const mensagem = document.getElementById("mensagem");

        mensagem.textContent =
            "Parabéns! Você está dando mais um passo nos estudos!";
            }

            function mostrarData() {
              const agora = new Date();

                return agora.toLocaleDateString("pt-BR");
                }

                console.log("Meu Cantinho de Estudos está funcionando!");

                console.log("Data de acesso: " + mostrarData());
}