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

(() => {
  const id='G-BHRP9E05JK', key='mybl_analytics_consent_v1', pending='mybl_booking_pending';
  if(location.protocol!=='https:'||!['mindyourbodylab.nl','www.mindyourbodylab.nl'].includes(location.hostname))return;
  const safePages=new Set(['/','/over-ons/','/sport-performance/','/het-mybl-lab/','/clinics/','/contact/','/artikelen/','/artikelen/zicht-in-sport/','/artikelen/balansmeting/']);
  const page=location.pathname.replace(/\/?$/,'/');
  const get=()=>{try{return localStorage.getItem(key)}catch{return null}};
  const save=value=>{try{localStorage.setItem(key,value);return true}catch{return false}};
  const storage=window.sessionStorage;
  let completed=false;
  try{
    if(page==='/bedankt/'){const time=Number(storage.getItem(pending));completed=time>0&&Date.now()-time<15*60*1000;storage.removeItem(pending);}
    document.getElementById('booking-form')?.addEventListener('submit',()=>{if(get()==='yes')storage.setItem(pending,String(Date.now()));});
  }catch{}
  let loaded=false;
  function start(){
    if(loaded||get()!=='yes'||(!safePages.has(page)&&!(page==='/bedankt/'&&completed)))return;
    loaded=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments)};
    gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('consent','update',{analytics_storage:'granted'});
    gtag('js',new Date());
    const cleanLocation=location.origin+(page==='/bedankt/'?'/bedankt/':page);
    let ref='';
    try{const u=new URL(document.referrer);if(u.origin!==location.origin&&u.protocol==='https:')ref=u.origin+'/';}catch{}
    gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:cleanLocation,page_referrer:ref,page_title:page==='/bedankt/'?'Bedankt':document.title});
    if(page==='/bedankt/')gtag('event','generate_lead',{page_location:cleanLocation,page_referrer:'',page_title:'Bedankt'});
    else gtag('event','page_view',{page_location:cleanLocation,page_referrer:ref});
    const script=document.createElement('script');script.async=true;script.referrerPolicy='no-referrer';script.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(script);
  }
  const banner=document.createElement('section');banner.className='mybl-consent';banner.hidden=true;banner.setAttribute('aria-label','Cookievoorkeuren');
  banner.innerHTML='<div><h2>Jouw privacy, jouw keuze</h2><p>Met jouw toestemming gebruiken we Google Analytics om onze website te verbeteren. Zonder toestemming blijft de website volledig bruikbaar. <a href="/privacy/">Meer over privacy</a>.</p></div><div class="mybl-consent-actions"><button type="button" data-choice="no">Weigeren</button><button type="button" data-choice="yes">Accepteren</button></div>';
  document.body.append(banner);
  function choose(value){
    const wasLoaded=loaded;
    if(!save(value)&&value==='yes'){banner.hidden=true;return;}
    banner.hidden=true;
    if(value==='no'){
      window['ga-disable-'+id]=true;
      try{storage.removeItem(pending)}catch{}
      for(const cookie of document.cookie.split(';')){const name=cookie.split('=')[0].trim();if(/^_ga(?:_|$)/.test(name)){for(const domain of ['',location.hostname,'.mindyourbodylab.nl','mindyourbodylab.nl'])document.cookie=name+'=; Max-Age=0; Path=/'+(domain?'; Domain='+domain:'')+'; Secure; SameSite=Lax';}}
      if(wasLoaded)location.reload();
    }else{window['ga-disable-'+id]=false;start();}
  }
  banner.querySelectorAll('[data-choice]').forEach(btn=>btn.addEventListener('click',()=>choose(btn.dataset.choice)));
  document.querySelectorAll('[data-cookie-settings]').forEach(btn=>btn.addEventListener('click',()=>{banner.hidden=false;banner.querySelector('button').focus()}));
  if(get()==='yes')start();else if(get()!=='no')banner.hidden=false;
})();
