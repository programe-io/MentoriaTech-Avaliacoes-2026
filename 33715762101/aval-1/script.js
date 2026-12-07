
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
    });

    document.querySelectorAll("nav a").forEach(link => {
        link.addEventListener("click", () => {
                menu.classList.remove("active");
                    });
                    });

                    // Sistema de publicações
                    const postGrid = document.getElementById("postGrid");
                    const addPost = document.getElementById("addPost");

                    function loadPosts() {
                        const savedPosts = JSON.parse(
                                localStorage.getItem("meuBlogPosts") || "[]"
                                    );

                                        savedPosts.forEach(post => {
                                                createPost(post, false);
                                                    });
                                                    }

                                                    function createPost(post, save = true) {
                                                        const article = document.createElement("article");
                                                            article.className = "post-card";

                                                                const cover = document.createElement("div");
                                                                    cover.className = "post-cover cover-one";
                                                                        cover.textContent = "✦";

                                                                            const info = document.createElement("div");
                                                                                info.className = "post-info";

                                                                                    const category = document.createElement("span");
                                                                                        category.textContent = post.category;

                                                                                            const title = document.createElement("h3");
                                                                                                title.textContent = post.title;

                                                                                                    const description = document.createElement("p");
                                                                                                        description.textContent = post.description;

                                                                                                            const date = document.createElement("small");
                                                                                                                date.textContent = new Date().toLocaleDateString("pt-BR");

                                                                                                                    info.append(category, title, description, date);
                                                                                                                        article.append(cover, info);

                                                                                                                            postGrid.prepend(article);

                                                                                                                                if (save) {
                                                                                                                                        const posts = JSON.parse(
                                                                                                                                                    localStorage.getItem("meuBlogPosts") || "[]"
                                                                                                                                                            );

                                                                                                                                                                    posts.unshift(post);
                                                                                                                                                                            localStorage.setItem("meuBlogPosts", JSON.stringify(posts));
                                                                                                                                                                                }
                                                                                                                                                                                }

                                                                                                                                                                                addPost.addEventListener("click", () => {
                                                                                                                                                                                    const title = document.getElementById("postTitle").value.trim();
                                                                                                                                                                                        const category = document.getElementById("postCategory").value.trim();
                                                                                                                                                                                            const description = document.getElementById("postDescription").value.trim();

                                                                                                                                                                                                if (!title || !category || !description) {
                                                                                                                                                                                                        alert("Preencha todos os campos!");
                                                                                                                                                                                                                return;
                                                                                                                                                                                                                    }

                                                                                                                                                                                                                        createPost({ title, category, description });

                                                                                                                                                                                                                            document.getElementById("postTitle").value = "";
                                                                                                                                                                                                                                document.getElementById("postCategory").value = "";
                                                                                                                                                                                                                                    document.getElementById("postDescription").value = "";

                                                                                                                                                                                                                                        alert("Publicação adicionada com sucesso!");
                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                        loadPosts();
                                                                                                                                                                                                                                        