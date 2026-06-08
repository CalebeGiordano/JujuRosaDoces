function productImage(nome, categoria) {
  const temas = {
    bolos: { fundo: "#ffe4ee", destaque: "#c36a89" },
    doces: { fundo: "#fff0d9", destaque: "#d88c45" },
    geral: { fundo: "#f6e7ff", destaque: "#9b6ac8" }
  };
  const tema = temas[categoria] || temas.geral;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="675" viewBox="0 0 900 675">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop stop-color="${tema.fundo}" offset="0"/>
          <stop stop-color="#ffffff" offset="1"/>
        </linearGradient>
      </defs>
      <rect width="900" height="675" fill="url(#bg)"/>
      <circle cx="720" cy="110" r="95" fill="#ffffff" opacity=".45"/>
      <circle cx="125" cy="545" r="135" fill="#ffffff" opacity=".4"/>
      <g transform="translate(300 145)">
        <ellipse cx="150" cy="320" rx="220" ry="38" fill="#000000" opacity=".08"/>
        <rect x="20" y="165" width="260" height="145" rx="28" fill="${tema.destaque}"/>
        <rect x="45" y="115" width="210" height="80" rx="24" fill="#fff7fb"/>
        <path d="M55 160c30 32 62 32 92 0 30 32 62 32 92 0v35H55z" fill="#f6adc5"/>
        <circle cx="85" cy="85" r="18" fill="${tema.destaque}"/>
        <circle cx="150" cy="72" r="22" fill="#f6adc5"/>
        <circle cx="215" cy="86" r="18" fill="${tema.destaque}"/>
        <path d="M98 252h104" stroke="#fff7fb" stroke-width="18" stroke-linecap="round"/>
      </g>
      <text x="450" y="555" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="42" font-weight="700" fill="#4a2934">${nome}</text>
      <text x="450" y="604" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="24" fill="${tema.destaque}">Juju Rosa Doces</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function produto(id, nome, categoria, desc, preco) {
  return { id, nome, categoria, desc, preco, img: productImage(nome, categoria), destaque: true };
}

const catalogo = [
  // BOLOS (9)
  produto(1, "Bolo Red Velvet", "bolos", "Massa macia com cream cheese.", 79.9),
  produto(2, "Bolo Ninho com Morango", "bolos", "Recheio cremoso com morangos frescos.", 89.9),
  produto(3, "Bolo de Chocolate Premium", "bolos", "Chocolate intenso e cobertura especial.", 84.9),
  produto(4, "Bolo de Limão Siciliano", "bolos", "Sabor cítrico leve e elegante.", 76.9),
  produto(5, "Bolo de Cenoura com Brigadeiro", "bolos", "Clássico com cobertura cremosa.", 69.9),
  produto(6, "Bolo de Frutas Vermelhas", "bolos", "Massa amanteigada com frutas selecionadas.", 92.9),
  produto(7, "Bolo de Pistache", "bolos", "Sabor sofisticado com cobertura fina.", 97.9),
  produto(8, "Bolo de Doce de Leite", "bolos", "Recheio cremoso e massa fofinha.", 82.9),
  produto(9, "Bolo Prestígio", "bolos", "Chocolate com coco em equilíbrio perfeito.", 86.9),

  // DOCES (9)
  produto(11, "Brigadeiro Gourmet", "doces", "Caixa com 12 unidades artesanais.", 32.9),
  produto(12, "Beijinho Premium", "doces", "Coco nobre e textura cremosa.", 34.9),
  produto(13, "Casadinho Fino", "doces", "Combinação perfeita de sabores.", 36.9),
  produto(14, "Trufa Belga", "doces", "Recheio intenso com chocolate belga.", 39.9),
  produto(15, "Camafeu de Nozes", "doces", "Doce fino tradicional de festa.", 42.9),
  produto(16, "Brigadeiro de Pistache", "doces", "Sabor sofisticado e delicado.", 44.9),
  produto(17, "Olho de Sogra Gourmet", "doces", "Coco e ameixa em versão premium.", 37.9),
  produto(18, "Bicho de Pé", "doces", "Doce delicado com toque de morango.", 33.9),
  produto(19, "Doce de Leite com Nozes", "doces", "Cremoso e crocante na medida.", 41.9),

  // DOCES EM GERAL (9)
  produto(21, "Kit Festa Rosa", "geral", "Mini bolo + doces + cupcakes.", 179.9),
  produto(22, "Cheesecake Frutas Vermelhas", "geral", "Sobremesa artesanal premium.", 24.9),
  produto(23, "Pudim Gourmet", "geral", "Calda caramelizada artesanal.", 19.9),
  produto(24, "Torta de Morango", "geral", "Creme leve com morangos frescos.", 34.9),
  produto(25, "Cupcake Floral", "geral", "Cupcake decorado com buttercream.", 12.9),
  produto(26, "Macaron Sortido", "geral", "Caixa com 6 sabores especiais.", 49.9),
  produto(27, "Palha Italiana Gourmet", "geral", "Textura macia e chocolate nobre.", 18.9),
  produto(28, "Brownie Recheado", "geral", "Brownie intenso com recheio cremoso.", 16.9),
  produto(29, "Mini Torta de Limão", "geral", "Doce equilibrado e refrescante.", 14.9)
];

const page = document.body.dataset.page;
const productsGrid = document.getElementById("productsGrid");

const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");

const cartBtn = document.getElementById("cartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const checkoutBtn = document.getElementById("checkoutBtn");

const couponInput = document.getElementById("couponInput");
const applyCouponBtn = document.getElementById("applyCouponBtn");
const discountValue = document.getElementById("discountValue");

const productModal = document.getElementById("productModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalPrice = document.getElementById("modalPrice");
const modalAddBtn = document.getElementById("modalAddBtn");

const toast = document.getElementById("toast");

let carrinho = JSON.parse(localStorage.getItem("jujurosa_cart")) || [];
let favoritos = JSON.parse(localStorage.getItem("jujurosa_favs")) || [];
let descontoPercentual = Number(localStorage.getItem("jujurosa_discount")) || 0;
let produtoModalAtual = null;

function brl(v) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

function produtosDaPagina() {
  if (page === "bolos") return catalogo.filter((p) => p.categoria === "bolos");
  if (page === "doces") return catalogo.filter((p) => p.categoria === "doces");
  if (page === "geral") return catalogo.filter((p) => p.categoria === "geral");
  return catalogo.filter((p) => p.destaque).slice(0, 9);
}

function aplicarFiltros(lista) {
  let out = [...lista];

  const busca = (searchInput?.value || "").toLowerCase().trim();
  if (busca) {
    out = out.filter((p) =>
      p.nome.toLowerCase().includes(busca) || p.desc.toLowerCase().includes(busca)
    );
  }

  const max = Number(priceRange?.value || 999999);
  out = out.filter((p) => p.preco <= max);

  const sort = sortSelect?.value || "default";
  if (sort === "priceAsc") out.sort((a, b) => a.preco - b.preco);
  if (sort === "priceDesc") out.sort((a, b) => b.preco - a.preco);
  if (sort === "nameAsc") out.sort((a, b) => a.nome.localeCompare(b.nome));

  return out;
}

function renderProdutos() {
  if (!productsGrid) return;

  const lista = aplicarFiltros(produtosDaPagina());
  if (!lista.length) {
    productsGrid.innerHTML = "<p>Nenhum produto encontrado com esses filtros.</p>";
    return;
  }

  productsGrid.innerHTML = lista
    .map((p) => {
      const fav = favoritos.includes(p.id);
      return `
      <article class="product-card">
        <img class="product-img" src="${p.img}" alt="${p.nome}" onerror="this.src='./img/placeholder.svg'" />
        <div class="product-body">
          <h3>${p.nome}</h3>
          <p>${p.desc}</p>
          <div class="product-footer">
            <strong>${brl(p.preco)}</strong>
            <button class="add-btn" data-id="${p.id}">Adicionar</button>
          </div>
          <div class="card-actions">
            <button class="icon-btn ${fav ? "active" : ""}" data-action="fav" data-id="${p.id}">
              ${fav ? "❤ Favorito" : "♡ Favoritar"}
            </button>
            <button class="icon-btn" data-action="view" data-id="${p.id}">Ver detalhes</button>
          </div>
        </div>
      </article>
      `;
    })
    .join("");
}

function salvarCarrinho() {
  localStorage.setItem("jujurosa_cart", JSON.stringify(carrinho));
}

function atualizarContador() {
  const qtd = carrinho.reduce((acc, i) => acc + i.qtd, 0);
  cartCount.textContent = qtd;
}

function subtotalCarrinho() {
  return carrinho.reduce((acc, i) => acc + i.preco * i.qtd, 0);
}

function valorDesconto(subtotal) {
  return subtotal * (descontoPercentual / 100);
}

function totalFinal(subtotal) {
  return subtotal - valorDesconto(subtotal);
}

function renderCarrinho() {
  if (!carrinho.length) {
    cartItems.innerHTML = "<p>Seu carrinho está vazio.</p>";
    cartTotal.textContent = brl(0);
    if (discountValue) discountValue.textContent = brl(0);
    atualizarContador();
    return;
  }

  cartItems.innerHTML = carrinho
    .map(
      (item) => `
    <div class="cart-item">
      <div class="cart-row">
        <strong>${item.nome}</strong>
        <span>${brl(item.preco * item.qtd)}</span>
      </div>
      <div class="cart-actions">
        <button data-action="dec" data-id="${item.id}">-</button>
        <button data-action="inc" data-id="${item.id}">+</button>
        <button data-action="rm" data-id="${item.id}">Remover</button>
      </div>
    </div>
  `
    )
    .join("");

  const sub = subtotalCarrinho();
  const desc = valorDesconto(sub);
  const total = totalFinal(sub);

  if (discountValue) discountValue.textContent = brl(desc);
  cartTotal.textContent = brl(total);
  atualizarContador();
}

function adicionarCarrinho(id) {
  const produto = catalogo.find((p) => p.id === id);
  if (!produto) return;

  const ex = carrinho.find((i) => i.id === id);
  if (ex) ex.qtd += 1;
  else carrinho.push({ id: produto.id, nome: produto.nome, preco: produto.preco, qtd: 1 });

  salvarCarrinho();
  renderCarrinho();
  showToast("Produto adicionado ao carrinho");
}

function toggleFavorito(id) {
  if (favoritos.includes(id)) favoritos = favoritos.filter((f) => f !== id);
  else favoritos.push(id);

  localStorage.setItem("jujurosa_favs", JSON.stringify(favoritos));
  renderProdutos();
  showToast("Favoritos atualizados");
}

function abrirModalProduto(id) {
  const p = catalogo.find((x) => x.id === id);
  if (!p || !productModal) return;

  produtoModalAtual = p.id;
  modalImg.src = p.img;
  modalImg.alt = p.nome;
  modalTitle.textContent = p.nome;
  modalDesc.textContent = p.desc;
  modalPrice.textContent = brl(p.preco);
  productModal.classList.add("open");
}

function fecharModalProduto() {
  productModal?.classList.remove("open");
  produtoModalAtual = null;
}

function abrirCarrinho() {
  cartDrawer.classList.add("open");
  overlay.classList.add("active");
}

function fecharCarrinho() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("active");
}

document.body.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);

  if (e.target.classList.contains("add-btn")) adicionarCarrinho(id);
  if (e.target.dataset.action === "fav") toggleFavorito(id);
  if (e.target.dataset.action === "view") abrirModalProduto(id);
});

