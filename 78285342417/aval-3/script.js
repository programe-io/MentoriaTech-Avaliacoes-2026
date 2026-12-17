
function adicionarFoto() {

    const arquivo = document.getElementById("arquivo");

    if (!arquivo.files.length) {
        alert("Escolha uma foto primeiro!");
        return;
    }

    const foto = arquivo.files[0];

    if (!foto.type.startsWith("image/")) {
        alert("Escolha um arquivo de imagem!");
        return;
    }

    const leitor = new FileReader();

    leitor.onload = function(evento) {

        const galeria = document.getElementById("galeria");

        const div = document.createElement("div");
        div.className = "foto";

        const imagem = document.createElement("img");
        imagem.src = evento.target.result;
        imagem.alt = "Foto publicada por Andreson";

        const curtidas = document.createElement("span");
        curtidas.innerHTML = "<i class='bx bx-heart'></i> 0";

        div.appendChild(imagem);
        div.appendChild(curtidas);

        galeria.prepend(div);

        document.getElementById("totalPosts").textContent =
            galeria.children.length;

        arquivo.value = "";

        alert("Foto publicada com sucesso!");
    };

    leitor.readAsDataURL(foto);
}
