document.addEventListener("DOMContentLoaded", async () => {
  const autorizado = await exigirLogin("checkout.html");
  if (!autorizado) return;
  const form = document.getElementById("form-checkout");
  if (!form) return;
  const itens = (() => { try { return JSON.parse(localStorage.getItem("buchoCheioCarrinho") || "[]"); } catch { return []; } })();
  const resumo = document.getElementById("resumo-checkout");
  const totalEl = document.getElementById("total-checkout");
  const msg = document.getElementById("mensagem-checkout");
  const brl = v => Number(v || 0).toLocaleString("pt-BR", {style:"currency",currency:"BRL"});
  const total = itens.reduce((s,p) => s + (Number(p.preco)||0)*(Number(p.quantidade)||0), 0);

  if (!itens.length) {
    resumo.textContent = "Seu carrinho está vazio.";
    form.querySelectorAll("button").forEach(b => b.disabled = true);
    return;
  }
  itens.forEach(p => {
    const linha = document.createElement("p");
    linha.textContent = `${p.quantidade} × ${p.nome} — ${brl(p.preco*p.quantidade)}`;
    resumo.appendChild(linha);
  });
  totalEl.textContent = brl(total);

  function dadosPedido() {
    const dados = Object.fromEntries(new FormData(form).entries());
    return { cliente: dados, itens, total, status: "recebido", criadoEm: new Date().toISOString() };
  }
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const usuario = await aguardarEstadoAutenticacao();
    if (!window.firebaseConfigurado || !window.db || !usuario) {
      msg.className = "aviso";
      msg.textContent = "Configure o Firebase (js/firebase-config.js) e entre na sua conta para registrar pedidos online.";
      return;
    }
    try {
      const pedido = dadosPedido();
      pedido.uid = usuario.uid;
      const ref = await db.collection("pedidos").add(pedido);
      localStorage.removeItem("buchoCheioCarrinho");
      msg.className = "mensagem-sucesso";
      msg.textContent = `Pedido ${ref.id} enviado à pizzaria com sucesso.`;
      form.reset(); resumo.textContent = "Pedido registrado."; totalEl.textContent = brl(0);
    } catch (err) {
      console.error(err);
      msg.className = "aviso";
      msg.textContent = "Não foi possível enviar o pedido. Verifique a configuração e as regras do Firestore.";
    }
  });

  document.getElementById("btn-whatsapp").addEventListener("click", () => {
    if (!form.reportValidity()) return;
    const numero = String(window.WHATSAPP_NUMERO || "").replace(/\D/g, "");
    if (!numero || numero.startsWith("COLE_AQUI")) {
      alert("Informe o WhatsApp da pizzaria em js/firebase-config.js.");
      return;
    }
    const d = Object.fromEntries(new FormData(form).entries());
    const linhas = itens.map(p => `• ${p.quantidade}x ${p.nome} — ${brl(p.preco*p.quantidade)}`).join("\n");
    const texto = `Olá! Quero fazer um pedido no Bucho Cheio.\n\n${linhas}\n\nTotal: ${brl(total)}\n\nCliente: ${d.nome}\nTelefone: ${d.telefone}\nEndereço: ${d.endereco}\nComplemento: ${d.complemento || "Não informado"}\nObservações: ${d.observacoes || "Nenhuma"}`;
    window.open(`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  });
});
