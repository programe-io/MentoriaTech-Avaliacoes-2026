// Elementos da página
const formulario = document.getElementById('formulario');
const corpoTabela = document.getElementById('corpo-tabela');

// Carregar dados salvos ao abrir a página
let pessoas = JSON.parse(localStorage.getItem('pessoas')) || [];
atualizarTabela();

// Evento de envio do formulário
formulario.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita recarregar a página

    // Pegar valores dos campos
    const nome = document.getElementById('nome').value;
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);

    // Calcular IMC
    const imc = (peso / (altura * altura)).toFixed(2);

    // Classificar e retornar a classe CSS
    const { texto, classe } = classificarIMC(parseFloat(imc));

    // Criar objeto da pessoa
    const pessoa = { nome, peso, altura, imc, classificacao: texto, classe };
    pessoas.push(pessoa);

    // Salvar no localStorage → converte objeto para texto
    localStorage.setItem('pessoas', JSON.stringify(pessoas));

    // Atualizar tabela e limpar formulário
    atualizarTabela();
    formulario.reset();
});

// Função de classificação do IMC
function classificarIMC(imc) {
    if (imc < 18.5) return { texto: 'Abaixo do peso', classe: 'abaixo-peso' };
    if (imc < 25.0) return { texto: 'Peso normal', classe: 'normal' };
    if (imc < 30.0) return { texto: 'Sobrepeso', classe: 'sobrepeso' };
    if (imc < 35.0) return { texto: 'Obesidade Grau I', classe: 'obesidade-i' };
    if (imc < 40.0) return { texto: 'Obesidade Grau II', classe: 'obesidade-ii' };
    return { texto: 'Obesidade Grau III', classe: 'obesidade-iii' };
}

// Atualizar a tabela na tela
function atualizarTabela() {
    corpoTabela.innerHTML = '';

    pessoas.forEach(pessoa => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${pessoa.nome}</td>
            <td>${pessoa.peso}</td>
            <td>${pessoa.altura}</td>
            <td>${pessoa.imc}</td>
            <td><span class="selo ${pessoa.classe}">${pessoa.classificacao}</span></td>
        `;
        corpoTabela.appendChild(linha);
    });
}i