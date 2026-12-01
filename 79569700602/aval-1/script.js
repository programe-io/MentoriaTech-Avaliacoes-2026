const postagens = [
    {
        titulo: "A importância da tecnologia",
        texto: "A tecnologia facilita nossa vida e transforma a maneira como aprendemos."
    },
    {
        titulo: "O mundo da programação",
        texto: "Programar é criar instruções para que computadores realizem tarefas."
    },
    {
        titulo: "Aprendendo HTML e CSS",
        texto: "HTML cria a estrutura e CSS define o estilo das páginas web."
    }
];

const posts = document.getElementById("posts");
const busca = document.getElementById("busca");

function mostrarPosts(lista) {
    posts.innerHTML = "";

    lista.forEach(post => {
        posts.innerHTML += `
            <div class="card">
                <h2>${post.titulo}</h2>
                <p>${post.texto}</p>
            </div>
        `;
    });
}

mostrarPosts(postagens);

busca.addEventListener("input", () => {
    const texto = busca.value.toLowerCase();

    const filtrados = postagens.filter(post =>
        post.titulo.toLowerCase().includes(texto) ||
        post.texto.toLowerCase().includes(texto)
    );

    mostrarPosts(filtrados);
});