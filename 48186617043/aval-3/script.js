// Informações sobre mim

const sobreMim = {
    nome: "Seu Nome",
    idade: 18,
    profissao: "Estudante",
    hobbies: ["Programação", "Jogos", "Música"],
    objetivo: "Aprender programação e realizar meus sonhos."
};

// Mostrar informações na tela
function mostrarSobreMim() {

    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <h2>Olá! Eu sou ${sobreMim.nome}</h2>

        <p><strong>Idade:</strong> ${sobreMim.idade} anos</p>

        <p><strong>Profissão:</strong> ${sobreMim.profissao}</p>

        <p><strong>Meus hobbies:</strong> 
        ${sobreMim.hobbies.join(", ")}</p>

        <p><strong>Meu objetivo:</strong> 
        ${sobreMim.objetivo}</p>
    `;

    resultado.style.display = "block";
}