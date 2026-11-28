document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-login");
  const msg = document.getElementById("msg-login");
  const destino = sessionStorage.getItem("buchoCheioDestinoAposLogin") || "minha-conta.html";
  function informar(t) { msg.textContent = t; }
  function pronto() {
    if (!window.firebaseConfigurado || !window.auth) {
      informar("Firebase ainda não configurado. Abra CONFIGURACAO.md e siga as etapas para ativar o login.");
      return false;
    }
    return true;
  }
  form.addEventListener("submit", async e => {
    e.preventDefault(); if (!pronto()) return;
    const fd = new FormData(form);
    try { await auth.signInWithEmailAndPassword(fd.get("email"), fd.get("senha")); sessionStorage.removeItem("buchoCheioDestinoAposLogin"); location.href = destino; }
    catch (err) { informar("Não foi possível entrar. Confira e-mail e senha."); console.error(err); }
  });
  document.getElementById("btn-cadastro").addEventListener("click", async () => {
    if (!pronto()) return;
    const fd = new FormData(form);
    if (!fd.get("email") || !fd.get("senha")) { informar("Preencha e-mail e senha (mínimo de 6 caracteres) para criar a conta."); return; }
    try { await auth.createUserWithEmailAndPassword(fd.get("email"), fd.get("senha")); sessionStorage.removeItem("buchoCheioDestinoAposLogin"); location.href = destino; }
    catch (err) { informar("Não foi possível criar a conta. Verifique os dados e tente novamente."); console.error(err); }
  });
  document.getElementById("btn-recuperar").addEventListener("click", async () => {
    if (!pronto()) return;
    const email = form.elements.email.value.trim();
    if (!email) { informar("Digite seu e-mail para receber o link de recuperação."); return; }
    try { await auth.sendPasswordResetEmail(email); informar("Enviamos um link de recuperação para seu e-mail."); }
    catch (err) { informar("Não foi possível enviar o e-mail de recuperação. Confira o endereço."); console.error(err); }
  });
});
