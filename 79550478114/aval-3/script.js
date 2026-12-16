
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Login</title>

<style>
    body {
        background: linear-gradient(135deg, #090979, #00d4ff);
        font-family: Arial;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        margin: 0;
    }

    .login {
        background: white;
        padding: 35px;
        border-radius: 15px;
        width: 280px;
        text-align: center;
        box-shadow: 0 5px 20px #0004;
    }

    input {
        width: 100%;
        padding: 12px 0;
        margin: 10px 0;
        border: 1px solid #ccc;
        border-radius: 7px;
        text-indent: 10px;
    }

    button {
        width: 100%;
        padding: 13px;
        background: #090979;
        color: white;
        border: none;
        border-radius: 7px;
        cursor: pointer;
    }

    button:hover {
        background: #00aaff;
    }
</style>
</head>

<body>

<div class="login">
    <h2>Bem-vindo!</h2>
    <p>Entre na sua conta</p>

    <input type="text" id="usuario" placeholder="Seu usuário">

    <input type="password" id="senha" placeholder="Sua senha">

    <button onclick="entrar()">Entrar</button>

    <p id="mensagem"></p>
</div>

<script>
function entrar() {
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    if (usuario !== "" && senha !== "") {
        document.getElementById("mensagem").innerText =
        "Login demonstrativo realizado!";
    } else {
        document.getElementById("mensagem").innerText =
        "Preencha todos os campos!";
    }
}
</script>

</body>
</html>
