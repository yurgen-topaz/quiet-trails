import {setupGardenLife} from '../visuals/garden-life.js';
import {setupDaylight} from '../systems/daylight.js';
import {gardenArt} from '../visuals/garden-art.js';
import {Player} from '../entities/player.js';
import {Controls} from '../input/controls.js';
import {animateHero} from '../visuals/hero-motion.js';
import {setupPause} from '../ui/pause.js';
import {travel} from '../systems/travel.js';
import {plant,growthStage,water,harvest} from '../systems/gardening.js';
import {carried} from '../systems/storage.js';
import {load,save} from '../systems/save.js';
import {LOCATIONS} from '../systems/world-map.js';
const W=LOCATIONS.garden.width;
export const BEDS=[360,580,800,1020];
export class Garden extends Phaser.Scene{
 constructor(){super('Garden');}
 create(data={}){
 this.physics.world.setBounds(0,0,W,900);
 const c=this.cameras.main;c.setBackgroundColor('#b8d2bb').setBounds(0,0,W,540);
 const resize=()=>c.setZoom(Math.max(this.scale.height/540*1.5,this.scale.width/W));resize();this.scale.on('resize',resize);this.events.once('shutdown',()=>this.scale.off('resize',resize));
 const g=this.add.graphics();gardenArt(this,g,W);this.daylight=setupDaylight(this);this.gardenLife=setupGardenLife(this,W);
 const floor=this.add.rectangle(W/2,500,W,80,0x795b43);this.physics.add.existing(floor,true);
 g.fillStyle(0x77964e);g.fillRect(0,460,W,8);
 for(const x of BEDS){g.fillStyle(0x95724f);g.fillRect(x-76,423,152,34);g.fillStyle(0xc4a276);g.fillRect(x-76,423,152,5);g.fillStyle(0x674b36);g.fillRect(x-76,452,152,5);g.fillStyle(0x5d4535);g.fillRect(x-69,429,138,22);for(let i=0;i<6;i++){g.fillStyle(0x816046);g.fillRect(x-62+i*22,433,16,3);}this.add.text(x,367,'Грядка '+(BEDS.indexOf(x)+1),{fontSize:'14px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:4,y:2}}).setOrigin(.5);}
 g.fillStyle(0x6e8790);g.fillRect(1260,400,55,60);g.fillStyle(0x8dc3c9);g.fillEllipse(1287,400,55,14);g.fillStyle(0x435f68);g.fillRect(1257,415,61,5);
 this.add.text(1287,380,'Вода для полива',{fontSize:'14px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:4,y:2}}).setOrigin(.5);
 this.add.text(25,375,'← Дом · ✦',{fontSize:'16px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:5,y:3}});
 this.crops=this.add.graphics().setDepth(0);this.hint=this.add.text(0,0,'',{fontSize:'14px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:4,y:2}}).setOrigin(.5).setDepth(15).setVisible(false);this.garden=load();this.growthPoll=0;this.drawCrops();
 this.player=new Player(this,data.arrivalX??120,400);this.player.sprite.setDepth(10);this.physics.add.collider(this.player.sprite,floor);this.controls=new Controls(this);setupPause(this,this.controls);c.startFollow(this.player.sprite,true,.09,.12);
 document.getElementById('score').textContent=load().items.length+'/8';document.getElementById('message').textContent='Сад возле дома';
 }
 drawCrops(){this.crops.clear();this.stages=this.garden.growth.map(t=>growthStage(t));for(let i=0;i<BEDS.length;i++){const stage=this.stages[i];if(!stage)continue;if(this.garden.watered[i]){this.crops.fillStyle(0x443c32);this.crops.fillRect(BEDS[i]-69,429,138,22);}for(let j=-1;j<=1;j++){const x=BEDS[i]+j*24;if(stage===1){this.crops.fillStyle(0xd7b678);this.crops.fillEllipse(x,432,7,4);continue;}const h=stage===2?12:30;this.crops.fillStyle(0x548447);this.crops.fillRect(x,433-h,3,h);this.crops.fillStyle(0x9ac36b);this.crops.fillEllipse(x-4,437-h,12,7);this.crops.fillEllipse(x+5,431-h,12,7);if(stage>=3){this.crops.fillEllipse(x-5,420,14,8);this.crops.fillEllipse(x+6,414,14,8);}if(stage===4){this.crops.fillStyle(0xe4a45d);this.crops.fillCircle(x-4,407,6);this.crops.fillCircle(x+5,418,5);}}}}
 update(time,delta){const light=this.daylight(delta);this.gardenLife(delta,light);this.growthPoll+=delta;if(this.growthPoll>=200){this.growthPoll%=200;const now=Date.now();if(this.garden.growth.some((t,i)=>growthStage(t,now)!==this.stages[i]))this.drawCrops();}this.player.update(time,this.controls,delta);const s=this.player.sprite;const grounded=s.body.blocked.down||s.body.touching.down;animateHero(this.player,grounded,delta);const action=this.controls.action();if(travel(this,'garden',s,action,grounded))return;const i=grounded?BEDS.findIndex(x=>Math.abs(x-s.x)<75):-1;this.hint.setVisible(i>=0);if(i>=0){this.hint.setPosition(s.x,s.y-100).setText(this.garden.garden[i]?(this.stages[i]===4?'✦ Собрать урожай':this.garden.watered[i]?'Полито · растёт':'✦ Полить'):'✦ Посадить семя');if(action){const d=load();const result=!d.garden[i]?(plant(d,i)?'Семя посажено · осталось '+carried(d).seed:null):growthStage(d.growth[i])===4?(harvest(d,i)?'Урожай +1 · семя возвращено':null):(water(d,i)?'Полито · рост ускорен':null);if(result){if(save(d)){this.garden=d;this.drawCrops();document.getElementById('message').textContent=result;}else document.getElementById('message').textContent='Сохранение недоступно';}else document.getElementById('message').textContent=d.garden[i]?'Растение уже полито':'Нет семян в инвентаре';}}s.x=Phaser.Math.Clamp(s.x,20,W-20);}
}
