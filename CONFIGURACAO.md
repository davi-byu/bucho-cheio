# Bucho Cheio — configuração antes de publicar

Esta pasta contém o front-end do projeto, as páginas públicas, o fluxo de login/cadastro, carrinho, checkout e área do cliente. **A autenticação e os pedidos online só funcionarão depois de conectar seu próprio projeto Firebase.** Não coloque dados secretos neste arquivo; a configuração web do Firebase é pública por natureza, mas as regras do banco precisam proteger os dados.

## 1. Firebase
1. Acesse https://console.firebase.google.com/ e crie um projeto para o Bucho Cheio.
2. Adicione um aplicativo Web e copie a configuração.
3. A configuração do projeto `bucho-cheio-ae69e` já está preenchida em `js/firebase-config.js`.
4. Em **Authentication > Sign-in method**, habilite **E-mail/senha**.
5. Crie o **Firestore Database**.

## 2. Regras iniciais do Firestore
Use regras que permitam ao cliente ler apenas seus próprios pedidos e criar pedidos associados ao próprio UID. Ajuste e teste antes de produção:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /pedidos/{pedidoId} {
      allow create: if request.auth != null
        && request.resource.data.uid == request.auth.uid;
      allow read: if request.auth != null
        && resource.data.uid == request.auth.uid;
      allow update, delete: if false;
    }
  }
}
```

## 3. WhatsApp
No mesmo arquivo `js/firebase-config.js`, substitua `COLE_AQUI_O_NUMERO_COM_DDI_E_DDD` pelo WhatsApp comercial com DDI e DDD, somente números. Exemplo de formato: `5583999999999` (use o número real da pizzaria).

## 4. Executar
Abra a pasta `bucho-cheio` no VS Code e use o Live Server em `index.html`. Como os SDKs do Firebase são carregados por CDN, é necessária conexão com a internet.

## 5. O que já está preparado
- Início e cardápio livres, sem exigir login.
- Ao adicionar ao carrinho, o visitante é direcionado ao login/cadastro.
- Carrinho e checkout protegidos por autenticação.
- Cadastro, login e recuperação de senha via Firebase Authentication.
- Registro de pedidos no Firestore (após configurar o Firebase).
- Envio do resumo do pedido pelo WhatsApp (após informar o número).
- Minha conta com histórico básico de pedidos.

## Importante
- O painel `admin.html` ainda é demonstrativo e salva produtos apenas no navegador. Ele **não** possui autenticação administrativa nem gravação de catálogo no Firestore.
- Não há integração de pagamento online, cálculo de frete, notificações em tempo real ou status operacional do pedido nesta versão.
- Não publique como loja pronta para produção antes de configurar e testar Firebase, regras, WhatsApp, política de privacidade e dados comerciais.

## 6. Regras do Firestore para pedidos
O arquivo `firestore.rules` na raiz contém regras iniciais restritas: um cliente autenticado só pode criar pedidos com o próprio UID e ler os próprios pedidos. No Console Firebase, abra **Firestore Database > Regras**, substitua o conteúdo pelas regras desse arquivo e clique em **Publicar**. Não habilite leitura/gravação geral.

## 7. Limitações que ainda precisam de configuração
- O painel `admin.html` continua sendo demonstrativo e grava produtos somente no navegador. Não use para administrar a loja em produção.
- Não há controle de função administrativa no servidor nesta versão.
- O número comercial do WhatsApp ainda precisa ser informado em `js/firebase-config.js`.
- Teste cadastro, login, criação de pedido e histórico no domínio publicado depois de publicar as regras acima.
