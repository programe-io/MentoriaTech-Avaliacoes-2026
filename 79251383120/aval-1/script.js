function executar() {
  const html = document.getElementById("html").value;
  const css = document.getElementById("css").value;
  const js = document.getElementById("js").value;

  const preview = document.getElementById("preview");

  preview.srcdoc = `
    ${html}
    <style>${css}</style>
    <script>${js}<\/script>
  `;
}

document.querySelectorAll("textarea").forEach(editor => {
  editor.addEventListener("input", executar);
});

executar();