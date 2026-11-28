// Bucho Cheio — autenticação compatível com a restauração assíncrona da sessão Firebase.
function firebasePronto() {
  return Boolean(window.firebaseConfigurado && window.auth);
}

function aguardarEstadoAutenticacao() {
  if (!firebasePronto()) return Promise.resolve(null);
  if (auth.currentUser) return Promise.resolve(auth.currentUser);
  return new Promise((resolve, reject) => {
    const cancelar = auth.onAuthStateChanged(user => {
      cancelar();
      resolve(user);
    }, erro => {
      cancelar();
      reject(erro);
    });
  });
}

async function exigirLogin(destino) {
  if (!firebasePronto()) {
    sessionStorage.setItem("buchoCheioDestinoAposLogin", destino || "carrinho.html");
    window.location.href = "login.html";
    return false;
  }
  try {
    const user = await aguardarEstadoAutenticacao();
    if (user) return true;
  } catch (erro) {
    console.error("Falha ao verificar autenticação:", erro);
  }
  sessionStorage.setItem("buchoCheioDestinoAposLogin", destino || "carrinho.html");
  window.location.href = "login.html";
  return false;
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
    if (sair) sair.addEventListener("click", async () => {
      try { await auth.signOut(); window.location.href = "index.html"; }
      catch (erro) { console.error("Não foi possível sair:", erro); alert("Não foi possível encerrar a sessão."); }
    });
  });
}

document.addEventListener("DOMContentLoaded", atualizarMenuConta);
