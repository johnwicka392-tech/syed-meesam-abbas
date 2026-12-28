'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement, nav=$('#nav'), menu=$('#menu-toggle');
const useIcon=(el,name)=>el.querySelector('use').setAttribute('href','#'+name);
function theme(dark){
 root.dataset.theme=dark?'dark':'light';
 useIcon($('#theme'),dark?'sun':'moon');
 $('#theme').setAttribute('aria-label','Switch to '+(dark?'light':'dark')+' theme');
 $('meta[name="theme-color"]').content=dark?'#161614':'#faf8f3';
}
theme(root.dataset.theme==='dark');
$('#theme').onclick=()=>{theme(root.dataset.theme!=='dark');try{localStorage.setItem('meesam-color',root.dataset.theme)}catch{}};
function menuOpen(open){
 nav.classList.toggle('expanded',open);menu.setAttribute('aria-expanded',String(open));useIcon(menu,open?'cross':'menu')
}
menu.onclick=()=>menuOpen(!nav.classList.contains('expanded'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))menuOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuOpen(false)});
const sections=$$('main>section'), links=$$('nav a');
function current(){
 let active=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.34).pop()||sections[0];
 if(innerHeight+scrollY>=root.scrollHeight-4)active=sections.at(-1);
 links.forEach(a=>{if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
current();window.addEventListener('scroll',current,{passive:true});window.addEventListener('resize',current);

// Use real links so projects remain available before JavaScript runs.
const projects=$('#projects'),player=$('#player'),embed=$('#embed');
const clips=$$('#projects .project');
let group=clips, cursor=0;
function populate(filter){
 group=clips.filter(card=>{
  card.hidden=filter!=='All'&&card.dataset.kind!==filter;
  if(card.parentElement?.classList.contains('clip'))card.parentElement.hidden=card.hidden;
  return !card.hidden;
 });
 projects.classList.toggle('single',group.length===1);
 $('#work-title sup').textContent=String(group.length).padStart(2,'0');
}
clips.forEach(card=>card.onclick=event=>{
 if(event.ctrlKey||event.shiftKey||event.metaKey||event.altKey||event.button>0||!player.showModal)return;
 event.preventDefault();
 openClip(group.indexOf(card));
});
$$('#filters button').forEach(btn=>btn.onclick=()=>{
 $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 populate(btn.textContent)
});
populate('All');
function openClip(i){
 stopIntro(true);
 cursor=(i+group.length)%group.length;
 const card=group[cursor];
 const frame=document.createElement('iframe');
 frame.title=card.querySelector('strong').textContent+' – '+card.querySelector('small').textContent;
 frame.src=card.href.replace(/\/view$/,'/preview');
 frame.allow='autoplay; fullscreen; encrypted-media; picture-in-picture';
 frame.allowFullscreen=true;
 frame.referrerPolicy='strict-origin-when-cross-origin';
 player.classList.toggle('land',card.dataset.kind==='Podcast');
 $('#video-title').textContent=frame.title;
 $('#external').href=card.href;
 $('#prev').hidden=$('#next').hidden=group.length<2;
 embed.replaceChildren(frame);
 if(!player.open)player.showModal();
}
$('#prev').onclick=()=>openClip(cursor-1);$('#next').onclick=()=>openClip(cursor+1);
$('#close').onclick=()=>player.close();
player.onclose=()=>embed.replaceChildren();
player.onclick=e=>{if(e.target===player){const b=player.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)player.close()}};
player.onkeydown=e=>{if(group.length>1&&e.key==='ArrowRight')openClip(cursor+1);if(group.length>1&&e.key==='ArrowLeft')openClip(cursor-1)};

const speaker=$('#track'),listen=$('#listen'),portrait=$('#portrait'),model=$('.model'),face=$('#face'),cx=face.getContext('2d'),caption=$('#caption'),wave=$('#wave'),notice=$('#notice');
const roles=[
 {file:'editor',audio:'intro',seconds:13.210,w:1145,h:1374,mouth:[544,468,144,-.053],eyes:[[466,321,86,-.03],[617,313,85,-.06]],alt:'Syed Meesam Abbas wearing studio headphones',
 lines:[[0,"Hey, I’m Syed Meesam Abbas."],[2.33,"I’m a video editor and graphic designer in Lahore."],[5.24,"For five years, I’ve been creating videos,"],[7.9,"motion graphics, and social media campaigns."],[11.06,"Take a look at my work below."]]},
 {file:'camera',audio:'camera',seconds:14.190,w:1199,h:1312,mouth:[579,422,121,-.033],eyes:[[511,290,75,-.04],[646,284,74,-.04]],alt:'Syed Meesam Abbas holding a cinema camera',
 lines:[[0,"Hi, I’m Syed Meesam Abbas."],[2.33,"I handle camera work,"],[3.8,"from lighting a product to filming an interview."],[6.47,"I also work in digital marketing,"],[8.43,"turning that footage into ads for Facebook and Instagram."],[11.57,"Let’s talk about your next project."]]}
];
// Normalized 31.25 millisecond amplitude windows from the two local voice tracks.
const levels=[[0,0,0,9,35,84,98,81,59,49,32,11,0,0,0,0,0,0,0,10,84,99,83,81,85,84,78,99,99,99,82,42,52,71,99,99,99,84,78,66,99,89,75,99,83,40,49,99,94,73,51,30,17,27,57,64,64,43,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,78,99,93,81,99,99,49,43,99,99,67,96,92,92,99,89,86,74,99,99,83,58,99,80,48,86,97,87,84,73,99,84,89,50,50,99,99,99,99,88,27,52,99,67,11,0,21,88,99,74,70,99,99,97,92,83,91,99,95,96,99,99,84,87,93,86,47,54,98,99,81,46,34,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,13,99,99,99,99,54,13,30,99,99,99,99,71,38,62,85,99,99,90,67,50,57,47,71,80,71,22,0,0,0,0,0,0,0,0,13,99,99,66,35,32,26,99,99,99,87,31,25,87,99,99,99,99,99,91,57,99,90,95,77,47,74,99,73,60,84,83,99,88,79,63,47,45,43,54,79,82,56,1,0,0,0,0,35,83,99,99,99,88,73,78,93,99,99,92,62,54,99,99,99,98,68,13,33,67,38,8,5,51,86,76,77,24,0,0,0,0,58,99,99,95,71,88,73,99,99,99,80,88,62,99,99,88,83,99,99,99,84,70,78,95,99,76,30,25,53,89,97,87,76,41,9,53,96,88,84,50,32,31,20,11,26,66,60,46,23,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,12,67,99,99,78,10,44,99,99,82,82,99,71,11,22,70,75,41,57,84,99,93,99,76,65,84,99,99,97,44,3,5,0,63,99,99,95,99,99,69,41,25,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,7,24,99,99,87,66,43,41,13,0,0,0,0,0,0,0,0,82,99,91,83,78,90,76,98,99,99,87,51,57,78,99,99,99,84,77,68,99,80,84,99,68,38,47,99,88,79,56,36,12,30,61,59,58,43,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,76,99,97,95,99,99,99,99,99,99,99,96,50,20,39,88,95,99,87,83,98,99,99,91,95,86,63,84,99,99,88,57,41,14,0,10,11,0,0,0,0,0,0,0,0,0,3,24,95,95,77,87,98,99,99,99,95,79,99,91,81,80,87,31,2,21,99,99,99,99,88,67,91,67,9,1,2,8,38,81,85,29,11,25,99,99,99,90,78,99,99,82,84,91,99,82,74,92,99,88,58,50,99,93,43,18,46,65,89,97,79,42,15,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,37,99,99,99,99,99,99,94,70,78,72,99,99,95,68,65,99,99,99,82,22,26,82,99,91,88,55,81,99,82,46,66,99,72,74,99,99,81,77,88,99,99,99,58,11,40,93,53,68,61,48,36,11,0,0,0,0,0,0,0,0,0,61,53,99,99,99,99,99,94,90,97,64,89,99,79,49,13,13,10,65,99,82,75,99,85,46,55,86,95,81,49,65,90,96,90,95,92,82,53,38,82,67,15,32,99,99,31,12,21,99,99,99,78,87,83,21,0,43,99,62,12,25,59,94,87,84,88,89,83,70,54,16,81,65,36,37,84,99,91,77,52,46,19,7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,35,95,99,99,63,19,61,42,0,60,62,99,99,99,99,55,14,41,99,64,60,99,98,90,47,23,55,92,97,93,88,99,99,99,37,28,77,44,0,0,0,32,99,99,99,93,54,61,77,99,84,43,2,0,0,0,21,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]];
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let role=0,anim,blinkTimer,blinkAt=0,opening=0,lastStep=0;
const portraits={"editor":"syed-meesam-abbas-video-editor.webp","camera":"syed-meesam-abbas-videographer.webp"};
for(let k=0;k<33;k++){
 const bar=document.createElement('b');
 bar.style.setProperty('--h',(3+Math.round(15*(.5+.5*Math.sin(k*2.42))*(.7+.3*Math.sin(k*.55))))+'px');
 bar.style.setProperty('--delay',(-k*.17)+'s');wave.append(bar)
}
function syncCanvas(){face.width=roles[role].w;face.height=roles[role].h}
const fmt=n=>'0:'+String(Math.max(0,Math.round(n))).padStart(2,'0');
function refreshAudio(){
 const playing=!speaker.paused, active=speaker.currentTime>.01&&!speaker.ended;
 const label=playing?'Pause':active?'Resume':'Play intro';
 listen.querySelector('strong').textContent=label;
 listen.setAttribute('aria-label',label==='Play intro'?'Play introduction':label+' introduction');
 useIcon(listen,playing?'pause':'play');wave.classList.toggle('on',playing);
 $('#time').textContent=fmt(roles[role].seconds-(active?speaker.currentTime:0));
 caption.hidden=!playing;
}
function stopIntro(reset=false){
 speaker.pause();
 if(reset)speaker.currentTime=0;
 opening=0;caption.hidden=true;refreshAudio();drawFace(0,0);
}
function drawFace(op,blink){
 const r=roles[role];cx.clearRect(0,0,r.w,r.h);
 if(op>.025){
  const [x,y,w,a]=r.mouth;
  cx.save();cx.translate(x,y);cx.rotate(a);
  const half=w*(.47-.07*op),down=33*op,up=op*6;
  // Jaw opening and lip contour, with the upper teeth staying anchored.
  cx.beginPath();cx.moveTo(-half,0);
  cx.bezierCurveTo(-half*.5,-up-1,-half*.22,-up,0,-up+1.4);
  cx.bezierCurveTo(half*.33,-up-2,half*.73,-up,half,0);
  cx.bezierCurveTo(half*.55,down*1.33,-half*.55,down*1.33,-half,0);
  const shade=cx.createLinearGradient(0,-up,0,down+1);
  shade.addColorStop(0,'#2c0f0a');shade.addColorStop(.6,'#401312');shade.addColorStop(1,'#853933');
  cx.fillStyle=shade;cx.fill();cx.clip();
  const teeth=cx.createLinearGradient(0,-up,0,9);
  teeth.addColorStop(0,'#bb8170');teeth.addColorStop(.58,'#fff3df');teeth.addColorStop(1,'#e5c6b4');
  cx.fillStyle=teeth;cx.beginPath();cx.ellipse(0,-6,half*.82,5+8*Math.min(1,op*2.5),0,0,Math.PI*2);cx.fill();
  cx.fillStyle='#b7524e';cx.beginPath();cx.ellipse(1,down*1.17,half*.62,down*.46,0,0,Math.PI*2);cx.fill();
  const vignette=cx.createLinearGradient(-half,0,half,0);
  for(const [p,c] of [[0,'#310d07'],[.33,'#370e0600'],[.67,'#310b0300'],[1,'#290c07']])vignette.addColorStop(p,c);
  cx.fillStyle=vignette;cx.fillRect(-half,-20,w,70);cx.restore()
 }
 if(blink>.025){
  for(const [x,y,w,a] of r.eyes){
   cx.save();cx.translate(x,y);cx.rotate(a);
   const h=w*.24,edge=-h+2*h*blink;
   const lid=cx.createLinearGradient(0,-h,0,h);
   lid.addColorStop(0,'#773219');lid.addColorStop(.45,'#c7764c');lid.addColorStop(.9,'#d88356');lid.addColorStop(1,'#8d3f27');
   cx.beginPath();cx.moveTo(-w*.55,1);cx.quadraticCurveTo(-w*.08,-h*2.23,w*.53,-.5);cx.quadraticCurveTo(0,edge*1.8,-w*.55,1);cx.fillStyle=lid;cx.globalAlpha=Math.min(blink*3,1);cx.fill();
   cx.beginPath();cx.moveTo(-w*.55,1);cx.quadraticCurveTo(0,edge*1.8,w*.53,-.5);cx.lineWidth=4;cx.strokeStyle='#3f190f';cx.stroke();cx.restore()
  }
 }
}
function tick(now){
 cancelAnimationFrame(anim);
 const t=speaker.currentTime, r=roles[role];
 const fraction=blinkAt?(now-blinkAt)/152:2;
 const blink=fraction>=0&&fraction<1?Math.sin(fraction*Math.PI):0;
 if(!speaker.paused){
  const index=t*32,i=Math.floor(index),arr=levels[role];
  const level=((arr[i]||0)*(1-index+i)+(arr[i+1]||0)*(index-i))/100;
  opening+=(level-opening)*Math.min(1,(now-lastStep)/37);
  const line=r.lines.filter(c=>c[0]<=t).at(-1)?.[1]||'';
  if(caption.textContent!==line)caption.textContent=line;
  $('#time').textContent=fmt(r.seconds-t);
  Array.from(wave.children).forEach((b,j)=>b.classList.toggle('heard',j/33<t/r.seconds))
 }else opening=0;
 lastStep=now;drawFace(opening,blink);
 if(!speaker.paused||fraction<1)anim=requestAnimationFrame(tick)
}
function cueBlink(){
 clearTimeout(blinkTimer);
 blinkTimer=setTimeout(()=>{if(!motion.matches&&!document.hidden){blinkAt=performance.now();tick(blinkAt)}cueBlink()},3400+Math.random()*3400)
}
listen.onclick=async()=>{
 if(!speaker.paused){stopIntro();return}
 if(speaker.ended)speaker.currentTime=0;
 try{await speaker.play()}catch(err){if(err.name!=='AbortError'){caption.textContent='Audio unavailable. Select Play intro to retry.';caption.hidden=false}}
};
speaker.onplay=()=>{refreshAudio();tick(performance.now())};
speaker.onpause=()=>{refreshAudio();drawFace(0,0)};
speaker.onended=()=>stopIntro(true);
$('#change').onclick=()=>{
 stopIntro(true);role=1-role;
 const next=roles[role];
 portrait.width=next.w;portrait.height=next.h;portrait.src=portraits[next.file];portrait.alt=next.alt;model.classList.toggle('cam',role===1);
 speaker.src=next.audio+'.wav';speaker.load();syncCanvas();refreshAudio();
 notice.textContent=(role?'Camera':'Editor')+' avatar selected. Press Play intro to hear me.';
 if(!motion.matches)model.animate([{opacity:.3,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:380,easing:'ease-out'})
};
syncCanvas();refreshAudio();cueBlink();
$('#brief').onsubmit=e=>{
 e.preventDefault();
 const f=new FormData(e.target),name=f.get('name').trim(),message=f.get('message').trim();
 if(!name||!message){$('#draft').textContent='Enter your name and a short message.';return}
 const body=encodeURIComponent('Hi Meesam,\n\n'+message+'\n\n'+name);
 const whatsapp=e.submitter?.value==='whatsapp';
 const href=whatsapp?'https://wa.me/923065076814?text='+body:'mailto:syedmeesamabbas10@gmail.com?subject='+encodeURIComponent('Project enquiry from '+name)+'&body='+body;
 if(whatsapp)window.open(href,'_blank','noopener,noreferrer');else location.href=href;
 $('#draft').textContent='Finish sending in '+(whatsapp?'WhatsApp.':'your email app. You can also use the address shown here.')
};


// Use the same embedded artwork for the gallery, detail view and offline edition.
const artCards=$$('.art'), artViewer=$('#art-viewer'), artFilter=$('#brand-filter');
const artZoom=$('#art-zoom'),artFrame=$('#art-preview'),artImage=$('#large-art');
let gallery=artCards,selected=0;
artFilter.onchange=()=>{
 const chosen=artFilter.value;
 gallery=artCards.filter(item=>{
  item.hidden=chosen!=='all' && item.dataset.brand!==chosen;
  return !item.hidden;
 });
 $('#design-title sup').textContent=String(gallery.length).padStart(2,'0');
 $('#art-grid').classList.toggle('filtered',chosen!=='all')
};
function setZoom(on){
 artZoom.setAttribute('aria-pressed',String(on));
 artZoom.setAttribute('aria-label',on?'Zoom out':'Zoom in');
 artFrame.scrollTop=on?(artFrame.scrollHeight-artFrame.clientHeight)/2:0;
 artFrame.scrollLeft=on?(artFrame.scrollWidth-artFrame.clientWidth)/2:0
}
function showDesign(n){
 stopIntro(true);
 selected=(n+gallery.length)%gallery.length;
 const item=gallery[selected], photo=item.querySelector('img'),link=item.querySelector('a');
 $('#art-title').textContent=item.querySelector('strong').textContent;
 $('#art-brand').textContent=link.textContent+' · '+(selected+1)+' / '+gallery.length;
 $('#art-original').href=link.href;
 artImage.alt=photo.alt;artImage.src=photo.dataset.full||photo.src;
 if(!artViewer.open)artViewer.showModal();
 setZoom(false)
}
artCards.forEach(card=>card.querySelector('button').onclick=()=>showDesign(gallery.indexOf(card)));
artZoom.onclick=()=>setZoom(artZoom.getAttribute('aria-pressed')!=='true');
$('#art-prev').onclick=()=>showDesign(selected-1);
$('#art-next').onclick=()=>showDesign(selected+1);
$('#art-close').onclick=()=>artViewer.close();
artViewer.onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();showDesign(selected+(e.key==='ArrowLeft'?-1:1))
 }
};
artViewer.onclick=e=>{
 if(e.target!==artViewer)return;
 const b=artViewer.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)artViewer.close()
};


