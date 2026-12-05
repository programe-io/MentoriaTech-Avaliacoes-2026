// Seleção de elementos
const formPessoa = document.getElementById('form-pessoa');
const inputNome = document.getElementById('nome');
const inputPeso = document.getElementById('peso');
const inputAltura = document.getElementById('altura');
const mensagemErro = document.getElementById('mensagem-erro');
const corpoTabela = document.getElementById('corpo-tabela');

// Variáveis de estado
let pessoas = JSON.parse(localStorage.getItem('pessoas')) || [];
let geradorDeCodigo = pessoas.length > 0 ? Math.max(...pessoas.map(p => p.codigo)) + 1 : 1;

// Funções auxiliares
function gerarCodigo() {
    return geradorDeCodigo++;
    }

    function formatarValor(valor, casasDecimais = 2) {
        return valor.toLocaleString('pt-BR', { minimumFractionDigits: casasDecimais, maximumFractionDigits: casasDecimais });
        }

        function classificarIMC(imc) {
            if (imc < 18.5) return { texto: 'Abaixo do peso', classe: 'abaixo-peso' };
                if (imc < 24.9) return { texto: 'Peso normal', classe: 'peso-normal' };
                    if (imc < 29.9) return { texto: 'Sobrepeso', classe: 'sobrepeso' };
                        return { texto: 'Obesidade', classe: 'obesidade' };
                        }

                        function mostrarErro(msg) {
                            mensagemErro.textContent = msg;
                                mensagemErro.hidden = false;
                                }

                                function limparErro() {
                                    mensagemErro.textContent = '';
                                        mensagemErro.hidden = true;
                                        }

                                        function salvarDados() {
                                            localStorage.setItem('pessoas', JSON.stringify(pessoas));
                                            }

                                            // Validação
                                            function validarDados(nome, peso, altura) {
                                                if (nome.trim().length < 2) return "O nome precisa ter pelo menos 2 letras.";
                                                    if (isNaN(peso) || peso <= 0) return "Informe um peso válido.";
                                                        if (isNaN(altura) || altura <= 0) return "Informe uma altura válida.";
                                                            return ""; // Sem erros
                                                            }

                                                            // Renderização
                                                            function criarCelula(texto) {
                                                                const td = document.createElement('td');
                                                                    td.textContent = texto;
                                                                        return td;
                                                                        }

                                                                        function criarLinha(pessoa) {
                                                                            const tr = document.createElement('tr');
                                                                                
                                                                                    const classificacao = classificarIMC(pessoa.imc);

                                                                                        tr.appendChild(criarCelula(pessoa.codigo));
                                                                                            tr.appendChild(criarCelula(pessoa.nome));
                                                                                                tr.appendChild(criarCelula(formatarValor(pessoa.peso)));
                                                                                                    tr.appendChild(criarCelula(formatarValor(pessoa.altura))); // Altura pode ter 2 casas para exibição
                                                                                                        tr.appendChild(criarCelula(formatarValor(pessoa.imc)));

                                                                                                            const tdClassificacao = document.createElement('td');
                                                                                                                const spanSelo = document.createElement('span');
                                                                                                                    spanSelo.className = `selo ${classificacao.classe}`;
                                                                                                                        spanSelo.textContent = classificacao.texto;
                                                                                                                            tdClassificacao.appendChild(spanSelo);
                                                                                                                                tr.appendChild(tdClassificacao);

                                                                                                                                    return tr;
                                                                                                                                    }

                                                                                                                                    function render() {
                                                                                                                                        corpoTabela.innerHTML = ''; // Limpa a tabela

                                                                                                                                            if (pessoas.length === 0) {
                                                                                                                                                    const tr = document.createElement('tr');
                                                                                                                                                            const td = document.createElement('td');
                                                                                                                                                                    td.colSpan = 6;
                                                                                                                                                                            td.textContent = 'Nenhuma pessoa cadastrada.';
                                                                                                                                                                                    td.style.textAlign = 'center';
                                                                                                                                                                                            tr.appendChild(td);
                                                                                                                                                                                                    corpoTabela.appendChild(tr);
                                                                                                                                                                                                            return;
                                                                                                                                                                                                                }

                                                                                                                                                                                                                    pessoas.forEach(pessoa => {
                                                                                                                                                                                                                            const tr = criarLinha(pessoa);
                                                                                                                                                                                                                                    corpoTabela.appendChild(tr);
                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                        // Eventos
                                                                                                                                                                                                                                        formPessoa.addEventListener('submit', (e) => {
                                                                                                                                                                                                                                            e.preventDefault();
                                                                                                                                                                                                                                                limparErro();

                                                                                                                                                                                                                                                    const nome = inputNome.value;
                                                                                                                                                                                                                                                        const peso = parseFloat(inputPeso.value);
                                                                                                                                                                                                                                                            const altura = parseFloat(inputAltura.value);

                                                                                                                                                                                                                                                                const erro = validarDados(nome, peso, altura);
                                                                                                                                                                                                                                                                    if (erro) {
                                                                                                                                                                                                                                                                            mostrarErro(erro);
                                                                                                                                                                                                                                                                                    return;
                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                            const imc = peso / (altura * altura);
                                                                                                                                                                                                                                                                                                
                                                                                                                                                                                                                                                                                                    const novaPessoa = {
                                                                                                                                                                                                                                                                                                            codigo: gerarCodigo(),
                                                                                                                                                                                                                                                                                                                    nome: nome.trim(),
                                                                                                                                                                                                                                                                                                                            peso: peso,
                                                                                                                                                                                                                                                                                                                                    altura: altura,
                                                                                                                                                                                                                                                                                                                                            imc: imc
                                                                                                                                                                                                                                                                                                                                                };

                                                                                                                                                                                                                                                                                                                                                    pessoas.push(novaPessoa);
                                                                                                                                                                                                                                                                                                                                                        salvarDados();
                                                                                                                                                                                                                                                                                                                                                            render();
                                                                                                                                                                                                                                                                                                                                                                
                                                                                                                                                                                                                                                                                                                                                                    formPessoa.reset();
                                                                                                                                                                                                                                                                                                                                                                        inputNome.focus();
                                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                                        // Inicialização
                                                                                                                                                                                                                                                                                                                                                                        render();