
let pessoas = JSON.parse(localStorage.getItem("pessoas")) || [];

let geradorDeCodigo = pessoas.reduce(
    (maior, pessoa) => Math.max(maior, pessoa.codigo), 0
    ) + 1;

    // Capturar dados
    function lerDados() {
        return {
                nome: document.getElementById("nome").value.trim(),
                        peso: Number(document.getElementById("peso").value),
                                altura: Number(document.getElementById("altura").value)
                                    };
                                    }

                                    // Classificar IMC
                                    function classificarIMC(imc) {
                                        if (imc < 18.5) return "Abaixo do peso";
                                            if (imc < 25) return "Peso normal";
                                                if (imc < 30) return "Sobrepeso";
                                                    if (imc < 35) return "Obesidade grau I";
                                                        if (imc < 40) return "Obesidade grau II";
                                                            return "Obesidade grau III";
                                                            }

                                                            // Adicionar pessoa
                                                            function adicionarPessoa(dados) {
                                                                const imc = dados.peso / (dados.altura * dados.altura);

                                                                    const pessoa = {
                                                                            codigo: geradorDeCodigo++,
                                                                                    nome: dados.nome,
                                                                                            peso: dados.peso,
                                                                                                    altura: dados.altura,
                                                                                                            imc: imc,
                                                                                                                    classificacao: classificarIMC(imc)
                                                                                                                        };

                                                                                                                            pessoas.push(pessoa);

                                                                                                                                salvarPessoas();
                                                                                                                                    renderizarTabela();
                                                                                                                                    }

                                                                                                                                    // Salvar dados
                                                                                                                                    function salvarPessoas() {
                                                                                                                                        localStorage.setItem("pessoas", JSON.stringify(pessoas));
                                                                                                                                        }

                                                                                                                                        // Renderizar tabela
                                                                                                                                        function renderizarTabela() {
                                                                                                                                            const tabela = document.getElementById("tabelaPessoas");

                                                                                                                                                tabela.innerHTML = "";

                                                                                                                                                    pessoas.forEach(pessoa => {
                                                                                                                                                            const linha = document.createElement("tr");

                                                                                                                                                                    linha.innerHTML = `
                                                                                                                                                                                <td>${pessoa.codigo}</td>
                                                                                                                                                                                            <td>${pessoa.nome}</td>
                                                                                                                                                                                                        <td>${pessoa.peso.toFixed(1)} kg</td>
                                                                                                                                                                                                                    <td>${pessoa.altura.toFixed(2)} m</td>
                                                                                                                                                                                                                                <td>${pessoa.imc.toFixed(2)}</td>
                                                                                                                                                                                                                                            <td>${pessoa.classificacao}</td>
                                                                                                                                                                                                                                                    `;

                                                                                                                                                                                                                                                            tabela.appendChild(linha);
                                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                // Validar dados
                                                                                                                                                                                                                                                                function validarDados(dados) {
                                                                                                                                                                                                                                                                    if (!dados.nome) {
                                                                                                                                                                                                                                                                            return "Informe o nome da pessoa.";
                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                    if (dados.peso <= 0 || !Number.isFinite(dados.peso)) {
                                                                                                                                                                                                                                                                                            return "Informe um peso válido.";
                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                    if (dados.altura <= 0 || !Number.isFinite(dados.altura)) {
                                                                                                                                                                                                                                                                                                            return "Informe uma altura válida.";
                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                    if (dados.altura > 3) {
                                                                                                                                                                                                                                                                                                                            return "Informe a altura em metros.";
                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                    return "";
                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                    // Enviar formulário
                                                                                                                                                                                                                                                                                                                                    document.getElementById("formulario").addEventListener("submit", function(event) {
                                                                                                                                                                                                                                                                                                                                        event.preventDefault();

                                                                                                                                                                                                                                                                                                                                            const dados = lerDados();
                                                                                                                                                                                                                                                                                                                                                const erro = validarDados(dados);

                                                                                                                                                                                                                                                                                                                                                    const mensagem = document.getElementById("mensagemErro");

                                                                                                                                                                                                                                                                                                                                                        if (erro) {
                                                                                                                                                                                                                                                                                                                                                                mensagem.textContent = erro;
                                                                                                                                                                                                                                                                                                                                                                        return;
                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                mensagem.textContent = "";

                                                                                                                                                                                                                                                                                                                                                                                    adicionarPessoa(dados);

                                                                                                                                                                                                                                                                                                                                                                                        this.reset();
                                                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                                                        // Carregar pessoas salvas
                                                                                                                                                                                                                                                                                                                                                                                        renderizarTabela();
                                                                                                                                                                                                                                                                                                                                                                                        