
function publicar() {
    let texto = document.getElementById("postText").value;

        if (texto.trim() === "") {
                alert("Digite alguma coisa!");
                        return;
                            }

                                let feed = document.getElementById("feed");

                                    let postagem = document.createElement("article");
                                        postagem.className = "post";

                                            postagem.innerHTML = `
                                                    <h3>Meu usuário</h3>
                                                            <p>${texto}</p>
                                                                    <button onclick="curtir(this)">Curtir ❤️</button>
                                                                            <button onclick="comentar()">Comentar 💬</button>
                                                                                `;

                                                                                    feed.prepend(postagem);

                                                                                        document.getElementById("postText").value = "";
                                                                                        }

                                                                                        function curtir(botao) {
                                                                                            botao.innerText = "Curtido ❤️";
                                                                                            }

                                                                                            function comentar() {
                                                                                                let comentario = prompt("Digite seu comentário:");

                                                                                                    if (comentario) {
                                                                                                            alert("Comentário enviado!");
                                                                                                                }
                                                                                                                }

                                                                                                                * {
                                                                                                                    margin: 0;
                                                                                                                        padding: 0;
                                                                                                                            box-sizing: border-box;
                                                                                                                            }

                                                                                                                            body {
                                                                                                                                font-family: Arial, sans-serif;
                                                                                                                                    background-color: #f2f2f2;
                                                                                                                                        color: #333;
                                                                                                                                        }

                                                                                                                                        header {
                                                                                                                                            background-color: #8a2be2;
                                                                                                                                                color: white;
                                                                                                                                                    padding: 20px;
                                                                                                                                                        display: flex;
                                                                                                                                                            justify-content: space-between;
                                                                                                                                                                align-items: center;
                                                                                                                                                                }

                                                                                                                                                                nav a {
                                                                                                                                                                    color: white;
                                                                                                                                                                        text-decoration: none;
                                                                                                                                                                            margin-left: 15px;
                                                                                                                                                                            }

                                                                                                                                                                            main {
                                                                                                                                                                                max-width: 600px;
                                                                                                                                                                                    margin: 30px auto;
                                                                                                                                                                                    }

                                                                                                                                                                                    .new-post, .post {
                                                                                                                                                                                        background-color: white;
                                                                                                                                                                                            padding: 20px;
                                                                                                                                                                                                margin-bottom: 20px;
                                                                                                                                                                                                    border-radius: 10px;
                                                                                                                                                                                                    }

                                                                                                                                                                                                    input {
                                                                                                                                                                                                        width: 100%;
                                                                                                                                                                                                            padding: 10px;
                                                                                                                                                                                                                margin: 15px 0;
                                                                                                                                                                                                                    border: 1px solid #ccc;
                                                                                                                                                                                                                        border-radius: 5px;
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                        button {
                                                                                                                                                                                                                            background-color: #8a2be2;
                                                                                                                                                                                                                                color: white;
                                                                                                                                                                                                                                    border: none;
                                                                                                                                                                                                                                        padding: 10px 15px;
                                                                                                                                                                                                                                            border-radius: 5px;
                                                                                                                                                                                                                                                cursor: pointer;
                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                button:hover {
                                                                                                                                                                                                                                                    opacity: 0.9;
                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                    .post p {
                                                                                                                                                                                                                                                        margin: 15px 0;
                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                        footer {
                                                                                                                                                                                                                                                            text-align: center;
                                                                                                                                                                                                                                                                padding: 20px;
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                