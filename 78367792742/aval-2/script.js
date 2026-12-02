function publicar() {
        const texto = document.getElementById("novaPostagem").value;

            if (texto.trim() !== "") {
                    const postagem = document.createElement("p");

                            postagem.textContent = texto;

                                    document.getElementById("feed").appendChild(postagem);

                                            document.getElementById("novaPostagem").value = "";
                                                }
                                                }
}body {
        background-color: lightgray;
            font-family: Arial, sans-serif;
            }
alert("Bem-vindo ao Mini Feed!");