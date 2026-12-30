import {travel} from '../systems/travel.js';
import {animateHero} from '../visuals/hero-motion.js';
import {setupHomeInteractions} from '../systems/home-interactions.js';
import {HOME_WIDTH,EXIT_X,homeArt} from '../visuals/home-art.js';
import {Controls} from '../input/controls.js';
import {Player} from '../entities/player.js';
import {setupPause} from '../ui/pause.js';
import {load,save} from '../systems/save.js';
export class Home extends Phaser.Scene{
 constructor(){super('Home');}
 create(arrival={}){
 const w=HOME_WIDTH;this.physics.world.setBounds(0,0,w,900);this.cameras.main.setBackgroundColor('#c7ad89').setBounds(0,0,w,540);
 homeArt(this);this.add.rectangle(2330,410,48,100,0x795b43);this.add.text(2370,350,'Сад → · ✦',{fontSize:'16px',color:'#fff1d2',backgroundColor:'#405749',padding:{x:5,y:3}}).setOrigin(1,.5);
 const floor=this.add.rectangle(w/2,500,w,80,0x624a38,0);this.physics.add.existing(floor,true);
 this.player=new Player(this,arrival.arrivalX??EXIT_X-120,400);this.physics.add.collider(this.player.sprite,floor);this.controls=new Controls(this);setupPause(this,this.controls);this.interactions=setupHomeInteractions(this);
 const resize=()=>this.cameras.main.setZoom(Math.max(this.scale.height/540*1.5,this.scale.width/w));resize();this.scale.on('resize',resize);this.events.once('shutdown',()=>this.scale.off('resize',resize));this.cameras.main.startFollow(this.player.sprite,true,.09,.12);
 const data=load();data.homeCheckpoint=true;data.locationCheckpoint=null;const ok=save(data);document.getElementById('score').textContent=data.items.length+'/8';document.getElementById('message').textContent=ok?'Дом · точка сохранения активна · ✦ у двери — выйти в лес':'Дом · сохранение недоступно';
 }
 update(time,delta){if(this.interactions.before(time,this.controls,this.player)){this.interactions.update(time,this.player.sprite,true,false);return;}this.player.update(time,this.controls,delta);const s=this.player.sprite;s.x=Phaser.Math.Clamp(s.x,20,HOME_WIDTH-20);const grounded=s.body.blocked.down||s.body.touching.down;animateHero(this.player,grounded,delta);const action=this.controls.action();if(travel(this,'home',s,action,grounded))return;this.interactions.update(time,s,grounded,action);}
}
