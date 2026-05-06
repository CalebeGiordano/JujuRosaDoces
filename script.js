const catalogo = [
  // BOLOS (9)
  { id: 1, nome: "Bolo Red Velvet", categoria: "bolos", desc: "Massa macia com cream cheese.", preco: 79.9, img: "./img/bolo-redvelvet.jpg", destaque: true },
  { id: 2, nome: "Bolo Ninho com Morango", categoria: "bolos", desc: "Recheio cremoso com morangos frescos.", preco: 89.9, img: "./img/bolo-ninho.jpg", destaque: true },
  { id: 3, nome: "Bolo de Chocolate Premium", categoria: "bolos", desc: "Chocolate intenso e cobertura especial.", preco: 84.9, img: "./img/bolo-chocolate.jpg", destaque: true },
  { id: 4, nome: "Bolo de Limão Siciliano", categoria: "bolos", desc: "Sabor cítrico leve e elegante.", preco: 76.9, img: "./img/bolo-limao.jpg", destaque: true },
  { id: 5, nome: "Bolo de Cenoura com Brigadeiro", categoria: "bolos", desc: "Clássico com cobertura cremosa.", preco: 69.9, img: "./img/bolo-cenoura.jpg", destaque: true },
  { id: 6, nome: "Bolo de Frutas Vermelhas", categoria: "bolos", desc: "Massa amanteigada com frutas selecionadas.", preco: 92.9, img: "./img/bolo-frutas.jpg", destaque: true },
  { id: 7, nome: "Bolo de Pistache", categoria: "bolos", desc: "Sabor sofisticado com cobertura fina.", preco: 97.9, img: "./img/bolo-pistache.jpg", destaque: true },
  { id: 8, nome: "Bolo de Doce de Leite", categoria: "bolos", desc: "Recheio cremoso e massa fofinha.", preco: 82.9, img: "./img/bolo-docedeleite.jpg", destaque: true },
  { id: 9, nome: "Bolo Prestígio", categoria: "bolos", desc: "Chocolate com coco em equilíbrio perfeito.", preco: 86.9, img: "./img/bolo-prestigio.jpg", destaque: true },

  // DOCES (9)
  { id: 11, nome: "Brigadeiro Gourmet", categoria: "doces", desc: "Caixa com 12 unidades artesanais.", preco: 32.9, img: "./img/brigadeiro.jpg", destaque: true },
  { id: 12, nome: "Beijinho Premium", categoria: "doces", desc: "Coco nobre e textura cremosa.", preco: 34.9, img: "./img/beijinho.jpg", destaque: true },
  { id: 13, nome: "Casadinho Fino", categoria: "doces", desc: "Combinação perfeita de sabores.", preco: 36.9, img: "./img/casadinho.jpg", destaque: true },
  { id: 14, nome: "Trufa Belga", categoria: "doces", desc: "Recheio intenso com chocolate belga.", preco: 39.9, img: "./img/trufa.jpg", destaque: true },
  { id: 15, nome: "Camafeu de Nozes", categoria: "doces", desc: "Doce fino tradicional de festa.", preco: 42.9, img: "./img/camafeu.jpg", destaque: true },
  { id: 16, nome: "Brigadeiro de Pistache", categoria: "doces", desc: "Sabor sofisticado e delicado.", preco: 44.9, img: "./img/pistache.jpg", destaque: true },
  { id: 17, nome: "Olho de Sogra Gourmet", categoria: "doces", desc: "Coco e ameixa em versão premium.", preco: 37.9, img: "./img/olho-de-sogra.jpg", destaque: true },
  { id: 18, nome: "Bicho de Pé", categoria: "doces", desc: "Doce delicado com toque de morango.", preco: 33.9, img: "./img/bicho-de-pe.jpg", destaque: true },
  { id: 19, nome: "Doce de Leite com Nozes", categoria: "doces", desc: "Cremoso e crocante na medida.", preco: 41.9, img: "./img/doce-nozes.jpg", destaque: true },

  // DOCES EM GERAL (9)
  { id: 21, nome: "Kit Festa Rosa", categoria: "geral", desc: "Mini bolo + doces + cupcakes.", preco: 179.9, img: "./img/kit-festa.jpg", destaque: true },
  { id: 22, nome: "Cheesecake Frutas Vermelhas", categoria: "geral", desc: "Sobremesa artesanal premium.", preco: 24.9, img: "./img/cheesecake.jpg", destaque: true },
  { id: 23, nome: "Pudim Gourmet", categoria: "geral", desc: "Calda caramelizada artesanal.", preco: 19.9, img: "./img/pudim.jpg", destaque: true },
  { id: 24, nome: "Torta de Morango", categoria: "geral", desc: "Creme leve com morangos frescos.", preco: 34.9, img: "./img/torta-morango.jpg", destaque: true },
  { id: 25, nome: "Cupcake Floral", categoria: "geral", desc: "Cupcake decorado com buttercream.", preco: 12.9, img: "./img/cupcake-floral.jpg", destaque: true },
  { id: 26, nome: "Macaron Sortido", categoria: "geral", desc: "Caixa com 6 sabores especiais.", preco: 49.9, img: "./img/macaron.jpg", destaque: true },
  { id: 27, nome: "Palha Italiana Gourmet", categoria: "geral", desc: "Textura macia e chocolate nobre.", preco: 18.9, img: "./img/palha-italiana.jpg", destaque: true },
  { id: 28, nome: "Brownie Recheado", categoria: "geral", desc: "Brownie intenso com recheio cremoso.", preco: 16.9, img: "./img/brownie.jpg", destaque: true },
  { id: 29, nome: "Mini Torta de Limão", categoria: "geral", desc: "Doce equilibrado e refrescante.", preco: 14.9, img: "./img/mini-torta-limao.jpg", destaque: true }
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
        <img class="product-img" src="${p.img}" alt="${p.nome}" onerror="this.src='./img/placeholder.jpg'" />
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
modalAddBtn?.addEventListener("click", () => {
  if (produtoModalAtual) adicionarCarrinho(produtoModalAtual);
  fecharModalProduto();
});

if (priceValue && priceRange) priceValue.textContent = brl(Number(priceRange.value));
renderProdutos();
renderCarrinho();