cartItems?.addEventListener("click", (e) => {
  const action = e.target.dataset.action;
  const id = Number(e.target.dataset.id);
  if (!action || !id) return;

  const item = carrinho.find((i) => i.id === id);
  if (!item) return;

  if (action === "inc") item.qtd += 1;
  if (action === "dec") item.qtd -= 1;
  if (action === "rm" || item.qtd <= 0) carrinho = carrinho.filter((i) => i.id !== id);

  salvarCarrinho();
  renderCarrinho();
});

applyCouponBtn?.addEventListener("click", () => {
  const cupom = (couponInput?.value || "").trim().toUpperCase();

  if (cupom === "JUJU10") descontoPercentual = 10;
  else if (cupom === "JUJU15") descontoPercentual = 15;
  else descontoPercentual = 0;

  localStorage.setItem("jujurosa_discount", String(descontoPercentual));
  renderCarrinho();

  showToast(descontoPercentual ? `Cupom aplicado: ${descontoPercentual}%` : "Cupom inválido");
});

checkoutBtn?.addEventListener("click", () => {
  if (!carrinho.length) return alert("Seu carrinho está vazio.");

  const sub = subtotalCarrinho();
  const desc = valorDesconto(sub);
  const total = totalFinal(sub);

  const resumo = carrinho
    .map((i) => `- ${i.nome} x${i.qtd} = ${brl(i.preco * i.qtd)}`)
    .join("%0A");

  const msg =
    `Olá, Juju Rosa Doces! Quero finalizar meu pedido:%0A${resumo}` +
    `%0A%0ASubtotal: ${brl(sub)}%0ADesconto: ${brl(desc)}%0ATotal: ${brl(total)}`;

  window.open(`https://wa.me/556195546556?text=${msg}`, "_blank");
});

