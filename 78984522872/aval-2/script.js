const posts = [
  {
    author: "Gyro",
    initials: "G",
    time: "Há 10 minutos",
    caption: "Assisti Steel Ball Run e gostei muito! :D",
    poster: true
  },
  {
    author: "Jhonny",
    initials: "J",
    time: "Há 35 minutos",
    caption: "O dia começou bem, melhor ainda com café.",
    poster: false
  }
];

const feedList = document.querySelector("#feed-list");

function renderPosts() {
  feedList.innerHTML = posts.map(post => `
    <article class="post-card">
      <header class="post-header">
        <div class="avatar" aria-hidden="true">${post.initials}</div>
        <div class="post-meta">
          <strong>${post.author}</strong>
          <span>${post.time}</span>
        </div>
      </header>
      <p class="post-caption">${post.caption}</p>
      ${post.poster ? '<img class="post-image steel-ball-run-logo" src="https://upload.wikimedia.org/wikipedia/commons/2/29/JoJo%27s_Bizarre_Adventure_logo.svg" alt="Logo de JoJo\'s Bizarre Adventure">' : ""}
    </article>
  `).join("");
}

renderPosts();

document.querySelector("#publish-post").addEventListener("click", () => {
  const input = document.querySelector("#post-text");
  const caption = input.value.trim();
  if (!caption) {
    input.focus();
    return;
  }

  posts.unshift({
    author: "Arthur",
    initials: "A",
    time: "Agora",
    caption,
    poster: false
  });
  input.value = "";
  renderPosts();
});
