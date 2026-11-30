// Lista de produtos da farmácia
const products = [
    id: 1, name: "Paracetamol 750mg", price: 15.90 },
    id: 2, name: "Ibuprofeno 400mg", price: 18.50 },
    id: 3, name: "Vitamina C 1g", price: 24.90 },
    id: 4, name: "Protetor Solar FPS 50", price: 59.90 },
    id: 5, name: "Kit Máscaras Descartáveis", price: 12.00 }
];

let cart = [];

// Elementos do DOM
const productsContainer = document.getElementById('productsContainer');
const cartList = document.getElementById('cartList');
const cartTotal = document.getElementById('cartTotal');
const searchInput = document.getElementById('searchInput');
const checkoutBtn = document.getElementById('checkoutBtn');
const emptyCartMsg = document.getElementById('emptyCart');

// Função para renderizar os produtos na tela
function renderProducts(productsArray) {
    productsContainer.innerHTML = '';
    
    if (productsArray.length === 0) {
        productsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Nenhum produto encontrado.</p>';
        return;
    }

    productsArray.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        
        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>R$ ${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id})">Adicionar</button>
        `;
        
        productsContainer.appendChild(card);
    });
}

// Função para adicionar produto ao carrinho
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCart();
    }
}

// Função para atualizar a exibição do carrinho
function updateCart() {
    cartList.innerHTML = '';
    
    if (cart.length === 0) {
        emptyCartMsg.style.display = 'block';
        cartTotal.textContent = '0.00';
        return;
    }
    
    emptyCartMsg.style.display = 'none';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name}</span>
            <span>R$ ${item.price.toFixed(2)}</span>
        `;
        cartList.appendChild(li);
    });

    cartTotal.textContent = total.toFixed(2);
}

// Evento de busca em tempo real
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(term)
    );
    renderProducts(filteredProducts);
});

// Finalizar compra
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    alert('Compra finalizada com sucesso! Obrigado por comprar na nossa farmácia.');
    cart = [];
    updateCart();
});

// Inicializar a aplicação listando os produtos
renderProducts(products);