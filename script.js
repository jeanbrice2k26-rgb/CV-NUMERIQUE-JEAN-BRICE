(()=> {
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intro=document.getElementById('intro');
  const skip=document.getElementById('skipIntro');
  const soundButton=document.getElementById('introSound');
  const narration=document.getElementById('introNarration');
  const music=document.getElementById('introMusic');
  const caption=document.getElementById('introCaption');
  let introTimer=null,captionTimer=null,finished=false;
  const captions=[
    [0,3000,'Bienvenue dans mon univers numérique.'],
    [3000,7000,'Découvrez mon parcours, mes compétences et ma passion pour les nouvelles technologies.'],
    [7000,10000,'Je suis étudiant en BTS SIO, option SISR.'],
    [10000,15000,'Bienvenue dans mon CV numérique.']
  ];
  function stopAudio(){[narration,music].forEach(a=>{if(a){a.pause();try{a.currentTime=0}catch(e){}}});if(soundButton){soundButton.textContent='Activer le son';soundButton.setAttribute('aria-pressed','false')}}
  function closeIntro(){if(finished)return;finished=true;clearTimeout(introTimer);clearInterval(captionTimer);stopAudio();if(intro){intro.classList.add('done');intro.setAttribute('aria-hidden','true')}sessionStorage.setItem('emeraldIntroSeen','1')}
  function setCaption(ms){if(!caption)return;const item=captions.find(x=>ms>=x[0]&&ms<x[1]);caption.textContent=item?item[2]:''}
  if(intro){
    const alreadySeen=sessionStorage.getItem('emeraldIntroSeen')==='1';
    if(reduced||alreadySeen)closeIntro();
    else{
      const field=intro.querySelector('.particles');
      if(field){for(let i=0;i<64;i++){const p=document.createElement('span');p.style.setProperty('--px',(2+(i*43)%96)+'%');p.style.setProperty('--py',(5+(i*29)%88)+'%');p.style.setProperty('--ps',(2+(i%4)*1.2)+'px');p.style.setProperty('--pd',(3.5+(i%8)*.8)+'s');p.style.setProperty('--pdelay',(-i*.31)+'s');p.style.setProperty('--px-drift',(((i%7)-3)*13)+'px');field.appendChild(p)}}
      setCaption(0);captionTimer=window.setInterval(()=>{if(!finished){const elapsed=narration&&!narration.paused?narration.currentTime*1000:performance.now()-introStart;setCaption(Math.min(14999,elapsed))}},100);
      const introStart=performance.now();
      skip?.addEventListener('click',closeIntro);
      soundButton?.addEventListener('click',async()=>{
        if(finished)return;
        if(!narration||!music){soundButton.textContent='Audio indisponible';return}
        try{
          music.volume=.16;narration.volume=1;
          narration.currentTime=0;music.currentTime=0;
          await Promise.all([narration.play(),music.play()]);
          soundButton.textContent='Désactiver le son';soundButton.setAttribute('aria-pressed','true');
        }catch(e){stopAudio();soundButton.textContent='Voix IA à ajouter';soundButton.setAttribute('aria-pressed','false')}
      });
      [narration,music].forEach(a=>a?.addEventListener('error',()=>{if(soundButton)soundButton.textContent='Voix IA à ajouter'}));
      introTimer=window.setTimeout(closeIntro,15000);
    }
  }
  document.querySelectorAll('[data-replay-intro]').forEach(btn=>btn.addEventListener('click',()=>{sessionStorage.removeItem('emeraldIntroSeen');location.href='index.html?replayIntro=1'}));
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