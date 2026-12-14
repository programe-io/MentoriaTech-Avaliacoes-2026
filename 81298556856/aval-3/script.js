
function abrirModal() {
  document.getElementById("modal").style.display = "flex";
  }

  function fecharModal() {
    document.getElementById("modal").style.display = "none";
    }

    function like(button) {
      let post = button.closest(".post");
        let likes = post.querySelector(".likes");
          let count = Number(likes.dataset.count || 128);

            if (button.classList.contains("liked")) {
                button.classList.remove("liked");
                    button.innerText = "♡";
                        count--;
                          } else {
                              button.classList.add("liked");
                                  button.innerText = "♥";
                                      count++;
                                        }

                                          likes.dataset.count = count;
                                            likes.innerText = count + " curtidas";
                                            }

                                            function comment(button) {
                                              let area = button.closest(".post").querySelector(".commentarea");

                                                if (area.querySelector("input")) {
                                                    area.querySelector("input").focus();
                                                        return;
                                                          }

                                                            area.innerHTML = `
                                                                <input placeholder="Escreva um comentário..."
                                                                    onkeydown="if(event.key==='Enter')sendComment(this)">
                                                                      `;

                                                                        area.querySelector("input").focus();
                                                                        }

                                                                        function sendComment(input) {
                                                                          let value = input.value.trim();

                                                                            if (!value) return;

                                                                              let comment = document.createElement("p");
                                                                                comment.style.fontSize = "13px";
                                                                                  comment.textContent = "Você: " + value;

                                                                                    input.parentElement.appendChild(comment);
                                                                                      input.value = "";
                                                                                      }

                                                                                      function savePost(button) {
                                                                                        button.classList.toggle("saved");
                                                                                        }

                                                                                        function sharePost(button) {
                                                                                          let post = button.closest(".post");
                                                                                            let text = post.querySelector(".caption").innerText;

                                                                                              if (navigator.share) {
                                                                                                  navigator.share({text: text});
                                                                                                    } else {
                                                                                                        alert(text);
                                                                                                          }
                                                                                                          }

                                                                                                          function createPost() {
                                                                                                            let image = document.getElementById("imageURL").value.trim();
                                                                                                              let description = document.getElementById("description").value.trim();

                                                                                                                if (!image && !description) {
                                                                                                                    alert("Escreva uma legenda ou coloque uma imagem.");
                                                                                                                        return;
                                                                                                                          }

                                                                                                                            let post = document.createElement("article");
                                                                                                                              post.className = "post";

                                                                                                                                let header = document.createElement("div");
                                                                                                                                  header.className = "postheader";
                                                                                                                                    header.innerHTML = `
                                                                                                                                        <img class="avatar" src="https://i.pravatar.cc/100?img=12">
                                                                                                                                            <div><b>pliniogbrl</b><small>Agora</small></div>
                                                                                                                                                <span class="more">•••</span>
                                                                                                                                                  `;

                                                                                                                                                    post.appendChild(header);

                                                                                                                                                      if (image) {
                                                                                                                                                          let photo = document.createElement("img");
                                                                                                                                                              photo.className = "postimage";
                                                                                                                                                                  photo.src = image;
                                                                                                                                                                      post.appendChild(photo);
                                                                                                                                                                        }

                                                                                                                                                                          let actions = document.createElement("div");
                                                                                                                                                                            actions.className = "postbuttons";
                                                                                                                                                                              actions.innerHTML = `
                                                                                                                                                                                  <button onclick="like(this)">♡</button>
                                                                                                                                                                                      <button onclick="comment(this)">○</button>
                                                                                                                                                                                          <button onclick="sharePost(this)">➤</button>
                                                                                                                                                                                              <button class="bookmark" onclick="savePost(this)">♧</button>
                                                                                                                                                                                                `;
                                                                                                                                                                                                  post.appendChild(actions);

                                                                                                                                                                                                    let likes = document.createElement("div");
                                                                                                                                                                                                      likes.className = "likes";
                                                                                                                                                                                                        likes.dataset.count = "0";
                                                                                                                                                                                                          likes.innerText = "0 curtidas";
                                                                                                                                                                                                            post.appendChild(likes);

                                                                                                                                                                                                              let caption = document.createElement("p");
                                                                                                                                                                                                                caption.className = "caption";
                                                                                                                                                                                                                  let bold = document.createElement("b");
                                                                                                                                                                                                                    bold.textContent = "pliniogbrl ";
                                                                                                                                                                                                                      caption.appendChild(bold);
                                                                                                                                                                                                                        caption.appendChild(document.createTextNode(description));
                                                                                                                                                                                                                          post.appendChild(caption);

                                                                                                                                                                                                                            let date = document.createElement("small");
                                                                                                                                                                                                                              date.className = "date";
                                                                                                                                                                                                                                date.innerText = "AGORA";
                                                                                                                                                                                                                                  post.appendChild(date);

                                                                                                                                                                                                                                    let comments = document.createElement("div");
                                                                                                                                                                                                                                      comments.className = "commentarea";
                                                                                                                                                                                                                                        post.appendChild(comments);

                                                                                                                                                                                                                                          document.getElementById("feed").prepend(post);

                                                                                                                                                                                                                                            document.getElementById("imageURL").value = "";
                                                                                                                                                                                                                                              document.getElementById("description").value = "";

                                                                                                                                                                                                                                                fecharModal();
                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                