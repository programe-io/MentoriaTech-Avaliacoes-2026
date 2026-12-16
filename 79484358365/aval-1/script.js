// Seleciona o formulário
const formLogin = document.getElementById("formLogin");

// Evento de envio do formulário
formLogin.addEventListener("submit", function(event) {

    // Impede o recarregamento da página
    event.preventDefault();

    // Captura os valores digitados
    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value.trim();

    // Verifica se os campos estão preenchidos
    if (usuario === "" || senha === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    \}

    // Validação demonstrativa de acesso
    if (usuario === "admin" && senha === "123456") {

        alert("Login realizado com sucesso! Seja bem-vindo ao Escola Limpa.");

        // Redireciona para o Dashboard
        window.location.href = "dashboard.html";

    \} else {

        alert("Usuário ou senha incorretos. Tente novamente!");

    \}

\});$0