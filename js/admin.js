document.addEventListener("DOMContentLoaded",()=>{
 const form=document.getElementById("form-produto"),lista=document.getElementById("admin-produtos");
 if(!form||!lista)return;
 const chave="buchoCheioProdutosExtras";
 const extras=()=>JSON.parse(localStorage.getItem(chave)||"[]");
 function render(){lista.innerHTML="";extras().forEach(p=>{const row=document.createElement("div");row.className="admin-item";const label=document.createElement("span");label.textContent=`${p.nome} — ${Number(p.preco).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}`;const del=document.createElement("button");del.type="button";del.className="btn-remover";del.textContent="Excluir";del.addEventListener("click",()=>{localStorage.setItem(chave,JSON.stringify(extras().filter(x=>x.id!==p.id)));render();});row.append(label,del);lista.append(row);});if(!lista.children.length)lista.textContent="Nenhum produto extra cadastrado.";}
 form.addEventListener("submit",e=>{e.preventDefault();const fd=new FormData(form);const nome=fd.get("nome").trim(),descricao=fd.get("descricao").trim(),preco=Number(String(fd.get("preco")).replace(".","").replace(",",".")),imagem=(fd.get("imagem").trim()||"imagens/pizza-cremosa-de-frango-com-milho.png");if(!nome||!descricao||!Number.isFinite(preco)||preco<=0){alert("Confira os dados e informe um preço válido.");return;}const produtos=extras();produtos.push({id:"extra-"+Date.now(),nome,descricao,preco,imagem});localStorage.setItem(chave,JSON.stringify(produtos));form.reset();render();alert("Produto salvo neste navegador. Ele aparecerá no cardápio.");});
 render();
});
