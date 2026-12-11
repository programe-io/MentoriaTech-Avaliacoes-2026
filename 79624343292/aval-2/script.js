function publicar() {
        let texto = document.getElementById("texto");
            let post = document.createElement("p");

                if (texto.value.trim() == "") return;

                    post.textContent = texto.value;
                        document.getElementById("feed").appendChild(post);

                            texto.value = "";
                            }
}