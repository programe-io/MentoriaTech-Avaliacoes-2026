
function like(button) {
  const liked = button.innerText === "❤️";
  button.innerText = liked ? "🤍" : "❤️";

  const count = button.parentElement.querySelector("span");
  let number = Number(count.innerText);

  count.innerText = liked ? number - 1 : number + 1;
}

function comment(button) {
  const text = prompt("Escreva seu comentário:");

  if (text) {
    const post = button.closest(".post");
    const p = document.createElement("p");
    p.textContent = "Você: " + text;
    post.appendChild(p);
  }
}

function publish() {
  const photo = document.getElementById("photo").value;
  const caption = document.getElementById("caption").value;

  if (!photo) {
    alert("Coloque o link de uma imagem!");
    return;
  }

  const post = document.createElement("article");
  post.className = "post";

  const title = document.createElement("h3");
  title.textContent = "👤 Você";

  const img = document.createElement("img");
  img.src = photo;
  img.className = "post-image";

  const actions = document.createElement("div");
  actions.className = "actions";
  actions.innerHTML = `
    <button onclick="like(this)">🤍</button>
    <button onclick="comment(this)">💬</button>
    <p>❤️ <span>0</span> curtidas</p>
  `;

  const text = document.createElement("p");
  text.className = "caption";
  text.textContent = "Você: " + caption;

  post.append(title, img, actions, text);
  document.getElementById("feed").prepend(post);

  document.getElementById("photo").value = "";
  document.getElementById("caption").value = "";
}
