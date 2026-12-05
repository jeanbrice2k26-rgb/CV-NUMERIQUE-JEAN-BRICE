(()=> {
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intro=document.getElementById('intro');
  const skip=document.getElementById('skipIntro');
  const replay=document.getElementById('replayIntro');
  const voice=document.getElementById('introVoice');
  const music=document.getElementById('introMusic');
  const enableSound=document.getElementById('enableIntroSound');
  const toggleSound=document.getElementById('toggleIntroSound');
  const audioStatus=document.getElementById('introAudioStatus');
  const caption=document.getElementById('introCaption');
  const introKey='emeraldImperialIntroSeen';
  let introTimers=[];
  let introActive=false;
  let introStartedAt=0;
  const captions=[
    [0,'Bienvenue dans mon univers numérique.'],
    [3000,'Découvrez mon parcours, mes compétences et ma passion pour les nouvelles technologies.'],
    [7000,'Je suis étudiant en BTS SIO, option SISR.'],
    [10000,'Bienvenue dans mon CV numérique.']
  ];
  function clearIntroTimers(){introTimers.forEach(id=>window.clearTimeout(id));introTimers=[]}
  function stopIntroAudio(reset=true){
    [voice,music].forEach(audio=>{if(audio){audio.pause();if(reset){try{audio.currentTime=0}catch(e){}}}});
    if(toggleSound){toggleSound.setAttribute('aria-pressed','false');toggleSound.textContent='Son coupé'}
    if(enableSound)enableSound.textContent='Activer le son';
  }
  function finishIntro(){
    if(!intro)return;
    clearIntroTimers();stopIntroAudio();introActive=false;
    intro.classList.remove('is-playing');intro.classList.add('done');intro.hidden=true;
    intro.setAttribute('aria-hidden','true');
    try{sessionStorage.setItem(introKey,'1')}catch(e){}
  }
  function startIntro(force=false){
    if(!intro)return;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){finishIntro();return}
    if(!force){try{if(sessionStorage.getItem(introKey)==='1')return}catch(e){}}
    clearIntroTimers();stopIntroAudio();introStartedAt=Date.now();intro.hidden=false;intro.classList.remove('done');intro.classList.add('is-playing');
    intro.setAttribute('aria-hidden','false');introActive=true;
    if(caption)caption.textContent=captions[0][1];
    const field=intro.querySelector('.particles');
    if(field&&!field.childElementCount){
      for(let i=0;i<38;i++){
        const p=document.createElement('span');
        p.style.setProperty('--px',(3+(i*41)%94)+'%');p.style.setProperty('--py',(4+(i*29)%90)+'%');
        p.style.setProperty('--ps',(1.5+(i%4)*1.1)+'px');p.style.setProperty('--pd',(3.8+(i%6)*.8)+'s');
        p.style.setProperty('--pdelay',(-i*.27)+'s');p.style.setProperty('--px-drift',(((i%7)-3)*18)+'px');
        field.appendChild(p);
      }
    }
    captions.slice(1).forEach(([time,line])=>introTimers.push(window.setTimeout(()=>{if(introActive&&caption)caption.textContent=line},time)));
    introTimers.push(window.setTimeout(finishIntro,14500));
  }
  async function enableIntroAudio(){
    if(!voice||!music)return;
    try{
      const elapsed=Math.min(14.4,Math.max(0,(Date.now()-introStartedAt)/1000));
      voice.volume=1;music.volume=.18;voice.currentTime=elapsed;music.currentTime=0;
      await music.play();
      await voice.play();
      if(audioStatus)audioStatus.textContent='Narration et musique activées.';
      if(enableSound)enableSound.textContent='Son activé';
      if(toggleSound){toggleSound.disabled=false;toggleSound.setAttribute('aria-pressed','true');toggleSound.textContent='Couper le son'}
    }catch(error){
      stopIntroAudio();
      if(audioStatus)audioStatus.textContent='Audio indisponible : ajoute les deux pistes MP3 dans assets/. Aucune voix simulée ne sera utilisée.';
      if(enableSound)enableSound.textContent='Audio indisponible';
    }
  }
  skip?.addEventListener('click',finishIntro);
  enableSound?.addEventListener('click',enableIntroAudio);
  toggleSound?.addEventListener('click',()=>{
    const playing=toggleSound.getAttribute('aria-pressed')==='true';
    if(playing){stopIntroAudio(false);if(audioStatus)audioStatus.textContent='Son désactivé.'}
    else enableIntroAudio();
  });
  replay?.addEventListener('click',()=>startIntro(true));
  if(intro){
    if(reduced)finishIntro();
    else startIntro(false);
  }
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.nav');
  toggle?.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');
  });
  document.getElementById('year')?.replaceChildren(String(new Date().getFullYear()));
  if(reduced){document.querySelectorAll('.reveal,.js-reveal').forEach(el=>el.classList.add('is-visible'));return;}
  const page=document.body;
  page.classList.add('motion-ready');
  if(page.classList.contains('home-page')){
    const hero=document.querySelector('.hero');
    if(hero){
      const field=document.createElement('div');field.className='ambient-bubbles';field.setAttribute('aria-hidden','true');
      for(let i=0;i<30;i++){
        const bubble=document.createElement('span');
        bubble.style.setProperty('--x',(2+(i*37)%96)+'%');
        bubble.style.setProperty('--size',(9+(i*13)%28)+'px');
        bubble.style.setProperty('--duration',(8+(i%8)*1.7)+'s');
        bubble.style.setProperty('--delay',(-i*.72)+'s');
        field.appendChild(bubble);
      }
      hero.prepend(field);
    }
    const portrait=document.querySelector('.portrait');
    if(portrait&&window.matchMedia('(pointer:fine)').matches){
      page.addEventListener('pointermove',e=>{
        const r=portrait.getBoundingClientRect();
        const dx=(e.clientX-(r.left+r.width/2))/r.width;
        const dy=(e.clientY-(r.top+r.height/2))/r.height;
        portrait.style.setProperty('--tilt-x',(Math.max(-1,Math.min(1,dy))*-3)+'deg');
        portrait.style.setProperty('--tilt-y',(Math.max(-1,Math.min(1,dx))*3)+'deg');
      },{passive:true});
    }
  }
  const path=location.pathname.split('/').pop()||'index.html';
  const kind=path.replace('.html','');
  if(document.querySelector('.page-hero'))page.classList.add('page-'+kind);
  if(page.classList.contains('page-contact')){
    const area=document.querySelector('.page-content');
    if(area){
      const field=document.createElement('div');field.className='contact-orbs';field.setAttribute('aria-hidden','true');
      for(let i=0;i<20;i++){
        const orb=document.createElement('span');
        orb.style.left=(3+(i*17)%94)+'%';orb.style.top=(3+(i*29)%92)+'%';
        const size=8+(i%5)*9;orb.style.width=size+'px';orb.style.height=size+'px';
        orb.style.animationDuration=(6+(i%6))+'s';orb.style.animationDelay=(-i*.35)+'s';
        field.appendChild(orb);
      }
      area.prepend(field);
    }
  }
  const animated=[...document.querySelectorAll('.content-card,.grid-cards,.page-content>p,.home-note .note-grid>*')];
  animated.forEach((el,i)=>{el.classList.add('js-reveal');el.style.setProperty('--reveal-delay',(i%5)*110+'ms')});
  if('IntersectionObserver'in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
    }),{threshold:.08,rootMargin:'0px 0px -25px 0px'});
    animated.forEach(el=>observer.observe(el));
  } else animated.forEach(el=>el.classList.add('is-visible'));
  if(page.classList.contains('page-projets')&&window.matchMedia('(pointer:fine)').matches){
    document.querySelectorAll('.content-card').forEach(card=>{
      card.addEventListener('pointermove',e=>{
        const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;
        card.style.setProperty('--rx',(-y*4)+'deg');card.style.setProperty('--ry',(x*5)+'deg');
      });
      card.addEventListener('pointerleave',()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg')});
    });
  }
})();