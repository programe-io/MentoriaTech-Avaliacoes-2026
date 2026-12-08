
console.log("Meu Blog iniciado com sucesso!");

alert("Bem-vindo ao Meu Blog!");

const posts = document.querySelectorAll("article");

posts.forEach(function(post) {
    post.addEventListener("click", function() {
            post.style.border = "2px solid #1769aa";
                });
                });
                