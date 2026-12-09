// ==========================================
// PROJETO CRUD E CONTROLE DE ESTOQUE
// ==========================================

// 1. LISTA DE PRODUTOS
alert("JavaScript carregado com sucesso!");
let produtos = [];
let proximoCodigo = 1;
let codigoEmEdicao = null;

// 2. ELEMENTOS HTML

const formulario = document.getElementById("form-produto");
const descricao = document.getElementById("descricao");
const quantidade = document.getElementById("quantidade");
const valor = document.getElementById("valor");
const listaProdutos = document.getElementById("lista-produtos");
const valorTotal = document.getElementById("valor-total");
const mensagemVazia = document.getElementById("mensagem-vazia");
const tituloFormulario = document.getElementById("titulo-formulario");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

// 3. VALIDAR PRODUTO

function validarProduto(nome, qtd, preco) {
    if (nome.trim().length < 5) {
        throw new Error("O nome deve ter pelo menos cinco caracteres.");
    }

    if (!Number.isInteger(qtd) || qtd < 1) {
        throw new Error("A quantidade deve ser maior que zero.");
    }

    if (!Number.isFinite(preco) || preco < 0) {
        throw new Error("O valor deve ser maior ou igual a zero.");
    }
}

// 4. CADASTRAR PRODUTO

function cadastrarProduto(nome, qtd, preco) {
    validarProduto(nome, qtd, preco);

    const novoProduto = {
        codigo: proximoCodigo++,
        descricao: nome.trim(),
        quantidade: qtd,
        valor: preco
    };

    produtos.push(novoProduto);

    atualizarTela();
}

// 5. LISTAR PRODUTOS

function listarProdutos() {
    listaProdutos.replaceChildren();

    mensagemVazia.hidden = produtos.length !== 0;

    produtos.forEach(produto => {
        const linha = document.createElement("tr");

        const dados = [
            produto.codigo,
            produto.descricao,
            produto.quantidade,
            formatarMoeda(produto.valor)
        ];

        dados.forEach(dado => {
            const celula = document.createElement("td");
            celula.textContent = dado;
            linha.appendChild(celula);
        });

        const acoes = document.createElement("td");

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.className = "btn-editar";
        editar.dataset.action = "editar";
        editar.dataset.id = produto.codigo;

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "btn-excluir";
        excluir.dataset.action = "excluir";
        excluir.dataset.id = produto.codigo;

        acoes.append(editar, excluir);
        linha.appendChild(acoes);

        listaProdutos.appendChild(linha);
    });
}

// 6. EDITAR PRODUTO

function editarProduto(codigo) {
    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) return;

    codigoEmEdicao = codigo;

    descricao.value = produto.descricao;
    quantidade.value = produto.quantidade;
    valor.value = produto.valor;

    tituloFormulario.textContent = "Editar Produto";
    btnSalvar.textContent = "Salvar Alterações";
    btnCancelar.hidden = false;

    formulario.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// 7. EXCLUIR PRODUTO

function excluirProduto(codigo) {
    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) return;

    const confirmar = confirm(
        `Deseja excluir o produto ${produto.descricao}?`
    );

    if (!confirmar) return;

    produtos = produtos.filter(p => p.codigo !== codigo);

    atualizarTela();
}

// 8. CALCULAR VALOR TOTAL

function calcularEstoque() {
    return produtos.reduce((total, produto) => {
        return total + produto.quantidade * produto.valor;
    }, 0);
}

// 9. FORMATAR MOEDA

function formatarMoeda(numero) {
    return numero.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// 10. ATUALIZAR A TELA

function atualizarTela() {
    listarProdutos();

    valorTotal.textContent = formatarMoeda(
        calcularEstoque()
    );
}

// 11. LIMPAR FORMULÁRIO

function limparFormulario() {
    formulario.reset();

    codigoEmEdicao = null;

    tituloFormulario.textContent = "Cadastrar Produto";
    btnSalvar.textContent = "Cadastrar Produto";
    btnCancelar.hidden = true;
}

// 12. ENVIAR FORMULÁRIO

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    try {
        const nome = descricao.value;
        const qtd = Number(quantidade.value);
       const preco = Number(
    valor.value.trim().replace(",", ".")
);
        validarProduto(nome, qtd, preco);

        if (codigoEmEdicao === null) {
            cadastrarProduto(nome, qtd, preco);

            alert("Produto cadastrado com sucesso!");
        } else {
            const produto = produtos.find(
                p => p.codigo === codigoEmEdicao
            );

            if (!produto) {
                throw new Error("Produto não encontrado.");
            }

            produto.descricao = nome.trim();
            produto.quantidade = qtd;
            produto.valor = preco;

            atualizarTela();

            alert("Produto atualizado com sucesso!");
        }

        limparFormulario();

    } catch (erro) {
        alert("Erro: " + erro.message);
    }
});

// 13. AÇÕES DE EDIÇÃO E EXCLUSÃO

listaProdutos.addEventListener("click", function(event) {
    const botao = event.target.closest("button");

    if (!botao) return;

    const codigo = Number(botao.dataset.id);

    if (botao.dataset.action === "editar") {
        editarProduto(codigo);
    }

    if (botao.dataset.action === "excluir") {
        excluirProduto(codigo);
    }
});

// 14. CANCELAR EDIÇÃO

btnCancelar.addEventListener("click", limparFormulario);

// 15. INICIALIZAR SISTEMA

atualizarTela();

console.log("Sistema de estoque iniciado com sucesso!");