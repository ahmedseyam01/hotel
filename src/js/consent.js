// Privacy choice. "Necessary" keeps the chosen stay for this session only; "all" also remembers it for the next visit.
(() => {
 'use strict';
 const KEY='hotel-consent', STAY='sahara-stay-preview';
 const read=()=>{try{return localStorage.getItem(KEY);}catch{return null;}};
 const scope=window.__hotelViewScope;window.__hotelViewScope=null; // Lives across page changes, outside any single view.
 let panel=null;
 const texts={
  en:['Your privacy, your choice','We keep the stay you pick for this visit only. Accept all if you want this browser to remember it next time.','Necessary only','Accept all'],
  ar:['خصوصيتك، اختيارك','بنحتفظ بالإقامة اللي تختارها للزيارة دي بس. وافق على الكل لو عايز المتصفح يفتكرها المرة الجاية.','الضروري فقط','موافق على الكل'],
  zh:['您的隐私，由您选择','我们仅在本次访问中保留您所选的住宿。若希望浏览器下次仍记住，请选择全部接受。','仅限必要','全部接受']
 };
 function close(value){
  try{localStorage.setItem(KEY,value);if(value==='all'){const stay=sessionStorage.getItem(STAY);if(stay)localStorage.setItem(STAY,stay);}else localStorage.removeItem(STAY);}catch{}
  panel?.remove();panel=null;
 }
 function open(focus){
  panel?.remove();
  const code=new URLSearchParams(location.search).get('lang'),t=texts[code]||texts.en;
  panel=document.createElement('section');panel.className='hotel-consent-panel';panel.setAttribute('role','region');panel.setAttribute('aria-labelledby','consent-title');
  panel.innerHTML=`<h2 id="consent-title">${t[0]}</h2><p>${t[1]}</p><div><button type="button" class="button" data-consent="necessary">${t[2]}</button><button type="button" class="button" data-consent="all">${t[3]}</button></div>`;
  document.body.append(panel);
  if(focus)panel.querySelector('button').focus();
 }
 document.addEventListener('click',event=>{
  const choice=event.target.closest('[data-consent]');if(choice)close(choice.dataset.consent);
  if(event.target.closest('[data-cookie-settings]'))open(true);
 });
 // Page changes swap the whole body, so bring an unanswered panel back.
 document.addEventListener('hotelroutechange',()=>{if(!read())open();else{document.querySelectorAll('.hotel-consent-panel').forEach(node=>node.remove());panel=null;}});
 if(!read())open();
 window.__hotelViewScope=scope;
})();
