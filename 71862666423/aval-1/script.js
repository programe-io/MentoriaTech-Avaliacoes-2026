// Lista (array) para armazenar os produtos cadastrados
let estoque = [];
let opcao = "";

// Menu principal que roda até o usuário escolher sair ("0")
while (opcao !== "0") {
  opcao = prompt(
    "=== SISTEMA DE ESTOQUE ===\n" +
    "1 - Cadastrar novo produto\n" +
    "2 - Listar produtos cadastrados\n" +
    "3 - Alterar o valor de um produto\n" +
    "4 - Alterar a quantidade de um produto\n" +
    "0 - Sair\n\n" +
    "Escolha uma opção:"
  );

  switch (opcao) {
    case "1":
      // 1. Cadastrar um novo produto
      let codigo = prompt("Digite o código do produto:");
      let descricao = prompt("Digite a descrição do produto:");
      let quantidade = Number(prompt("Digite a quantidade em estoque:"));
      let valor = Number(prompt("Digite o valor unitário (R$):"));

      // Cria o objeto do produto e adiciona ao array
      let novoProduto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
      };

      estoque.push(novoProduto);
      alert("Produto cadastrado com sucesso!");
      break;

    case "2":
      // 2. Listar os produtos cadastrados
      if (estoque.length === 0) {
        alert("Nenhum produto cadastrado no estoque.");
      } else {
        let lista = "=== PRODUTOS CADASTRADOS ===\n\n";
        for (let i = 0; i < estoque.length; i++) {
          let p = estoque[i];
          lista += `Código: ${p.codigo} | Descrição: ${p.descricao} | Qtd: ${p.quantidade} | Valor: R$ ${p.valor.toFixed(2)}\n`;
        }
        alert(lista);
      }
      break;

    case "3":
      // 3. Alterar o valor de um produto
      let codValor = prompt("Digite o código do produto que deseja alterar o valor:");
      let produtoValor = estoque.find(p => p.codigo === codValor);

      if (produtoValor) {
        let novoValor = Number(prompt(`Valor atual: R$ ${produtoValor.valor.toFixed(2)}\nDigite o novo valor:`));
        produtoValor.valor = novoValor;
        alert("Valor atualizado com sucesso!");
      } else {
        alert("Produto não encontrado!");
      }
      break;

    case "4":
      // 4. Alterar a quantidade de um produto
      let codQtd = prompt("Digite o código do produto que deseja alterar a quantidade:");
      let produtoQtd = estoque.find(p => p.codigo === codQtd);

      if (produtoQtd) {
        let novaQtd = Number(prompt(`Quantidade atual: ${produtoQtd.quantidade}\nDigite a nova quantidade:`));
        produtoQtd.quantidade = novaQtd;
        alert("Quantidade atualizada com sucesso!");
      } else {
        alert("Produto não encontrado!");
      }
      break;

    case "0":
      alert("Encerrando o sistema...");
      break;

    default:
      alert("Opção inválida! Tente novamente.");
  }
}
