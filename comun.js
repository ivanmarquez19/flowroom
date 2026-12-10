(function(){
var C=window.FR_CFG||{};
function rellenar(){
  [].forEach.call(document.querySelectorAll('[data-cfg]'),function(e){var k=e.getAttribute('data-cfg');if(C[k]){e.textContent=C[k];}else if(k==='nif'||k==='direccion'){var li=e.closest('li');if(li)li.remove();else e.remove();}});
  [].forEach.call(document.querySelectorAll('[data-cfg-mail]'),function(e){if(C.email){e.textContent=C.email;e.setAttribute('href','mailto:'+C.email);}});
}
/* ---- enlaces del pie ---- */
function pie(){
  var f=document.querySelector('footer');
  if(!f){f=document.createElement('footer');f.className='pie';(document.querySelector('.wrap')||document.body).appendChild(f);}
  var n=document.createElement('nav');n.setAttribute('aria-label','Información legal');
  n.innerHTML='<a href="como-se-juega.html">Cómo se juega</a><a href="guias.html">Guías</a><a href="artistas.html">Artistas</a><a href="albumes.html">Álbumes</a><a href="sobre.html">Sobre FlowRoom</a><a href="contacto.html">Contacto</a><a href="privacidad.html">Privacidad</a><a href="aviso-legal.html">Aviso legal</a><a href="cookies.html">Cookies</a><a href="#" id="fr-prefs">Preferencias de cookies</a>';
  f.appendChild(n);
  n.querySelector('#fr-prefs').onclick=function(e){e.preventDefault();banner(true);};
}
/* ---- consentimiento ---- */
function leer(){try{return JSON.parse(localStorage.getItem('fr-consent'));}catch(e){return null;}}
function guardar(v){try{localStorage.setItem('fr-consent',JSON.stringify(v));}catch(e){}}
function anuncios(){
  var c=leer();
  if(!(c&&c.ads)||!C.adsensePub||window.__frAds)return;
  window.__frAds=true;
  var s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';
  s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+encodeURIComponent(C.adsensePub);
  document.head.appendChild(s);
}
function banner(forzar){
  if(!C.adsensePub&&!forzar)return;               // sin publicidad configurada no hay nada que consentir
  var b=document.getElementById('fr-ck');if(b)b.remove();
  b=document.createElement('div');b.id='fr-ck';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookies');
  b.innerHTML='<p><b>Tu privacidad</b><br>Guardamos tu progreso en tu propio navegador (es necesario para jugar). Si lo aceptas, Google AdSense podrá usar cookies para mostrarte anuncios. Puedes cambiarlo cuando quieras. <a href="cookies.html">Más información</a></p><div><button id="fr-ok" type="button">Aceptar anuncios</button><button id="fr-no" type="button" class="sec">Solo lo necesario</button></div>';
  var st=document.createElement('style');st.textContent='#fr-ck{position:fixed;left:.7rem;right:.7rem;bottom:.7rem;z-index:99;max-width:36rem;margin:0 auto;background:#211a3d;color:#f2eeff;border:1.5px solid #3a3162;border-radius:16px;padding:.9rem 1rem;box-shadow:0 10px 40px #000a;font:500 .9rem/1.45 Inter,system-ui,sans-serif}#fr-ck p{margin:0 0 .7rem}#fr-ck a{color:#b388ff}#fr-ck div{display:flex;gap:.5rem;flex-wrap:wrap}#fr-ck button{flex:1;font:700 .9rem Inter,system-ui,sans-serif;padding:.65rem .8rem;border-radius:12px;border:0;cursor:pointer;background:linear-gradient(90deg,#8f5bff,#ff4fa0);color:#fff}#fr-ck button.sec{background:transparent;border:1.5px solid #3a3162;color:#f2eeff}';
  b.appendChild(st);document.body.appendChild(b);
  b.querySelector('#fr-ok').onclick=function(){guardar({ads:true,t:Date.now()});b.remove();anuncios();};
  b.querySelector('#fr-no').onclick=function(){guardar({ads:false,t:Date.now()});b.remove();};
}
/* ---- estadísticas de visitas (GoatCounter, sin cookies) ---- */
function estadisticas(){
  if(window.__frGc||location.protocol==='file:'||/^(localhost|127\.)/.test(location.hostname))return;
  window.__frGc=true;
  var s=document.createElement('script');s.async=true;
  s.setAttribute('data-goatcounter','https://flowroom.goatcounter.com/count');
  s.src='https://gc.zgo.at/count.js';
  document.head.appendChild(s);
}
function appInstalable(){try{if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');}catch(e){}}
function ini(){appInstalable();estadisticas();rellenar();pie();if(!leer())banner(false);else anuncios();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ini);else ini();
})();
