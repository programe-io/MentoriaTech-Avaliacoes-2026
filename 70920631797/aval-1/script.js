const readline = require('readline/promises');
const { stdin, stdout } = require('process');

const rl = readline.createInterface({ input: stdin, output: stdout });
const produtos = [];

const formatarMoeda = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

async function lerNumero(mensagem, { inteiro = false, minimo = 0 } = {}) {
  while (true) {
    const texto = (await rl.question(mensagem)).trim().replace(',', '.');
    const numero = Number(texto);
    if (texto !== '' && !Number.isNaN(numero) && numero >= minimo && (!inteiro || Number.isInteger(numero))) {
      return numero;
    }
    console.log(inteiro ? 'Informe um número inteiro válido.' : 'Informe um número válido.');
  }
}

async function buscarProduto() {
  const codigo = (await rl.question('Código do produto: ')).trim();
  const produto = produtos.find((p) => p.codigo === codigo);
  if (!produto) console.log('Produto não encontrado.');
  return produto;
}

async function cadastrarProduto() {
  const codigo = (await rl.question('Código: ')).trim();
  if (!codigo) return console.log('O código não pode ser vazio.');
  if (produtos.some((p) => p.codigo === codigo)) {
    return console.log('Já existe um produto com esse código.');
  }

  const descricao = (await rl.question('Descrição: ')).trim();
  const quantidade = await lerNumero('Quantidade: ', { inteiro: true });
  const valor = await lerNumero('Valor (R$): ');

  produtos.push({ codigo, descricao, quantidade, valor });
  console.log('Produto cadastrado com sucesso!');
}

function listarProdutos() {
  if (produtos.length === 0) return console.log('Nenhum produto cadastrado.');
  console.log('\n--- PRODUTOS CADASTRADOS ---');
  produtos.forEach((p) => {
    console.log(
      `Código: ${p.codigo} | ${p.descricao} | Qtd: ${p.quantidade} | Valor: ${formatarMoeda(p.valor)}`
    );
  });
}

async function alterarValor() {
  const produto = await buscarProduto();
  if (!produto) return;
  produto.valor = await lerNumero(`Novo valor (atual ${formatarMoeda(produto.valor)}): `);
  console.log('Valor atualizado!');
}

async function alterarQuantidade() {
  const produto = await buscarProduto();
  if (!produto) return;
  produto.quantidade = await lerNumero(`Nova quantidade (atual ${produto.quantidade}): `, { inteiro: true });
  console.log('Quantidade atualizada!');
}

async function menu() {
  while (true) {
    console.log(`
===== CONTROLE DE ESTOQUE =====
1 - Cadastrar novo produto
2 - Listar produtos
3 - Alterar valor de um produto
4 - Alterar quantidade de um produto
0 - Sair`);
    const opcao = (await rl.question('Escolha: ')).trim();

    switch (opcao) {
      case '1': await cadastrarProduto(); break;
      case '2': listarProdutos(); break;
      case '3': await alterarValor(); break;
      case '4': await alterarQuantidade(); break;
      case '0':
        console.log('Encerrando...');
        rl.close();
        return;
      default: console.log('Opção inválida.');
    }
  }
}

menu();
