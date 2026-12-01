const github = {
    usuario: "SEU_USUARIO",
    repositorio: "GameZone"
\};

// Link do repositório
const repositorioURL =
    `https://github.com/\${github.usuario\}/\${github.repositorio\}`;

// Link do site publicado
const siteURL =
    `https://\${github.usuario\}.github.io/\${github.repositorio\}/`;

// Configurar links
document.getElementById("repoLink").href = repositorioURL;

document.getElementById("siteLink").href = siteURL;

// Verificar publicação configurada
document.getElementById("status").textContent =
    "📦 Links do projeto configurados!";$0