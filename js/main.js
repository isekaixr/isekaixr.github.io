const canvas=document.getElementById('particles');
const ctx=canvas.getContext('2d');
let particles=[];
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);particles=Array.from({length:Math.min(100,Math.floor(innerWidth/12))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.5+.25,s:Math.random()*.35+.08,a:Math.random()*.6+.15,h:Math.random()>.5?190:265}));}
function animate(){ctx.clearRect(0,0,innerWidth,innerHeight);for(const p of particles){p.y-=p.s;if(p.y< -5){p.y=innerHeight+5;p.x=Math.random()*innerWidth;}ctx.beginPath();ctx.fillStyle=`hsla(${p.h},100%,75%,${p.a})`;ctx.shadowBlur=10;ctx.shadowColor=`hsla(${p.h},100%,65%,.7)`;ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}requestAnimationFrame(animate);}
addEventListener('resize',resize);resize();animate();

const landing=document.getElementById('landing');
const inside=document.getElementById('inside');
const flash=document.getElementById('flash');
let transitioning=false;
function enter(){if(transitioning)return;transitioning=true;startAudioFromGesture();playPortalSound();speakFrench("Bienvenue chez Isekaï XR.");document.body.classList.add('entering');flash.classList.add('active');setTimeout(()=>{landing.style.display='none';inside.classList.add('show');inside.setAttribute('aria-hidden','false');window.scrollTo(0,0);document.body.classList.remove('entering');transitioning=false;if(audioEnabled && musicTrack)musicTrack.play().catch(()=>{});},850);}
function back(){playTone(180,.22,'sine',.045,90);closeExpertiseCase();if(musicTrack)musicTrack.pause();inside.classList.remove('show');inside.setAttribute('aria-hidden','true');landing.style.display='flex';window.scrollTo(0,0);}
document.getElementById('enterButton').addEventListener('click',enter);
document.getElementById('enterCta').addEventListener('click',enter);
document.getElementById('backButton').addEventListener('click',back);

// Game-menu navigation: mouse, touch and keyboard
const menuItems=[...document.querySelectorAll('.menu-item')];
const panels=[...document.querySelectorAll('.panel')];
const panelIndex=document.getElementById('panelIndex');
let currentPanel=0;
function selectPanel(index, direction=0){
  index=(index+panels.length)%panels.length;
  if(index===currentPanel && panels[currentPanel].classList.contains('active'))return;
  currentPanel=index;
  if(index!==0)closeExpertiseCase();
  menuItems.forEach((item,i)=>item.classList.toggle('selected',i===index));
  panels.forEach((panel,i)=>panel.classList.toggle('active',i===index));
  panelIndex.textContent=String(index+1).padStart(2,'0');
  updateSwipeHud();
  speakSection(index);
  if(direction!==0){const content=document.querySelector('.game-content');content.classList.remove('swipe-next','swipe-prev');void content.offsetWidth;content.classList.add(direction>0?'swipe-next':'swipe-prev');playNavigationSound(direction);}
}

menuItems.forEach((item,index)=>item.addEventListener('click',()=>selectPanel(index,index>currentPanel?1:-1)));

document.addEventListener('keydown',e=>{
  if(!inside.classList.contains('show'))return;
  const current=menuItems.findIndex(item=>item.classList.contains('selected'));
  if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();const next=(current+1)%menuItems.length;selectPanel(next,1);if(menuItems[next])menuItems[next].focus();}
  if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();const prev=(current-1+menuItems.length)%menuItems.length;selectPanel(prev,-1);if(menuItems[prev])menuItems[prev].focus();}
});

// Shortcuts from the Main Hub cards to the expertise panel
document.querySelectorAll('[data-goto]').forEach(button=>button.addEventListener('click',()=>{const next=Number(button.dataset.goto)-1;selectPanel(next,next>currentPanel?1:-1);}));
document.querySelectorAll('[data-back]').forEach(button=>button.addEventListener('click',back));


// Contact terminal: copy the professional email address.
const copyEmailButton=document.getElementById('copyEmail');
if(copyEmailButton){
  copyEmailButton.addEventListener('click',async()=>{
    const address='contact.isekaixr@gmail.com';
    const status=document.getElementById('copyStatus');
    try{
      await navigator.clipboard.writeText(address);
      status.innerHTML='ADDRESS COPIED <i>●</i>';
    }catch(error){
      const field=document.createElement('textarea');field.value=address;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();
      const copied=document.execCommand('copy');field.remove();
      status.innerHTML=copied?'ADDRESS COPIED <i>●</i>':'COPY NOT AVAILABLE — USE EMAIL LINK';
    }
  });
}


