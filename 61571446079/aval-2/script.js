
function postar() {

    let mensagem = document.getElementById("mensagem").value;

    let feed = document.getElementById("feed");

    feed.innerHTML += "<p>" + mensagem + "</p>";

    document.getElementById("mensagem").value = "";

}
