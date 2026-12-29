import {Controls} from '../input/controls.js';
import {Player} from '../entities/player.js';
import {setupPause} from '../ui/pause.js';
import {load} from '../systems/save.js';
export class Home extends Phaser.Scene{
 constructor(){super('Home');}
 create(){
 const w=1200;this.physics.world.setBounds(0,0,w,900);this.cameras.main.setBackgroundColor('#c7ad89').setBounds(0,0,w,540);
 const g=this.add.graphics();g.fillStyle(0xc7ad89);g.fillRect(0,0,w,460);g.fillStyle(0x9b7855);for(let x=0;x<w;x+=48)g.fillRect(x,0,3,460);
 g.fillStyle(0x624a38);g.fillRect(0,460,w,80);g.fillStyle(0xa27b51);g.fillRect(0,460,w,8);
 g.fillStyle(0x694e39);g.fillRect(180,300,150,160);g.fillStyle(0x9bc2b4);g.fillRect(190,310,130,100);g.fillStyle(0x694e39);g.fillRect(251,310,7,100);
 g.fillStyle(0x76513d);g.fillRect(400,410,150,50);g.fillStyle(0xddd0ac);g.fillRect(400,398,150,22);g.fillStyle(0x82966f);g.fillRect(435,397,115,22);
 g.fillStyle(0x795b43);g.fillRect(700,385,110,12);g.fillRect(710,397,8,63);g.fillRect(792,397,8,63);
 g.fillStyle(0x624a38);g.fillRect(1010,340,65,120);g.fillStyle(0xd4b174);g.fillRect(1058,400,5,5);
 this.add.text(980,315,'В лес →',{fontSize:'18px',color:'#47392c'});
 const floor=this.add.rectangle(w/2,500,w,80,0x624a38,0);this.physics.add.existing(floor,true);
 this.player=new Player(this,600,400);this.physics.add.collider(this.player.sprite,floor);this.controls=new Controls(this);setupPause(this,this.controls);
 const resize=()=>this.cameras.main.setZoom(Math.max(this.scale.height/540*1.5,this.scale.width/w));resize();this.scale.on('resize',resize);this.events.once('shutdown',()=>this.scale.off('resize',resize));this.cameras.main.startFollow(this.player.sprite,true,.09,.12);
 document.getElementById('score').textContent=load().items.length+'/8';document.getElementById('message').textContent='Дом · ✦ у двери — выйти в лес';
 }
 update(time,delta){this.player.update(time,this.controls,delta);const s=this.player.sprite;s.x=Phaser.Math.Clamp(s.x,20,1180);const grounded=s.body.blocked.down||s.body.touching.down;const key=!grounded?'hero-air':Math.abs(s.body.velocity.x)>20?(['hero-walk-a','hero-walk-c','hero-idle','hero-walk-b','hero-walk-d','hero-idle'][Math.floor(time/85)%6]):'hero-idle';if(s.texture.key!==key)s.setTexture(key);if(this.controls.action()&&Math.abs(s.x-1040)<90&&Math.abs(s.y-420)<90)this.scene.start('Forest',{fromHome:true});}
}
