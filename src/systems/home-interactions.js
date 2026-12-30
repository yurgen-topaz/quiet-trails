import {showRest,endRest} from '../visuals/rest-art.js';
import {load} from './save.js';
import {counts,TYPES} from './collection.js';
export const SPOTS=[{x:190,id:'bed',hint:'Отдохнуть'},{x:343,id:'lamp',hint:'Переключить свет'},{x:1465,id:'cook',hint:'Приготовить еду'},{x:1780,id:'tea',hint:'Сесть за стол'},{x:2085,id:'chest',hint:'Открыть сундук'}];
export function nearbySpot(x){return SPOTS.find(s=>Math.abs(s.x-x)<65);}
export function setupHomeInteractions(scene){
 const shade=scene.add.rectangle(0,0,1,1,0x28334b).setOrigin(0).setScrollFactor(0).setDepth(100).setAlpha(0);
 const hint=scene.add.text(0,0,'',{fontSize:'14px',color:'#fff1d2',backgroundColor:'#594b3d',padding:{x:6,y:3}}).setOrigin(.5).setDepth(101).setVisible(false);
 let resting=false,dark=false,pose=null,atTable=false;
 const message=document.getElementById('message');
 const dining=()=>scene.openDining?.((id,name)=>{message.textContent=name+' · ✦ меню · движение — встать';});
 return {
 before(time,controls,player){if(!resting)return false;const action=controls.action();if(controls.held('left')||controls.held('right')||controls.jumpHeld()||(action&&!atTable)){resting=false;atTable=false;endRest(player.sprite,pose);pose=null;message.textContent='';return false;}player.sprite.setVelocityX(0);if(action&&atTable)dining();return true;},
 update(time,s,grounded,action){
 const c=scene.cameras.main;shade.setPosition(c.width/2-c.width/(2*c.zoom),c.height/2-c.height/(2*c.zoom)).setSize(c.width/c.zoom,c.height/c.zoom);
 const spot=grounded?nearbySpot(s.x):undefined;
 hint.setVisible(!!spot&&!resting);if(spot)hint.setPosition(s.x,s.y-60).setText('✦ '+spot.hint);
 if(!action||!spot||resting)return;
 if(spot.id==='tea'){resting=true;atTable=true;s.setVelocityX(0);s.setTexture('hero-idle');pose=showRest(scene,s,'tea',1675,460);hint.setVisible(false);message.textContent='За столом · ✦ меню · движение — встать';dining();return;}
 if(spot.id==='bed'){resting=true;s.setVelocityX(0);s.setTexture('hero-idle');pose=showRest(scene,s,spot.id,spot.id==='bed'?150:1675,spot.id==='bed'?398:460);message.textContent=(spot.id==='bed'?'Отдых на кровати':'Чаепитие')+' · ✦ или движение — продолжить';}
 if(spot.id==='lamp'){dark=!dark;shade.setAlpha(dark ? 0.28 : 0);message.textContent=dark?'Приглушённый свет':'Свет включён';}
 if(spot.id==='cook'){scene.openKitchen?.();}
 if(spot.id==='chest'){scene.openChest?.();}
 }
 };
}
