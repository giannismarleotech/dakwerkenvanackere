(() => {
 'use strict';
 const one=(s,root=document)=>root.querySelector(s),all=(s,root=document)=>Array.from(root.querySelectorAll(s));
 const mast=one('.mast'),menu=one('.menu'),nav=one('.mainnav'),toggle=one('.drop-toggle'),sub=one('.drop'),item=toggle.parentElement,small=matchMedia('(max-width:970px)');
 const updateBar=()=>{if(!document.body.classList.contains('nav-open'))mast.classList.toggle('pinned',scrollY>Math.max(260,innerHeight*.47))};
 window.addEventListener('scroll',updateBar,{passive:true});updateBar();
 const showMenu=open=>{
   menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Menu sluiten':'Menu openen');
   document.body.classList.toggle('nav-open',open);
   if(!open){showSub(false);updateBar()}
 };
 function showSub(open){
  sub.hidden=!open; toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Verberg diensten':'Toon diensten');
 }
 menu.addEventListener('click',()=>showMenu(menu.getAttribute('aria-expanded')!=='true'));
 toggle.addEventListener('click',()=>(clearTimeout(delay),showSub(sub.hidden)));
 const hover=matchMedia('(hover:hover) and (pointer:fine)');
 let delay;
 item.addEventListener('pointerenter',e=>{
   if(!hover.matches||small.matches||e.pointerType==='touch')return;
   clearTimeout(delay);delay=setTimeout(()=>showSub(true),120);
 });
 item.addEventListener('pointerleave',()=>{clearTimeout(delay);if(!small.matches)delay=setTimeout(()=>showSub(false),180)});
 document.addEventListener('click',e=>{
   if(!item.contains(e.target)){clearTimeout(delay);showSub(false)}
   if(!mast.contains(e.target)||e.target.closest('.mainnav a'))showMenu(false);
 });
 document.addEventListener('focusin',e=>{if(!item.contains(e.target)&&!small.matches)showSub(false);if(!mast.contains(e.target))showMenu(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){
   if(!sub.hidden){showSub(false);toggle.focus()}else if(menu.getAttribute('aria-expanded')==='true'){showMenu(false);menu.focus()}
 }});
 small.addEventListener('change',()=>showMenu(false));
 window.addEventListener('pageshow',e=>{if(e.persisted){showMenu(false);document.documentElement.classList.remove('opening')}});
 const splash=one('.intro');
 if(splash && document.documentElement.classList.contains('opening')){
   const mark=one('.moving-mark',splash),target=one('.brand img');
   const dock=()=>{
     const a=mark.getBoundingClientRect(),b=target.getBoundingClientRect();
     if(!a.width||!b.width)return;
     mark.style.setProperty('--dx',(b.x+b.width/2-a.x-a.width/2)+'px');
     mark.style.setProperty('--dy',(b.y+b.height/2-a.y-a.height/2)+'px');
     mark.style.setProperty('--shrink',b.width/a.width);
   };
   const skip=()=>{
     document.documentElement.classList.remove('opening');splash.remove();
     for(const evt of ['pointerdown','keydown','wheel','touchstart','orientationchange'])window.removeEventListener(evt,skip);
   };
   dock();
   for(const evt of ['pointerdown','keydown','wheel','touchstart','orientationchange'])window.addEventListener(evt,skip,{passive:true});
   window.setTimeout(skip,2350);
 }
 function listenSwipe(el,action){
  let x=0,y=0;
  el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  el.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
   if(e.touches.length===0&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.6)action(dx>0?-1:1);
  },{passive:true});
 }
 function controls(root,n,show){
  let index=0;
  function go(i){index=(i+n)%n;one('.num',root).textContent=String(index+1).padStart(2,'0');
   one('.progress-line span',root).style.width=(index+1)*100/n+'%';show(index)}
  one('.prev',root).addEventListener('click',()=>go(index-1));
  one('.next',root).addEventListener('click',()=>go(index+1));
  root.addEventListener('keydown',e=>{
   if(e.key==='ArrowRight')go(index+1);if(e.key==='ArrowLeft')go(index-1)
  });
  listenSwipe(root,d=>go(index+d));return go;
 }
 const hero=one('.hero');
 if(hero){
  const scenes=all('.scene',hero);
  controls(hero,scenes.length,i=>{
   one('.view-name').textContent=['Straatzijde','Lattenwerk','Tuinzijde'][i];
   scenes.forEach((s,j)=>{s.classList.toggle('on',i===j);s.setAttribute('aria-hidden',String(i!==j))});
  });
  const steps=all('.steps button'),panels=all('.phase'),notes=all('.step-copy p');
  let current=0;
  function showStep(index){
    current=(index+steps.length)%steps.length;
    steps.forEach((step,i)=>{
      const active=i===current;
      step.setAttribute('aria-pressed',String(active));panels[i].classList.toggle('current',active);
      panels[i].setAttribute('aria-hidden',String(!active));notes[i].hidden=!active;
    });
  }
  steps.forEach((step,i)=>step.addEventListener('click',()=>showStep(i)));
  listenSwipe(one('.field-photo'),dir=>showStep(current+dir));
 }
 const box=one('.lightbox');
 if(box){
  const thumbs=all('.zoom');
  const go=controls(box,thumbs.length,i=>{
   const full=one('.full-photo img',box),img=one('img',thumbs[i]);
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)full.animate([{opacity:.55,transform:'scale(.985)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
   full.src=img.src;full.alt=img.alt;
   one('.light-cap',box).textContent=one('.caption',thumbs[i]).textContent;
  });
  thumbs.forEach((btn,i)=>btn.addEventListener('click',()=>{go(i);box.showModal()}));
  one('.close',box).addEventListener('click',()=>box.close());
  box.addEventListener('click',e=>{if(e.target.matches('.light-inner,.full-photo'))box.close()});
 }
 const form=one('#request');
 if(form){
  one('#prepare',form).disabled=false;
  const sel=one('#dienst'),preset=new URLSearchParams(location.search).get('dienst');
  if(Array.from(sel.options).some(o=>o.value===preset))sel.value=preset;
  const draft=one('#draft'),body=one('textarea',draft),status=one('#copied');
  form.addEventListener('input',e=>{if(!draft.contains(e.target)){e.target.setCustomValidity('');draft.hidden=true;status.textContent=''}});
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const data=new FormData(form),field=k=>String(data.get(k)||'').trim();
    for(const k of ['naam','plaats','info']){if(!field(k)){const input=form.elements.namedItem(k);input.setCustomValidity('Vul dit veld in.');input.reportValidity();return}}
    const topic=sel.selectedOptions[0].textContent;
    const subj='Offerteaanvraag – '+topic+' – '+field('plaats');
    const parts=['Dag Dylan,','','Graag ontvang ik een offerte voor mijn project in '+field('plaats')+'.','Werken: '+topic,'',field('info'),'','Met vriendelijke groeten,',field('naam'),field('mail'),field('tel')];
    body.value=parts.join('\n').trim();
    one('#mail-link').href='mailto:'+form.dataset.email+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body.value);
    draft.hidden=false;draft.scrollIntoView({block:'center'});one('#mail-link').focus({preventScroll:true});
  });
  one('#copy').addEventListener('click',async()=>{
   try{await navigator.clipboard.writeText(body.value);status.textContent='Bericht gekopieerd.'}
   catch{body.focus();body.select();status.textContent='De tekst is geselecteerd. Gebruik de kopieerfunctie van uw toestel.'}
  });
 }
})();
