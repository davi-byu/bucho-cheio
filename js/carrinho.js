// Bucho Cheio - carrinho de compras
const CHAVE_CARRINHO = "buchoCheioCarrinho";
function obterCarrinho() {
  try { return JSON.parse(localStorage.getItem(CHAVE_CARRINHO) || "[]"); }
  catch { return []; }
}
function salvarCarrinho(carrinho) {
  localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
}
function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function calcularTotal() {
  return obterCarrinho().reduce((total, p) => total + (Number(p.preco)||0) * (Number(p.quantidade)||0), 0);
}
function alterarQuantidade(id, variacao) {
  const carrinho = obterCarrinho();
  const produto = carrinho.find(p => p.id === id);
  if (!produto) return;
  produto.quantidade = (Number(produto.quantidade)||0) + variacao;
  const atualizado = carrinho.filter(p => p.quantidade > 0);
  salvarCarrinho(atualizado);
  exibirCarrinho();
}
function removerProduto(id) {
  salvarCarrinho(obterCarrinho().filter(p => p.id !== id));
  exibirCarrinho();
}
function exibirCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  const totalEl = document.getElementById("valor-total");
  if (!lista) return;
  const carrinho = obterCarrinho();
  lista.innerHTML = "";
  if (!carrinho.length) {
    lista.innerHTML = '<div class="carrinho-vazio"><p>Seu carrinho está vazio.</p><a class="botao" href="cardapio.html">Escolher pizzas</a></div>';
    if (totalEl) totalEl.textContent = formatarMoeda(0);
    const resumo = document.getElementById("resumo-carrinho"); if (resumo) resumo.hidden = true;
    atualizarContador();
    return;
  }
  const resumo = document.getElementById("resumo-carrinho"); if (resumo) resumo.hidden = false;
  carrinho.forEach(produto => {
    const preco = Number(produto.preco)||0, qtd = Number(produto.quantidade)||0;
    const item = document.createElement("article"); item.className = "item-carrinho";
    const img = document.createElement("img"); img.src = produto.imagem; img.alt = produto.nome;
    const info = document.createElement("div"); info.className = "detalhes-carrinho";
    const nome = document.createElement("h3"); nome.textContent = produto.nome;
    const descricao = document.createElement("p"); descricao.textContent = produto.descricao || "";
    const unitario = document.createElement("p"); unitario.textContent = "Preço unitário: " + formatarMoeda(preco);
    const subtotal = document.createElement("strong"); subtotal.textContent = "Subtotal: " + formatarMoeda(preco*qtd);
    const controles = document.createElement("div"); controles.className = "controles-qtd";
    const menos = document.createElement("button"); menos.type="button"; menos.textContent="−"; menos.setAttribute("aria-label","Diminuir quantidade"); menos.addEventListener("click",()=>alterarQuantidade(produto.id,-1));
    const numero = document.createElement("span"); numero.textContent=qtd;
    const mais = document.createElement("button"); mais.type="button"; mais.textContent="+"; mais.setAttribute("aria-label","Aumentar quantidade"); mais.addEventListener("click",()=>alterarQuantidade(produto.id,1));
    const remover = document.createElement("button"); remover.type="button"; remover.className="btn-remover"; remover.textContent="Remover"; remover.addEventListener("click",()=>removerProduto(produto.id));
    controles.append(menos,numero,mais,remover);
    info.append(nome,descricao,unitario,subtotal,controles); item.append(img,info); lista.appendChild(item);
  });
  if (totalEl) totalEl.textContent = formatarMoeda(calcularTotal());
  atualizarContador();
}
function atualizarContador() {
  const el=document.getElementById("contador-carrinho");
  if(el) el.textContent=obterCarrinho().reduce((s,p)=>s+(Number(p.quantidade)||0),0);
}
document.addEventListener("DOMContentLoaded", async () => {
  const autorizado = await exigirLogin("carrinho.html");
  if (!autorizado) return;
  exibirCarrinho();
});
