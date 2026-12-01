
const htmlEditor = document.getElementById("htmlCode");
const cssEditor = document.getElementById("cssCode");
const jsEditor = document.getElementById("jsCode");

const preview = document.getElementById("preview");
const status = document.getElementById("status");

// Executar e atualizar a pré-visualização
function executarCodigo() {
    const html = htmlEditor.value;
    const css = cssEditor.value;
    const js = jsEditor.value;

    const documento = `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <style>\${css.replace(/<\\/style/gi, "<\\\\/style")\}</style>
        </head>
        <body>
            \${html\}
            <script>
                try {
                    \${js.replace(/<\\/script/gi, "<\\\\/script")\}
                \} catch (erro) {
                    console.error(erro);
                \}
            <\\/script>
        </body>
        </html>
    `;

    preview.srcdoc = documento;
\}

// Maximizar e restaurar os editores
function maximizar(botao) {
    const editor = botao.closest(".editor");

    editor.classList.toggle("maximizado");

    if (editor.classList.contains("maximizado")) {
        botao.textContent = "Restaurar";
    \} else {
        botao.textContent = "Maximizar";
    \}
\}

// Executar pelo botão
function publicar() {
    executarCodigo();

    status.textContent = "Código executado com sucesso!";
\}

// Atualização automática enquanto digita
htmlEditor.addEventListener("input", executarCodigo);
cssEditor.addEventListener("input", executarCodigo);
jsEditor.addEventListener("input", executarCodigo);

// Pré-visualização inicial
executarCodigo();$0