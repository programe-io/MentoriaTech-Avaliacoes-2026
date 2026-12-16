// 1. MODO ESCURO (salva a preferência no navegador)
const header = document.querySelector("body > header");
const btnTema = document.createElement("button");
btnTema.textContent = "🌙 Modo escuro";
btnTema.style.marginTop = "16px";
header.appendChild(btnTema);

// Estilos do modo escuro aplicados quando a classe "escuro" está ativa
const estiloEscuro = document.createElement("style");
estiloEscuro.textContent = `
  body.escuro { background-color: #0f172a; color: #e2e8f0; }
  body.escuro section { background-color: #1e293b; box-shadow: none; }
  body.escuro section h2 { color: #f8fafc; border-color: #334155; }
  body.escuro article h3 { color: #60a5fa; }
  body.escuro article header p { color: #94a3b8; }
  body.escuro details { background-color: #0f172a; border-color: #334155; }
  body.escuro input, body.escuro textarea {
    background-color: #0f172a; color: #f8fafc; border-color: #334155;
  }
`;
document.head.appendChild(estiloEscuro);

function atualizarTema(escuro) {
  document.body.classList.toggle("escuro", escuro);
  btnTema.textContent = escuro ? "☀️ Modo claro" : "🌙 Modo escuro";
  localStorage.setItem("temaEscuro", escuro);
}

// Carrega o tema salvo anteriormente
if (localStorage.getItem("temaEscuro") === "true") {
  atualizarTema(true);
}

btnTema.addEventListener("click", () => {
  const estaEscuro = document.body.classList.contains("escuro");
  atualizarTema(!estaEscuro);
});

// 2. BOTÃO DE CURTIR EM CADA POST (com contagem salva)
const artigos = document.querySelectorAll("article");

artigos.forEach((artigo, index) => {
  const chave = `curtidas_post_${index}`;
  let curtidas = Number(localStorage.getItem(chave)) || 0;

  const btnCurtir = document.createElement("button");
  btnCurtir.type = "button";
  btnCurtir.textContent = `❤️ Curtir (${curtidas})`;
  btnCurtir.style.marginTop = "10px";

  btnCurtir.addEventListener("click", () => {
    curtidas++;
    localStorage.setItem(chave, curtidas);
    btnCurtir.textContent = `❤️ Curtir (${curtidas})`;
  });

  artigo.appendChild(btnCurtir);
});

// 3. FORMULÁRIO DE CONTATO SEM RECARREGAR A PÁGINA
const formulario = document.querySelector("#contato form");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nome = document.querySelector("#nome").value.trim();

  let aviso = document.querySelector("#aviso-envio");
  if (!aviso) {
    aviso = document.createElement("p");
    aviso.id = "aviso-envio";
    aviso.style.marginTop = "12px";
    aviso.style.fontWeight = "600";
    aviso.style.color = "#16a34a";
    formulario.appendChild(aviso);
  }

  aviso.textContent = `Obrigado, ${nome}! Sua mensagem foi recebida.`;
  formulario.reset();
});