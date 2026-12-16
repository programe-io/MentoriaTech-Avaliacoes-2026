
function publicar() {

    let mensagem = document.getElementById("mensagem").value;

    if (mensagem == "") {
        alert("Digite alguma coisa!");
        return;
    }

    document.getElementById("feed").innerHTML +=
    "<p>" + mensagem + "</p>";

    document.getElementById("mensagem").value = "";
}
