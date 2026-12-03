
alert("Bem-vindo ao Meu Blog!");

const posts = document.querySelectorAll(".post");

posts.forEach(function(post) {
    post.addEventListener("click", function() {
            post.style.backgroundColor = "#eeeaff";
                });
                });
                