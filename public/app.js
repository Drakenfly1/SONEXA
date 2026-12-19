const products = [
 ['Aura One','Casques',249,'Ivoire','Coussinets enveloppants, réduction de bruit active et 35 h d’écoute.'],
 ['Pulse Mini','Enceintes',129,'Charbon','Enceinte Bluetooth nomade avec dragonne et 16 h d’autonomie.'],
 ['Air Duo','Écouteurs',89,'Blanc','Deux écouteurs sans fil et leur étui de charge pour 24 h de musique.'],
 ['Retro FM','Radios',159,'Sauge','Radio FM et Bluetooth avec commandes analogiques.'],
 ['Studio Max','Casques',349,'Graphite','Casque sans fil en aluminium, audio spatial et réduction de bruit active. Autonomie de 40 h.']
].map(([name,type,price,color,description],id)=>({id,name,type,price,color,description}))
const $=s=>document.querySelector(s)
const panel=$('dialog')
const state=JSON.parse(localStorage.getItem('sonexa')||'null')||{bag:{},likes:[],orders:[]}
function save(){
 localStorage.setItem('sonexa',JSON.stringify(state))
 $('#count').textContent=Object.values(state.bag).reduce((a,b)=>a+b,0)
}
save()
const slides=[[4,'Le son à<br>l’état pur.','#c6bbb5'],[1,'Le son en<br>liberté.','#dbd9d2'],[3,'Le charme<br>analogique.','#d3dbce']]
let current=0
function slide(step){
 const previous=$("#scene .photo:last-of-type")
 current=(current+step+slides.length)%slides.length
 const [id,title,bg]=slides[current]
 $('#hero').style.background=bg
 $('#scene').innerHTML=`<img class="photo ${current?'alt':''}" src="${id}.webp" alt="${products[id].name}">
 <div class="copy"><div><small>Sonexa &nbsp; / &nbsp; ${products[id].name}</small><h1>${title}</h1>
 <button class="cta" onclick="detail(${id})">Découvrir <span><svg class="arrow"><path d="M5 19 19 5M5 5h14v14"/></svg></span></button></div></div>`
 if(previous && !matchMedia("(prefers-reduced-motion: reduce)").matches){
  $("#scene").prepend(previous)
  previous.animate([{opacity:1},{opacity:0}],{duration:500}).onfinish=()=>previous.remove()
 }
 $('#position').textContent='0'+(current+1)+' / 03'
}
slide(0)
let touch
$('#hero').ontouchstart=e=>touch=e.touches[0].clientX
$('#hero').ontouchend=e=>{
 const dx=touch-e.changedTouches[0].clientX
 if(Math.abs(dx)>60)slide(Math.sign(dx))
}
function picture(p){
 return `<span class="frame"><img src="${p.id}.webp" alt="${p.name} ${p.color}"></span>`
}
$('#grid').innerHTML=products.slice(0,4).map(p=>`<div class="card">
<button onclick="detail(${p.id})">${picture(p)}<span class="row">${p.name}<span>${p.price} €</span></span></button>
<button class="add" aria-label="Ajouter ${p.name}" onclick="change(${p.id},1)">+</button></div>`).join('')
function show(title,html){
 $('article').innerHTML='<h2>'+title+'</h2>'+html
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
panel.onclick=e=>{if(e.clientX<panel.getBoundingClientRect().left)panel.close()}
function list(items){
 return items.map(p=>`<button class="line" onclick="detail(${p.id})"><img src="${p.id}.webp" alt=""><span>${p.name}<br>${p.color}</span>${p.price} €</button>`).join('')||'<p>Aucun article.</p>'
}
function browse(){
 show('Boutique',`<input type="search" placeholder="Rechercher un produit" oninput="results()">
 <select aria-label="Catégorie" id="category" onchange="results()"><option value="">Toutes les catégories</option>${[...new Set(products.map(p=>p.type))].map(t=>'<option>'+t+'</option>').join('')}</select>
 <select aria-label="Tri" id="sort" onchange="results()"><option value="0">Sélection</option><option value="1">Prix croissant</option><option value="-1">Prix décroissant</option></select><div id="results"></div>`)
 results()
 $('input').focus()
}
function filterBy(t){browse();$('#category').value=t;results()}
function normalize(s){return s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')}
function results(){
 const t=$('#category').value
 const items=products.filter(p=>(!t||p.type===t)&&normalize([p.name,p.type,p.color].join(' ')).includes(normalize($('input').value.trim())))
 $('#results').innerHTML=list(items.sort((a,b)=>(a.price-b.price)*$('#sort').value))
}
function favorites(){show('Mes favoris',list(products.filter(p=>state.likes.includes(p.id))))}
function like(id){
 state.likes=state.likes.includes(id)?state.likes.filter(i=>i!==id):[...state.likes,id]
 save();detail(id)
}
function detail(id){
 const p=products[id]
 show(p.name,`${picture(p)}<div class="row">${p.color}<strong>${p.price} €</strong></div><p>${p.description}</p>
 <button class="cta" onclick="change(${id},1)">Ajouter au panier</button>
 <button class="line" onclick="like(${id})">${state.likes.includes(id)?'♥ Retirer des favoris':'♡ Ajouter aux favoris'}</button>
 <button class="line" onclick="browse()">Tous les produits →</button>`)
}
function change(id,d){
 const qty=(state.bag[id]||0)+d
 if(qty>0)state.bag[id]=qty
 else delete state.bag[id]
 save();cart()
}
function summary(){
 const items=Object.entries(state.bag).map(([id,q])=>({...products[id],q}))
 const subtotal=items.reduce((n,p)=>n+p.price*p.q,0)
 const shipping=subtotal>=100?0:5
 return {items,shipping,total:subtotal+shipping}
}
function cart(){
 const {items,total,shipping}=summary()
 show('Mon panier',items.length?items.map(p=>`<div class="line"><img src="${p.id}.webp" alt=""><span>${p.name}<br>
 <button aria-label="Diminuer" onclick="change(${p.id},-1)">−</button> ${p.q} <button aria-label="Augmenter" onclick="change(${p.id},1)">+</button></span>${p.price*p.q} €</div>`).join('')+
 `<p>Livraison standard · ${shipping?shipping+' €':'offerte'}</p><button class="cta" onclick="checkout()">Commander · ${total} €</button>`:'<p>Votre panier est vide.</p><button class="cta" onclick="browse()">Explorer la boutique</button>')
}
function checkout(){
 const {total,items}=summary()
 show('Livraison',`<p>${items.map(p=>p.q+' × '+p.name).join(' · ')}</p>
 <form><input required type="email" placeholder="E-mail"><input required placeholder="Nom et prénom"><input required placeholder="Adresse"><input required pattern="[0-9]{5}" placeholder="Code postal"><input required placeholder="Ville">
 <p>France métropolitaine · Démonstration sans paiement ni expédition. Utilisez des données fictives.</p>
 <button class="cta">Simuler la commande · ${total} €</button></form><button onclick="cart()">Retour au panier</button>`)
 $('form').onsubmit=e=>{
 e.preventDefault()
 state.orders.unshift(summary());state.bag={};save()
 show('Commande simulée','<p>Aucun débit effectué.</p><button class="cta" onclick="historyPanel()">Mes commandes</button>')
 }
}
function historyPanel(){
 show('Mes commandes',state.orders.map(o=>'<p>Simulation · '+o.total+' €</p>'+list(o.items.map(p=>({...p,name:p.q+' × '+p.name,price:p.price*p.q})))).join('')||'<p>Aucune commande sur cet appareil.</p>')
}
function info(){show('Livraison et retours','<p>Conditions de démonstration pour la France métropolitaine. Livraison standard à 5 €, offerte dès 100 €. Retours sous 30 jours.</p>')}
