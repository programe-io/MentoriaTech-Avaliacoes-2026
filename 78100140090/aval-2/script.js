// Projeto Mini Feed Social - Simao Pedro
const user = "Simao Pedro";
const btnPublish = document.getElementById("btnPublish");
const postInput = document.getElementById("postInput");
const listaPosts = document.getElementById("listaPosts");

btnPublish.addEventListener("click", () => {
 const text = postInput.value.trim();
 se (!texto) retornar;

  const novoPost = document.createElement("article");
 novoPost.className = "cartão-postal";
 novoPost.innerHTML = '
    <div class="post-header">
      <div class="avatar">SP</div>
      <div>
 <strong>\${user\}</strong>
        <span>Agora mesmo</span>
      </div>
    </div>
    <p class="post-texto">\${texto\}</p>
    <div class="post-actions">
 <button class="btn-acao btn-curtir">Curtir (<span>... Ler mais$0