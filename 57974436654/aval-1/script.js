const protocolos = {
  dns: "<strong>DNS:</strong> Traduz nomes de domínio legíveis (como <em>exemplo.com</em>) para endereços IP que identificam máquinas na rede.",
  tcp: "<strong>TCP/IP:</strong> Divide os dados em pacotes, garante a entrega confiável e orienta o roteamento entre redes na Internet.",
  http: "<strong>HTTP/HTTPS:</strong> Define as regras de requisição e resposta entre cliente e servidor para transferir páginas e dados na Web."
};

const tabs = document.querySelectorAll(".tab");
const protocolDesc = document.getElementById("protocol-desc");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const chave = tab.dataset.info;
    protocolDesc.innerHTML = protocolos[chave];
  });
});

const quizButtons = document.querySelectorAll(".quiz-btn");
const feedback = document.getElementById("quiz-feedback");

quizButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const acertou = btn.dataset.answer === "correto";
    feedback.className = acertou ? "feedback ok" : "feedback erro";
    feedback.textContent = acertou
      ? "Correto! HTTP (e HTTPS) é o protocolo usado para transferir páginas web entre cliente e servidor."
      : "Quase! Tente novamente: pense no protocolo de transferência usado entre navegador e servidor web.";
  });
});