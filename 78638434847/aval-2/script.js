
const html = document.getElementById("htmlCode");
const css = document.getElementById("cssCode");
const js = document.getElementById("jsCode");

const preview = document.getElementById("preview");
const status = document.getElementById("status");

const executar = document.getElementById("executar");
const limpar = document.getElementById("limpar");

// Executa os códigos na pré-visualização
executar.addEventListener("click", function () {

  const codigoHTML = html.value;
  const codigoCSS = css.value;
  const codigoJS = js.value;

  const pagina = `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport"
        content="width=device-width, initial-scale=1.0">

      <style>
        ${codigoCSS}
      </style>
    </head>

    <body>
      ${codigoHTML}

      <script>
        ${codigoJS}
      <\/script>
    </body>
    </html>
  `;

  preview.srcdoc = pagina;

  status.textContent =
    "Código enviado para a pré-visualização com sucesso!";
});

// Limpa todos os campos
limpar.addEventListener("click", function () {

  html.value = "";
  css.value = "";
  js.value = "";

  preview.srcdoc =
    "<p>Digite seus códigos e clique em Executar código.</p>";

  status.textContent = "Todos os campos foram limpos.";

  html.focus();
});
