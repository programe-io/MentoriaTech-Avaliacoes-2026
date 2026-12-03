
function publicar() {
    const texto = document.getElementById("texto").value;

        if (texto.trim() === "") {
                alert("Digite uma publicação!");
                        return;
                            }

                                const post = document.createElement("article");
                                    post.className = "bg-white rounded-xl shadow p-4";

                                        const nome = document.createElement("h3");
                                            nome.className = "font-bold text-pink-600";
                                                nome.textContent = "Águeda 🩷";

                                                    const mensagem = document.createElement("p");
                                                        mensagem.className = "my-3";
                                                            mensagem.textContent = texto;

                                                                const botao = document.createElement("button");
                                                                    botao.className = "text-pink-600 font-bold";
                                                                        botao.textContent = "❤️ Curtir";
                                                                            botao.onclick = function() {
                                                                                    curtir(botao);
                                                                                        };

                                                                                            post.append(nome, mensagem, botao);

                                                                                                document.getElementById("feed").prepend(post);

                                                                                                    document.getElementById("texto").value = "";
                                                                                                    }

                                                                                                    function curtir(botao) {
                                                                                                        botao.textContent = "❤️ Curtido!";
                                                                                                        }
                                                                                                        