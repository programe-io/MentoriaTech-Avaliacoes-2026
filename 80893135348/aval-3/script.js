// 1. Declaração de variáveis (const para dados fixos, let para valores que mudam)
const nomeCliente = "Carlos";
const valorCompra = 250.00;
const formaPagamento = "pix"; // Opções: "pix", "boleto", "credito"
const isVip = true;

// 2. Verificação de tipos com typeof (Revisão tópico 2)
console.log("--- VERIFICAÇÃO DE TIPOS ---");
console.log(`Tipo de nomeCliente: ${typeof nomeCliente}`);
console.log(`Tipo de valorCompra: ${typeof valorCompra}`);
console.log(`Tipo de isVip: ${typeof isVip}\n`);

// 3. Validação com operadores relacionais, lógicos (||) e NaN
if (nomeCliente === "" || isNaN(valorCompra) || valorCompra <= 0) {
  console.log("❌ Erro: Dados do pedido inválidos!");
} else {
  let descontoBase = 0;
  let descricaoPagamento = "";

  // 4. Estrutura switch case com break e default (Revisão tópico 11)
  switch (formaPagamento) {
    case "pix":
      descontoBase = 10;
      descricaoPagamento = "PIX (10% de desconto)";
      break;
    case "boleto":
      descontoBase = 5;
      descricaoPagamento = "Boleto (5% de desconto)";
      break;
    case "credito":
      descontoBase = 0;
      descricaoPagamento = "Cartão de Crédito (Sem desconto)";
      break;
    default:
      descontoBase = 0;
      descricaoPagamento = "Outra forma de pagamento";
  }

  // 5. Estrutura if / else if / else com operador lógico && (Revisão tópicos 8 e 10)
  let bonusVip = 0;
  if (isVip && valorCompra >= 200) {
    bonusVip = 15; // VIP com compra alta ganha +15%
  } else if (isVip) {
    bonusVip = 5;  // VIP com compra normal ganha +5%
  } else {
    bonusVip = 0;
  }

  // 6. Operadores aritméticos e precedência com parênteses (Revisão tópico 6)
  const descontoTotal = descontoBase + bonusVip;
  const valorDescontado = (valorCompra * descontoTotal) / 100;
  const valorFinal = valorCompra - valorDescontado;

  // 7. Interpolação de strings com crase (`) e ${} (Revisão tópico 3)
  console.log("=== RECIBO DO PEDIDO ===");
  console.log(`Cliente: ${nomeCliente}`);
  console.log(`Valor Original: R$ ${valorCompra.toFixed(2)}`);
  console.log(`Pagamento: ${descricaoPagamento}`);
  console.log(`Cliente VIP: ${isVip ? "Sim" : "Não"}`);
  console.log(`Desconto Aplicado: ${descontoTotal}% (- R$ ${valorDescontado.toFixed(2)})`);
  console.log(`TOTAL A PAGAR: R$ ${valorFinal.toFixed(2)}`);
  console.log("========================");
}