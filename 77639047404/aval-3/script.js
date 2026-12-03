* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #fafafa;
  color: #262626;
  font-family: Arial, sans-serif;
}

.topbar {
  height: 65px;
  background: white;
  border-bottom: 1px solid #ddd;
  display: flex;
  align-items: center;
  justify-content: space-around;
  position: sticky;
  top: 0;
  z-index: 10;
}

.topbar h1 {
  font-size: 27px;
  font-style: italic;
}

.topbar input {
  background: #efefef;
  border: 0;
  border-radius: 8px;
  padding: 12px;
}

.topbar nav {
  font-size: 23px;
}

.container {
  max-width: 1200px;
  margin: 30px auto;
  display: grid;
  grid-template-columns: 220px 600px 250px;
  gap: 35px;
}

.sidebar {
  position: sticky;
  top: 90px;
  height: fit-content;
}

.sidebar a {
  display: block;
  text-decoration: none;
  color: #262626;
  padding: 15px 8px;
  border-radius: 8px;
}

.sidebar a:hover {
  background: #eee;
}

.stories {
  display: flex;
  gap: 18px;
  padding: 17px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 10px;
  overflow-x: auto;
}

.stories div {
  text-align: center;
  font-size: 12px;
  min-width: 60px;
}

.stories img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 50%;
  padding: 3px;
  border: 3px solid #e1306c;
}

.stories span {
  display: block;
  margin-top: 5px;
}

.post {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-top: 22px;
  overflow: hidden;
}

.user {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 13px;
}

.user img {
  width: 38px;
  height: 38px;
  border-radius: 50%;
}

.user span {
  margin-left: auto;
}

.post-image {
  display: block;
  width: 100%;
  max-height: 650px;
  object-fit: cover;
}

.actions {
  display: flex;
  padding: 10px 15px;
  gap: 12px;
}

.actions button {
  background: none;
  border: 0;
  font-size: 25px;
  cursor: pointer;
}

.actions .save {
  margin-left: auto;
}

.post p {
  padding: 0 15px;
  font-size: 14px;
}

.muted {
  color: #999;
}

.right {
  padding-top: 10px;
}

.right p {
  padding: 10px 0;
}

.right a {
  float: right;
  text-decoration: none;
  color: #0095f6;
  font-weight: bold;
}

@media(max-width:1100px) {
  .container {
    grid-template-columns: 180px minmax(0,600px);
    padding: 0 15px;
  }

  .right {
    display: none;
  }
}

@media(max-width:700px) {
  .container {
    display: block;
    margin: 10px auto;
    padding: 0;
  }

  .sidebar {
    display: none;
  }

  .topbar input {
    display: none;
  }

  .topbar {
    padding: 0 12px;
  }

  main {
    width: 100%;
  }

  .post {
    border-radius: 0;
  }
}
3. script.js

javascript

function like(button) {
  if (button.textContent === "♡") {
    button.textContent = "❤️";
  } else {
    button.textContent = "♡";
  }
}

function comment() {
  const texto = prompt("Digite seu comentário:");
  if (texto && texto.trim()) {
    alert("Comentário enviado: " + texto);
  }
}