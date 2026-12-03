
// Mensagem ao carregar a página
window.addEventListener("load", function() {

    console.log("Horário escolar carregado!");

    // Seleciona as linhas da tabela
    const linhas = document.querySelectorAll("tbody tr");

    // Efeito de destaque ao clicar em uma aula
    linhas.forEach(function(linha) {

        linha.addEventListener("click", function() {

            if (!linha.classList.contains("intervalo")) {
                linha.classList.toggle("selecionada");
            }

        });

    });

});
