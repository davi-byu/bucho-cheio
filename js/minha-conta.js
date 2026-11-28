document.addEventListener("DOMContentLoaded", () => {
  if (!window.firebaseConfigurado || !window.auth) {
    document.getElementById("conta-email").textContent = "Configure o Firebase para acessar sua conta.";
    document.getElementById("meus-pedidos").textContent = "Histórico indisponível até a configuração do Firebase.";
    return;
  }
  auth.onAuthStateChanged(async user => {
    if (!user) { location.href = "login.html"; return; }
    document.getElementById("conta-email").textContent = "Conta: " + user.email;
    const area = document.getElementById("meus-pedidos");
    try {
      const snap = await db.collection("pedidos").where("uid", "==", user.uid).get();
      area.innerHTML = "";
      if (snap.empty) { area.textContent = "Você ainda não realizou pedidos."; return; }
      snap.forEach(doc => {
        const p = doc.data(), item = document.createElement("article");
        item.className = "item-carrinho";
        const h = document.createElement("h3"); h.textContent = "Pedido " + doc.id;
        const status = document.createElement("p"); status.textContent = "Status: " + (p.status || "recebido");
        const total = document.createElement("strong"); total.textContent = Number(p.total || 0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
        item.append(h,status,total); area.appendChild(item);
      });
    } catch (e) { area.textContent = "Não foi possível carregar o histórico. Verifique as regras do Firestore."; console.error(e); }
  });
  document.getElementById("sair-conta").addEventListener("click", () => auth.signOut().then(() => location.href = "index.html"));
});
