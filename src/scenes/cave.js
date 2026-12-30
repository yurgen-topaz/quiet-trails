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
const CHECKPOINT_X=1350;
const W=LOCATIONS.cave.width;
export class Cave extends Phaser.Scene{
 constructor(){super('Cave');}
 create(data={}){
 this.physics.world.setBounds(0,0,W,900);
 const c=this.cameras.main;c.setBackgroundColor('#263044').setBounds(0,0,W,540);
 const resize=()=>c.setZoom(Math.max(this.scale.height/540*1.5,this.scale.width/W));resize();this.scale.on('resize',resize);this.events.once('shutdown',()=>this.scale.off('resize',resize));
 const far=this.add.graphics().setScrollFactor(.4);
 for(let x=0;x<W;x+=110){far.fillStyle(0x39435b);far.fillTriangle(x-60,0,x+20,210+x%100,x+80,0);far.fillTriangle(x-60,460,x+10,240+x%100,x+80,460);}
 const g=this.add.graphics();
 for(let x=180;x<W-100;x+=230){const h=65+x%90;g.fillStyle(0x79cbe0,.12);g.fillCircle(x,430,h*.65);for(let i=0;i<3;i++){const px=x+i*19-19,top=460-h+i*14;g.fillStyle(i===1?0x9edce9:0x658bbd);g.fillPoints([{x:px-10,y:460},{x:px-12,y:top+18},{x:px,y:top},{x:px+12,y:top+18},{x:px+10,y:460}],true);g.fillStyle(0xc5efff,.65);g.fillTriangle(px,top,px+12,top+18,px,460);}}
 const platforms=this.physics.add.staticGroup();
 for(const [x,y,w,h] of [[0,460,W,80],[420,365,160,24],[650,280,140,24],[1050,355,190,24],[1450,300,180,24],[1900,365,170,24],[2180,280,150,24],[2500,355,180,24]]){
 const p=this.add.rectangle(x+w/2,y+h/2,w,h,0x48536b);this.physics.add.existing(p,true);platforms.add(p);if(y===460)this.add.rectangle(x+w/2,y+4,w,8,0x8493a5);else{p.setAlpha(0);naturalPlatform(this,'cave',x,y,w,h);}}
 this.player=new Player(this,data.arrivalX??120,400);this.physics.add.collider(this.player.sprite,platforms);this.controls=new Controls(this);setupPause(this,this.controls);c.startFollow(this.player.sprite,true,.09,.12);setupRegionalFinds(this,'cave',this.player);this.secret=setupSecret(this,'cave');this.rest=setupRegionalRest(this,'cave');
 this.add.text(20,375,'← Роща · ✦',{fontSize:'16px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:5,y:3}}).setOrigin(0,.5);
 this.add.text(1600,390,'Кристальная пещера',{fontSize:'20px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:5,y:3}}).setOrigin(.5);
 this.add.rectangle(CHECKPOINT_X,420,12,80,0x806044);this.add.rectangle(CHECKPOINT_X,390,50,24,0xe5cc98);this.add.text(CHECKPOINT_X,365,'Сохранение · ✦',{fontSize:'16px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:4,y:2}}).setOrigin(.5);
 document.getElementById('score').textContent=load().items.length+'/8';document.getElementById('message').textContent='Кристальная пещера';
 }
 update(time,delta){if(this.rest.update(this.player,this.controls))return;this.player.update(time,this.controls,delta);const s=this.player.sprite;const grounded=s.body.blocked.down||s.body.touching.down;animateHero(this.player,grounded,delta);const action=this.controls.action();if(this.rest.start(this.player,action,grounded))return;if(this.secret(s,action,grounded))return;if(travel(this,'cave',s,action,grounded))return;if(action&&grounded&&Math.abs(s.x-CHECKPOINT_X)<65){const d=load();d.locationCheckpoint='cave';d.homeCheckpoint=false;d.checkpoint=false;document.getElementById('message').textContent=save(d)?'Точка сохранения активирована':'Сохранение недоступно';}s.x=Phaser.Math.Clamp(s.x,20,W-20);if(s.y>650)this.player.reset(load().locationCheckpoint==='cave'?CHECKPOINT_X:120,400);}
}
