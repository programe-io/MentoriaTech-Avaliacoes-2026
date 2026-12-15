
function curtir(botao) {
    let contador = botao.nextElementSibling;

        let quantidade = Number(
                contador.innerText.split(" ")[0]
                    );

                        quantidade++;

                            contador.innerText = quantidade + " curtidas";
                            }

                            function publicar() {
                                let texto = document.getElementById("textoPost");

                                    if (texto.value.trim() === "") {
                                            alert("Digite alguma coisa antes de publicar!");
                                                    return;
                                                        }

                                                            let novaPostagem = document.createElement("article");

                                                                novaPostagem.className = "post";

                                                                    novaPostagem.innerHTML = `
                                                                            <h3>Minha publicação</h3>
                                                                                    <p>${texto.value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
                                                                                            <button onclick="curtir(this)">Curtir</button>
                                                                                                    <span>0 curtidas</span>
                                                                                                        `;

                                                                                                            document.getElementById("feed").prepend(novaPostagem);

                                                                                                                texto.value = "";
                                                                                                                }
                                                                                                                