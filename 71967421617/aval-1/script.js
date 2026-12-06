let produtos =  [];

Function cadastrar () {
    let codigo = prompt ("Código:") ;
    let descricao = prompt("Descrição:") ;
    let quantidade = Number (prompt("Quantidade")) ;
    let valor = Number (prompt("Valor:")) ;

    produtos.push({codigo, descricao, quantidade, valor}) ;
}

function listar()  {
    alert(JSON.stringify(produtos, null, 2)) ;
}

function alterarValor()  {
    let p = produtos.find(p => p.codigo == prompt("Código:")) ;
    if (p) p.quantidade = Number(prompt("Novo valor:")) ;
}

function alterarQuantidade() {
    let p = produtos.find(p => p.codigo == prompt("Código:")) ;
    if (p) p.quantidade = Number(prompt("Nova quantidade:")) ;
}

let opcao;

do {

opcao = prompt("1-Cadastrar\n2-listar\n3-Alterar valor\n4-Alterar quantidade\n0-Sair") ;

if (opcao == 1) cadastrar() ;
else if (opcao == 2) listar() ;
else if (opcao == 3) alterarValor() ;
else if (opcao == 4) alterarQuantidade() ;

} while (opcao != 0) ;
