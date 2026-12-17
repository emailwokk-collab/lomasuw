
(function(){
  const banner=document.getElementById('cookieBanner');
  const accept=document.getElementById('acceptCookies');
  const reject=document.getElementById('rejectCookies');
  const saved=localStorage.getItem('ocikCookieChoice');
  if(banner && !saved) banner.classList.add('show');
  function save(value){
    localStorage.setItem('ocikCookieChoice',value);
    if(banner) banner.classList.remove('show');
    const status=document.getElementById('cookieStatus');
    if(status) status.textContent='Sua preferência foi salva neste navegador: '+(value==='all'?'aceitar cookies opcionais':'somente cookies necessários')+'.';
  }
  if(accept) accept.addEventListener('click',()=>save('all'));
  if(reject) reject.addEventListener('click',()=>save('necessary'));
  const manage=document.getElementById('saveCookiePrefs');
  if(manage) manage.addEventListener('click',()=>{
    const analytics=document.getElementById('analyticsCookies');
    save(analytics && analytics.checked?'all':'necessary');
  });
  document.querySelectorAll('[data-open-cookies]').forEach(el=>el.addEventListener('click',()=>{
    if(banner) banner.classList.add('show');
  }));
})();
