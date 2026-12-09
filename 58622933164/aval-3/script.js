
(function () {

    function iniciarAplicacao() {

        // =====================================
        // 1. ELEMENTOS DO HTML
        // =====================================

        const formulario = document.getElementById("form-pessoa");

        const nome = document.getElementById("nome");
        const idade = document.getElementById("idade");
        const altura = document.getElementById("altura");
        const peso = document.getElementById("peso");

        const tabela = document.getElementById("tabela-pessoas");
        const resultado = document.getElementById("resultado");
        const erro = document.getElementById("erro");
        const pesquisa = document.getElementById("pesquisa");

        const botaoSalvar = document.getElementById("btn-salvar");
        const botaoCancelar = document.getElementById("btn-cancelar");
        const botaoLimparTodos = document.getElementById("btn-limpar-todos");

        const totalPacientes = document.getElementById("total-pacientes");

        // Verificar se os elementos existem

        if (
            !formulario || !nome || !idade || !altura ||
            !peso || !tabela || !resultado || !erro ||
            !pesquisa || !botaoSalvar || !botaoCancelar ||
            !botaoLimparTodos || !totalPacientes
        ) {
            console.error("Erro: confira os IDs do HTML.");
            return;
        }

        // =====================================
        // 2. CONFIGURAÇÕES
        // =====================================

        const CHAVE = "ficha_anamnese_pacientes";

        let pessoas = carregarPessoas();
        let contador = 0;
        let idEdicao = null;

        // Ajustar o contador para evitar IDs repetidos

        pessoas.forEach(function (pessoa) {
            if (Number(pessoa.id) > contador) {
                contador = Number(pessoa.id);
            }
        });

        // =====================================
        // 3. CONVERSÃO DE NÚMEROS
        // =====================================

        function converterNumero(valor) {

            return Number(
                String(valor)
                    .trim()
                    .replace(",", ".")
            );

        }

        // =====================================
        // 4. FORMATAÇÃO
        // =====================================

        function formatar(valor, casas) {

            return Number(valor).toLocaleString("pt-BR", {
                minimumFractionDigits: casas,
                maximumFractionDigits: casas
            });

        }

        // =====================================
        // 5. CALCULAR IMC
        // =====================================

        function calcularIMC(peso, altura) {

            return peso / (altura * altura);

        }

        // =====================================
        // 6. CLASSIFICAR IMC
        // =====================================

        function classificarIMC(imc) {

            if (imc < 18.5) {
                return {
                    texto: "Abaixo do peso",
                    classe: "abaixo"
                };
            }

            if (imc < 25) {
                return {
                    texto: "Peso normal",
                    classe: "normal"
                };
            }

            if (imc < 30) {
                return {
                    texto: "Sobrepeso",
                    classe: "sobrepeso"
                };
            }

            if (imc < 35) {
                return {
                    texto: "Obesidade grau 1",
                    classe: "obesidade"
                };
            }

            if (imc < 40) {
                return {
                    texto: "Obesidade grau 2",
                    classe: "obesidade"
                };
            }

            return {
                texto: "Obesidade grau 3",
                classe: "obesidade"
            };

        }

        // =====================================
        // 7. CARREGAR DADOS DO NAVEGADOR
        // =====================================

        function carregarPessoas() {

            try {

                const dados = localStorage.getItem(CHAVE);

                if (!dados) {
                    return [];
                }

                const lista = JSON.parse(dados);

                if (!Array.isArray(lista)) {
                    return [];
                }

                return lista.filter(function (p) {

                    return (
                        p &&
                        Number.isInteger(Number(p.id)) &&
                        typeof p.nome === "string" &&
                        Number.isFinite(Number(p.idade)) &&
                        Number.isFinite(Number(p.altura)) &&
                        Number.isFinite(Number(p.peso)) &&
                        Number.isFinite(Number(p.imc))
                    );

                });

            } catch (e) {

                console.error("Erro ao carregar pacientes:", e);

                return [];

            }

        }

        // =====================================
        // 8. SALVAR DADOS NO LOCALSTORAGE
        // =====================================

        function salvarPessoas() {

            try {

                localStorage.setItem(
                    CHAVE,
                    JSON.stringify(pessoas)
                );

                return true;

            } catch (e) {

                console.error("Erro ao salvar pacientes:", e);

                mostrarErro(
                    "Não foi possível salvar. Verifique o armazenamento do navegador."
                );

                return false;

            }

        }

        // =====================================
        // 9. LER FORMULÁRIO
        // =====================================

        function lerFormulario() {

            return {

                nome: nome.value.trim(),

                idade: Number(idade.value),

                altura: converterNumero(altura.value),

                peso: converterNumero(peso.value)

            };

        }

        // =====================================
        // 10. VALIDAR INFORMAÇÕES
        // =====================================

        function validarDados(dados) {

            if (dados.nome.length < 2) {

                return "Informe um nome com no mínimo duas letras.";

            }

            if (dados.nome.length > 50) {

                return "O nome deve ter no máximo 50 caracteres.";

            }

            if (
                !Number.isInteger(dados.idade) ||
                dados.idade < 1 ||
                dados.idade > 120
            ) {

                return "A idade deve ser um número inteiro entre 1 e 120.";

            }

            if (
                !Number.isFinite(dados.altura) ||
                dados.altura < 0.5 ||
                dados.altura > 2.5
            ) {

                return "A altura deve estar entre 0,5 e 2,5 metros.";

            }

            if (
                !Number.isFinite(dados.peso) ||
                dados.peso < 2 ||
                dados.peso > 500
            ) {

                return "O peso deve estar entre 2 e 500 kg.";

            }

            return "";

        }

        // =====================================
        // 11. MOSTRAR E LIMPAR ERRO
        // =====================================

        function mostrarErro(mensagem) {

            erro.textContent = mensagem;
            erro.hidden = false;

        }

        function limparErro() {

            erro.textContent = "";
            erro.hidden = true;

        }

        // =====================================
        // 12. MOSTRAR RESULTADO DO IMC
        // =====================================

        function mostrarResultado(pessoa) {

            const classificacao = classificarIMC(pessoa.imc);

            resultado.innerHTML = "";

            const icone = document.createElement("div");
            icone.className = "icone-resultado";
            icone.textContent = "🏁";

            const paciente = document.createElement("p");
            paciente.textContent = "Paciente: " + pessoa.nome;

            const valor = document.createElement("p");
            valor.className = "valor-imc";
            valor.textContent = formatar(pessoa.imc, 1);

            const selo = document.createElement("span");
            selo.className = "classificacao " + classificacao.classe;
            selo.textContent = classificacao.texto;

            const mensagem = document.createElement("p");
            mensagem.textContent = "IMC calculado com sucesso! 🚗";

            resultado.append(
                icone,
                paciente,
                valor,
                selo,
                mensagem
            );

            if (Number(pessoa.idade) < 18) {

                const avisoIdade = document.createElement("p");

                avisoIdade.className = "aviso";

                avisoIdade.textContent =
                    "A classificação por faixas adultas não é adequada para menores de 18 anos.";

                resultado.appendChild(avisoIdade);

            }

        }

        // =====================================
        // 13. CRIAR CÉLULA
        // =====================================

        function criarCelula(valor) {

            const td = document.createElement("td");

            td.textContent = valor;

            return td;

        }

        // =====================================
        // 14. CRIAR LINHA DA TABELA
        // =====================================

        function criarLinha(pessoa) {

            const tr = document.createElement("tr");

            const classificacao = classificarIMC(pessoa.imc);

            tr.appendChild(criarCelula(pessoa.id));

            tr.appendChild(criarCelula(pessoa.nome));

            tr.appendChild(criarCelula(pessoa.idade));

            tr.appendChild(
                criarCelula(formatar(pessoa.altura, 2) + " m")
            );

            tr.appendChild(
                criarCelula(formatar(pessoa.peso, 1) + " kg")
            );

            tr.appendChild(
                criarCelula(formatar(pessoa.imc, 1))
            );

            // Classificação

            const tdClassificacao = document.createElement("td");

            const selo = document.createElement("span");

            selo.className = classificacao.classe;

            selo.textContent = classificacao.texto;

            tdClassificacao.appendChild(selo);

            tr.appendChild(tdClassificacao);

            // Ações

            const tdAcoes = document.createElement("td");

            const editar = document.createElement("button");

            editar.type = "button";
            editar.className = "editar";
            editar.textContent = "✏️ Editar";

            editar.addEventListener("click", function () {

                editarPessoa(pessoa.id);

            });

            const excluir = document.createElement("button");

            excluir.type = "button";
            excluir.className = "excluir";
            excluir.textContent = "🗑️ Excluir";

            excluir.addEventListener("click", function () {

                excluirPessoa(pessoa.id);

            });

            tdAcoes.append(editar, excluir);

            tr.appendChild(tdAcoes);

            return tr;

        }

        // =====================================
        // 15. ATUALIZAR TABELA
        // =====================================

        function render() {

            tabela.innerHTML = "";

            totalPacientes.textContent = pessoas.length;

            const termo = pesquisa.value.trim().toLowerCase();

            const filtradas = pessoas.filter(function (pessoa) {

                return pessoa.nome.toLowerCase().includes(termo);

            });

            if (filtradas.length === 0) {

                const tr = document.createElement("tr");

                const td = document.createElement("td");

                td.colSpan = 8;
                td.className = "vazio";

                td.textContent = pessoas.length === 0
                    ? "🚗 Nenhum paciente cadastrado ainda."
                    : "Nenhum paciente encontrado.";

                tr.appendChild(td);

                tabela.appendChild(tr);

                return;

            }

            filtradas.forEach(function (pessoa) {

                tabela.appendChild(criarLinha(pessoa));

            });

        }

        // =====================================
        // 16. ADICIONAR PACIENTE
        // =====================================

        function adicionarPessoa(dados) {

            const pessoa = {

                id: contador + 1,

                nome: dados.nome,

                idade: dados.idade,

                altura: dados.altura,

                peso: dados.peso,

                imc: calcularIMC(dados.peso, dados.altura)

            };

            pessoas.push(pessoa);

            if (!salvarPessoas()) {

                pessoas.pop();

                return false;

            }

            contador = pessoa.id;

            return pessoa;

        }

        // =====================================
        // 17. EDITAR PACIENTE
        // =====================================

        function editarPessoa(id) {

            const pessoa = pessoas.find(function (p) {

                return p.id === id;

            });

            if (!pessoa) return;

            nome.value = pessoa.nome;

            idade.value = pessoa.idade;

            altura.value = String(pessoa.altura).replace(".", ",");

            peso.value = String(pessoa.peso).replace(".", ",");

            idEdicao = id;

            botaoSalvar.textContent = "💙 Atualizar paciente";

            limparErro();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }

        // =====================================
        // 18. EXCLUIR PACIENTE
        // =====================================

        function excluirPessoa(id) {

            if (!confirm("Deseja realmente excluir este paciente?")) {

                return;

            }

            const listaAnterior = pessoas;

            pessoas = pessoas.filter(function (p) {

                return p.id !== id;

            });

            if (!salvarPessoas()) {

                pessoas = listaAnterior;

                return;

            }

            if (idEdicao === id) {

                cancelarCadastro();

            }

            render();

            if (pessoas.length > 0) {

                mostrarResultado(pessoas[pessoas.length - 1]);

            } else {

                resultado.textContent =
                    "Preencha o cadastro para calcular o IMC. 🚗";

            }

        }

        // =====================================
        // 19. CANCELAR CADASTRO
        // =====================================

        function cancelarCadastro() {

            formulario.reset();

            idEdicao = null;

            limparErro();

            botaoSalvar.textContent = "🚗 Salvar paciente";

        }

        botaoCancelar.addEventListener("click", cancelarCadastro);

        // =====================================
        // 20. ENVIAR FORMULÁRIO
        // =====================================

        formulario.addEventListener("submit", function (event) {

            event.preventDefault();

            limparErro();

            const dados = lerFormulario();

            const mensagemErro = validarDados(dados);

            if (mensagemErro !== "") {

                mostrarErro(mensagemErro);

                return;

            }

            let pessoa;

            // Se estiver editando

            if (idEdicao !== null) {

                const indice = pessoas.findIndex(function (p) {

                    return p.id === idEdicao;

                });

                if (indice === -1) {

                    mostrarErro("Paciente não encontrado.");

                    return;

                }

                const anterior = pessoas[indice];

                pessoa = {

                    id: idEdicao,

                    nome: dados.nome,

                    idade: dados.idade,

                    altura: dados.altura,

                    peso: dados.peso,

                    imc: calcularIMC(dados.peso, dados.altura)

                };

                pessoas[indice] = pessoa;

                if (!salvarPessoas()) {

                    pessoas[indice] = anterior;

                    return;

                }

            } else {

                // Novo cadastro

                pessoa = adicionarPessoa(dados);

                if (!pessoa) return;

            }

            // Atualizar resultado

            mostrarResultado(pessoa);

            // Limpar formulário

            formulario.reset();

            idEdicao = null;

            botaoSalvar.textContent = "🚗 Salvar paciente";

            // Atualizar tabela

            pesquisa.value = "";

            render();

            nome.focus();

        });

        // =====================================
        // 21. PESQUISA DE PACIENTES
        // =====================================

        pesquisa.addEventListener("input", render);

        // =====================================
        // 22. APAGAR TODOS OS CADASTROS
        // =====================================

        botaoLimparTodos.addEventListener("click", function () {

            if (pessoas.length === 0) {

                alert("Não existem cadastros para apagar.");

                return;

            }

            if (!confirm("Tem certeza que deseja apagar TODOS os pacientes?")) {

                return;

            }

            const listaAnterior = pessoas;

            pessoas = [];

            if (!salvarPessoas()) {

                pessoas = listaAnterior;

                return;

            }

            contador = 0;

            cancelarCadastro();

            resultado.textContent =
                "Preencha o cadastro para calcular o IMC. 🚗";

            pesquisa.value = "";

            render();

        });

        // =====================================
        // 23. INICIALIZAÇÃO DO SISTEMA
        // =====================================

        render();

        if (pessoas.length > 0) {

            mostrarResultado(pessoas[pessoas.length - 1]);

        }

        console.log("Sistema de Anamnese iniciado com sucesso!");

    }

    // Executar mesmo se o painel carregar o JS depois do HTML

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarAplicacao
        );

    } else {

        iniciarAplicacao();

    }

})();
