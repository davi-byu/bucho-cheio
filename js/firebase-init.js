(function () {
  const cfg = window.FIREBASE_CONFIG || {};
  const configurado = cfg.apiKey && !cfg.apiKey.startsWith("COLE_") &&
    cfg.projectId && cfg.projectId !== "SEU-PROJETO";

  window.firebaseConfigurado = Boolean(configurado);
  if (!configurado) {
    console.warn("Firebase ainda não configurado. Consulte CONFIGURACAO.md.");
    return;
  }

  if (!firebase.apps.length) firebase.initializeApp(cfg);
  window.auth = firebase.auth();
  window.db = firebase.firestore();
})();