searchInput?.addEventListener("input", renderProdutos);
sortSelect?.addEventListener("change", renderProdutos);
priceRange?.addEventListener("input", () => {
  if (priceValue) priceValue.textContent = brl(Number(priceRange.value));
  renderProdutos();
});
clearFiltersBtn?.addEventListener("click", () => {
  if (searchInput) searchInput.value = "";
  if (sortSelect) sortSelect.value = "default";
  if (priceRange) priceRange.value = "300";
  if (priceValue) priceValue.textContent = brl(300);
  renderProdutos();
});

cartBtn?.addEventListener("click", abrirCarrinho);
closeCartBtn?.addEventListener("click", fecharCarrinho);
overlay?.addEventListener("click", fecharCarrinho);

closeModalBtn?.addEventListener("click", fecharModalProduto);
productModal?.addEventListener("click", (e) => {
  if (e.target.id === "productModal") fecharModalProduto();
});
modalImg?.addEventListener("error", () => {
  modalImg.src = "./img/placeholder.svg";
});
modalAddBtn?.addEventListener("click", () => {
  if (produtoModalAtual) adicionarCarrinho(produtoModalAtual);
  fecharModalProduto();
});

if (priceValue && priceRange) priceValue.textContent = brl(Number(priceRange.value));
renderProdutos();
renderCarrinho();