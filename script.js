const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('nav');
if(toggle)toggle.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();

const products=[
{id:'jollof',name:'Nigerian Party Jollof',desc:'Rich tomato-pepper flavour, cooked the Naija way.',tag:'JUSTFOOD FAVOURITE',emoji:'🍚',image:'https://food.goglowonline.com/upload/1764675774jollof_rice-1.jpg'},
{id:'fried-rice',name:'Nigerian Fried Rice',desc:'Colourful veggie fried rice with proper seasoning.',tag:'LOCAL CLASSIC',emoji:'🥘',image:'https://tkpe6wrwxmgsladx.public.blob.vercel-storage.com/recipes/nigerian-fried-rice.jpg'},
{id:'jollof-chicken',name:'Jollof & Chicken',desc:'A hearty plate of jollof with tasty chicken.',tag:'FULL PLATE',emoji:'🍗',image:'https://food.goglowonline.com/upload/1764675774jollof_rice-1.jpg'},
{id:'plantain',name:'Fried Plantain (Dodo)',desc:'Golden, sweet plantain to complete your plate.',tag:'THE PERFECT SIDE',emoji:'🍌',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Fried%20plantain.jpg'},
{id:'zobo',name:'Chilled Zobo',desc:'A refreshing Nigerian hibiscus drink.',tag:'LOCAL REFRESHMENT',emoji:'🥤',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Zobo%20drink.jpg'},
{id:'nutrichoco',name:'Nutrichoco',desc:'A chilled chocolate drink for your sweet cravings.',tag:'CHOCOLATE GOODNESS',emoji:'🥛',image:'https://images.unsplash.com/photo-1542990253-0b8be8c5e5c9?auto=format&fit=crop&w=800&q=85'}
];
const cart={};
const grid=document.getElementById('product-grid');
if(grid){
grid.innerHTML=products.map(p=>'<article class="product-card"><div class="product-image"><img src="'+p.image+'" alt="'+p.name+'" loading="lazy" onerror="this.style.display=\'none\';this.parentElement.classList.add(\'image-fallback\')"><span>'+p.emoji+'</span></div><div class="product-info"><small>'+p.tag+'</small><h3>'+p.name+'</h3><p>'+p.desc+'</p><div class="product-bottom"><b>Price on request</b><button type="button" data-add="'+p.id+'">Add to order +</button></div></div></article>').join('');
grid.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const id=b.dataset.add;cart[id]=(cart[id]||0)+1;renderCart();b.textContent='Added ✓';setTimeout(()=>b.textContent='Add to order +',900)});
}
const overlay=document.getElementById('cart-overlay');
const open=document.getElementById('open-cart');
const close=document.getElementById('close-cart');
if(open)open.addEventListener('click',()=>overlay.classList.add('show'));
if(close)close.addEventListener('click',()=>overlay.classList.remove('show'));
if(overlay)overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.classList.remove('show')});
function renderCart(){
const count=Object.values(cart).reduce((a,b)=>a+b,0);
const counter=document.getElementById('cart-count');if(counter)counter.textContent=count;
const area=document.getElementById('cart-items');if(!area)return;
const chosen=products.filter(p=>cart[p.id]);
area.innerHTML=chosen.length?chosen.map(p=>'<div class="cart-line"><div><b>'+p.name+'</b><small>Price confirmed by JustFood</small></div><div class="qty"><button data-minus="'+p.id+'">−</button><span>'+cart[p.id]+'</span><button data-plus="'+p.id+'">+</button></div></div>').join(''):'<p class="empty-cart">Your basket is empty. Add a Naija favourite to get started.</p>';
}
const cartItems=document.getElementById('cart-items');
if(cartItems)cartItems.addEventListener('click',e=>{const plus=e.target.closest('[data-plus]'),minus=e.target.closest('[data-minus]');if(plus){cart[plus.dataset.plus]=(cart[plus.dataset.plus]||0)+1}if(minus){const id=minus.dataset.minus;cart[id]--;if(cart[id]<=0)delete cart[id]}renderCart()});
const form=document.getElementById('checkout-form');
if(form)form.addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('customer-name').value.trim();const details=document.getElementById('customer-details').value.trim();const chosen=products.filter(p=>cart[p.id]);if(!chosen.length){alert('Please add at least one item to your order.');return}const lines=chosen.map(p=>p.name+' x '+cart[p.id]);const message='Hello JustFood! I would like to place an order.\n\n'+lines.join('\n')+'\n\nName: '+name+'\nPickup / delivery details: '+details+'\n\nPlease confirm prices and availability. Thank you!';window.open('https://wa.me/2349040173746?text='+encodeURIComponent(message),'_blank','noopener')});
const targets=document.querySelectorAll('.two-col,.features,.section-heading,.product-card,.contact');targets.forEach(el=>el.classList.add('reveal'));
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});targets.forEach(el=>observer.observe(el))}else targets.forEach(el=>el.classList.add('visible'));
renderCart();