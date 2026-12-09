document.addEventListener("DOMContentLoaded", () => {
        const shareButton = document.getElementById("share-btn");
            const toast = document.getElementById("toast");

                // Garante que todos os links externos abram em nova aba com segurança
                    const externalLinks = document.querySelectorAll(".link-card");
                        externalLinks.forEach((link) => {
                                link.setAttribute("target", "_blank");
                                        link.setAttribute("rel", "noopener noreferrer");
                                            });

                                                // Função para mostrar mensagem temporária (toast)
                                                    function showToast(message) {
                                                            if (!toast) return;
                                                                    toast.textContent = message;
                                                                            toast.classList.add("show");

                                                                                    setTimeout(() => {
                                                                                                toast.classList.remove("show");
                                                                                                        }, 2500);
                                                                                                            }

                                                                                                                // Copiar link da página ao clicar no botão de compartilhar
                                                                                                                    if (shareButton) {
                                                                                                                            shareButton.addEventListener("click", async () => {
                                                                                                                                        const pageUrl = window.location.href;

                                                                                                                                                    try {
                                                                                                                                                                    if (navigator.clipboard && window.isSecureContext) {
                                                                                                                                                                                        await navigator.clipboard.writeText(pageUrl);
                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                            const tempInput = document.createElement("input");
                                                                                                                                                                                                                                                tempInput.value = pageUrl;
                                                                                                                                                                                                                                                                    document.body.appendChild(tempInput);
                                                                                                                                                                                                                                                                                        tempInput.select();
                                                                                                                                                                                                                                                                                                            document.execCommand("copy");
                                                                                                                                                                                                                                                                                                                                document.body.removeChild(tempInput);
                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                                showToast("Link copiado para a área de transferência!");
                                                                                                                                                                                                                                                                                                                                                                            } catch (err) {
                                                                                                                                                                                                                                                                                                                                                                                            showToast("Não foi possível copiar o link automaticamente.");
                                                                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                                                                                    });
})