(() => {
const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('.nav'), drop=document.querySelector('.drop'), toggle=document.querySelector('.drop-toggle');
const setMenu=(open)=>{nav?.classList.toggle('open',open);menu?.setAttribute('aria-expanded',String(open));menu?.setAttribute('aria-label',open?'Menu sluiten':'Menu openen');};
const setDrop=(open)=>{drop?.classList.toggle('open',open);toggle?.setAttribute('aria-expanded',String(open));};
menu?.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
toggle?.addEventListener('click',()=>setDrop(!drop.classList.contains('open')));
document.addEventListener('click',e=>{if(drop&&!drop.contains(e.target))setDrop(false);if(menu&&nav&&!nav.contains(e.target)&&!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){setDrop(false);setMenu(false)}});
const filters=[...document.querySelectorAll('.filter')],cards=[...document.querySelectorAll('[data-category]')];
filters.forEach(btn=>btn.addEventListener('click',()=>{const filter=btn.dataset.filter;filters.forEach(x=>{x.classList.toggle('active',x===btn);x.setAttribute('aria-pressed',String(x===btn))});cards.forEach(c=>c.hidden=filter!=='all'&&c.dataset.category!==filter)}));
})();
