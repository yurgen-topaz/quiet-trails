import {SECRET_FINDS,findArt} from './collection.js';
import {load,save} from './save.js';
export function setupSecret(scene,location){
 const [id,,x,y]=SECRET_FINDS[location];
 const grove=location==='grove';
 const cover=scene.add.graphics().setDepth(12);
 const hint=scene.add.text(x,385,'',{fontSize:'14px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:4,y:2}}).setOrigin(.5).setDepth(13);
 findArt(scene);
 const reward=scene.add.image(x,y,'secret').setDepth(11);
 let opened=load().finds.includes(id);
 function draw(){cover.clear();reward.setVisible(!opened);if(opened)return;cover.fillStyle(grove?0x527b50:0x56647b);for(let i=0;i<5;i++)cover.fillEllipse(x-24+i*12,438-i%2*8,26,38);}
 draw();
 return (sprite,action,grounded)=>{
 const near=grounded&&Math.abs(sprite.x-x)<55;
 hint.setText(opened?'':grove?'✦ Осмотреть заросли':'✦ Осмотреть камни').setVisible(near&&!opened);
 if(!near||!action||opened)return false;
 const d=load();if(!d.finds.includes(id))d.finds.push(id);
 if(!save(d)){document.getElementById('message').textContent='Сохранение недоступно';return true;}
 opened=true;draw();hint.setVisible(false);
 document.getElementById('message').textContent=grove?'Открыта скрытая тропа · секрет найден':'Открыт каменный тайник · секрет найден';
 return true;
 };
}
