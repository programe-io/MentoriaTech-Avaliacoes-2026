
const titulo = document.querySelector("header h1");

titulo.addEventListener("click", function() {
    alert("Bem-vindo ao Geek Blog!");
    });

    const posts = document.querySelectorAll(".post");

    posts.forEach(function(post) {
        post.addEventListener("click", function() {
                post.style.backgroundColor = "#e4e4ff";
                    });
                    });
                    