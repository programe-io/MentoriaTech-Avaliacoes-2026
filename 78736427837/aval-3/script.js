
const url = document.getElementById("url");
const pagina = document.getElementById("pagina");

function pesquisar() {
    let endereco = url.value.trim();

    if (!endereco) return;

    if (!endereco.includes(".") || endereco.includes(" ")) {
        endereco = "https://www.google.com/search?q=" +
        encodeURIComponent(endereco);
    } else if (!endereco.startsWith("http")) {
        endereco = "https://" + endereco;
    }

    abrirSite(endereco);
}

function pesquisarInicio() {
    url.value = document.getElementById("busca").value;
    pesquisar();
}

function abrirSite(endereco) {
    document.getElementById("inicio").style.display = "none";
    document.getElementById("conteudo").style.display = "block";

    url.value = endereco;
    pagina.src = endereco;

    history.pushState({endereco}, "", "#pagina");
}

function voltar() {
    pagina.contentWindow.history.back();
}

function avancar() {
    pagina.contentWindow.history.forward();
}

function atualizar() {
    pagina.contentWindow.location.reload();
}

function novaAba() {
    pagina.src = "about:blank";
    document.getElementById("conteudo").style.display = "none";
    document.getElementById("inicio").style.display = "block";
    url.value = "";

    const aba = document.createElement("div");
    aba.className = "aba ativa";
    aba.textContent = "Nova guia";

    document.getElementById("abas").appendChild(aba);
}

function favoritar() {
    const endereco = url.value;

    if (!endereco) return;

    let favoritos = JSON.parse(
        localStorage.getItem("favoritos") || "[]"
    );

    if (!favoritos.includes(endereco)) {
        favoritos.push(endereco);
    }

    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    alert("Site adicionado aos favoritos!");
}
