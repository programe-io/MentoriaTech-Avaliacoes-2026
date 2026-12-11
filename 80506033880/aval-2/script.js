function publicar() {
    let texto = document.getElementById("texto");

    if (texto.value.trim() == "") return;

    let post = document.createElement("p");

    post.textContent = "Wemmilly: " + texto.value;

    document.getElementById("feed").appendChild(post);

    texto.value = "";
}