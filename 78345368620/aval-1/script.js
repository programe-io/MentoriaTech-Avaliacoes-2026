
/* SALGADOS DA ELISABET */

// Número do WhatsApp
// Substitua pelo seu número verdadeiro
const telefone = "5500000000000";

// Mensagem automática
const mensagem = "Olá Elisabet! Quero saber onde você está passando hoje!";

// Criar link do WhatsApp
const linkWhatsApp = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;


// Quando a página carregar
document.addEventListener("DOMContentLoaded", function() {

    // BOTÃO DO WHATSAPP
        const botaoWhatsApp = document.querySelector(".whatsapp");

            if (botaoWhatsApp) {
                    botaoWhatsApp.href = linkWhatsApp;
                            botaoWhatsApp.target = "_blank";
                                }


                                    // ATUALIZAR ANO DO RODAPÉ
                                        const rodape = document.querySelector("footer p");

                                            if (rodape) {
                                                    rodape.textContent =
                                                                "© " + new Date().getFullYear() + " Salgados da Elisabet";
                                                                    }


                                                                        // MENSAGEM DE BOAS-VINDAS
                                                                            console.log("Bem-vindo ao site Salgados da Elisabet!");

                                                                            });
                                                                            