function firebasePronto() {
  return Boolean(window.firebaseConfigurado && window.auth);
}

function exigirLogin(destino) {
  if (!firebasePronto() || !auth.currentUser) {
    sessionStorage.setItem("buchoCheioDestinoAposLogin", destino || "carrinho.html");
    window.location.href = "login.html";
    return false;
  }
  return true;
}

function atualizarMenuConta() {
  const area = document.getElementById("area-conta");
  if (!area) return;
  if (!firebasePronto()) {
    area.innerHTML = '<a href="login.html">Entrar</a>';
    return;
  }
  auth.onAuthStateChanged(user => {
    area.innerHTML = user
      ? '<a href="minha-conta.html">Minha conta</a> <button type="button" class="link-sair" id="btn-sair">Sair</button>'
      : '<a href="login.html">Entrar</a>';
    const sair = document.getElementById("btn-sair");
    if (sair) sair.addEventListener("click", () => auth.signOut().then(() => location.href = "index.html"));
  });
}

document.addEventListener("DOMContentLoaded", atualizarMenuConta);
