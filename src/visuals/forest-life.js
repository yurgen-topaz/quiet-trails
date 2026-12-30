import {supported} from '../scenes/forest-layout.js';
export function setupForestLife(scene,width){
 const g=scene.add.graphics().setDepth(5);
 const plants=[];
 for(let x=45;x<width;x+=61)if(supported(x,8,8))plants.push(x);
 let elapsed=0,frame=0;
 return (delta,light)=>{
 elapsed+=delta;frame+=delta;if(frame<50)return;frame%=50;
 const t=elapsed/1000,c=scene.cameras.main,v=c.worldView;
 g.clear();
 for(const x of plants){if(x<v.x-20||x>v.right+20)continue;
 const sway=Math.sin(t*1.6+x*.07)*3;
 g.lineStyle(2,0x71924f,.85);g.beginPath();g.moveTo(x,459);g.lineTo(x+sway,449);g.lineTo(x+sway+2,445);g.strokePath();}
 const night=Math.max(0,Math.min(1,(light.darkness-.08)/.25));
 if(night<.01)return;
 for(let i=0;i<Math.ceil(width/85);i++){
 const base=40+i*85;if(base<v.x-45||base>v.right+45)continue;
 const x=base+Math.sin(t*.7+i*2.1)*25,y=345+Math.sin(i*3.7)*65+Math.cos(t*.9+i)*16;
 const a=night*(.35+.65*(.5+.5*Math.sin(t*2+i*1.9)));
 g.fillStyle(0xffdf83,a*.32);g.fillCircle(x,y,8);
 g.fillStyle(0xffe9a1,a);g.fillRect(Math.round(x),Math.round(y),4,4);
 }
 };
}
