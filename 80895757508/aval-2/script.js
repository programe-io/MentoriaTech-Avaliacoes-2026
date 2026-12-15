// Mensagem de boas-vindas
alert("Bem-vindo ao meu site!");

// Função para mudar o texto
function mudarTexto() {
    document.getElementById("mensagem").innerHTML =
            "Você clicou no botão!";

            }

            // Mostrar a data atual
            function mostrarData() {
                document.getElementById("data").innerHTML =
                        new Date().toLocaleDateString("pt-BR");
                        }