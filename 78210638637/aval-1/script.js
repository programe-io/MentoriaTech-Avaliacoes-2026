
document.addEventListener("DOMContentLoaded", function() {

    console.log("Meu Blog carregado com sucesso!");

    // FORMULÁRIO DE CONTATO

    const formulario = document.getElementById("formContato");

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const assunto = document.getElementById("assunto").value;
        const mensagem = document.getElementById("mensagem").value;

        const resposta = document.getElementById("resposta");

        if (
            nome.trim() === "" ||
            email.trim() === "" ||
            assunto.trim() === "" ||
            mensagem.trim() === ""
        ) {
            resposta.textContent = "Preencha todos os campos!";
            resposta.style.color = "red";
            return;
        }

        resposta.textContent =
            "Obrigado, " + nome + "! Sua mensagem foi preenchida com sucesso.";

        resposta.style.color = "green";

        console.log("Nome:", nome);
        console.log("E-mail:", email);
        console.log("Assunto:", assunto);
        console.log("Mensagem:", mensagem);

        formulario.reset();

    });

    // EFEITO NOS LINKS DO MENU

    const links = document.querySelectorAll("nav a");

    links.forEach(function(link) {

        link.addEventListener("click", function() {

            links.forEach(function(item) {
                item.classList.remove("ativo");
            });

            link.classList.add("ativo");

        });

    });

    // ANO AUTOMÁTICO NO RODAPÉ

    const ano = new Date().getFullYear();

    const copyright = document.querySelector(".copyright");

    copyright.textContent =
        "© " + ano + " Meu Blog. Todos os direitos reservados.";

});

