import {W,H} from './pages.js';
export class ArtRenderer{
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.page=null;this.parts=[];this.scale=1;}
 setPage(page){this.page=page;this.parts=page.parts.map(p=>{const raw=new Path2D(p.d),path=new Path2D();if(p.m)path.addPath(raw,new DOMMatrix(p.m));else path.addPath(raw);return {...p,path};});}
 hit(x,y){for(let i=this.parts.length-1;i>=0;i--){const p=this.parts[i];if(!p.ink&&this.ctx.isPointInPath(p.path,x,y))return p;}return null;}
 render(actions=[],pending=null,preview=false){this.draw(this.ctx,this.canvas.width/W,[...actions,...(pending?[pending]:[])],preview);}
 draw(ctx,scale,actions,preview=false){
  ctx.save();ctx.setTransform(scale,0,0,scale,0,0);ctx.fillStyle='#ffffff';ctx.fillRect(0,0,W,H);
  const lastClear=actions.findLastIndex(a=>a.type==='clear');actions=actions.slice(lastClear+1);
  const map=new Map();for(const a of actions){if(a.region){if(!map.has(a.region))map.set(a.region,[]);map.get(a.region).push(a);}}
  for(const p of this.parts){
   if(p.ink){ctx.save();ctx.strokeStyle='#37314b';ctx.lineWidth=p.width||3.5;ctx.lineJoin=ctx.lineCap='round';if(p.solid){ctx.fillStyle=p.solid;ctx.fill(p.path);}else ctx.stroke(p.path);ctx.restore();continue;}
   ctx.save();ctx.clip(p.path);ctx.fillStyle=preview?p.color:'#ffffff';ctx.fillRect(0,0,W,H);
   for(const a of map.get(p.id)||[]){
    if(a.type==='fill'){ctx.fillStyle=a.color;ctx.fillRect(0,0,W,H);}
    else this.stroke(ctx,a);
   }
   ctx.restore();
   ctx.strokeStyle='#37314b';ctx.lineJoin=ctx.lineCap='round';ctx.lineWidth=p.m?3.4*Math.max(.8,p.m[0]):3.4;ctx.stroke(p.path);
  }
  for(const a of actions)if(a.type==='stamp')this.stamp(ctx,a);
  ctx.restore();
 }
 stroke(ctx,a){
  const pts=a.points;if(!pts?.length)return;
  ctx.save();ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=ctx.fillStyle=a.type==='eraser'?'#ffffff':a.color;ctx.lineWidth=a.size;
  if(a.type==='glitter'){
   for(let i=0;i<pts.length;i++){
    const [x,y]=pts[i];for(let j=0;j<5;j++){let n=Math.sin(x*12.9898+y*78.233+j*51.3)*43758.5453,n2=Math.sin(x*4.15+y*6.2+j*72)*23741.13;const xx=x+((n-Math.floor(n))-.5)*a.size,yy=y+((n2-Math.floor(n2))-.5)*a.size,r=1.1+(j%3)*.65;ctx.globalAlpha=.55+(j%2)*.4;ctx.fillStyle=j===0?'#fff4bd':a.color;ctx.beginPath();ctx.arc(xx,yy,r,0,Math.PI*2);ctx.fill();if(j===1){ctx.strokeStyle='#ffffff';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(xx-2.4,yy);ctx.lineTo(xx+2.4,yy);ctx.moveTo(xx,yy-2.4);ctx.lineTo(xx,yy+2.4);ctx.stroke();}}
   }
  }else{
   ctx.globalAlpha=a.type==='crayon'?.48:1;ctx.beginPath();ctx.moveTo(...pts[0]);if(pts.length===1){ctx.arc(pts[0][0],pts[0][1],a.size/2,0,Math.PI*2);ctx.fill();}else{for(let i=1;i<pts.length;i++)ctx.lineTo(...pts[i]);ctx.stroke();}
   if(a.type==='crayon'){
    ctx.globalAlpha=.15;ctx.strokeStyle='#ffffff';ctx.lineWidth=1.1;for(let i=0;i<pts.length;i+=2){const[x,y]=pts[i];ctx.beginPath();ctx.moveTo(x-a.size*.35,y-2);ctx.lineTo(x+a.size*.3,y+3);ctx.stroke();}
   }
  }ctx.restore();
 }
 stamp(ctx,a){
  ctx.save();ctx.translate(a.x,a.y);const r=a.size/2;ctx.fillStyle=a.color;ctx.strokeStyle='#ffffff';ctx.lineWidth=2.5;ctx.beginPath();
  if(a.stamp==='heart'){ctx.moveTo(0,r*.8);ctx.bezierCurveTo(-r*1.7,-r*.2,-r*.7,-r*1.5,0,-r*.5);ctx.bezierCurveTo(r*.7,-r*1.5,r*1.7,-r*.2,0,r*.8);}
  else if(a.stamp==='flower'){for(let i=0;i<5;i++){let a=i*Math.PI*2/5;ctx.ellipse(Math.cos(a)*r*.55,Math.sin(a)*r*.55,r*.49,r*.49,0,0,Math.PI*2);}}
  else{for(let i=0;i<10;i++){let aa=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;ctx[i?'lineTo':'moveTo'](Math.cos(aa)*rr,Math.sin(aa)*rr);}}
  ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
 }
 thumbnail(actions){const c=document.createElement('canvas');c.width=450;c.height=340;this.draw(c.getContext('2d'),.5,actions);return c.toDataURL('image/webp',.75);}
 async export(actions){const c=document.createElement('canvas');c.width=1800;c.height=1360;this.draw(c.getContext('2d'),2,actions);const ctx=c.getContext('2d');ctx.fillStyle='#635778';ctx.font='600 21px sans-serif';ctx.textAlign='right';ctx.fillText('ALSAKAKER · Color & Wonder',1720,1320);return new Promise(resolve=>c.toBlob(resolve,'image/png'));}
}
