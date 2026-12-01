// Função para expandir as publicações

const botoes = document.querySelectorAll(".ler-mais");

botoes.forEach((botao) => {

    botao.addEventListener("click", function() {

        const conteudo = botao.parentElement;
        const textoExtra = conteudo.querySelector(".extra");

        textoExtra.classList.toggle("mostrar");

        if (textoExtra.classList.contains("mostrar")) {
            botao.textContent = "Ver menos";
        } else {
            botao.textContent = "Leia mais";
        }

    });

});


// Pesquisa de publicações

const campoPesquisa = document.getElementById("pesquisa");

campoPesquisa.addEventListener("input", function() {

    const pesquisa = campoPesquisa.value.toLowerCase();

    const publicacoes = document.querySelectorAll(".post");

    publicacoes.forEach((post) => {

        const texto = post.textContent.toLowerCase();

        if (texto.includes(pesquisa)) {
            post.style.display = "block";
        } else {
            post.style.display = "none";
        }

    });

});


// Cadastro de e-mail

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const email = document.getElementById("email").value;

    const mensagem = document.getElementById("mensagem");

    mensagem.textContent = "Cadastro realizado com sucesso! 💗";

    formulario.reset();

});