// Tablet-first navigation: swipe left/right to move between the six worlds.
const gameContent=document.querySelector('.game-content');
const dotsHost=document.getElementById('swipeDots');
if(dotsHost){panels.forEach((_,i)=>{const dot=document.createElement('span');dot.className='swipe-dot';dotsHost.appendChild(dot);});}
function updateSwipeHud(){if(dotsHost)[...dotsHost.children].forEach((dot,i)=>dot.classList.toggle('active',i===currentPanel));}
updateSwipeHud();
document.getElementById('prevPanel')?.addEventListener('click',()=>selectPanel(currentPanel-1,-1));
document.getElementById('nextPanel')?.addEventListener('click',()=>selectPanel(currentPanel+1,1));
let pointerStart=null;
gameContent?.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse' && e.button!==0)return;
  if(e.target.closest('button,a,input,textarea,select'))return;
  pointerStart={x:e.clientX,y:e.clientY,id:e.pointerId};
},{passive:true});
gameContent?.addEventListener('pointerup',e=>{
  if(!pointerStart || pointerStart.id!==e.pointerId)return;
  const dx=e.clientX-pointerStart.x,dy=e.clientY-pointerStart.y;pointerStart=null;
  if(Math.abs(dx)>58 && Math.abs(dx)>Math.abs(dy)*1.25){selectPanel(currentPanel+(dx<0?1:-1),dx<0?1:-1);}
},{passive:true});
gameContent?.addEventListener('pointercancel',()=>pointerStart=null);

// Audio experience: a composed 74-second futuristic lo-fi track + French voice announcements.
const musicTrack=document.getElementById('musicTrack');
let audioContext=null,audioEnabled=false;
const audioToggle=document.getElementById('audioToggle');
const sectionVoices=['Expertises','Prototypage','Le studio','Contactez-nous'];
const sectionSpeech=['Expertises','prototipaje','Le studio','Contactez-nous'];
let frenchVoice=null;
function findFrenchVoice(){
  if(!('speechSynthesis' in window))return null;
  const voices=window.speechSynthesis.getVoices();
  return voices.find(v=>/^fr-BE/i.test(v.lang)) || voices.find(v=>/^fr-FR/i.test(v.lang)) || voices.find(v=>/^fr/i.test(v.lang)) || null;
}
if('speechSynthesis' in window){
  frenchVoice=findFrenchVoice();
  window.speechSynthesis.addEventListener?.('voiceschanged',()=>{frenchVoice=findFrenchVoice();});
}
function speakFrench(message){
  if(!audioEnabled || !('speechSynthesis' in window))return;
  window.speechSynthesis.cancel();
  const say=()=>{
    frenchVoice=findFrenchVoice()||frenchVoice;
    const utterance=new SpeechSynthesisUtterance(message);
    utterance.lang=frenchVoice?.lang || 'fr-FR';
    if(frenchVoice)utterance.voice=frenchVoice;
    utterance.rate=.91;
    utterance.pitch=.96;
    utterance.volume=.9;
    window.speechSynthesis.speak(utterance);
  };
  if(!frenchVoice && window.speechSynthesis.getVoices().length===0){
    let spoken=false;
    const speakOnce=()=>{if(spoken)return;spoken=true;say();};
    window.speechSynthesis.addEventListener('voiceschanged',speakOnce,{once:true});
    setTimeout(speakOnce,500);
  }else say();
}
function speakSection(index){
  speakFrench(sectionSpeech[index] || 'Navigation');
}
function getAudio(){
  const AudioCtx=window.AudioContext||window.webkitAudioContext;
  if(!AudioCtx)return null;
  if(!audioContext)audioContext=new AudioCtx();
  if(audioContext.state==='suspended')audioContext.resume();
  return audioContext;
}
function startAudioFromGesture(){getAudio();setAudioEnabled(true);}
function setAudioEnabled(enabled){
  audioEnabled=enabled;
  if(audioToggle){
    audioToggle.setAttribute('aria-pressed',String(enabled));
    audioToggle.innerHTML=`<span></span> SON ${enabled?'ON':'OFF'}`;
    audioToggle.setAttribute('aria-label',enabled?'Désactiver le son':'Activer le son');
  }
  if(musicTrack){
    musicTrack.volume=.23;
    if(enabled)musicTrack.play().catch(()=>{});
    else if(!enabled)musicTrack.pause();
  }
  if(!enabled && 'speechSynthesis' in window)window.speechSynthesis.cancel();
}
function playTone(freq,duration=.18,type='sine',volume=.04,endFreq=null){
  if(!audioEnabled)return;
  const ac=getAudio();if(!ac)return;
  const osc=ac.createOscillator(),gain=ac.createGain();
  osc.type=type;osc.frequency.setValueAtTime(freq,ac.currentTime);
  if(endFreq)osc.frequency.exponentialRampToValueAtTime(Math.max(1,endFreq),ac.currentTime+duration);
  gain.gain.setValueAtTime(.0001,ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(volume,ac.currentTime+.025);
  gain.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+duration);
  osc.connect(gain);gain.connect(ac.destination);osc.start();osc.stop(ac.currentTime+duration+.03);
}
function playPortalSound(){
  if(!audioEnabled)return;
  playTone(110,.85,'sine',.045,440);
  setTimeout(()=>playTone(330,.55,'triangle',.028,660),130);
  setTimeout(()=>playTone(660,.42,'sine',.018,880),300);
}
function playNavigationSound(direction){
  if(!audioEnabled)return;
  playTone(direction>0?420:520,.12,'sine',.018,direction>0?620:350);
}
audioToggle?.addEventListener('click',()=>{
  if(!audioContext)getAudio();
  setAudioEnabled(!audioEnabled);
  if(audioEnabled){playTone(520,.16,'sine',.025,760);speakFrench('Son activé.');}
});

