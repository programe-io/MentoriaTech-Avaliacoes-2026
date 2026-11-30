document.addEventListener('DOMContentLoaded', () => {

    // 1. Rolagem suave para a seção da calculadora
    const btnCalc = document.getElementById('btn-calc');
    const secaoCalculadora = document.getElementById('calculadora');

    if (btnCalc && secaoCalculadora) {
        btnCalc.addEventListener('click', () => {
            secaoCalculadora.scrollIntoView({ behavior: 'smooth' \});
        \});
    \}

    // 2. Lógica do Cálculo de Tensão Normal (\$\\sigma = F / A\$)
    const botaoCalcular = document.getElementById('calcular-btn');
    const inputForca = document.getElementById('forca');
    const inputArea = document.getElementById('area');
    const boxResultado = document.getElementById('resultado');
    const textoResultado = document.getElementById('texto-resultado');

    botaoCalcular.addEventListener('click', () => {
        const forca = parseFloat(inputForca.value);
        const area = parseFloat(inputArea.value);

        // Validação básica dos campos
        if (isNaN(forca) || isNaN(area) || forca <= 0 || area <= 0) {
            alert('Por favor, insira valores numéricos válidos maiores que zero.');
            return;
        \}

        // Cálculo: MPa = N / mm²
        const tensao = forca / area;

        // Exibição do resultado formatado
        textoResultado.innerHTML = `Tensão calculada (\$\\sigma\$): <strong>\${tensao.toFixed(2)\} MPa</strong> (ou N/mm²)`;
        boxResultado.classList.remove('hidden');
    \});

\});
$0