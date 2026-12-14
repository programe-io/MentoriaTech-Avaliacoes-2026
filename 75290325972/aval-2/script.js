function publicar() {
  const titulo = document.getElementById("titulo").value;
  const conteudo = document.getElementById("conteudo").value;

  if (titulo.trim() === "" || conteudo.trim() === "") {
    alert("Preencha todos os campos!");
    return;
  }

  const post = document.createElement("div");
  post.className = "post";

  const h3 = document.createElement("h3");
  h3.textContent = titulo;

  const p = document.createElement("p");
  p.textContent = conteudo;

  const data = document.createElement("small");
  data.textContent = new Date().toLocaleDateString("pt-BR");

  post.appendChild(h3);
  post.appendChild(p);
  post.appendChild(data);

  document.getElementById("posts").prepend(post);

  document.getElementById("titulo").value = "";
  document.getElementById("conteudo").value = "";
}