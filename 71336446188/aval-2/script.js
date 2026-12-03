
let pastas = JSON.parse(localStorage.getItem("pastas")) || [];

let arquivos = JSON.parse(localStorage.getItem("arquivos")) || [];

let pastaAtual = null;
let editando = null;

const modal = document.getElementById("modal");

const nomeInput = document.getElementById("nomeArquivo");

const conteudoInput = document.getElementById("conteudoArquivo");

// SALVAR DADOS

function salvarDados() {
    localStorage.setItem("pastas", JSON.stringify(pastas));
    localStorage.setItem("arquivos", JSON.stringify(arquivos));
}

// ABRIR MODAL

function abrirModal(tipo, index = null) {
    editando = index;

    modal.style.display = "flex";

    if (tipo === "novo") {
        document.getElementById("modalTitulo").textContent =
            "Novo Arquivo";

        nomeInput.value = "";
        conteudoInput.value = "";
    } else {
        const arquivo = arquivos[index];

        document.getElementById("modalTitulo").textContent =
            "Editar Arquivo";

        nomeInput.value = arquivo.nome;
        conteudoInput.value = arquivo.conteudo;
    }
}

// CRIAR PASTA

document.getElementById("novaPasta").onclick = function() {
    const nome = prompt("Digite o nome da pasta:");

    if (!nome || !nome.trim()) return;

    pastas.push({
        id: Date.now(),
        nome: nome.trim(),
        pai: pastaAtual
    });

    salvarDados();
    atualizarTela();
};

// CRIAR ARQUIVO

document.getElementById("novoArquivo").onclick = function() {
    abrirModal("novo");
};

// SALVAR ARQUIVO

document.getElementById("salvar").onclick = function() {
    const nome = nomeInput.value.trim();
    const conteudo = conteudoInput.value;

    if (!nome) {
        alert("Digite o nome do arquivo!");
        return;
    }

    if (editando !== null) {
        arquivos[editando].nome = nome;
        arquivos[editando].conteudo = conteudo;
    } else {
        arquivos.push({
            id: Date.now(),
            nome: nome,
            conteudo: conteudo,
            pasta: pastaAtual
        });
    }

    salvarDados();

    modal.style.display = "none";

    atualizarTela();
};

// CANCELAR

document.getElementById("cancelar").onclick = function() {
    modal.style.display = "none";
    editando = null;
};

// EXCLUIR ARQUIVO

function excluirArquivo(index) {
    if (confirm("Deseja excluir este arquivo?")) {
        arquivos.splice(index, 1);

        salvarDados();
        atualizarTela();
    }
}

// EXCLUIR PASTA

function excluirPasta(id) {
    const temConteudo = pastas.some(p => p.pai === id) ||
        arquivos.some(a => a.pasta === id);

    if (temConteudo) {
        alert("A pasta não está vazia. Exclua ou mova seu conteúdo primeiro.");
        return;
    }

    if (confirm("Deseja excluir esta pasta?")) {
        pastas = pastas.filter(p => p.id !== id);

        salvarDados();
        atualizarTela();
    }
}

// ABRIR PASTA

function abrirPasta(id) {
    pastaAtual = id;
    atualizarTela();
}

// VOLTAR AO INÍCIO

document.getElementById("inicio").onclick = function() {
    pastaAtual = null;
    atualizarTela();
};

document.getElementById("todos").onclick = function() {
    pastaAtual = null;
    atualizarTela();
};

document.getElementById("pastas").onclick = function() {
    pastaAtual = null;
    atualizarTela(true);
};

// EDITAR ARQUIVO

function editarArquivo(index) {
    abrirModal("editar", index);
}

// ATUALIZAR TELA

function atualizarTela(mostrarPastas = false) {
    const lista = document.getElementById("listaArquivos");

    lista.innerHTML = "";

    const pastasVisiveis = pastas.filter(p => p.pai === pastaAtual);

    const arquivosVisiveis = arquivos
        .map((a, index) => ({ ...a, index }))
        .filter(a => a.pasta === pastaAtual);

    let busca = document.getElementById("pesquisa")
        .value.toLowerCase();

    const resultadoPastas = pastasVisiveis.filter(p =>
        p.nome.toLowerCase().includes(busca)
    );

    const resultadoArquivos = arquivosVisiveis.filter(a =>
        a.nome.toLowerCase().includes(busca)
    );

    if (!busca && !mostrarPastas) {
        resultadoPastas.forEach(pasta => {
            lista.innerHTML += `
                <div class="file">
                    <div onclick="abrirPasta(${pasta.id})">
                        <div class="file-icon">📁</div>
                        <h3>${pasta.nome}</h3>
                        <p>Pasta</p>
                    </div>

                    <div class="file-actions">
                        <button class="btn-excluir"
                            onclick="excluirPasta(${pasta.id})">
                            Excluir
                        </button>
                    </div>
                </div>
            `;
        });
    }

    if (mostrarPastas && !busca) {
        resultadoPastas.forEach(pasta => {
            lista.innerHTML += `
                <div class="file">
                    <div onclick="abrirPasta(${pasta.id})">
                        <div class="file-icon">📁</div>
                        <h3>${pasta.nome}</h3>
                        <p>Pasta</p>
                    </div>
                    <div class="file-actions">
                        <button class="btn-excluir"
                            onclick="excluirPasta(${pasta.id})">
                            Excluir
                        </button>
                    </div>
                </div>
            `;
        });
    }

    if (!mostrarPastas) {
        resultadoArquivos.forEach(arquivo => {
            lista.innerHTML += `
                <div class="file">
                    <div onclick="editarArquivo(${arquivo.index})">
                        <div class="file-icon">📄</div>
                        <h3>${arquivo.nome}</h3>
                        <p>${arquivo.conteudo.length} caracteres</p>
                    </div>

                    <div class="file-actions">
                        <button class="btn-editar"
                            onclick="editarArquivo(${arquivo.index})">
                            Editar
                        </button>

                        <button class="btn-excluir"
                            onclick="excluirArquivo(${arquivo.index})">
                            Excluir
                        </button>
                    </div>
                </div>
            `;
        });
    }

    if (lista.innerHTML === "") {
        lista.innerHTML = "<p>Nenhum arquivo ou pasta encontrado.</p>";
    }

    document.getElementById("totalPastas").textContent =
        pastas.length;

    document.getElementById("totalArquivos").textContent =
        arquivos.length;

    const totalBytes = arquivos.reduce((total, arquivo) =>
        total + new Blob([arquivo.conteudo]).size, 0
    );

    document.getElementById("armazenamento").textContent =
        (totalBytes / 1024).toFixed(2) + " KB";

    document.getElementById("tituloLista").textContent =
        mostrarPastas ? "Minhas Pastas" :
        pastaAtual ? "Conteúdo da Pasta" : "Todos os Arquivos";

    document.getElementById("caminho").textContent =
        pastaAtual
        ? "Pasta selecionada"
        : "Início";
}

// PESQUISAR

document.getElementById("pesquisa").addEventListener(
    "input", () => atualizarTela()
);

// INICIALIZAR

atualizarTela();
