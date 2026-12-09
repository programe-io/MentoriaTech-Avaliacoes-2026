
const formulario = document.getElementById("loginForm");
const mensagem = document.getElementById("mensagem");
const botao = document.getElementById("botao");

// Função que simula a validação do login
function validarLogin(usuario, senha) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (usuario === "admin" && senha === "123456") {
                resolve("Login realizado com sucesso!");
            } else {
                reject("Usuário ou senha inválidos!");
            }

        }, 2000);

    });
}

// Função assíncrona para executar o login
async function executarLogin(usuario, senha) {

    botao.disabled = true;
    botao.textContent = "Validando...";
    mensagem.style.color = "#555";
    mensagem.textContent = "Iniciando validação...";

    try {

        let resultado = await validarLogin(usuario, senha);

        mensagem.style.color = "green";
        mensagem.textContent = resultado;

    } catch (erro) {

        mensagem.style.color = "red";
        mensagem.textContent = erro;

    } finally {

        botao.disabled = false;
        botao.textContent = "Entrar";

        console.log("Processo encerrado");

    }
}

// Evento de envio do formulário
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    executarLogin(usuario, senha);

});
