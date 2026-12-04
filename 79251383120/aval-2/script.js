function publicarSite() {
  const html = document.getElementById("html").value;
  const css = document.getElementById("css").value;
  const js = document.getElementById("js").value;

  const codigo = `
    ${html}
    <style>${css}</style>
    <script>${js}<\/script>
  `;

  const blob = new Blob([codigo], {
    type: "text/html"
  });

  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = "index.html";

  link.click();

  URL.revokeObjectURL(link.href);

  alert("Arquivo index.html baixado! Agora envie-o ao GitHub para publicar.");
}