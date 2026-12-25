'use strict';
const el = id => document.getElementById(id);
const canvas = el('preview'), output = canvas.getContext('2d'), sheet = new Image();
const tile = document.createElement('canvas'), ctx = tile.getContext('2d');
tile.width = tile.height = 768;
const motifs=[], buttons=[];
let selection=0, order=[], active=0;
const mod=(v,m)=>((v%m)+m)%m;
function select(i) {
  selection=i;
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  el('message').textContent='Motif '+(i+1)+' selected';
}
function randomize() {
  order=Array.from({length:25},(_,i)=>i);
  for(let i=24;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
  select(order[0]); render();
}
function grid(){
  const n=+el('count').value, columns=Math.ceil(Math.sqrt(n));
  return {n,columns,rows:Math.ceil(n/columns),r:+el('repeat').value,mode:el('layout').value};
}
function render(){
  if(!motifs.length)return;
  const {n,columns,rows,r,mode}=grid();
  el('times').textContent=r;el('total').textContent=n;
  ctx.clearRect(0,0,768,768);
  const w=768/columns,h=768/rows;
  for(let i=0;i<rows*columns;i++){
    const x=(i%columns)*w,y=Math.floor(i/columns)*h;
    ctx.drawImage(motifs[order[i%n]],x,y,w,h);
  }
  ctx.globalCompositeOperation='source-in';ctx.fillStyle=el('ink').value;ctx.fillRect(0,0,768,768);
  ctx.globalCompositeOperation='destination-over';ctx.fillStyle=el('paper').value;ctx.fillRect(0,0,768,768);
  ctx.globalCompositeOperation='source-over';
  const step=canvas.width/r;
  output.imageSmoothingQuality='high';
  for(let x=0;x<r;x++)for(let y=-1;y<r;y++){
    const mx=mode==='mirror'&&x%2,my=mode==='mirror'&&y%2;
    output.save();output.translate((x+Number(mx))*step,(y+(mode==='drop'&&x%2?.5:0)+Number(!!my))*step);
    output.scale(mx?-1:1,my?-1:1);output.drawImage(tile,0,0,step+.25,step+.25);output.restore();
  }
}
function put(e){
  e.preventDefault();
  const {n,columns,rows,r,mode}=grid(), box=canvas.getBoundingClientRect();
  const x=(e.clientX-box.left)*r/box.width, col=Math.floor(x);
  const y=(e.clientY-box.top)*r/box.height-(mode==='drop'&&col%2?.5:0);
  let u=mod(x,1),v=mod(y,1);
  if(mode==='mirror'&&col%2)u=1-u;
  if(mode==='mirror'&&Math.floor(y)%2)v=1-v;
  active=(Math.min(rows-1,Math.floor(v*rows))*columns+Math.min(columns-1,Math.floor(u*columns)))%n;
  order[active]=selection;render();
}
function save(blob,ext){
  const a=document.createElement('a');a.download='gen-motif.'+ext;a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
}
function reset(){
  el('ink').value='#173b7a';el('paper').value='#fcfaf4';el('layout').value='mirror';
  el('count').value=5;el('repeat').value=3;
  order=Array.from({length:25},(_,i)=>(i*7+4)%25);select(order[0]);render();
}
sheet.onload=()=>{
  for(let i=0;i<25;i++){
    const c=document.createElement('canvas'),g=c.getContext('2d');
    c.width=c.height=280;
    g.drawImage(sheet,(i%5)*sheet.width/5+10,Math.floor(i/5)*sheet.height/5+10,sheet.width/5-20,sheet.height/5-20,0,0,280,280);
    const pixels=g.getImageData(0,0,280,280);
    for(let k=0;k<pixels.data.length;k+=4){pixels.data[k+3]=255-pixels.data[k];pixels.data[k]=23;pixels.data[k+1]=59;pixels.data[k+2]=122;}
    g.putImageData(pixels,0,0);motifs.push(c);
    const b=document.createElement('button');b.draggable=true;b.setAttribute('aria-label','Motif '+(i+1));b.append(c);
    b.onclick=()=>{select(i);order[active]=i;render()};
    b.ondragstart=e=>{select(i);e.dataTransfer.setData('text/plain',String(i))};
    buttons.push(b);el('library').append(b);
  }
  canvas.ondragover=e=>e.preventDefault();canvas.ondrop=canvas.onclick=put;
  for(const id of ['ink','paper','layout','repeat','count'])el(id).oninput=()=>{active=0;render()};
  el('new').onclick=el('shuffle').onclick=randomize;el('reset').onclick=reset;
  el('download').onclick=()=>canvas.toBlob(b=>save(b,'png'));
  el('svg').onclick=()=>{
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1536" height="1536" viewBox="0 0 1536 1536"><image width="1536" height="1536" href="'+canvas.toDataURL()+'"/></svg>';
    save(new Blob([svg],{type:'image/svg+xml'}),'svg');
  };
  reset();
};
sheet.onerror=()=>el('message').textContent='Motifs unavailable. Reload to try again.';
sheet.src='/figma-batch1/gen-motif/raw-15.png';
