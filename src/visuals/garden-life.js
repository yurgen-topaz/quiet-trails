export function setupGardenLife(scene,width){
 const plants=scene.add.graphics().setDepth(3),insects=scene.add.graphics().setDepth(101);
 let elapsed=0,frame=0;
 return (delta,light)=>{
 elapsed+=delta;frame+=delta;if(frame<50)return;frame%=50;
 const t=elapsed/1000,v=scene.cameras.main.worldView;
 const visible=x=>x>=v.x-40&&x<=v.right+40;
 plants.clear();insects.clear();
 for(let x=20;x<width;x+=47){if(!visible(x))continue;const sway=Math.sin(t*1.7+x*.07)*3;plants.lineStyle(2,0x62894e,.9);plants.beginPath();plants.moveTo(x,447);plants.lineTo(x+sway,435);plants.strokePath();plants.fillStyle(0x9db56e);plants.fillEllipse(x+sway+2,436,6,3);}
 const night=Math.max(0,Math.min(1,(light.phase-.35)/.13,(.83-light.phase)/.13));
 for(let i=0;i<Math.ceil(width/125);i++){
 const base=55+i*125;if(!visible(base))continue;
 const x=base+Math.sin(t*.65+i*2.3)*32,y=330+Math.sin(i*3.1)*55+Math.cos(t*1.2+i)*18;
 if(night<.99&&i%2===0){const wing=2+Math.abs(Math.sin(t*13+i))*5;insects.fillStyle(i%4===0?0xf0c678:0xd9b1cf,1-night);insects.fillEllipse(x-wing*.45,y,wing,6);insects.fillEllipse(x+wing*.45,y,wing,6);insects.fillStyle(0x65523d,1-night);insects.fillRect(x-1,y-2,2,5);}
 if(night>.01){const a=night*(.45+.55*(.5+.5*Math.sin(t*2+i)));insects.fillStyle(0xffdb79,a*.22);insects.fillCircle(x,y,7);insects.fillStyle(0xffe9a1,a);insects.fillRect(Math.round(x),Math.round(y),3,3);}
 }
 };
}
