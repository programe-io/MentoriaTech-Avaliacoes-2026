
const botao = document.getElementById("compartilhar");

botao.addEventListener("click", async function() {

    const dados = {
            title: "Perfil do Diogo",
                    text: "Confira minhas redes sociais!",
                            url: window.location.href
                                };

                                    try {

                                            if (navigator.share) {

                                                        await navigator.share(dados);

                                                                } else if (navigator.clipboard) {

                                                                            await navigator.clipboard.writeText(dados.url);

                                                                                        alert("Link do perfil copiado!");

                                                                                                } else {

                                                                                                            alert("Compartilhamento não disponível neste navegador.");

                                                                                                                    }

                                                                                                                        } catch (erro) {

                                                                                                                                if (erro.name !== "AbortError") {
                                                                                                                                            alert("Não foi possível compartilhar o perfil.");
                                                                                                                                                    }

                                                                                                                                                        }

                                                                                                                                                        });
                                                                                                                                                        