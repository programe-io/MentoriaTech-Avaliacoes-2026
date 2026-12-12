
const WHATSAPP_NUMBER = "";

document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

  event.preventDefault();

    if (!WHATSAPP_NUMBER) {
        alert("Adicione o número do WhatsApp no código!");
            return;
              }

                const nome = document.getElementById("nome").value;
                  const servico = document.getElementById("servico").value;
                    const data = document.getElementById("data").value;
                      const mensagem = document.getElementById("mensagem").value;

                        const texto =
                            `Olá, Yasmim! Gostaria de agendar um horário.
                                
                                Nome: ${nome}
                                Serviço: ${servico}
                                Data: ${data}
                                Observação: ${mensagem}`;

                                  const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;

                                    window.open(link, "_blank");
                                    });
                                    