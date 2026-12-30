import {showRest,endRest} from '../visuals/rest-art.js';
export function setupRegionalRest(scene,location){
 const x=location==='grove'?1320:1120;
 const g=scene.add.graphics();
 if(location==='grove'){
 g.fillStyle(0xc9b18f);g.fillRect(x-55,315,20,145);
 g.fillStyle(0x925951);g.fillEllipse(x-40,315,170,52);
 g.fillStyle(0xe4c6a5);for(let i=0;i<5;i++)g.fillCircle(x-100+i*26,308+i%2*8,5);
 g.fillStyle(0x795b43);
 }else{
 g.fillStyle(0x71c8d8,.12);g.fillCircle(x-55,416,58);
 g.fillStyle(0x71c8d8);g.fillTriangle(x-75,460,x-60,395,x-45,460);
 g.fillStyle(0x64748a);
 }
 g.fillRect(x-35,432,70,10);g.fillRect(x-28,442,10,18);g.fillRect(x+18,442,10,18);
 scene.add.text(x,385,'Отдых · ✦',{fontSize:'14px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:4,y:2}}).setOrigin(.5);
 let pose=null;
 return {
 update(player,controls){
 if(!pose)return false;
 if(controls.action()||controls.held('left')||controls.held('right')||controls.jumpHeld()){
 endRest(player.sprite,pose);pose=null;document.getElementById('message').textContent='';return true;
 }
 player.sprite.setVelocityX(0);return true;
 },
 start(player,action,grounded){
 const s=player.sprite;if(!action||!grounded||Math.abs(s.x-x)>55||s.y<380)return false;
 s.setVelocityX(0);s.setTexture('hero-idle');pose=showRest(scene,s,'bench',x,460);
 document.getElementById('message').textContent='Отдых · ✦ или движение — продолжить';return true;
 }
 };
}
