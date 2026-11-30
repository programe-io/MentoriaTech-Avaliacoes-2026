
// FUNÇÃO PARA MOSTRAR E OCULTAR SENHA
function mostrarSenha() {
    const campo = document.getElementById("senha");

    if (campo.type === "password") {
        campo.type = "text";
    } else {
        campo.type = "password";
    }
}

// FUNÇÃO PARA VALIDAR LOGIN
function validarLogin() {
    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    // Dados de acesso de demonstração
    const usuarioCorreto = "admin";
    const senhaCorreta = "123456";

    if (usuario === usuarioCorreto &&
        senha === senhaCorreta) {

        alert("Login realizado com sucesso!");

        window.location.href = "estoque.html";

    } else {
        alert("Usuário ou senha incorretos!");
    }
}
