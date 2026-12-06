(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intro=document.getElementById('intro');
  const video=document.getElementById('introVideo');
  const skip=document.getElementById('skipIntro');
  let introTimer=null,finished=false;

  function closeIntro(){
    if(finished)return;
    finished=true;
    clearTimeout(introTimer);
    if(video){
      video.pause();
      video.currentTime=0;
    }
    intro?.classList.add('done');
  }

  function enableIntroSound(){
    document.removeEventListener('pointerdown',enableIntroSound);
    document.removeEventListener('keydown',enableIntroSound);
    if(!intro||finished||!video||intro.classList.contains('done'))return;
    video.muted=false;
    video.defaultMuted=false;
    video.volume=1;
    const playback=video.play();
    if(playback&&typeof playback.catch==='function')playback.catch(()=>{});
  }

  if(intro){
    // Le premier geste du visiteur autorise le navigateur à activer le son.
    // Aucun bouton « Activer le son » n'est ajouté.
    document.addEventListener('pointerdown',enableIntroSound);
    document.addEventListener('keydown',enableIntroSound);
    skip?.addEventListener('click',closeIntro);
    video?.addEventListener('ended',closeIntro,{once:true});
    video?.addEventListener('error',closeIntro,{once:true});

    if(video){
      video.playsInline=true;
      video.muted=false;
      video.defaultMuted=false;
      video.volume=1;

      const soundAutoplay=video.play();
      if(soundAutoplay&&typeof soundAutoplay.catch==='function'){
        soundAutoplay.catch(async()=>{
          // Les navigateurs peuvent bloquer l’autoplay sonore.
          // On démarre alors automatiquement la vidéo en muet, sans bouton.
          video.muted=true;
          video.defaultMuted=true;
          try{
            await video.play();
          }catch(error){
            closeIntro();
          }
        });
      }
    }

    introTimer=window.setTimeout(closeIntro,18000);
  }else if(intro){
    intro.classList.add('done');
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