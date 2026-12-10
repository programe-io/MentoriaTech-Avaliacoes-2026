document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('imcForm');
    const inputPeso = document.getElementById('peso');
    const inputAltura = document.getElementById('altura');
    const spanUnidadeAltura = document.getElementById('unidadeAltura');
    const mensagemErro = document.getElementById('mensagemErro');
    const btnLimpar = document.getElementById('btnLimpar');

    const resultadoBox = document.getElementById('resultadoBox');
    const valorImcEl = document.getElementById('valorImc');
    const badgeEl = document.getElementById('badgeClassificacao');
    const ponteiroEl = document.getElementById('ponteiro');
    const pesoIdealEl = document.getElementById('pesoIdealTexto');
    const linhasTabela = document.querySelectorAll('#tabelaCorpo tr');

    // Detecta automaticamente se o usuário está digitando em metros ou centímetros
    inputAltura.addEventListener('input', () => {
        const valor = parseFloat(inputAltura.value.replace(',', '.'));
        if (isNaN(valor)) {
            spanUnidadeAltura.textContent = 'm ou cm';
        } else if (valor > 3) {
            spanUnidadeAltura.textContent = 'cm';
        } else {
            spanUnidadeAltura.textContent = 'm';
        }
    });

    // Evento de cálculo ao enviar o formulário
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        mensagemErro.textContent = '';

        const peso = parseFloat(inputPeso.value.replace(',', '.'));
        let altura = parseFloat(inputAltura.value.replace(',', '.'));

        // Validações
        if (isNaN(peso) || peso <= 0 || peso > 500) {
            mensagemErro.textContent = 'Por favor, insira um peso válido em kg.';
            inputPeso.focus();
            return;
        }

        if (isNaN(altura) || altura <= 0) {
            mensagemErro.textContent = 'Por favor, insira uma altura válida.';
            inputAltura.focus();
            return;
        }

        // Converte centímetros para metros caso o valor seja maior que 3 (ex: 175 -> 1.75)
        if (altura > 3) {
            altura = altura / 100;
        }

        if (altura < 0.5 || altura > 2.8) {
            mensagemErro.textContent = 'Altura fora do intervalo esperado (0.50m a 2.80m).';
            inputAltura.focus();
            return;
        }

        // Cálculo do IMC
        const imc = peso / (altura * altura);
        exibirResultado(imc, altura);
    });

    // Botão de limpar
    btnLimpar.addEventListener('click', () => {
        form.reset();
        spanUnidadeAltura.textContent = 'm ou cm';
        mensagemErro.textContent = '';
        resultadoBox.classList.add('oculto');
        limparDestaqueTabela();
        inputPeso.focus();
    });

    function obterClassificacao(imc) {
        if (imc < 18.5) {
            return { texto: 'Abaixo do peso', cor: 'var(--cor-abaixo)', faixa: 'abaixo' };
        } else if (imc < 25) {
            return { texto: 'Peso normal', cor: 'var(--cor-normal)', faixa: 'normal' };
        } else if (imc < 30) {
            return { texto: 'Sobrepeso', cor: 'var(--cor-sobrepeso)', faixa: 'sobrepeso' };
        } else if (imc < 35) {
            return { texto: 'Obesidade Grau I', cor: 'var(--cor-obesidade1)', faixa: 'obesidade1' };
        } else if (imc < 40) {
            return { texto: 'Obesidade Grau II', cor: 'var(--cor-obesidade2)', faixa: 'obesidade2' };
        } else {
            return { texto: 'Obesidade Grau III', cor: 'var(--cor-obesidade3)', faixa: 'obesidade3' };
        }
    }

    function exibirResultado(imc, altura) {
        const classificacao = obterClassificacao(imc);

        // Atualiza número e badge
        valorImcEl.textContent = imc.toFixed(2).replace('.', ',');
        badgeEl.textContent = classificacao.texto;
        badgeEl.style.backgroundColor = classificacao.cor;

        // Calcula posição do ponteiro na barra (escala visual de 15 a 40)
        const minEscala = 15;
        const maxEscala = 40;
        let porcentagem = ((imc - minEscala) / (maxEscala - minEscala)) * 100;
        porcentagem = Math.max(0, Math.min(100, porcentagem)); // trava entre 0% e 100%
        ponteiroEl.style.left = `${porcentagem}%`;

        // Calcula faixa de peso saudável (IMC entre 18.5 e 24.9)
        const pesoMin = (18.5 * altura * altura).toFixed(1).replace('.', ',');
        const pesoMax = (24.9 * altura * altura).toFixed(1).replace('.', ',');
        pesoIdealEl.innerHTML = `Faixa de peso saudável para sua altura: <strong>${pesoMin} kg a ${pesoMax} kg</strong>`;

        // Destaca a linha correspondente na tabela
        limparDestaqueTabela();
        const linhaAtiva = document.querySelector(`#tabelaCorpo tr[data-faixa="${classificacao.faixa}"]`);
        if (linhaAtiva) {
            linhaAtiva.classList.add('destaque');
        }

        // Mostra o bloco de resultado
        resultadoBox.classList.remove('oculto');
    }

    function limparDestaqueTabela() {
        linhasTabela.forEach((linha) => linha.classList.remove('destaque'));
    }
});