(()=>{
  const canvas=document.getElementById('particles');
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  let particles=[];
  function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);particles=Array.from({length:Math.min(100,Math.floor(innerWidth/12))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.5+.25,s:Math.random()*.35+.08,a:Math.random()*.6+.15,h:Math.random()>.5?190:265}));}
  function animate(){ctx.clearRect(0,0,innerWidth,innerHeight);for(const p of particles){p.y-=p.s;if(p.y< -5){p.y=innerHeight+5;p.x=Math.random()*innerWidth;}ctx.beginPath();ctx.fillStyle=`hsla(${p.h},100%,75%,${p.a})`;ctx.shadowBlur=10;ctx.shadowColor=`hsla(${p.h},100%,65%,.7)`;ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}requestAnimationFrame(animate);}
  addEventListener('resize',resize);resize();animate();
})();
