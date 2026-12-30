import {Player} from '../entities/player.js';
import {Controls} from '../input/controls.js';
import {animateHero} from '../visuals/hero-motion.js';
import {setupPause} from '../ui/pause.js';
import {travel} from '../systems/travel.js';
import {plant} from '../systems/gardening.js';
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
 const g=this.add.graphics();g.fillStyle(0x9dbba2);for(let x=0;x<W;x+=170)g.fillTriangle(x-100,460,x+50,160+x%80,x+200,460);
 g.fillStyle(0x8eaa78);g.fillRect(0,365,W,95);
 g.fillStyle(0xb69b72);for(let x=0;x<W;x+=55)g.fillRect(x,350,8,90);g.fillRect(0,370,W,7);g.fillRect(0,402,W,7);
 const floor=this.add.rectangle(W/2,500,W,80,0x795b43);this.physics.add.existing(floor,true);
 g.fillStyle(0x77964e);g.fillRect(0,460,W,8);g.fillStyle(0xc6ac83);g.fillRect(0,448,W,12);
 for(const x of BEDS){g.fillStyle(0x95724f);g.fillRect(x-76,423,152,34);g.fillStyle(0x5d4535);g.fillRect(x-69,429,138,22);for(let i=0;i<6;i++){g.fillStyle(0x816046);g.fillRect(x-62+i*22,433,16,3);}this.add.text(x,408,'Грядка '+(BEDS.indexOf(x)+1),{fontSize:'14px',color:'#405749'}).setOrigin(.5);}
 g.fillStyle(0x6e8790);g.fillRect(1260,400,55,60);g.fillStyle(0x8dc3c9);g.fillEllipse(1287,400,55,14);g.fillStyle(0x435f68);g.fillRect(1257,415,61,5);
 this.add.text(1287,380,'Вода',{fontSize:'14px',color:'#405749'}).setOrigin(.5);
 this.add.text(25,375,'← Дом · ✦',{fontSize:'16px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:5,y:3}});
 this.crops=this.add.graphics().setDepth(2);this.hint=this.add.text(0,0,'',{fontSize:'14px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:4,y:2}}).setOrigin(.5).setDepth(15).setVisible(false);this.garden=load();this.drawCrops();
 this.player=new Player(this,data.arrivalX??120,400);this.physics.add.collider(this.player.sprite,floor);this.controls=new Controls(this);setupPause(this,this.controls);c.startFollow(this.player.sprite,true,.09,.12);
 document.getElementById('score').textContent=load().items.length+'/8';document.getElementById('message').textContent='Сад возле дома';
 }
 drawCrops(){this.crops.clear();for(let i=0;i<BEDS.length;i++){if(!this.garden.garden[i])continue;const x=BEDS[i];this.crops.fillStyle(0x9ac36b);for(let j=-1;j<=1;j++){this.crops.fillRect(x+j*24,421,3,12);this.crops.fillEllipse(x+j*24-3,422,9,5);this.crops.fillEllipse(x+j*24+5,418,9,5);}}}
 update(time,delta){this.player.update(time,this.controls,delta);const s=this.player.sprite;const grounded=s.body.blocked.down||s.body.touching.down;animateHero(this.player,grounded,delta);const action=this.controls.action();if(travel(this,'garden',s,action,grounded))return;const i=grounded?BEDS.findIndex(x=>Math.abs(x-s.x)<75):-1;this.hint.setVisible(i>=0);if(i>=0){this.hint.setPosition(s.x,s.y-65).setText(this.garden.garden[i]?'Семя посажено':'✦ Посадить семя');if(action){const d=load();if(plant(d,i)){if(save(d)){this.garden=d;this.drawCrops();document.getElementById('message').textContent='Семя посажено · осталось '+carried(d).seed;}else document.getElementById('message').textContent='Сохранение недоступно';}else document.getElementById('message').textContent=d.garden[i]?'Грядка уже занята':'Нет семян в инвентаре';}}s.x=Phaser.Math.Clamp(s.x,20,W-20);}
}
