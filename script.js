// Mouvement d’ambiance léger : réseau de points derrière le contenu.
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas=document.querySelector('#particles');
const ctx=canvas?.getContext('2d');
if(canvas&&ctx&&!reduceMotion){
 let width=0,height=0,dpr=1;const dots=[];const total=58;
 function resize(){dpr=Math.min(devicePixelRatio||1,2);width=innerWidth;height=innerHeight;canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);dots.length=0;for(let i=0;i<total;i++)dots.push({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:Math.random()*1.4+.5})}
 function render(){ctx.clearRect(0,0,width,height);for(let i=0;i<dots.length;i++){const p=dots[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>width)p.vx*=-1;if(p.y<0||p.y>height)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(76,145,178,.48)';ctx.fill();for(let j=i+1;j<dots.length;j++){const q=dots[j],distance=Math.hypot(p.x-q.x,p.y-q.y);if(distance<120){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(76,145,178,${.11*(1-distance/120)})`;ctx.lineWidth=.7;ctx.stroke()}}}requestAnimationFrame(render)}
 resize();addEventListener('resize',resize);render();
}
const below=document.querySelector('.below');
if(below){if('IntersectionObserver'in window)new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('visible')}),{threshold:.15}).observe(below);else below.classList.add('visible')}
