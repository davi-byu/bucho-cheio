const CHAVE_CARRINHO = "buchoCheioCarrinho";
const CHAVE_EXTRAS = "buchoCheioProdutosExtras";

function moeda(valor) {
  return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function produtosDisponiveis() {
  let extras = [];
  try { extras = JSON.parse(localStorage.getItem(CHAVE_EXTRAS) || "[]"); } catch {}
  return [...(window.PRODUTOS_PADRAO || []), ...extras];
}
function obterCarrinhoApp() {
  try { return JSON.parse(localStorage.getItem(CHAVE_CARRINHO) || "[]"); }
  catch { return []; }
}
function salvarCarrinhoApp(itens) {
  localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));
  atualizarContadorCarrinho();
}
function atualizarContadorCarrinho() {
  const el = document.getElementById("contador-carrinho");
  if (el) el.textContent = obterCarrinhoApp().reduce((s,p) => s + (Number(p.quantidade)||0), 0);
}
function criarCardProduto(produto) {
  const article = document.createElement("article");
  article.className = "card-pizza";
  const img = document.createElement("img");
  img.className = "foto-pizza"; img.src = produto.imagem; img.alt = produto.nome;
  img.loading = "lazy";
  img.onerror = () => { img.onerror = null; img.src = "https://placehold.co/600x450?text=Pizza"; };
  const info = document.createElement("div"); info.className = "info-pizza";
  const h = document.createElement("h3"); h.textContent = produto.nome;
  const desc = document.createElement("p"); desc.textContent = produto.descricao;
  const preco = document.createElement("strong"); preco.className = "preco-pizza"; preco.textContent = moeda(produto.preco);
  const btn = document.createElement("button"); btn.className = "botao btn-adicionar"; btn.type = "button"; btn.textContent = "Adicionar ao carrinho";
  btn.addEventListener("click", () => adicionarProduto(produto));
  info.append(h, desc, preco, btn); article.append(img, info);
  return article;
}
function renderizarProdutos(alvo, limite) {
  const container = document.getElementById(alvo);
  if (!container) return;
  container.innerHTML = "";
  const produtos = produtosDisponiveis();
  (limite ? produtos.slice(0, limite) : produtos).forEach(p => container.appendChild(criarCardProduto(p)));
}
function adicionarProduto(produto) {
  if (!exigirLogin("carrinho.html")) {
    alert("Entre ou crie sua conta para adicionar produtos ao carrinho.");
    return;
  }
  const carrinho = obterCarrinhoApp();
  const existente = carrinho.find(p => p.id === produto.id);
  if (existente) { existente.quantidade = (Number(existente.quantidade)||0) + 1; existente.preco = Number(produto.preco); }
  else carrinho.push({ ...produto, preco: Number(produto.preco), quantidade: 1 });
  salvarCarrinhoApp(carrinho);
  alert(produto.nome + " adicionado ao carrinho!");
}
document.addEventListener("DOMContentLoaded", () => {
  renderizarProdutos("pizzas-destaque", 4);
  renderizarProdutos("lista-cardapio");
  atualizarContadorCarrinho();
});
