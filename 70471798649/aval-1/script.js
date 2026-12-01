// ==========================================
// 1. DADOS INICIAIS DO ESTOQUE
// ==========================================
const estoque = [
  { id: 1, nome: "Hidratante Facial", categoria: "Skincare", quantidade: 15, preco: 45.90 \},
  { id: 2, nome: "Batom Matte Vermelho", categoria: "Maquiagem", quantidade: 8, preco: 29.90 \},
  { id: 3, nome: "Shampoo Nutritivo", categoria: "Cabelos", quantidade: 20, preco: 34.50 \}
];

// ==========================================
// 2. FUNÇÕES DO SISTEMA
// ==========================================

// Cadastrar novo cosmético
function adicionarProduto(id, nome, categoria, quantidade, preco) {
  const existe = estoque.some(item => item.id === id);
  if (existe) {
    console.log(`Erro: Já existe um produto com o ID \${id\}.`);
    return;
  \}
  estoque.push({ id, nome, categoria, quantidade, preco \});
  console.log(`Produto "\${nome\}" adicionado com sucesso!`);
\}

// Exibir todos os produtos cadastrados
function listarEstoque() {
  console.log("\\n--- ESTOQUE ATUAL DE COSMÉTICOS ---");
  if (estoque.length === 0) {
    console.log("Estoque vazio.");
    return;
  \}
  estoque.forEach(item => {
    console.log(
      `ID: \${item.id\} | \${item.nome\} (\${item.categoria\}) - Qtd: \${item.quantidade\} | R\$ \${item.preco.toFixed(2)\}`
    );
  \});
\}

// Atualizar quantidade (valores positivos para entrada, negativos para saída)
function atualizarQuantidade(id, delta) {
  const produto = estoque.find(item => item.id === id);
  if (!produto) {
    console.log(`Produto com ID \${id\} não encontrado.`);
    return;
  \}
  if (produto.quantidade + delta < 0) {
    console.log(`Estoque insuficiente para "\${produto.nome\}". Atual: \${produto.quantidade\}`);
    return;
  \}
  produto.quantidade += delta;
  console.log(`Quantidade de "\${produto.nome\}" atualizada para \${produto.quantidade\}.`);
\}

// Remover produto do estoque
function removerProduto(id) {
  const index = estoque.findIndex(item => item.id === id);
  if (index === -1) {
    console.log(`Produto com ID \${id\} não encontrado.`);
    return;
  \}
  const removido = estoque.splice(index, 1)[0];
  console.log(`Produto "\${removido.nome\}" removido do estoque.`);
\}

// ==========================================
// 3. EXECUÇÃO E TESTES DO SISTEMA
// ==========================================

listarEstoque();

adicionarProduto(4, "Protetor Solar FPS 50", "Skincare", 12, 59.90);
atualizarQuantidade(2, -3); // Venda de 3 batons
atualizarQuantidade(3, 5);  // Reposição de 5 shampoos
removerProduto(1);          // Remoção do hidratante

listarEstoque();$0