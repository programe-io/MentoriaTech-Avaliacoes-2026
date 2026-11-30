/**
 * Nexus Store — Motor JavaScript Completo para Loja Virtual (Vanilla JS ES2023+)
 * Espera os elementos correspondentes no DOM ou funciona como módulo/script base.
 */

const STORAGE_KEYS = {
  CART: "nexus_js_cart_v1",
  WISHLIST: "nexus_js_wishlist_v1",
  ORDERS: "nexus_js_orders_v1"
};

const COUPONS = {
  BEMVINDO10: { type: "percent", value: 0.1, minSubtotal: 50, label: "10% OFF" },
  VIP50: { type: "fixed", value: 50, minSubtotal: 200, label: "R$ 50,00 OFF" }
};

const FREE_SHIPPING_THRESHOLD = 250;
const BASE_SHIPPING = 24.9;

const PRODUCTS = [
  {
    id: 1,
    sku: "NX-HD-01",
    title: "Headphone Studio Wireless",
    category: "Eletrônicos",
    tags: ["audio", "anc", "bluetooth"],
    badge: "-15%",
    rating: 4.8,
    stock: 12,
    price: 429.0,
    oldPrice: 499.0,
    img: "https://picsum.photos/seed/js-headphone/500/400",
    desc: "Cancelamento ativo de ruído, até 35h de bateria e almofadas em espuma viscoelástica.",
    variants: ["Preto Matte", "Prata", "Azul Marinho"]
  },
  {
    id: 2,
    sku: "NX-KB-02",
    title: "Teclado Mecânico 75% Hot-Swap",
    category: "Eletrônicos",
    tags: ["setup", "mecanico", "usb-c"],
    badge: "Novo",
    rating: 4.9,
    stock: 8,
    price: 359.9,
    oldPrice: null,
    img: "https://picsum.photos/seed/js-keyboard/500/400",
    desc: "Switches táteis suaves, keycaps PBT double-shot e cabo USB-C trançado removível.",
    variants: ["Cinza & Branco", "Grafite"]
  },
  {
    id: 3,
    sku: "NX-LP-03",
    title: "Luminária Articulada LED",
    category: "Escritório",
    tags: ["iluminacao", "mesa", "led"],
    badge: null,
    rating: 4.7,
    stock: 20,
    price: 189.0,
    oldPrice: 220.0,
    img: "https://picsum.photos/seed/js-lamp/500/400",
    desc: "Três temperaturas de cor e dimmer sensível ao toque para leitura ou trabalho.",
    variants: ["Branco", "Preto"]
  },
  {
    id: 4,
    sku: "NX-ST-04",
    title: "Suporte Ergonômico para Notebook",
    category: "Escritório",
    tags: ["ergonomia", "aluminio", "notebook"],
    badge: null,
    rating: 4.6,
    stock: 15,
    price: 119.9,
    oldPrice: null,
    img: "https://picsum.photos/seed/js-stand/500/400",
    desc: "Estrutura em alumínio anodizado com ajuste de altura e dissipação térmica.",
    variants: ["Prata", "Espacial"]
  },
  {
    id: 5,
    sku: "NX-CF-05",
    title: "Jarra Térmica Cerâmica 1L",
    category: "Casa",
    tags: ["cafe", "cha", "cozinha"],
    badge: "Mais vendido",
    rating: 4.9,
    stock: 10,
    price: 149.0,
    oldPrice: 175.0,
    img: "https://picsum.photos/seed/js-carafe/500/400",
    desc: "Conserva bebidas quentes por horas com tampa vedada e bico antigotejamento.",
    variants: ["Areia", "Terracota", "Verde Sálvia"]
  },
  {
    id: 6,
    sku: "NX-DF-06",
    title: "Difusor de Aromas Ultrassônico",
    category: "Casa",
    tags: ["bem-estar", "aroma", "casa"],
    badge: null,
    rating: 4.5,
    stock: 18,
    price: 99.9,
    oldPrice: null,
    img: "https://picsum.photos/seed/js-diffuser/500/400",
    desc: "Névoa ultrafina silenciosa com desligamento automático e luz ambiente suave.",
    variants: ["Carvalho Claro", "Branco"]
  },
  {
    id: 7,
    sku: "NX-BG-07",
    title: "Mochila Rolltop Impermeável",
    category: "Acessórios",
    tags: ["mochila", "viagem", "impermeavel"],
    badge: "-10%",
    rating: 4.8,