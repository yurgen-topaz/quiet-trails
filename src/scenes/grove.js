import {setupRegionalRest} from '../systems/regional-rest.js';
import {naturalPlatform} from '../visuals/natural-platforms.js';
import {setupSecret} from '../systems/secrets.js';
import {setupRegionalFinds} from '../systems/regional-finds.js';
import {Player} from '../entities/player.js';
import {Controls} from '../input/controls.js';
import {animateHero} from '../visuals/hero-motion.js';
import {setupPause} from '../ui/pause.js';
import {travel} from '../systems/travel.js';
import {load,save} from '../systems/save.js';
import {LOCATIONS} from '../systems/world-map.js';
const CHECKPOINT_X=1750;
const W=LOCATIONS.grove.width;
export class Grove extends Phaser.Scene{
 constructor(){super('Grove');}
 create(data={}){
 this.physics.world.setBounds(0,0,W,900);
 const c=this.cameras.main;c.setBackgroundColor('#9eb6a1').setBounds(0,0,W,540);
 const resize=()=>c.setZoom(Math.max(this.scale.height/540*1.5,this.scale.width/W));resize();this.scale.on('resize',resize);this.events.once('shutdown',()=>this.scale.off('resize',resize));
 const far=this.add.graphics().setScrollFactor(.4);
 for(let x=0;x<W;x+=110){far.fillStyle(0x779985);far.fillRect(x,120,18,340);far.fillEllipse(x,120,130,180);}
 const g=this.add.graphics();
 for(let x=180;x<W-100;x+=230){const h=65+x%90;g.fillStyle(0xd2b99a);g.fillRect(x-9,460-h,18,h);g.fillStyle(0x9b655c);g.fillEllipse(x,460-h,100,45);g.fillStyle(0xe4c6a5);for(let i=0;i<5;i++)g.fillCircle(x-35+i*17,450-h+(i%2)*8,4);}
 const platforms=this.physics.add.staticGroup();
 for(const [x,y,w,h] of [[0,460,W,80],[420,365,160,24],[650,280,140,24],[1050,355,190,24],[1450,300,180,24],[1900,365,170,24],[2180,280,150,24],[2650,355,180,24]]){
 const p=this.add.rectangle(x+w/2,y+h/2,w,h,0x765d51);this.physics.add.existing(p,true);platforms.add(p);if(y===460)this.add.rectangle(x+w/2,y+4,w,8,0x799456);else{p.setAlpha(0);naturalPlatform(this,'grove',x,y,w,h);}}
 this.player=new Player(this,data.arrivalX??120,400);this.physics.add.collider(this.player.sprite,platforms);this.controls=new Controls(this);setupPause(this,this.controls);c.startFollow(this.player.sprite,true,.09,.12);setupRegionalFinds(this,'grove',this.player);this.secret=setupSecret(this,'grove');this.rest=setupRegionalRest(this,'grove');
 this.add.text(20,375,'← Лес · ✦',{fontSize:'16px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:5,y:3}}).setOrigin(0,.5);
 this.add.text(1600,390,'Грибная роща',{fontSize:'20px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:5,y:3}}).setOrigin(.5);
 this.add.text(W-30,375,'Пещера → · ✦',{fontSize:'16px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:5,y:3}}).setOrigin(1,.5);
 this.add.rectangle(CHECKPOINT_X,420,12,80,0x806044);this.add.rectangle(CHECKPOINT_X,390,50,24,0xe5cc98);this.add.text(CHECKPOINT_X,365,'Сохранение · ✦',{fontSize:'16px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:4,y:2}}).setOrigin(.5);
 document.getElementById('score').textContent=load().items.length+'/8';document.getElementById('message').textContent='Грибная роща';
 }
 update(time,delta){if(this.rest.update(this.player,this.controls))return;this.player.update(time,this.controls,delta);const s=this.player.sprite;const grounded=s.body.blocked.down||s.body.touching.down;animateHero(this.player,grounded,delta);const action=this.controls.action();if(this.rest.start(this.player,action,grounded))return;if(this.secret(s,action,grounded))return;if(travel(this,'grove',s,action,grounded))return;if(action&&grounded&&Math.abs(s.x-CHECKPOINT_X)<65){const d=load();d.locationCheckpoint='grove';d.homeCheckpoint=false;d.checkpoint=false;document.getElementById('message').textContent=save(d)?'Точка сохранения активирована':'Сохранение недоступно';}s.x=Phaser.Math.Clamp(s.x,20,W-20);if(s.y>650)this.player.reset(load().locationCheckpoint==='grove'?CHECKPOINT_X:120,400);}
}