// Expertises → réalisations inline (sans quitter la page)
const reduceMotion=()=>!!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const expertiseParts=[...document.querySelectorAll('#panel-expertises .expertise-heading, #panel-expertises .world-grid, #panel-expertises .expertise-foot')];
const expertiseCases=[...document.querySelectorAll('#panel-expertises .xp-case')];
let lastCaseLink=null;
function stopCaseMedia(scope){
  scope.querySelectorAll('iframe').forEach(frame=>{if(frame.dataset.src)frame.src='about:blank';});
  scope.querySelectorAll('video').forEach(video=>{video.pause();});
}
function restoreCaseMedia(scope){
  scope.querySelectorAll('iframe').forEach(frame=>{if(frame.dataset.src && frame.getAttribute('src')==='about:blank')frame.src=frame.dataset.src;});
}
expertiseCases.forEach(scope=>scope.querySelectorAll('iframe').forEach(frame=>{frame.dataset.src=frame.getAttribute('src')||frame.src;}));
function closeExpertiseCase(){
  if(!expertiseCases.some(c=>!c.hidden))return;
  expertiseCases.forEach(c=>{if(!c.hidden)stopCaseMedia(c);c.hidden=true;});
  expertiseParts.forEach(el=>{el.hidden=false;});
  if(lastCaseLink){
    const link=lastCaseLink;lastCaseLink=null;
    link.focus({preventScroll:true});
    link.scrollIntoView({block:'nearest',behavior:reduceMotion()?'auto':'smooth'});
  }
}
function openExpertiseCase(id,link){
  const target=document.getElementById(id);if(!target)return;
  lastCaseLink=link||null;
  expertiseCases.forEach(c=>{if(c!==target && !c.hidden)stopCaseMedia(c);c.hidden=c!==target;});
  expertiseParts.forEach(el=>{el.hidden=true;});
  restoreCaseMedia(target);
  const back=target.querySelector('[data-xp-back]');
  if(back)back.focus({preventScroll:true});
  const rect=target.getBoundingClientRect();
  if(rect.top<0||rect.bottom>innerHeight)target.scrollIntoView({block:'start',behavior:reduceMotion()?'auto':'smooth'});
  const video=target.querySelector('video');
  if(video && !reduceMotion())video.play().catch(()=>{});
}
document.querySelectorAll('#panel-expertises [data-case]').forEach(link=>{
  link.addEventListener('click',event=>{event.preventDefault();openExpertiseCase(link.dataset.case,link);});
});
document.querySelectorAll('#panel-expertises [data-xp-back]').forEach(button=>button.addEventListener('click',closeExpertiseCase));
if(location.protocol==='file:')document.querySelectorAll('.xp-yt-note').forEach(note=>{note.hidden=false;});
if(reduceMotion())document.querySelectorAll('.case-media video').forEach(video=>{video.removeAttribute('autoplay');video.pause();});
