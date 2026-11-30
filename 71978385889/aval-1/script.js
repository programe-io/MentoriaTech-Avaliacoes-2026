let produto = [];



function validarproduto(descricao,qualidade,valor){
if(descricao.length , 5){
   throw new Error('descricao deve ter no minimo cinco caracteres');
}
if(qualidade < 1){
    throw new Error('quantidade deve ter maior que zero');
} 
if(valor < 0){
    throw new Error('valor deve maior igual a zero');
}
}

function cadastrarproduto(descricao,qualidade,valor){
    validarproduto(descricao,qualidade,valor);
    let novoproduto = {
        "codigo": produtos.length = 1,
        "descricao":
    }
}