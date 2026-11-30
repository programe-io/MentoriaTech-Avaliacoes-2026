// 1. Catálogo de Perfumes (Base de Dados)
const perfumes = [
  {
    id: 1,
    nome: "Essência Noir",
    marca: "L'Atelier",
    familia: "Amadeirado",
    precos: { "50ml": 289.90, "100ml": 419.90 \},
    imagem: "https://placeholder.com"
  \},
  {
    id: 2,
    nome: "Fleur de Rose",
    marca: "Maison Lumière",
    familia: "Floral",
    precos: { "50ml": 310.00, "100ml": 450.00 \},
    imagem: "https://placeholder.com"
  \},
  {
    id: 3,
    nome: "Citrus Brisa",
    marca: "Aqua Pura",
    familia: "Cítrico",
    precos: { "50ml": 219.90, "100ml": 329.90 \},
    imagem: "https://placeholder.com"
  \},
  {
    id: 4,
    nome: "Oud Imperial",
    marca: "L'Atelier",
    familia: "Oriental",
    precos: { "50ml": 399.90, "100ml": 569.90 \},
    imagem: "https://placeholder.com"
  \}
];

// Estado da aplicação
let carrinho = [];
let filtroAtual = "Todos";
const volumeSelecionado = {\}; // Guarda o ml escolhido por perfume

// Inicializa cada perfume no volume padrão de 50ml
perfumes.forEach(p => volumeSelecionado[p.id] = "50ml");

// Elementos do DOM
const vitrineEl = document.getElementById("vitrine");
const listaCarrinhoEl = document.getElementById("lista-carrinho");
const totalCarrinhoEl = document.getElementById("total-carrinho");
const contadorCarrinhoEl = document.getElementById("contador-carrinho");
const modalCarrinhoEl = document.getElementById("modal-carrinho");

// 2. Renderizar Vitrine de Perfumes
function renderizarVitrine() {
  vitrineEl.innerHTML = "";

  const filtrados = filtroAtual === "Todos"
    ? perfumes
    : perfumes.filter(p => p.familia === filtroAtual);

  filtrados.forEach(perfume => {
    const volAtual = volumeSelecionado[perfume.id];
    const precoAtual = perfume.precos[volAtual];

    const card = document.createElement("article");
    card.className = "perfume-card";
    card.innerHTML = `
      <img src="\${perfume.imagem\}" alt="\${perfume.nome\}">
      <span class="familia-tag">\${perfume.familia\}</span>
      <h3>\${perfume.nome\}</h3>
      <p class="marca">\${perfume.marca\}</p>

      <div class="volumes">
        <button 
          class="vol-btn \${volAtual === '50ml' ? 'ativo' : ''\}" 
          onclick="alterarVolume(\${perfume.id\}, '50ml')">50ml</button>
        <button 
          class="vol-btn \${volAtual === '100ml' ? 'ativo' : ''\}" 
          onclick="alterarVolume(\${perfume.id\}, '100ml')">100ml</button>
      </div>

      <p class="preco">\${formatarMoeda(precoAtual)\}</p>
      <button class="btn-comprar" onclick="adicionarAoCarrinho(\${perfume.id\})">
        Adicionar à Sacola
      </button>
    `;
    vitrineEl.appendChild(card);
  \});
\}

// 3. Alterar Volume (50ml / 100ml) e atualizar preço na tela
function alterarVolume(id, volume) {
  volumeSelecionado[id] = volume;
  renderizarVitrine();
\}

// 4. Filtrar por Família Olfativa
function filtrarPerfumes(familia, botao) {
  filtroAtual = familia;
  document.querySelectorAll(".filtro-btn").forEach(btn => btn.classList.remove("ativo"));
  botao.classList.add("ativo");
  renderizarVitrine();
\}

// 5. Funções do Carrinho
function adicionarAoCarrinho(id) {
  const perfume = perfumes.find(p => p.id === id);
  const volume = volumeSelecionado[id];
  const preco = perfume.precos[volume];

  // Verifica se o mesmo perfume + mesmo volume já está no carrinho
  const itemExistente = carrinho.find(item => item.id === id && item.volume === volume);

  if (itemExistente) {
    itemExistente.quantidade += 1;
  \} else {
    carrinho.push({
      id: perfume.id,
      nome: perfume.nome,
      volume: volume,
      preco: preco,
      quantidade: 1
    \});
  \}

  atualizarCarrinho();
\}

function removerDoCarrinho(index) {
  carrinho.splice(index, 1);
  atualizarCarrinho();
\}

function atualizarCarrinho() {
  listaCarrinhoEl.innerHTML = "";
  let total = 0;
  let totalItens = 0;

  carrinho.forEach((item, index) => {
    total += item.preco * item.quantidade;
    totalItens += item.quantidade;

    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>\${item.nome\}</strong> (\${item.volume\}) <br>
        <small>\${item.quantidade\}x \${formatarMoeda(item.preco)\}</small>
      </div>
      <button class="btn-remover" onclick="removerDoCarrinho(\${index\})">Remover</button>
    `;
    listaCarrinhoEl.appendChild(li);
  \});

  if (carrinho.length === 0) {
    listaCarrinhoEl.innerHTML = "<p class='vazio'>Sua sacola está vazia.</p>";
  \}

  totalCarrinhoEl.textContent = formatarMoeda(total);
  contadorCarrinhoEl.textContent = totalItens;
\}

function alternarCarrinho() {
  modalCarrinhoEl.classList.toggle("aberto");
\}

function finalizarCompra() {
  if (carrinho.length === 0) {
    alert("Adicione pelo menos um perfume antes de finalizar!");
    return;
  \}
  alert(`Pedido confirmado! Total: \${totalCarrinhoEl.textContent\}`);
  carrinho = [];
  atualizarCarrinho();
  alternarCarrinho();
\}

// Utilitário de formatação em Real (BRL)
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" \});
\}

// Inicia a vitrine ao carregar a página
renderizarVitrine();
atualizarCarrinho();$0