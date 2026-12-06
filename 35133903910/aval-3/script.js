function calcular() {
    let horas = document.getElementById('horas').value;
    let resultado = document.getElementById('resultado');
    
    if (horas === '' || horas < 0) {
        resultado.textContent = '⚠️ Digite um número válido!';
        resultado.style.color = '#e74c3c';
        return;
    }
    
    horas = parseFloat(horas);
    
    if (horas <= 2) {
        resultado.textContent = '🎉 Parabéns! Você está fazendo um ótimo uso da tecnologia! Continue assim!';
        resultado.style.color = '#27ae60';
    } else if (horas <= 4) {
        resultado.textContent = '👍 Bom, mas dá para melhorar. Que tal reduzir um pouquinho por dia?';
        resultado.style.color = '#f39c12';
    } else {
        resultado.textContent = `⚠️ ${horas} horas é bastante tempo! Tente estabelecer horários limites para ter mais equilíbrio. 💪`;
        resultado.style.color = '#e74c3c';
    }
}