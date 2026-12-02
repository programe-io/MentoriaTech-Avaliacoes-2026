
function enviar() {
    let texto = document.getElementById("comentario").value;

    if (texto === "") {
        document.getElementById("resultado").innerText =
        "Escreva um comentário!";
    } else {
        document.getElementById("resultado").innerText =
        "Obrigado pelo feedback! ❤️";
    }
}
