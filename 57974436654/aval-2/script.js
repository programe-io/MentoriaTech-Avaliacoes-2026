const respostasPorRota = {
  "/index.html": {
    cliente: "Enviou GET /index.html solicitando o documento principal da página.",
    rede: "Pacotes enviados via TCP/IP sobre HTTP/HTTPS até o endereço do servidor.",
    servidor: "Status 200 OK — Servidor encontrou o arquivo e devolveu o HTML."
  },
  "/api/cursos": {
    cliente: "Enviou GET /api/cursos pedindo dados estruturados para atualizar a tela.",
    rede: "Requisição e resposta trafegam em pacotes entre cliente e servidor.",
    servidor: "Status 200 OK — Servidor respondeu com JSON: [\"Introdução à Web\", \"HTML & CSS\"]."
  },
  "/pagina-inexistente": {
    cliente: "Enviou GET /pagina-inexistente digitada ou acessada por um link.",
    rede: "A requisição chegou ao servidor, que verificou suas rotas disponíveis.",
    servidor: "Status 404 Not Found — Nenhum recurso foi encontrado nessa rota."
  },
  "/erro-servidor": {
    cliente: "Enviou GET /erro-servidor aguardando processamento no backend.",
    rede: "A conexão foi estabelecida, mas houve falha durante a execução no servidor.",
    servidor: "Status 500 Internal Server Error — O servidor falhou ao processar a requisição."
  }
};

const routeSelect = document.getElementById("route-select");
const sendBtn = document.getElementById("send-btn");
const clientMsg = document.getElementById("client-msg");
const networkMsg = document.getElementById("network-msg");
const serverMsg = document.getElementById("server-msg");
const toggleThemeBtn = document.getElementById("toggle-theme");

sendBtn.addEventListener("click", () => {
  const rota = routeSelect.value;
  const dados = respostasPorRota[rota];

  clientMsg.textContent = dados.cliente;
  networkMsg.textContent = dados.rede;
  serverMsg.textContent = dados.servidor;
});

toggleThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
});