import {REGIONAL_FINDS,TYPES,findArt} from './collection.js';
import {load,save} from './save.js';
export function setupRegionalFinds(scene,location,player){
 findArt(scene);const group=scene.physics.add.staticGroup(),data=load();
 for(const [id,type,x,y] of REGIONAL_FINDS[location]){
 if(data.finds.includes(id))continue;
 const item=group.create(x,y,type);item.findId=id;item.findType=type;
 }
 scene.physics.add.overlap(player.sprite,group,(_,item)=>{
 if(!item.active)return;
 const d=load(),id=item.findId,type=item.findType;
 if(!d.finds.includes(id))d.finds.push(id);
 item.destroy();const ok=save(d);
 document.getElementById('message').textContent=TYPES[type]+' +1'+(ok?'':' · не сохранено');
 });
}
